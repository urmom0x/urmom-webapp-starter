import { Container, Row, Col, Card, ListGroup, Badge } from 'react-bootstrap';

export function AboutPage() {
  return (
    <Container>
      <Row className="mb-4">
        <Col>
          <h1 className="display-5">About This Project</h1>
          <p className="lead">
            A comprehensive starter template for building modern web applications.
          </p>
        </Col>
      </Row>

      <Row className="mb-4">
        <Col md={6}>
          <Card>
            <Card.Header as="h5">Technology Stack</Card.Header>
            <ListGroup variant="flush">
              <ListGroup.Item>
                <strong>Vite</strong> <Badge bg="secondary">Latest</Badge>
                <div className="text-muted small">Next-generation frontend tooling</div>
              </ListGroup.Item>
              <ListGroup.Item>
                <strong>React</strong> <Badge bg="secondary">19.2</Badge>
                <div className="text-muted small">A JavaScript library for building user interfaces</div>
              </ListGroup.Item>
              <ListGroup.Item>
                <strong>TypeScript</strong> <Badge bg="secondary">5.9</Badge>
                <div className="text-muted small">Typed superset of JavaScript</div>
              </ListGroup.Item>
              <ListGroup.Item>
                <strong>Bun</strong> <Badge bg="secondary">1.1.38</Badge>
                <div className="text-muted small">All-in-one JavaScript runtime and toolkit</div>
              </ListGroup.Item>
              <ListGroup.Item>
                <strong>Bootstrap</strong> <Badge bg="secondary">5</Badge>
                <div className="text-muted small">Powerful CSS framework</div>
              </ListGroup.Item>
              <ListGroup.Item>
                <strong>React Bootstrap</strong> <Badge bg="secondary">2.10</Badge>
                <div className="text-muted small">Bootstrap components as React components</div>
              </ListGroup.Item>
              <ListGroup.Item>
                <strong>React Router</strong> <Badge bg="secondary">7</Badge>
                <div className="text-muted small">Declarative routing for React</div>
              </ListGroup.Item>
            </ListGroup>
          </Card>
        </Col>

        <Col md={6}>
          <Card className="mb-3">
            <Card.Header as="h5">Features</Card.Header>
            <ListGroup variant="flush">
              <ListGroup.Item>✅ Functional Component Pattern</ListGroup.Item>
              <ListGroup.Item>✅ Custom Hooks (useFetch, useLocalStorage)</ListGroup.Item>
              <ListGroup.Item>✅ React Router for Page Routing</ListGroup.Item>
              <ListGroup.Item>✅ API Data Consumption Examples</ListGroup.Item>
              <ListGroup.Item>✅ TypeScript for Type Safety</ListGroup.Item>
              <ListGroup.Item>✅ Bootstrap 5 Styling</ListGroup.Item>
              <ListGroup.Item>✅ Hot Module Replacement (HMR)</ListGroup.Item>
              <ListGroup.Item>✅ ESLint Configuration</ListGroup.Item>
            </ListGroup>
          </Card>

          <Card>
            <Card.Header as="h5">Project Structure</Card.Header>
            <Card.Body>
              <pre className="mb-0">
{`src/
├── components/    # Reusable components
├── pages/         # Page components
├── hooks/         # Custom React hooks
├── services/      # API services
├── types/         # TypeScript types
└── main.tsx       # Entry point`}
              </pre>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}
