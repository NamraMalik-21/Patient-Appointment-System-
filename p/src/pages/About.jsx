import { Container } from 'react-bootstrap';
import PageHeader from '../components/PageHeader.jsx';
export default function About() {
  return (
    <Container className="mt-4">
      <PageHeader title="About ClinicCare" />
      <p>ClinicCare is a university lab project that removes long queues by letting patients book appointments online.</p>
      <h2 className="h5">Opening hours</h2><p>Mon-Sat, 9:00 - 17:00</p>
      <h2 className="h5">Contact</h2><p>info@cliniccare.example | 042-0000000 (dummy)</p>
    </Container>
  );
}
