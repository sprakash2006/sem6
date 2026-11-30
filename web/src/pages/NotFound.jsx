import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="page wrap page-pad">
      <div className="empty">
        <h1 className="page-title">Page not found</h1>
        <p className="muted">This course, lecture or page doesn't exist.</p>
        <Link className="btn btn-primary" to="/my-learning">Go to My learning</Link>
      </div>
    </div>
  );
}
