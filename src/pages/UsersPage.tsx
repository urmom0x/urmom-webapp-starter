import { Container, Row, Col, Card, Alert, Button } from 'react-bootstrap';
import { useFetch } from '../hooks/useFetch';
import type { User } from '../types/api';
import { Loading } from '../components/Loading';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

export function UsersPage() {
  const { data: users, loading, error, refetch } = useFetch<User[]>(
    'https://jsonplaceholder.typicode.com/users'
  );

  if (loading) {
    return (
      <Container>
        <h1 className="mb-4">Users</h1>
        <Loading />
      </Container>
    );
  }

  if (error) {
    return (
      <Container>
        <h1 className="mb-4">Users</h1>
        <Alert variant="danger">
          <Alert.Heading>Error loading users</Alert.Heading>
          <p>{error.message}</p>
          <Button variant="outline-danger" onClick={refetch}>
            <FontAwesomeIcon icon="redo" className="me-1" />
            Try Again
          </Button>
        </Alert>
      </Container>
    );
  }

  return (
    <Container>
      <Row className="mb-4">
        <Col>
          <h1 className="display-5">Users</h1>
          <p className="text-muted">
            This page demonstrates the custom useFetch hook for API data fetching.
          </p>
          <Button variant="primary" onClick={refetch} className="mb-3">
            <FontAwesomeIcon icon="sync-alt" className="me-1" />
            Refresh Data
          </Button>
        </Col>
      </Row>

      <Row>
        {users?.map((user) => (
          <Col key={user.id} md={6} lg={4} className="mb-3">
            <Card>
              <Card.Body>
                <Card.Title>{user.name}</Card.Title>
                <Card.Subtitle className="mb-2 text-muted">
                  @{user.username}
                </Card.Subtitle>
                <Card.Text>
                  <FontAwesomeIcon icon="envelope" className="me-2 text-muted" />
                  <strong>Email:</strong> {user.email}<br />
                  <FontAwesomeIcon icon="phone" className="me-2 text-muted" />
                  <strong>Phone:</strong> {user.phone}<br />
                  <FontAwesomeIcon icon="globe" className="me-2 text-muted" />
                  <strong>Website:</strong> {user.website}
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}
