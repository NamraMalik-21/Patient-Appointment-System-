import { createContext, useContext, useEffect, useState } from 'react';
const Ctx = createContext(null);
const KEY = 'cliniccare_appointments';
function load() { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } }
export function AppointmentProvider({ children }) {
  const [appointments, setAppointments] = useState(load);
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(appointments)); } catch { /* ignore */ } }, [appointments]);
  const book = (appt) => setAppointments((a) => [...a, { ...appt, id: Date.now() }]);
  const cancel = (id) => setAppointments((a) => a.filter((x) => x.id !== id));
  const isTaken = (doctorId, date, time) => appointments.some((x) => x.doctorId === doctorId && x.date === date && x.time === time);
  return <Ctx.Provider value={{ appointments, book, cancel, isTaken }}>{children}</Ctx.Provider>;
}
export const useAppointments = () => useContext(Ctx);
