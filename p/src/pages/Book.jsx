import { Container } from 'react-bootstrap';
import { useNavigate, useParams } from 'react-router-dom';
import useFetch from '../hooks/useFetch.js';
import PageHeader from '../components/PageHeader.jsx';
import Loader from '../components/Loader.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';
import AppointmentForm from '../components/AppointmentForm.jsx';
export default function Book() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data, loading, error } = useFetch(import.meta.env.BASE_URL + 'data/doctors.json');
  if (loading) return <Loader />;
  if (error) return <Container className="mt-4"><ErrorMessage message={error} /></Container>;
  return (
    <Container className="mt-4" style={{ maxWidth: 640 }}>
      <PageHeader title="Book an Appointment" subtitle="All fields are required. Use dummy data only." />
      <AppointmentForm doctors={data} initialDoctorId={id} onBooked={() => navigate('/appointments')} />
    </Container>
  );
}
