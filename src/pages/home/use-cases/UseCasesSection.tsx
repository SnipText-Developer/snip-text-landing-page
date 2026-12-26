import "./UseCasesSection.css";
import { motion } from "framer-motion";
import { useRef, useState, type KeyboardEvent } from "react";
import useReveal from "../useReveal";

const useCases = [
  {
    id: "files",
    title: "자료 전달",
    role: "프리랜서 · 1인 기업",
    context: "메일 본문",
    shortcut: "\\자료전달",
    text: "요청하신 자료를 첨부드려요. 확인 부탁드립니다.",
  },
  {
    id: "returns",
    title: "반품 안내",
    role: "CS 담당자",
    context: "상담 답장",
    shortcut: "\\반품",
    text: "반품 접수 방법과 회수 일정을 안내드려요.",
  },
  {
    id: "meeting",
    title: "미팅 조율",
    role: "팀 실무자",
    context: "일정 조율 메시지",
    shortcut: "\\미팅날짜잡자",
    text: "11월 25일 오후 2시에 미팅 가능하실까요?",
  },
];

export default function UseCasesSection() {
  const reveal = useReveal();
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const current = useCases[active];

  function moveFocus(event: KeyboardEvent) {
    const keys: Record<string, number> = {
      ArrowRight: active + 1,
      ArrowLeft: active - 1,
      Home: 0,
      End: useCases.length - 1,
    };
    if (!(event.key in keys)) return;
    event.preventDefault();
    const next = (keys[event.key] + useCases.length) % useCases.length;
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <section className="use-cases" id="use-cases" aria-labelledby="use-cases-title">
      <motion.div {...reveal} className="use-cases-inner">
        <h2 className="section-title" id="use-cases-title">어떤 답장을 저장해 둘까요?</h2>
        <div className="use-tabs" role="tablist" aria-label="업무별 사용 예시" onKeyDown={moveFocus}>
          {useCases.map((item, index) => (
            <button
              key={item.id}
              ref={(element) => { tabs.current[index] = element; }}
              id={`use-tab-${item.id}`}
              className="use-tab"
              type="button"
              role="tab"
              aria-selected={active === index}
              aria-controls="use-panel"
              tabIndex={active === index ? 0 : -1}
              onClick={() => setActive(index)}>
              <strong>{item.title}</strong>
              <span>{item.role}</span>
            </button>
          ))}
        </div>
        <div className="use-panel" id="use-panel" role="tabpanel" aria-labelledby={`use-tab-${current.id}`}>
          <div className="use-panel-context">{current.context}</div>
          <span className="use-panel-shortcut">{current.shortcut}</span>
          <p>{current.text}</p>
        </div>
      </motion.div>
    </section>
  );
}
