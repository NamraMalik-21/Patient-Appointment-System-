import { useState } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import useFetch from '../hooks/useFetch.js';
import PageHeader from '../components/PageHeader.jsx';
import Loader from '../components/Loader.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';
import DoctorCard from '../components/DoctorCard.jsx';
import SpecialtyFilter from '../components/SpecialtyFilter.jsx';
import SearchBox from '../components/SearchBox.jsx';
export default function Doctors() {
  const { data, loading, error } = useFetch(import.meta.env.BASE_URL + 'data/doctors.json');
  const [specialty, setSpecialty] = useState('');
  const [q, setQ] = useState('');
  if (loading) return <Loader />;
  if (error) return <Container className="mt-4"><ErrorMessage message={error} /></Container>;
  const specialties = [...new Set(data.map((d) => d.specialty))];
  const list = data.filter((d) => (!specialty || d.specialty === specialty) && d.name.toLowerCase().includes(q.toLowerCase()));
  return (
    <Container className="mt-4">
      <PageHeader title="Our Doctors" subtitle="Filter by specialty or search by name." />
      <Row className="g-3 mb-4"><Col md={6}><SpecialtyFilter specialties={specialties} value={specialty} onChange={setSpecialty} /></Col><Col md={6}><SearchBox value={q} onChange={setQ} /></Col></Row>
      {list.length === 0 && <p>No doctors match your filters.</p>}
      <Row className="g-3">{list.map((d) => <Col key={d.id} sm={6} lg={4}><DoctorCard doctor={d} /></Col>)}</Row>
    </Container>
  );
}
