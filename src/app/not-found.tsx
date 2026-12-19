import Link from 'next/link';

export default function NotFound() {
  return (
    <main id="content" className="not-found" tabIndex={-1}>
      <span className="error-code">404</span>
      <h1>This page wandered off.</h1>
      <p>Let&apos;s get you back to building for the web.</p>
      <Link href="/" className="primary-link">
        Back to Skills17 →
      </Link>
    </main>
  );
}
