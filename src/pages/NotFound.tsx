import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';

export function NotFound() {
  return (
    <main className="notfound" id="main" tabIndex={-1}>
      <p className="eyebrow">404</p>
      <h1 className="display">That page wandered off.</h1>
      <p>It may have moved, or the link is mistyped.</p>
      <Button to="/">Back to the portfolio</Button>
      <Link to="/" className="sr-only">Home</Link>
    </main>
  );
}
