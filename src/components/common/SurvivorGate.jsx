import { Navigate, useLocation } from 'react-router-dom';
import { hasAccount, hasSession } from '../../utils/pinAuth';

// Route guard for the survivor experience.
//
// - First-time visitor (no account on this device): browse freely and
//   register a private access code when ready.
// - Returning visitor (account exists, no active session): the homepage
//   shows the discreet calendar; deep links go to PIN entry.
// - Active session: full access.
//
// This is a frontend usability layer — backend auth must enforce access.
export default function SurvivorGate({ children }) {
  const location = useLocation();
  const registered = hasAccount();
  const session = hasSession();

  if (registered && !session) {
    if (location.pathname === '/') {
      return <Navigate to="/calendar" replace />;
    }
    const next = encodeURIComponent(location.pathname + location.search);
    return <Navigate to={`/enter?next=${next}`} replace />;
  }
  return children;
}
