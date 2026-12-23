import { useNavigate, useParams } from "react-router-dom";
import { booksData } from "../data/books";

export default function BookDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const book = booksData.find((item) => item.id === Number(id));

  if (!book) {
    return (
      <section className="not-found">
        <p className="not-found-code" aria-hidden="true">?</p>
        <h1>Buku tidak ditemukan</h1>
        <p>Buku yang kamu cari mungkin sudah pindah dari rak kami.</p>
        <button type="button" onClick={() => navigate("/books")} className="button-primary">
          Kembali ke daftar buku <span aria-hidden="true">→</span>
        </button>
      </section>
    );
  }

  return (
    <article className="detail-card">
      <div className="detail-cover-panel">
        <img src={book.cover} alt={`Sampul buku ${book.title}`} className="detail-cover" />
      </div>
      <div className="detail-copy">
        <span className="detail-label">{book.category}</span>
        <h1>{book.title}</h1>
        <p className="detail-author">Sebuah karya oleh {book.author}</p>

        <div className="detail-stats">
          <div className="detail-stat">
            <span>Tahun terbit</span>
            <strong>{book.year}</strong>
          </div>
          <div className="detail-stat">
            <span>Jumlah halaman</span>
            <strong>{book.pages}</strong>
          </div>
          <div className="detail-stat">
            <span>Rating pembaca</span>
            <strong><span aria-hidden="true">★</span> {book.rating}</strong>
          </div>
        </div>

        <p className="detail-description">{book.description}</p>
        <button type="button" onClick={() => navigate(-1)} className="button-back">
          <span aria-hidden="true">←</span> Kembali
        </button>
      </div>
    </article>
  );
}
