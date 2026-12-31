import logo from "../assets/DocInsightLogo.png";
import "./Header.css";

function Header() {
  return (
    <header className="header">
      <div className="header-brand">
        <img src={logo} alt="DocInsight Logo" className="header-logo" />
      </div>
      <hr />
    </header>
  );
}

export default Header;
