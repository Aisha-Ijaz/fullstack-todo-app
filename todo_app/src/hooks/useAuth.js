// src/hooks/useAuth.js
// This hook now uses the AuthContext instead of implementing auth logic directly
import { useAuth as useAuthContext } from '@/src/context/AuthContext';

// Re-export the useAuth hook from the context
export const useAuth = useAuthContext;

