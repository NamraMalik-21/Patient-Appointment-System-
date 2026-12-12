import { Container, ListGroup, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useAppointments } from '../context/AppointmentContext.jsx';
import PageHeader from '../components/PageHeader.jsx';
import AppointmentItem from '../components/AppointmentItem.jsx';
export default function MyAppointments() {
  const { appointments, cancel } = useAppointments();
  return (
    <Container className="mt-4">
      <PageHeader title="My Appointments" subtitle="Saved in your browser (localStorage)." />
      {appointments.length === 0 ? (
        <><p>You have no appointments yet.</p><Button as={Link} to="/doctors">Find a doctor</Button></>
      ) : (
        <ListGroup>{appointments.map((a) => <AppointmentItem key={a.id} appt={a} onCancel={cancel} />)}</ListGroup>
      )}
    </Container>
  );
}
