import { BrowserRouter, Routes, Route, Outlet, Link } from 'react-router-dom';

// Dashboard component with nested routes
function Dashboard() {
  return (
    <div>
      <h1>Dashboard</h1>
      <ul>
        <li><Link to="/dashboard/profile">Profile</Link></li>
        <li><Link to="/dashboard/settings">Settings</Link></li>
      </ul>
      <Outlet /> {/* Render child routes here */}
    </div>
  );
}

// Profile component
function Profile() {
  return <h2>Profile Page</h2>;
}

// Settings component
function Settings() {
  return <h2>Settings Page</h2>;
}

// App component with routing
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/dashboard" element={<Dashboard />}>
          <Route path="profile" element={<Profile />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}