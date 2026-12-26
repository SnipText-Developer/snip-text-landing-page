import "./Footer.css";
import { Logo } from "../Brand";

export default function Footer() {
  return (
    <footer className="footer section-wrap">
      <Logo />
      {/* shortcut: these pages don't exist yet, so the items are text only; link them once they do. */}
      <ul className="footer-links">
        <li>개인정보처리방침</li>
        <li>서비스 이용약관</li>
        <li>고객센터</li>
      </ul>
    </footer>
  );
}
