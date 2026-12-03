
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email.trim() || !password) {
      alert('Please enter Email and Password!');
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post('/api/login', {
        email,
        password,
      });

      console.log('Login Response:', response.data);

      const token =
        response.data.access_token ||
        response.data.token ||
        response.data.data?.access_token;

      if (token) {
        localStorage.setItem('accessToken', token);
      }

      localStorage.setItem('employeeEmail', email);

      alert(response.data.message || 'Login Successful!');

      navigate('/projects');

    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.log('Login API Error:', error.response?.data);

        const message = error.response?.data?.message;

        alert(
          Array.isArray(message)
            ? message.join(', ')
            : message || 'Invalid Email or Password!'
        );
      } else {
        console.error(error);
        alert('Something went wrong!');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container min-vh-100 d-flex align-items-center justify-content-center py-5">

      <div
        className="card shadow-lg border-0 rounded-4 p-4 p-md-5 w-100"
        style={{ maxWidth: '660px' }}
      >

        {/* Company Logo */}

        <div className="text-center mb-4">
          <img
            src="/images/gmark-logo.jpg"
            alt="G Mark Software Logo"
            style={{
              width: '220px',
              height: '75px',
              objectFit: 'contain'
            }}
          />

          <div className="mt-3">
            <span className="badge bg-primary-subtle text-primary px-3 py-2">
              EMPLOYEE PORTAL
            </span>
          </div>

          <h2 className="fw-bold mt-3">
            Welcome Back!
          </h2>

          <p className="text-muted">
            Login to access your employee account.
          </p>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleLogin();
          }}
        >

          {/* Email */}

          <div className="mb-4">
            <label className="form-label fw-semibold">
              Email Address *
            </label>

            <input
              type="email"
              className="form-control form-control-lg"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="username"
              required
            />
          </div>

          {/* Password */}

          <div className="mb-4">
            <label className="form-label fw-semibold">
              Password *
            </label>

            <div className="input-group">
              <input
                type={showPassword ? 'text' : 'password'}
                className="form-control form-control-lg"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
              />

              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>

          {/* Login Button */}

          <button
            type="submit"
            className="btn btn-primary btn-lg w-100 fw-semibold"
            disabled={loading}
          >
            {loading ? 'Logging in...' : 'Login to Account →'}
          </button>

        </form>

        {/* Signup Link */}

        <div className="text-center mt-4">
          <span className="text-muted">
            Don't have an account?
          </span>

          <Link
            to="/signup"
            className="d-block fw-semibold text-primary mt-2 text-decoration-none"
          >
            Create Employee Account
          </Link>
        </div>

        {/* Security Information */}

        <div className="alert alert-success text-center mt-4 mb-0">
          <small>
            🔒 Your account is protected with secure authentication.
          </small>
        </div>

      </div>

    </div>
  );
}

export default Login;
