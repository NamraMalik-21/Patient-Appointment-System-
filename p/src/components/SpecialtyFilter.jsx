import { Form } from 'react-bootstrap';
export default function SpecialtyFilter({ specialties, value, onChange }) {
  return (
    <Form.Group controlId="specialty">
      <Form.Label>Specialty</Form.Label>
      <Form.Select value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="">All specialties</option>
        {specialties.map((s) => <option key={s} value={s}>{s}</option>)}
      </Form.Select>
    </Form.Group>
  );
}
