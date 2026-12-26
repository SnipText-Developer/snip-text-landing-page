import "./Header.css";
import { Logo } from "../Brand";

export default function Header() {
  return (
    <header className="header">
      <Logo />
      <nav className="header-nav" aria-label="주요 메뉴">
        <a href="#features">기능 소개</a>
        <a href="#use-cases">사용 예시</a>
      </nav>
      {/* shortcut: visual only until the Chrome Web Store URL exists. */}
      <span className="chrome-button chrome-button-outline">Chrome에 추가</span>
    </header>
  );
}
