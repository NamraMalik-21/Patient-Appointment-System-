import { useEffect, useRef, useState } from 'react';
import { Form, Button } from 'react-bootstrap';
import { useAppointments } from '../context/AppointmentContext.jsx';
const today = () => new Date().toISOString().slice(0, 10);
function validate(v) {
  const e = {};
  if (v.patient.trim().length < 3) e.patient = 'Name must be at least 3 characters.';
  if (!/^\S+@\S+\.\S+$/.test(v.email)) e.email = 'Enter a valid email address.';
  if (!/^03\d{9}$/.test(v.phone)) e.phone = 'Phone must look like 03XXXXXXXXX (dummy number).';
  if (!v.doctorId) e.doctorId = 'Please select a doctor.';
  if (!v.date) e.date = 'Please choose a date.'; else if (v.date < today()) e.date = 'Date cannot be in the past.';
  if (!v.time) e.time = 'Please choose a time slot.';
  if (v.reason.trim().length < 5) e.reason = 'Describe the reason (min 5 characters).';
  return e;
}
export default function AppointmentForm({ doctors, initialDoctorId, onBooked }) {
  const { book, isTaken } = useAppointments();
  const firstRef = useRef(null);
  const [v, setV] = useState({ patient: '', email: '', phone: '', doctorId: initialDoctorId || '', date: '', time: '', reason: '' });
  const [errors, setErrors] = useState({});
  useEffect(() => { firstRef.current?.focus(); }, []);
  const doctor = doctors.find((d) => String(d.id) === String(v.doctorId));
  const change = (k) => (e) => setV((p) => ({ ...p, [k]: e.target.value, ...(k === 'doctorId' || k === 'date' ? { time: '' } : {}) }));
  const submit = (e) => {
    e.preventDefault();
    const err = validate(v);
    setErrors(err);
    if (Object.keys(err).length) return;
    book({ patient: v.patient.trim(), email: v.email, phone: v.phone, doctorId: doctor.id, doctorName: doctor.name, specialty: doctor.specialty, date: v.date, time: v.time, reason: v.reason.trim() });
    onBooked();
  };
  const field = (k, label, props = {}) => (
    <Form.Group className="mb-3" controlId={k}>
      <Form.Label>{label}</Form.Label>
      <Form.Control value={v[k]} onChange={change(k)} isInvalid={!!errors[k]} {...props} />
      <Form.Control.Feedback type="invalid">{errors[k]}</Form.Control.Feedback>
    </Form.Group>
  );
  return (
    <Form onSubmit={submit} noValidate>
      <Form.Group className="mb-3" controlId="patient">
        <Form.Label>Full name</Form.Label>
        <Form.Control ref={firstRef} value={v.patient} onChange={change('patient')} isInvalid={!!errors.patient} />
        <Form.Control.Feedback type="invalid">{errors.patient}</Form.Control.Feedback>
      </Form.Group>
      {field('email', 'Email', { type: 'email' })}
      {field('phone', 'Phone (dummy)', { type: 'tel', placeholder: '03001234567' })}
      <Form.Group className="mb-3" controlId="doctorId">
        <Form.Label>Doctor</Form.Label>
        <Form.Select value={v.doctorId} onChange={change('doctorId')} isInvalid={!!errors.doctorId}>
          <option value="">Select doctor</option>
          {doctors.map((d) => <option key={d.id} value={d.id}>{d.name} - {d.specialty}</option>)}
        </Form.Select>
        <Form.Control.Feedback type="invalid">{errors.doctorId}</Form.Control.Feedback>
      </Form.Group>
      {field('date', 'Date', { type: 'date', min: today() })}
      <Form.Group className="mb-3" controlId="time">
        <Form.Label>Time slot</Form.Label>
        <Form.Select value={v.time} onChange={change('time')} isInvalid={!!errors.time} disabled={!doctor || !v.date}>
          <option value="">{doctor && v.date ? 'Select slot' : 'Choose doctor and date first'}</option>
          {doctor && v.date && doctor.slots.map((s) => {
            const taken = isTaken(doctor.id, v.date, s);
            return <option key={s} value={s} disabled={taken}>{s}{taken ? ' (booked)' : ''}</option>;
          })}
        </Form.Select>
        <Form.Control.Feedback type="invalid">{errors.time}</Form.Control.Feedback>
      </Form.Group>
      {field('reason', 'Reason for visit', { as: 'textarea', rows: 3 })}
      <Button type="submit" size="lg">Confirm appointment</Button>
    </Form>
  );
}
