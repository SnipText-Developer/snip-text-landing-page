import "./HeroSection.css";
import type { ReactNode } from "react";
import MailDemo from "./MailDemo";

function GhostMail({ className, body }: { className: string; body: ReactNode }) {
  return (
    <div className={`ghost-mail ${className}`} aria-hidden="true">
      <div className="ghost-mail-title">메일 작성</div>
      <div className="ghost-mail-field">받는 사람</div>
      <div className="ghost-mail-field">제목</div>
      <div className="ghost-mail-body">{body}</div>
    </div>
  );
}

export default function HeroSection() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <GhostMail className="ghost-mail-start" body="\" />
      <GhostMail
        className="ghost-mail-done"
        body={<>11월 25일 오후 2시에<br />미팅 가능하실까요?</>}
      />
      <h1 id="hero-title">
        한 번 저장한 문장,
        <br />
        쓰던 곳에서 바로.
      </h1>
      <p className="hero-description">메일을 쓰다가 단축어를 입력하면 저장한 문장이 들어가요.</p>
      {/* shortcut: no Chrome Web Store URL yet, so the button is visual only; wrap in ExternalLink once it exists. */}
      <span className="chrome-button chrome-button-light">Chrome에 추가</span>
      <div className="hero-demo">
        <MailDemo />
      </div>
    </section>
  );
}
