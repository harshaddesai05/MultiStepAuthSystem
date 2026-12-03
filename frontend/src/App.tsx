
import ProjectDashboard from './pages/dashboard/ProjectDashboard';
import { Routes, Route } from 'react-router-dom';
import Signup from './pages/signup/Signup';
import Login from './pages/login/Login';
import './App.css';
import ProjectSelection from './pages/projects/ProjectSelection';

import {
  UserRoundCheck,
  ShieldCheck,
  FileCheck,
  LockKeyhole
} from 'lucide-react';

function Home() {
  return (
    <div className="app">
      <nav className="navbar">
        <div className="logo">
          <img
            src="/images/gmark-logo.jpg"
            alt="G Mark Software Logo"
            style={{
              width: '250px',
              height: '70px',
              objectFit: 'contain'
            }}
          />
        </div>

        <a href="/login" className="nav-login">
          Employee Login
        </a>
      </nav>

      <main className="hero">
        <div className="hero-content">
          <span className="tag">EMPLOYEE MANAGEMENT PORTAL</span>

          <h1>
            Welcome to <span>G Mark Software</span>
          </h1>

          <p>
            A secure employee portal for managing your
            account, documents and company access.
          </p>

          <div className="hero-buttons">
            <a href="/signup" className="btn-primary">
              Employee Signup
            </a>

            <a href="/login" className="btn-secondary">
              Employee Login
            </a>
          </div>
        </div>

        {/* New Professional Company Card */}

        <div className="hero-card">

          <div className="company-heading">
            <div className="card-icon">G</div>

            <h2>G MARK SOFTWARE</h2>
            <p>PRIVATE LIMITED</p>
          </div>

          <hr />

          <h3 className="card-title">
            Your Workplace, One Secure Portal.
          </h3>

          <p className="card-description">
            Everything you need to get started with your employee journey.
          </p>

          <div className="card-features">

            <div className="card-feature">
              <UserRoundCheck size={22} />
              <span>Employee Access</span>
            </div>

            <div className="card-feature">
              <ShieldCheck size={22} />
              <span>Secure Verification</span>
            </div>

            <div className="card-feature">
              <FileCheck size={22} />
              <span>Document Management</span>
            </div>

            <div className="card-feature">
              <LockKeyhole size={22} />
              <span>Protected Login</span>
            </div>

          </div>

          <p className="card-footer">
            Welcome to the G Mark Employee Portal
          </p>

        </div>
      </main>

      <footer>
        © 2026 G Mark Software Pvt. Ltd. All Rights Reserved.
      </footer>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/login" element={<Login />} />
      <Route path="/projects" element={<ProjectSelection />} />
      <Route path="/project-dashboard" element={<ProjectDashboard />} />
    </Routes>
  );
}

export default App;
