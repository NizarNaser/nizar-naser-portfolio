import React from 'react'
import { useAuth } from '../../context/AuthContext';
import AdminLogin from './AdminLogin';
import AdminDashboard from './AdminDashboard';

const AdminPanel = () => {
  const { isAuthed } = useAuth();
  return (
    <div className="max-w-screen-xl mx-auto px-4" dir="rtl">
      {isAuthed ? <AdminDashboard /> : <AdminLogin />}
    </div>
  );
};

export default AdminPanel
