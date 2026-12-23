import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="not-found">
      <p className="not-found-code" aria-hidden="true">404</p>
      <h1>Halaman tersesat di antara halaman.</h1>
      <p>Maaf, URL yang kamu tuju tidak tersedia. Yuk kembali ke rak buku.</p>
      <Link to="/" className="button-primary">
        Kembali ke Home <span aria-hidden="true">→</span>
      </Link>
    </section>
  );
}
