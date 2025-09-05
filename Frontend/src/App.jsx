import React from 'react'
import AdminDashboard from './components/AdminDashboard'
import EmpDashboard from './components/EmpDashboard'
import Login from './components/Login'
import TeamLeadDashboard from './components/TeamLeadDashboard'
import { Routes , Route} from 'react-router-dom'
import ProtectedRoute from './components/ProtectedRoute'
import LoginProtect from './components/LoginProtect'



const App = () => {
  return (
    <>
      <Routes>
        {/* Public Route */}
        <Route path="/" element={
          <LoginProtect>
          <Login />
          </LoginProtect>
          
          } />

        {/* Protected Routes */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute role="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/teamlead"
          element={
            <ProtectedRoute role="teamlead">
              <TeamLeadDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/employee"
          element={
            <ProtectedRoute role="employee">
              <EmpDashboard />
            </ProtectedRoute>
          }
        />
      </Routes>
    </>
  );
};

export default App;
