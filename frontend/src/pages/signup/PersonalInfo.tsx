
import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import type { SignupData } from './Signup';

interface PersonalInfoProps {
  data: SignupData;
  updateData: (data: Partial<SignupData>) => void;
  onNext: () => void;
}

function PersonalInfo({ data, updateData, onNext }: PersonalInfoProps) {
  const [error, setError] = useState('');

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    updateData({
      [e.target.name]: e.target.value,
    } as Partial<SignupData>);
  };

  const handleNext = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');

    if (
      !data.fullName.trim() ||
      !data.email.trim() ||
      !data.mobile.trim() ||
      !data.dateOfBirth ||
      !data.gender ||
      !data.password.trim() ||
      !data.confirmPassword.trim()
    ) {
      setError('Please fill in all required fields.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      setError('Please enter a valid email address.');
      return;
    }

    if (!/^[0-9]{10}$/.test(data.mobile)) {
      setError('Mobile number must contain exactly 10 digits.');
      return;
    }

    if (data.password.length < 8) {
      setError('Password must be at least 8 characters long.');
      return;
    }

    if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).+$/.test(data.password)) {
      setError('Password must contain uppercase, lowercase, number and special character.');
      return;
    }

    if (data.password !== data.confirmPassword) {
      setError('Password and Confirm Password do not match.');
      return;
    }

    onNext();
  };

  return (
    <div>
      <h4>Step 1: Personal Information</h4>

      <form onSubmit={handleNext}>
        <div className="mb-3">
          <label className="form-label">Full Name *</label>
          <input
            type="text"
            name="fullName"
            className="form-control"
            placeholder="Enter your full name"
            value={data.fullName}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Email Address *</label>
          <input
            type="email"
            name="email"
            className="form-control"
            placeholder="Enter email address"
            value={data.email}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Mobile Number *</label>
          <input
            type="tel"
            name="mobile"
            className="form-control"
            placeholder="Enter mobile number"
            value={data.mobile}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Date of Birth *</label>
          <input
            type="date"
            name="dateOfBirth"
            className="form-control"
            value={data.dateOfBirth}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Gender *</label>
          <select
            name="gender"
            className="form-select"
            value={data.gender}
            onChange={handleChange}
          >
            <option value="">Select Gender</option>
            <option value="MALE">Male</option>
            <option value="FEMALE">Female</option>
            <option value="OTHER">Other</option>
          </select>
        </div>

        <div className="mb-3">
          <label className="form-label">Short Bio / Description</label>
          <textarea
            name="bio"
            className="form-control"
            rows={4}
            maxLength={250}
            placeholder="Write something about yourself..."
            value={data.bio}
            onChange={handleChange}
          />
          <small className="text-muted">
            {data.bio.length}/250 characters
          </small>
        </div>

        <div className="mb-3">
          <label className="form-label">Password *</label>
          <input
            type="password"
            name="password"
            className="form-control"
            placeholder="Create password"
            value={data.password}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Confirm Password *</label>
          <input
            type="password"
            name="confirmPassword"
            className="form-control"
            placeholder="Confirm password"
            value={data.confirmPassword}
            onChange={handleChange}
          />
        </div>

        {error && (
          <div className="alert alert-danger">{error}</div>
        )}

        <button type="submit" className="btn btn-primary">
          Next
        </button>
      </form>
    </div>
  );
}

export default PersonalInfo;
