import { Card, Button, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import DoctorAvatar from './DoctorAvatar.jsx';
export default function DoctorCard({ doctor }) {
  return (
    <Card className="h-100 shadow-sm card-doc">
      <Card.Body className="d-flex flex-column">
        <div className="d-flex gap-3 align-items-center mb-2">
          <DoctorAvatar name={doctor.name} />
          <div><Card.Title as="h2" className="h5 mb-0">{doctor.name}</Card.Title><Badge bg="info">{doctor.specialty}</Badge></div>
        </div>
        <Card.Text className="flex-grow-1">{doctor.bio}</Card.Text>
        <small className="text-muted mb-2">{doctor.experience} years experience | Rs. {doctor.fee}</small>
        <div className="d-flex gap-2">
          <Button as={Link} to={'/doctors/' + doctor.id} variant="outline-primary" size="sm">Profile</Button>
          <Button as={Link} to={'/book/' + doctor.id} size="sm">Book</Button>
        </div>
      </Card.Body>
    </Card>
  );
}
