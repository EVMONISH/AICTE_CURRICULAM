import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import CurriculumList from './pages/CurriculumList';
import CreateCurriculum from './pages/CreateCurriculum';
import EditCurriculum from './pages/EditCurriculum';
import ViewCurriculum from './pages/ViewCurriculum';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';

import { AuthProvider } from './context/AuthContext';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/curricula" element={<CurriculumList />} />
              <Route path="/curriculum/:id" element={<ViewCurriculum />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/create-curriculum" element={<CreateCurriculum />} />
              <Route path="/edit-curriculum/:id" element={<EditCurriculum />} />

              {/* Admin Routes */}
              <Route path="/admin/login" element={<AdminLogin />} />
              <Route path="/admin/dashboard" element={<AdminDashboard />} />
            </Routes>
          </main>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
