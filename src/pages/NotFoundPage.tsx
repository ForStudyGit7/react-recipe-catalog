import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section className="not-found" aria-labelledby="not-found-title">
      <p className="eyebrow">404 · Wrong turn</p>
      <h1 id="not-found-title">This page isn’t on the menu.</h1>
      <p>Let’s get you back to something delicious.</p>
      <Link className="button button--primary" to="/">
        Back to Catalog
      </Link>
    </section>
  );
}
