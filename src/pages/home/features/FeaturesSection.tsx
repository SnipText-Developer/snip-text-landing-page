import "./FeaturesSection.css";
import { motion } from "framer-motion";
import type { ReactNode } from "react";
import useReveal from "../useReveal";

function ShortcutSearch({ label, typed, shortcut, description, extra }: {
  label: string;
  typed: string;
  shortcut: string;
  description: string;
  extra?: string;
}) {
  return (
    <div className="feature-mock feature-mock-search">
      <div className="feature-mock-label">{label}</div>
      <div className="feature-mock-typed">{typed}</div>
      <div className="feature-mock-selected">
        <strong>{shortcut}</strong>
        <span>{description}</span>
      </div>
      {extra && <div className="feature-mock-extra">{extra}</div>}
    </div>
  );
}

const features: { title: string; description: string; tone?: string; visual: ReactNode }[] = [
  {
    title: "메일에서 단축어로 삽입",
    description: "메일을 쓰는 중에 저장한 문장을 불러와요.",
    visual: (
      <ShortcutSearch label="메일 본문" typed="\자료전달" shortcut="\자료전달" description="요청하신 자료를 보내드려요." />
    ),
  },
  {
    title: "다른 입력창에서는 복사",
    description: "팝업에서 복사해 다른 입력창에 붙여 넣어요.",
    visual: (
      <div className="feature-mock-stack">
        <div className="feature-mock feature-mock-box">
          <div className="feature-mock-label">확장 프로그램 팝업</div>
          <div className="feature-mock-copy">
            <strong>반품 접수 안내</strong>
            <span className="feature-mock-button">복사</span>
          </div>
        </div>
        <div className="feature-mock feature-mock-box">
          <div className="feature-mock-label">메시지 입력창</div>
          <p>반품 접수 방법을 안내드려요.</p>
        </div>
      </div>
    ),
  },
  {
    title: "달라지는 부분만 입력",
    description: "이름이나 날짜 등 달라지는 필수 항목을 채워요.",
    tone: "feature-visual-gray",
    visual: (
      <div className="feature-mock feature-mock-variables">
        <div className="feature-mock-label">변수 입력</div>
        <div className="feature-mock-fields">
          <div>
            <span>날짜</span>
            <div className="feature-mock-input">11월 25일</div>
          </div>
          <div>
            <span>시간</span>
            <div className="feature-mock-input is-error">예시 · 오후 2시</div>
          </div>
        </div>
        <p className="feature-mock-error">모든 입력칸을 채워 주세요.</p>
      </div>
    ),
  },
  {
    title: "한글 단축어로 찾기",
    description: "한글 단축어의 일부만 입력해도 검색할 수 있어요.",
    visual: (
      <ShortcutSearch
        label="단축어 검색"
        typed="\미팅"
        shortcut="\미팅날짜잡자"
        description="미팅 가능한 시간을 알려주세요."
        extra="\미팅내용"
      />
    ),
  },
];

export default function FeaturesSection() {
  const reveal = useReveal();
  return (
    <section className="features" id="features" aria-labelledby="features-title">
      <motion.h2 {...reveal} className="section-title" id="features-title">템플릿을 꺼내 쓰는 방법</motion.h2>
      <div className="feature-grid">
        {features.map(({ title, description, tone, visual }) => (
          <motion.article {...reveal} className="feature-card" key={title}>
            <h3>{title}</h3>
            <p>{description}</p>
            <div className={tone ? `feature-visual ${tone}` : "feature-visual"} aria-hidden="true">
              {visual}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
