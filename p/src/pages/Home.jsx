import { useEffect, useState } from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function Counter({ end, suffix = '' }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    let cur = 0;
    const step = Math.max(1, Math.ceil(end / 50));
    const t = setInterval(() => {
      cur += step;
      if (cur >= end) { cur = end; clearInterval(t); }
      setN(cur);
    }, 30);
    return () => clearInterval(t);
  }, [end]);
  return <>{n}{suffix}</>;
}

export default function Home() {
  const steps = [
    ['1', 'Find', 'Browse doctors by specialty.'],
    ['2', 'Choose', 'Pick a date and a free time slot.'],
    ['3', 'Done', 'Manage bookings in My Appointments.'],
  ];
  const stats = [[6, '', 'Expert Doctors'], [24, '', 'Daily Slots'], [100, '%', 'Online Booking']];
  return (
    <>
      <section className="hero text-center">
        <span className="blob b1" aria-hidden="true"></span>
        <span className="blob b2" aria-hidden="true"></span>
        <span className="blob b3" aria-hidden="true"></span>
        <Container>
          <h1 className="display-4 fw-bold">Skip the queue.<br /><span>Book your doctor online.</span></h1>
          <p className="lead my-4 text-muted">ClinicCare makes appointments quick and simple.</p>
          <Button as={Link} to="/doctors" variant="primary" size="lg">Find a doctor</Button>{' '}
          <Button as={Link} to="/book" variant="outline-primary" size="lg">Book now</Button>
        </Container>
      </section>

      <Container className="mt-5">
        <h2 className="text-center mb-4">How it works</h2>
        <Row className="g-3 text-center">
          {steps.map(([no, t, d]) => (
            <Col md={4} key={t}>
              <div className="info-box p-4 h-100">
                <div className="step-no" aria-hidden="true">{no}</div>
                <h3 className="h5 mt-3">{t}</h3>
                <p className="mb-0 text-muted">{d}</p>
              </div>
            </Col>
          ))}
        </Row>

        <Row className="g-3 text-center mt-4">
          {stats.map(([n, s, label]) => (
            <Col md={4} key={label}>
              <div className="info-box p-4">
                <div className="stat"><Counter end={n} suffix={s} /></div>
                <div className="text-muted">{label}</div>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </>
  );
}