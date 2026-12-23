export default function About() {
  return (
    <section className="about-card">
      <div className="about-copy">
        <span className="eyebrow">Sedikit tentang kami</span>
        <h1>Halo, pembaca.</h1>
        <p>
          <strong>BacaYuk</strong> adalah ruang katalog kecil untuk menemukan
          bacaan yang bisa menemani hari. Koleksi kami mencakup berbagai cerita
          dan gagasan, dari fiksi hingga teknologi.
        </p>
        <p>
          Website ini dibuat sebagai tugas praktikum menggunakan{" "}
          <strong>React</strong>, <strong>React Router</strong>, dan{" "}
          <strong>Tailwind CSS</strong>. Di dalamnya ada navigasi multi-halaman,
          layout bersama, detail buku dengan URL dinamis, simulasi pemuatan data
          memakai <code>useEffect</code>, serta pencarian dan filter kategori.
        </p>
        <div className="creator-details">
          <span><strong>Pembuat</strong>Abinaya Riko Arsandi</span>
          <span><strong>NIM</strong>2500016016</span>
        </div>
      </div>
      <div className="about-art" aria-label="Kutipan tentang membaca">
        <div className="about-quote">
          <div className="about-quote-mark" aria-hidden="true">“</div>
          <p>Di antara halaman, selalu ada tempat untuk pulang.</p>
          <span>Catatan BacaYuk</span>
        </div>
      </div>
    </section>
  );
}
