import { Container, Button, Badge } from 'react-bootstrap';
import { useParams, Link } from 'react-router-dom';
import useFetch from '../hooks/useFetch.js';
import Loader from '../components/Loader.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';
import DoctorAvatar from '../components/DoctorAvatar.jsx';
export default function DoctorDetail() {
  const { id } = useParams();
  const { data, loading, error } = useFetch(import.meta.env.BASE_URL + 'data/doctors.json');
  if (loading) return <Loader />;
  if (error) return <Container className="mt-4"><ErrorMessage message={error} /></Container>;
  const d = data.find((x) => String(x.id) === id);
  if (!d) return <Container className="mt-4"><ErrorMessage message="Doctor not found." /></Container>;
  return (
    <Container className="mt-4">
      <div className="d-flex gap-3 align-items-center mb-3"><DoctorAvatar name={d.name} /><div><h1 className="h3 mb-0">{d.name}</h1><Badge bg="info">{d.specialty}</Badge></div></div>
      <p>{d.bio}</p>
      <p><strong>Experience:</strong> {d.experience} years | <strong>Fee:</strong> Rs. {d.fee}</p>
      <h2 className="h5">Daily available slots</h2>
      <p>{d.slots.map((s) => <Badge bg="secondary" className="me-1" key={s}>{s}</Badge>)}</p>
      <Button as={Link} to={'/book/' + d.id}>Book appointment</Button>{' '}
      <Button as={Link} to="/doctors" variant="outline-secondary">Back</Button>
    </Container>
  );
}
