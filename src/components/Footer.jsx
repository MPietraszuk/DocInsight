import "./Footer.css";

const START_YEAR = 2027;

function Footer() {
  const currentYear = new Date().getFullYear();
  const yearRange =
    currentYear > START_YEAR ? `${START_YEAR}-${currentYear}` : `${START_YEAR}`;

  return (
    <footer className="footer">
      <div className="footer-inner">
        <p className="footer-line">
          <a
            href="https://www.markpietraszuk.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
          >
            www.MarkPietraszuk.com
          </a>
        </p>

        <p className="footer-line">
          &copy; {yearRange} Peace, Love &amp; Happiness
        </p>

        <p className="footer-line">
          Made with{" "}
          <span className="footer-icon footer-icon--heart" aria-label="love">
            ♥
          </span>{" "}
          &amp;{" "}
          <span className="footer-icon footer-icon--coffee" aria-label="coffee">
            ☕
          </span>{" "}
          in Laguna Niguel, CA US
        </p>
      </div>
    </footer>
  );
}

export default Footer;
