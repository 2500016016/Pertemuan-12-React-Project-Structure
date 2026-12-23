import { Link } from "react-router-dom";
import { booksData } from "../data/books";
import BookCard from "../components/BookCard";

export default function Home() {
  const featuredBook = booksData[0];

  return (
    <section className="home-page">
      <div className="hero-panel">
        <div className="hero-copy">
          <span className="eyebrow">Ruang kecil untuk cerita besar</span>
          <h1>Temukan cerita yang <em>tinggal.</em></h1>
          <p>
            Dari kisah yang menghangatkan sampai ide yang mengubah cara pandang,
            selalu ada buku yang tepat untuk perjalananmu.
          </p>
          <div className="hero-actions">
            <Link to="/books" className="button-primary">
              Jelajahi koleksi <span aria-hidden="true">→</span>
            </Link>
            <Link to="/about" className="button-secondary">Kenali BacaYuk</Link>
          </div>
        </div>
        <div className="hero-art" aria-label={`Buku pilihan: ${featuredBook.title}`}>
          <div className="hero-orbit" />
          <span className="hero-spark" aria-hidden="true">✳</span>
          <div className="featured-book">
            <img src={featuredBook.cover} alt="" />
          </div>
          <div className="featured-note">
            <span>Pilihan hari ini</span>
            <strong>{featuredBook.title}</strong>
          </div>
        </div>
      </div>

      <div className="home-intro">
        <div>
          <span className="eyebrow">Dari rak pilihan kami</span>
          <h2>Cerita untuk setiap suasana.</h2>
        </div>
        <Link to="/books" className="text-link">Lihat semua buku <span aria-hidden="true">→</span></Link>
      </div>

      <div className="book-grid">
        {booksData.slice(0, 4).map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>

      <div className="benefit-row">
        <article className="benefit-item">
          <span className="benefit-number">01 / PILIHAN</span>
          <h3>Koleksi yang dikurasi</h3>
          <p>Jelajahi bacaan pilihan dari fiksi hingga teknologi.</p>
        </article>
        <article className="benefit-item">
          <span className="benefit-number">02 / TEMUKAN</span>
          <h3>Cari dengan mudah</h3>
          <p>Temukan buku berdasarkan judul, penulis, atau kategori.</p>
        </article>
        <article className="benefit-item">
          <span className="benefit-number">03 / JELAJAHI</span>
          <h3>Setiap buku punya cerita</h3>
          <p>Buka halaman detail untuk mengenal tiap bacaan lebih dekat.</p>
        </article>
      </div>
    </section>
  );
}
