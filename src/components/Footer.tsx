export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <p>Made for curious home cooks.</p>
        <p>
          Recipe data provided by{' '}
          <a
            href="https://dummyjson.com/recipes"
            target="_blank"
            rel="noreferrer"
          >
            DummyJSON
          </a>
          .
        </p>
      </div>
    </footer>
  );
}
