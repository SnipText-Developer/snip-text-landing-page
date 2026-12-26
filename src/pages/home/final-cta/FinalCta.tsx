import "./FinalCta.css";
import { motion } from "framer-motion";
import useReveal from "../useReveal";

export default function FinalCta() {
  const reveal = useReveal();

  return (
    <section className="final-cta section-wrap" aria-labelledby="final-cta-title">
      <motion.div {...reveal}>
        <h2 id="final-cta-title">다음 답장부터 단축어로 시작하세요.</h2>
        {/* shortcut: visual only until the Chrome Web Store URL exists. */}
        <span className="chrome-button chrome-button-primary">Chrome에 추가</span>
      </motion.div>
    </section>
  );
}
