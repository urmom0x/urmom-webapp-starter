import { Navbar, Nav, Container } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

export function Navigation() {
  return (
    <Navbar bg="dark" variant="dark" expand="lg" className="mb-4">
      <Container>
        <Navbar.Brand as={Link} to="/">UrMom Starter</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link as={Link} to="/">
              <FontAwesomeIcon icon="home" className="me-1" />
              Home
            </Nav.Link>
            <Nav.Link as={Link} to="/users">
              <FontAwesomeIcon icon="users" className="me-1" />
              Users
            </Nav.Link>
            <Nav.Link as={Link} to="/posts">
              <FontAwesomeIcon icon="newspaper" className="me-1" />
              Posts
            </Nav.Link>
            <Nav.Link as={Link} to="/about">
              <FontAwesomeIcon icon="info-circle" className="me-1" />
              About
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
