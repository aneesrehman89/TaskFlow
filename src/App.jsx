import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import ProtectedRoute from './components/ProtectedRoute';
import Profile from "./pages/Profile";

const queryClient = new QueryClient();

// define structural layout 
export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />}></Route>
          <Route path="/Register" element={<Register />}></Route>
          <Route path="/" element={
            <ProtectedRoute>
              <Dashboard></Dashboard>
            </ProtectedRoute>
          }></Route>
          <Route path="/profile" element={
            <ProtectedRoute>
              <Profile></Profile>
            </ProtectedRoute>
          }></Route>
          <Route path="*" element={<Navigate to="/" replace></Navigate>}></Route>
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  )
}
