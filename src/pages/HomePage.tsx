import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

export function HomePage() {
  const [visitCount, setVisitCount] = useLocalStorage('visitCount', 0);

  const incrementVisit = () => {
    setVisitCount(visitCount + 1);
  };

  const decrementVisit = () => {
    setVisitCount(Math.max(0, visitCount - 1));
  };

  return (
    <Container>
      <Row className="mb-4">
        <Col>
          <h1 className="display-4">Welcome to UrMom Webapp Starter</h1>
          <p className="lead">
            A modern React starter template with TypeScript, Vite, and Bootstrap
          </p>
        </Col>
      </Row>

      <Row className="mb-4">
        <Col md={4}>
          <Card>
            <Card.Body>
              <Card.Title>
                <FontAwesomeIcon icon="bolt" className="text-warning me-2" />
                Fast Development
              </Card.Title>
              <Card.Text>
                Powered by Vite for lightning-fast hot module replacement and build times.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card>
            <Card.Body>
              <Card.Title>
                <FontAwesomeIcon icon="palette" className="text-info me-2" />
                Beautiful UI
              </Card.Title>
              <Card.Text>
                Bootstrap 5 and React-Bootstrap components for a polished interface.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card>
            <Card.Body>
              <Card.Title>
                <FontAwesomeIcon icon="code" className="text-primary me-2" />
                TypeScript
              </Card.Title>
              <Card.Text>
                Full TypeScript support for type-safe development and better tooling.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="mb-4">
        <Col>
          <Card>
            <Card.Body>
              <Card.Title>Custom Hook Example - useLocalStorage</Card.Title>
              <Card.Text>
                You've visited this page <strong>{visitCount}</strong> time(s).
              </Card.Text>
              <div className="d-flex gap-2">
                <Button variant="success" onClick={incrementVisit}>
                  <FontAwesomeIcon icon="plus" className="me-1" />
                  Increment
                </Button>
                <Button variant="danger" onClick={decrementVisit} disabled={visitCount === 0}>
                  <FontAwesomeIcon icon="minus" className="me-1" />
                  Decrement
                </Button>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row>
        <Col>
          <h3>Explore the Features</h3>
          <p>
            Check out the <Link to="/users">Users page</Link> to see API data fetching with the custom useFetch hook,
            or visit the <Link to="/posts">Posts page</Link> to see more examples.
          </p>
        </Col>
      </Row>
    </Container>
  );
}
