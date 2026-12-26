import "./MailDemo.css";
import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import { demoTemplates, fillDemoTemplate, getDemoCommand, type DemoTemplate } from "./demoExamples";

// Starts mid-search so the first screen shows the result list, as in the design.
const initialBody = "\\미팅";

export default function MailDemo() {
  const [body, setBody] = useState(initialBody);
  const [caret, setCaret] = useState(initialBody.length);
  const [dismissed, setDismissed] = useState(false);
  const [composing, setComposing] = useState(false);
  const [active, setActive] = useState(0);
  const [selected, setSelected] = useState<DemoTemplate | null>(null);
  const [inserted, setInserted] = useState(false);
  const [values, setValues] = useState<Record<string, string>>({});
  const [invalid, setInvalid] = useState<string>();
  const editor = useRef<HTMLTextAreaElement>(null);
  const popup = useRef<HTMLDivElement>(null);
  const mirror = useRef<HTMLDivElement>(null);
  const marker = useRef<HTMLSpanElement>(null);
  const restoreCaret = useRef<number | null>(null);
  const resumeList = useRef(false);

  const command = getDemoCommand(body, caret);
  // While an IME syllable is still composing (e.g. "밑" on the way to "미팅"), match only the committed part.
  const query = command?.slice(1, composing ? -1 : undefined).normalize("NFC").toLocaleLowerCase() ?? "";
  const matches = demoTemplates.filter(({ shortcut }) =>
    shortcut.slice(1).normalize("NFC").toLocaleLowerCase().startsWith(query),
  );
  const listOpen = !selected && !dismissed && command !== undefined;
  const open = listOpen || selected !== null;

  useLayoutEffect(() => {
    if (selected) {
      popup.current?.querySelector("input")?.focus();
    } else if (restoreCaret.current !== null) {
      editor.current?.focus();
      editor.current?.setSelectionRange(restoreCaret.current, restoreCaret.current);
      restoreCaret.current = null;
      if (resumeList.current) {
        popup.current?.querySelector<HTMLButtonElement>('[aria-selected="true"]')?.focus();
        resumeList.current = false;
      }
    }
  }, [selected, body]);

  useLayoutEffect(() => {
    const area = editor.current;
    const panel = popup.current;
    const text = mirror.current;
    const cursor = marker.current;
    if (!open || !area || !panel || !text || !cursor) return;
    function position() {
      if (!area || !panel || !text || !cursor) return;
      text.style.width = area.clientWidth + "px";
      const caretX = cursor.offsetLeft - area.scrollLeft;
      const caretY = cursor.offsetTop + cursor.offsetHeight - area.scrollTop;
      panel.style.left = Math.max(0, Math.min(caretX, area.clientWidth - panel.offsetWidth)) + "px";
      panel.style.top = Math.max(0, Math.min(caretY, area.clientHeight)) + 7 + "px";
    }
    position();
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(position);
    observer?.observe(area);
    observer?.observe(panel);
    area.addEventListener("scroll", position);
    window.addEventListener("resize", position);
    return () => {
      observer?.disconnect();
      area.removeEventListener("scroll", position);
      window.removeEventListener("resize", position);
    };
  }, [open, selected, body, caret]);

  useEffect(() => {
    if (!open) return;
    function closeOutside(event: PointerEvent) {
      const target = event.target;
      if (!(target instanceof Node) || target === editor.current || popup.current?.contains(target)) return;
      setSelected(null);
      setComposing(false);
      setDismissed(true);
    }
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [open]);

  function insert(template: DemoTemplate, nextValues: Record<string, string>) {
    if (command === undefined) return;
    const text = fillDemoTemplate(template, nextValues);
    const start = caret - command.length;
    const nextCaret = start + text.length;
    restoreCaret.current = nextCaret;
    setBody(body.slice(0, start) + text + body.slice(caret));
    setCaret(nextCaret);
    setSelected(null);
    setDismissed(true);
    setInserted(true);
  }

  function choose(template: DemoTemplate) {
    if (template.variables.length === 0) {
      insert(template, {});
      return;
    }
    setInvalid(undefined);
    setValues({});
    setInserted(false);
    setSelected(template);
  }

  function handleListKey(event: KeyboardEvent) {
    if (!listOpen || event.nativeEvent.isComposing || event.keyCode === 229) return;
    if (event.key === "Escape") {
      event.preventDefault();
      restoreCaret.current = caret;
      setDismissed(true);
      return;
    }
    if (matches.length === 0) return;
    if (event.key === "Enter") {
      event.preventDefault();
      if (!event.repeat) choose(matches[active] ?? matches[0]);
    } else if (event.key === "ArrowUp" || event.key === "ArrowDown") {
      event.preventDefault();
      const direction = event.key === "ArrowDown" ? 1 : -1;
      const next = (active + direction + matches.length) % matches.length;
      setActive(next);
      popup.current?.querySelectorAll<HTMLButtonElement>('[role="option"]')[next]?.focus();
    }
  }

  return (
    <section className="shortcut-demo" id="demo" aria-labelledby="demo-title">
      <h2 className="demo-title" id="demo-title">메일 작성 체험</h2>
      <div className="demo-field">받는 사람</div>
      <div className="demo-field">제목</div>
      <label className="sr-only" htmlFor="demo-body">메일 본문</label>
      <div className="demo-editor">
        <textarea
          ref={editor}
          id="demo-body"
          className="demo-editor-text"
          value={body}
          readOnly={selected !== null}
          placeholder="여기에 역슬래시(\)를 입력해 보세요."
          aria-describedby="demo-hint"
          aria-controls={listOpen ? "demo-template-list" : undefined}
          spellCheck={false}
          onChange={(event) => {
            setBody(event.target.value);
            setCaret(event.target.selectionStart);
            setActive(0);
            setDismissed(false);
            setInserted(false);
          }}
          onSelect={(event) => {
            if (selected || event.target !== document.activeElement) return;
            const nextCaret = event.currentTarget.selectionStart;
            if (nextCaret !== caret) {
              setCaret(nextCaret);
              setActive(0);
            }
          }}
          onCompositionStart={() => setComposing(true)}
          onCompositionEnd={() => setComposing(false)}
          onKeyDown={handleListKey}
        />
        {open && (
          <>
            <div ref={mirror} className="demo-editor-text demo-caret-mirror" aria-hidden="true">
              {body.slice(0, caret)}<span ref={marker}>&#8203;</span>{body.slice(caret)}
            </div>
            <div ref={popup} className="mini-popup-demo">
              {selected ? (
                <>
                  <div className="mini-popup-heading">변수 입력</div>
                  <form
                    noValidate
                    onKeyDown={(event) => {
                      if (event.nativeEvent.isComposing || event.keyCode === 229) return;
                      if (event.key === "Escape") {
                        event.preventDefault();
                        restoreCaret.current = caret;
                        resumeList.current = true;
                        setSelected(null);
                      }
                    }}
                    onSubmit={(event) => {
                      event.preventDefault();
                      if (composing) return;
                      const missing = selected.variables.find(({ name }) => !values[name]?.trim());
                      if (missing) {
                        setInvalid(missing.name);
                        const field = event.currentTarget.elements.namedItem(missing.name);
                        if (field instanceof HTMLInputElement) field.focus();
                        return;
                      }
                      insert(selected, values);
                    }}>
                    <div className="mini-popup-fields">
                      {selected.variables.map(({ name, placeholder }) => (
                        <label key={name}>
                          {name}
                          <input
                            name={name}
                            required
                            placeholder={"예시 · " + placeholder}
                            aria-invalid={invalid === name || undefined}
                            aria-describedby={invalid === name ? "demo-variable-error" : undefined}
                            value={values[name] ?? ""}
                            onCompositionStart={() => setComposing(true)}
                            onCompositionEnd={() => setComposing(false)}
                            onChange={(event) => {
                              const value = event.target.value;
                              setValues({ ...values, [name]: value });
                              if (invalid === name && value.trim()) setInvalid(undefined);
                            }}
                          />
                        </label>
                      ))}
                    </div>
                    <p
                      id="demo-variable-error"
                      className={invalid ? "mini-popup-message is-error" : "mini-popup-message"}
                      role={invalid ? "alert" : undefined}>
                      모든 입력칸을 채워 주세요.
                    </p>
                    <div className="mini-popup-footer">
                      <button type="submit">Enter 삽입</button>
                      <span> · Tab 다음 항목 · Esc 닫기</span>
                    </div>
                  </form>
                </>
              ) : (
                <>
                  <div className="mini-popup-heading">{query ? "검색 결과" : "최근 사용"}</div>
                  <div
                    id="demo-template-list"
                    role="listbox"
                    aria-label={query ? "검색 결과" : "최근 사용"}
                    onKeyDown={handleListKey}>
                    {matches.map((template, index) => (
                      <button
                        key={template.shortcut}
                        className="mini-popup-option"
                        type="button"
                        role="option"
                        aria-selected={active === index}
                        tabIndex={active === index ? 0 : -1}
                        onMouseDown={(event) => event.preventDefault()}
                        onFocus={() => setActive(index)}
                        onPointerMove={() => setActive(index)}
                        onClick={() => choose(template)}>
                        <strong>{template.shortcut}</strong>
                        <span>{template.description}</span>
                      </button>
                    ))}
                    {matches.length === 0 && <p className="mini-popup-empty" role="status">검색 결과가 없습니다.</p>}
                  </div>
                  <div className="mini-popup-footer">↑↓ 이동 · Enter 선택 · Esc 닫기</div>
                </>
              )}
            </div>
          </>
        )}
      </div>
      <p className="sr-only" id="demo-hint">
        역슬래시(\)를 입력하면 최근 사용 목록이 열리고, \미팅처럼 이어 쓰면 단축어를 검색합니다.
      </p>
      {inserted && (
        <div className="demo-actions">
          <p role="status">메일 본문에 템플릿을 넣었습니다.</p>
          <button
            type="button"
            onClick={() => {
              setBody("");
              setCaret(0);
              setInserted(false);
              editor.current?.focus();
            }}>
            다시 체험하기
          </button>
        </div>
      )}
    </section>
  );
}
