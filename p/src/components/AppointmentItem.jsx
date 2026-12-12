import { ListGroup, Button } from 'react-bootstrap';
export default function AppointmentItem({ appt, onCancel }) {
  return (
    <ListGroup.Item className="d-flex justify-content-between align-items-center flex-wrap gap-2">
      <div>
        <strong>{appt.doctorName}</strong> <span className="text-muted">({appt.specialty})</span><br />
        <small>{appt.date} at {appt.time} | Patient: {appt.patient}</small><br />
        <small className="text-muted">Reason: {appt.reason}</small>
      </div>
      <Button variant="outline-danger" size="sm" onClick={() => onCancel(appt.id)} aria-label={'Cancel appointment with ' + appt.doctorName}>Cancel</Button>
    </ListGroup.Item>
  );
}
