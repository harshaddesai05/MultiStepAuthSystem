
import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import type { SignupData } from './Signup';

interface AddressInfoProps {
  data: SignupData;
  updateData: (data: Partial<SignupData>) => void;
  onNext: () => void;
}

function AddressInfo({ data, updateData, onNext }: AddressInfoProps) {
  const [error, setError] = useState('');

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    updateData({
      [e.target.name]: e.target.value,
    });
  };

  const handleNext = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');

    if (
      !data.addressLine.trim() ||
      !data.city.trim() ||
      !data.state.trim() ||
      !data.pincode.trim() ||
      !data.country.trim()
    ) {
      setError('Please fill in all fields.');
      return;
    }

    if (!/^[0-9]{6}$/.test(data.pincode)) {
      setError('Pincode must contain exactly 6 digits.');
      return;
    }

    onNext();
  };

  return (
    <div>
      <h4>Step 2: Address Information</h4>

      <form onSubmit={handleNext}>
        <div className="mb-3">
          <label>Address</label>
          <input
            type="text"
            name="addressLine"
            className="form-control"
            placeholder="Enter your full address"
            value={data.addressLine}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label>City</label>
          <input
            type="text"
            name="city"
            className="form-control"
            placeholder="Enter city"
            value={data.city}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label>State</label>
          <input
            type="text"
            name="state"
            className="form-control"
            placeholder="Enter state"
            value={data.state}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label>Pincode</label>
          <input
            type="text"
            name="pincode"
            className="form-control"
            placeholder="Enter 6 digit pincode"
            value={data.pincode}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label>Country</label>
          <input
            type="text"
            name="country"
            className="form-control"
            value={data.country}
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

export default AddressInfo;
