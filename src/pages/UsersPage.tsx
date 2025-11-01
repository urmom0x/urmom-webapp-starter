import { Container, Row, Col, Card, Alert, Button } from 'react-bootstrap';
import { useFetch } from '../hooks/useFetch';
import type { User } from '../types/api';
import { Loading } from '../components/Loading';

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
                  <strong>Email:</strong> {user.email}<br />
                  <strong>Phone:</strong> {user.phone}<br />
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
