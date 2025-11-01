import { Container, Row, Col, Card, Alert, Button } from 'react-bootstrap';
import { useFetch } from '../hooks/useFetch';
import type { Post } from '../types/api';
import { Loading } from '../components/Loading';

export function PostsPage() {
  const { data: posts, loading, error, refetch } = useFetch<Post[]>(
    'https://jsonplaceholder.typicode.com/posts?_limit=12'
  );

  if (loading) {
    return (
      <Container>
        <h1 className="mb-4">Posts</h1>
        <Loading />
      </Container>
    );
  }

  if (error) {
    return (
      <Container>
        <h1 className="mb-4">Posts</h1>
        <Alert variant="danger">
          <Alert.Heading>Error loading posts</Alert.Heading>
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
          <h1 className="display-5">Posts</h1>
          <p className="text-muted">
            Browse sample posts fetched from the API.
          </p>
          <Button variant="primary" onClick={refetch} className="mb-3">
            Refresh Data
          </Button>
        </Col>
      </Row>

      <Row>
        {posts?.map((post) => (
          <Col key={post.id} md={6} className="mb-3">
            <Card>
              <Card.Body>
                <Card.Title>{post.title}</Card.Title>
                <Card.Text>{post.body}</Card.Text>
                <small className="text-muted">User ID: {post.userId}</small>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}
