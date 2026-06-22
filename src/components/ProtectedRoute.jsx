import { Navigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";

export default function ProtectedRoute({children}) {
     const token = useAuthStore((state)=> state.accessToken);     
     return token ? children : <Navigate to="/login" replace></Navigate>
}