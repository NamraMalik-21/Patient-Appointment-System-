import { Container, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
export default function NotFound() {
  return (<Container className="text-center mt-5"><h1>404 - Page not found</h1><p>The page you requested does not exist.</p><Button as={Link} to="/">Go home</Button></Container>);
}
