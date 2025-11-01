import { Container } from 'react-bootstrap';
import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <Container className="text-center" style={{ marginTop: '5rem' }}>
      <h1 className="display-1">404</h1>
      <p className="lead">Page Not Found</p>
      <p className="text-muted">
        The page you're looking for doesn't exist.
      </p>
      <Link to="/" className="btn btn-primary">
        Go Home
      </Link>
    </Container>
  );
}
