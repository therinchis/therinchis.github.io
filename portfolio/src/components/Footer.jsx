import './Footer.css';

export default function Footer() {
  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="atelier-footer">
      <div className="container atelier-footer__inner">
        <div>
          <span>© 2026 Rayhan Christian Wewengkang. All rights reserved.</span>
        </div>

        <div className="atelier-footer__right">
          <span>Independent Design Atelier • Universitas Pembangunan Jaya</span>
          <a
            href="#"
            className="atelier-footer__top-link"
            onClick={scrollToTop}
            aria-label="Back to top of page"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
