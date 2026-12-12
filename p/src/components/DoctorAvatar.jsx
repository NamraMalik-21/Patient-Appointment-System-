export default function DoctorAvatar({ name }) {
  const initials = name.replace('Dr. ', '').split(' ').map((w) => w[0]).join('');
  return <div className="avatar" aria-hidden="true">{initials}</div>;
}
