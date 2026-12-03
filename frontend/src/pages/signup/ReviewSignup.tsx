
import type { SignupData } from './Signup';

interface ReviewSignupProps {
  data: SignupData;
  onBack: () => void;
  onSubmit: () => void;
}

function ReviewSignup({ data, onBack, onSubmit }: ReviewSignupProps) {
  return (
    <div>
      <h4 className="mb-4">Step 4: Review Your Information</h4>

      <div className="card mb-4">
        <div className="card-header fw-bold">
          Personal Information
        </div>

        <div className="card-body">
          <p><strong>Full Name:</strong> {data.fullName}</p>

          <p><strong>Email:</strong> {data.email}</p>

          <p><strong>Mobile:</strong> {data.mobile}</p>

          <p><strong>Date of Birth:</strong> {data.dateOfBirth}</p>

          <p><strong>Gender:</strong> {data.gender}</p>
        </div>
      </div>

      <div className="card mb-4">
        <div className="card-header fw-bold">
          Address Information
        </div>

        <div className="card-body">
          <p><strong>Address:</strong> {data.addressLine}</p>

          <p><strong>City:</strong> {data.city}</p>

          <p><strong>State:</strong> {data.state}</p>

          <p><strong>Pincode:</strong> {data.pincode}</p>

          <p><strong>Country:</strong> {data.country}</p>
        </div>
      </div>

      <div className="card mb-4">
        <div className="card-header fw-bold">
          Uploaded Documents
        </div>

        <div className="card-body">
          <p>
            <strong>Profile Photo:</strong>{' '}
            {data.photo?.name || 'Not uploaded'}
          </p>

          <p>
            <strong>Aadhaar Card:</strong>{' '}
            {data.aadhaar?.name || 'Not uploaded'}
          </p>

          <p>
            <strong>PAN Card:</strong>{' '}
            {data.pan?.name || 'Not uploaded'}
          </p>

          <p>
            <strong>Resume:</strong>{' '}
            {data.resume?.name || 'Not uploaded'}
          </p>
        </div>
      </div>

      <div className="alert alert-info">
        Please review your information before submitting.
      </div>

      <div className="d-flex justify-content-between">
        <button
          type="button"
          className="btn btn-secondary"
          onClick={onBack}
        >
          Previous
        </button>

        <button
          type="button"
          className="btn btn-success"
          onClick={onSubmit}
        >
          Submit Registration
        </button>
      </div>
    </div>
  );
}

export default ReviewSignup;
