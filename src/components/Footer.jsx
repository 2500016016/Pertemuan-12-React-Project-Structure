export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-wrap">
        <span className="footer-brand">BacaYuk</span>
        <span>© {new Date().getFullYear()} · Temukan cerita, temukan dirimu.</span>
      </div>
    </footer>
  );
}