import { useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { useAdmin } from '../../hooks/useAdmin';

const AdminLogout = () => {
  const { adminLogout } = useAdmin();

  useEffect(() => {
    adminLogout();
  }, [adminLogout]);

  return <Navigate to="/admin/login" replace />;
};

export default AdminLogout;
