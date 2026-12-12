import { Form } from 'react-bootstrap';
export default function SearchBox({ value, onChange }) {
  return (
    <Form.Group controlId="search">
      <Form.Label>Search doctor</Form.Label>
      <Form.Control type="search" placeholder="Type a name" value={value} onChange={(e) => onChange(e.target.value)} />
    </Form.Group>
  );
}
