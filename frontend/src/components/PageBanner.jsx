export default function PageBanner({ badge, title, text, className = "", children }) {
  return (
    <section className={`page-banner ${className}`.trim()}>
      <div className="container">
        <span className="badge">{badge}</span>
        <h1>{title}</h1>
        <p>{text}</p>
        {children}
      </div>
    </section>
  );
}
