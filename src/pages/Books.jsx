import { useEffect, useState } from "react";
import { booksData } from "../data/books";
import BookCard from "../components/BookCard";

export default function Books() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Semua");

  useEffect(() => {
    const timer = setTimeout(() => {
      setBooks(booksData);
      setLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  const categories = ["Semua", ...new Set(booksData.map((book) => book.category))];
  const normalizedSearch = search.trim().toLowerCase();
  const filteredBooks = books.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(normalizedSearch) ||
      book.author.toLowerCase().includes(normalizedSearch);
    const matchesCategory = category === "Semua" || book.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <section className="catalog-page">
      <div className="section-heading">
        <div>
          <span className="eyebrow">Jelajahi rak kami</span>
          <h1>Daftar Buku</h1>
        </div>
        <p>Temukan bacaan berikutnya dari koleksi pilihan BacaYuk. Gunakan pencarian atau pilih kategori favoritmu.</p>
      </div>

      <div className="catalog-tools">
        <label className="search-wrap">
          <span className="search-icon" aria-hidden="true">⌕</span>
          <span className="sr-only">Cari judul atau penulis</span>
          <input
            type="search"
            placeholder="Cari judul atau penulis..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="catalog-input"
          />
        </label>
        <label>
          <span className="sr-only">Filter kategori</span>
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            className="catalog-select"
          >
            {categories.map((item) => (
              <option key={item} value={item}>{item === "Semua" ? "Semua kategori" : item}</option>
            ))}
          </select>
        </label>
      </div>

      {loading ? (
        <p className="empty-state" role="status">Menyiapkan rak buku untukmu...</p>
      ) : filteredBooks.length === 0 ? (
        <div className="empty-state">
          <strong>Buku belum ditemukan</strong>
          Coba kata kunci atau kategori lain.
        </div>
      ) : (
        <>
          <p className="catalog-count" aria-live="polite">
            Menampilkan {filteredBooks.length} buku
          </p>
          <div className="book-grid">
            {filteredBooks.map((book) => <BookCard key={book.id} book={book} />)}
          </div>
        </>
      )}
    </section>
  );
}
