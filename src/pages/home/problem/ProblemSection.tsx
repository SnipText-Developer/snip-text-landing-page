import "./ProblemSection.css";
import { motion } from "framer-motion";
import useReveal from "../useReveal";

const problems = [
  { label: "문장 찾기", text: <>지난번에 보낸 답장을<br />메일함에서 한참 찾을 때</> },
  { label: "정보 수정", text: <>복사한 답장에서<br />이름과 날짜를 다시 고칠 때</> },
  { label: "반복 작성", text: <>매번 보내는 안내 문구를<br />처음부터 다시 쓸 때</> },
];

export default function ProblemSection() {
  const reveal = useReveal();
  return (
    <section className="problem" aria-labelledby="problem-title">
      <motion.div {...reveal} className="section-wrap">
        <h2 className="section-title" id="problem-title">답장을 쓰다 멈추는 순간</h2>
        <ul className="problem-list">
          {problems.map(({ label, text }) => (
            <li key={label}>
              <strong>{label}</strong>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </motion.div>
    </section>
  );
}
