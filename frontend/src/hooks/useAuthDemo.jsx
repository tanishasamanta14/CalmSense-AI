/**
 * Legacy compatibility bridge for CalmSense AI.
 * Re-exports real Supabase AuthProvider and useAuth under legacy names
 * to guarantee complete backward-compatibility while migrating components.
 */
import { useAuth, AuthProvider } from '../context/AuthContext';

export { useAuth, AuthProvider };
export { useAuth as useAuthDemo, AuthProvider as AuthDemoProvider };
export default useAuth;
