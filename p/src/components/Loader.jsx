import { Spinner } from 'react-bootstrap';
export default function Loader() {
  return (<div className="text-center py-5" role="status"><Spinner animation="border" /><p className="mt-2">Loading...</p></div>);
}
