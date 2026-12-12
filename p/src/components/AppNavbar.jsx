import { Navbar, Nav, Container, Badge } from 'react-bootstrap';
import { NavLink } from 'react-router-dom';
import { useAppointments } from '../context/AppointmentContext.jsx';
export default function AppNavbar() {
  const { appointments } = useAppointments();
  return (
    <Navbar bg="primary" data-bs-theme="dark" expand="md" sticky="top">
      <Container>
        <Navbar.Brand as={NavLink} to="/">ClinicCare</Navbar.Brand>
        <Navbar.Toggle aria-controls="nav" />
        <Navbar.Collapse id="nav">
          <Nav className="ms-auto">
            <Nav.Link as={NavLink} to="/" end>Home</Nav.Link>
            <Nav.Link as={NavLink} to="/doctors">Doctors</Nav.Link>
            <Nav.Link as={NavLink} to="/book">Book</Nav.Link>
            <Nav.Link as={NavLink} to="/appointments">My Appointments <Badge bg="light" text="dark">{appointments.length}</Badge></Nav.Link>
            <Nav.Link as={NavLink} to="/about">About</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
