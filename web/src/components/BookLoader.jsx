/**
 * Loading screen: an open book whose pages keep turning.
 * Its styles live in index.html so the same loader also shows before the app's JavaScript arrives.
 */
export default function BookLoader({ label = "Loading End-Sem Academy…" }) {
  return (
    <div className="book-loader" role="status" aria-live="polite">
      <div className="book" aria-hidden="true">
        <span className="book-side book-left" />
        <span className="book-side book-right" />
        <span className="book-flip" />
        <span className="book-flip" />
        <span className="book-flip" />
      </div>
      <p className="book-label">{label}</p>
    </div>
  );
}
