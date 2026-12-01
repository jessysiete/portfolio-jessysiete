import { Link } from "react-router-dom";
import "./NotFoundPage.css";

export default function NotFoundPage() {
  return (
    <section className="not-found-page">
      <h1 className="not-found-code">404</h1>
      <p className="not-found-message">This page doesn't exist.</p>
      <Link to="/" className="not-found-link">Back to home</Link>
    </section>
  );
}
