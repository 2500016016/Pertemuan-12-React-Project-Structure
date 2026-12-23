import { Link } from "react-router-dom";

export default function BookCard({ book }) {
  return (
    <article className="book-card">
      <div className="book-cover-wrap">
        <img src={book.cover} alt={`Sampul buku ${book.title}`} className="book-cover" />
        <span className="book-category">{book.category}</span>
      </div>
      <div className="book-card-body">
        <h3 className="book-title">{book.title}</h3>
        <p className="book-author">{book.author}</p>
        <div className="book-card-bottom">
          <span className="book-rating"><span aria-hidden="true">★</span> {book.rating}</span>
          <Link to={`/books/${book.id}`} className="card-link" aria-label={`Lihat detail ${book.title}`}>
            Lihat detail <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </article>
  );
}