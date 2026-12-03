
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import axios from 'axios';

import PersonalInfo from './PersonalInfo';
import AddressInfo from './AddressInfo';
import DocumentUpload from './DocumentUpload';
import ReviewSignup from './ReviewSignup';
import OtpVerification from './OtpVerification';

import {
  UserRound,
  MapPin,
  FileText,
  ClipboardCheck,
  ShieldCheck
} from 'lucide-react';

import './Signup.css';

export interface SignupData {
  fullName: string;
  employeeId: string;
  email: string;
  mobile: string;
  dateOfBirth: string;
  gender: string;
  bio: string;
  password: string;
  confirmPassword: string;
  addressLine: string;
  city: string;
  state: string;
  pincode: string;
  country: string;
  photo: File | null;
  aadhaar: File | null;
  pan: File | null;
  resume: File | null;
}

const initialData: SignupData = {
  fullName: '',
  employeeId: '',
  email: '',
  mobile: '',
  dateOfBirth: '',
  gender: '',
  bio: '',
  password: '',
  confirmPassword: '',
  addressLine: '',
  city: '',
  state: '',
  pincode: '',
  country: 'India',
  photo: null,
  aadhaar: null,
  pan: null,
  resume: null,
};

const steps = [
  { number: 1, title: 'Personal', icon: UserRound },
  { number: 2, title: 'Address', icon: MapPin },
  { number: 3, title: 'Documents', icon: FileText },
  { number: 4, title: 'Review', icon: ClipboardCheck },
];

function Signup() {
  const navigate = useNavigate();

  const [currentStep, setCurrentStep] = useState(1);
  const [signupData, setSignupData] =
    useState<SignupData>(initialData);

  const [registeredUserId, setRegisteredUserId] = useState('');
  const [showOtpVerification, setShowOtpVerification] = useState(false);

  const updateSignupData = (data: Partial<SignupData>) => {
    setSignupData(previous => ({
      ...previous,
      ...data,
    }));
  };

  const handleSubmit = async () => {
    try {
      const response = await axios.post('/api/signup', {
        fullName: signupData.fullName,
        email: signupData.email,
        mobile: signupData.mobile,
        dateOfBirth: signupData.dateOfBirth,
        gender: signupData.gender,
        password: signupData.password,
      });

      console.log('Signup Response:', response.data);

      const userId = response.data.data.id;

      setRegisteredUserId(userId);

      const otpResponse = await axios.post(
        `/api/otp/send/${userId}`
      );

      console.log('OTP Response:', otpResponse.data);

      alert(
        otpResponse.data.message ||
        'Signup successful! OTP sent to your email.'
      );

      setShowOtpVerification(true);

    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.log('API Error:', error.response?.data);

        const message = error.response?.data?.message;

        alert(
          Array.isArray(message)
            ? message.join(', ')
            : message || 'Something went wrong!'
        );
      } else {
        console.error(error);
        alert('Something went wrong!');
      }
    }
  };

  if (showOtpVerification) {
    return (
      <OtpVerification
        userId={registeredUserId}
        onVerified={() => {
          setShowOtpVerification(false);
          navigate('/login');
        }}
      />
    );
  }

  return (
    <div className="signup-page">

      <div className="signup-container">

        {/* Header */}

        <div className="signup-header">

          <div className="signup-brand">
            <img
              src="/images/gmark-logo.jpg"
              alt="G Mark Software Logo"
            />
          </div>

          <div className="signup-heading">
            <span className="signup-tag">
              EMPLOYEE MANAGEMENT PORTAL
            </span>

            <h1>Employee Registration</h1>

            <p>
              Join G Mark Software and create your employee account.
            </p>
          </div>

        </div>

        {/* Registration Card */}

        <div className="signup-card">

          <div className="signup-card-heading">
            <div>
              <h2>Create Your Account</h2>
              <p>Complete all four steps to register successfully.</p>
            </div>

            <div className="signup-secure">
              <ShieldCheck size={19} />
              <span>Secure Registration</span>
            </div>
          </div>

          {/* Step Progress */}

          <div className="signup-steps">

            {steps.map((step, index) => {
              const StepIcon = step.icon;

              return (
                <div
                  className={`signup-step ${
                    currentStep >= step.number ? 'active' : ''
                  } ${
                    currentStep === step.number ? 'current' : ''
                  }`}
                  key={step.number}
                >

                  <div className="signup-step-icon">
                    {currentStep > step.number ? (
                      '✓'
                    ) : (
                      <StepIcon size={20} />
                    )}
                  </div>

                  <span>{step.title}</span>

                  {index !== steps.length - 1 && (
                    <div
                      className={`signup-step-line ${
                        currentStep > step.number ? 'completed' : ''
                      }`}
                    />
                  )}

                </div>
              );
            })}

          </div>

          {/* Progress Bar */}

          <div className="signup-progress">
            <div
              className="signup-progress-bar"
              style={{
                width: `${(currentStep / 4) * 100}%`
              }}
            />
          </div>

          <div className="signup-step-info">
            <span>
              Step {currentStep} of 4
            </span>

            <span>
              {Math.round((currentStep / 4) * 100)}% Completed
            </span>
          </div>

          {/* Step Content */}

          <div className="signup-form-content">

            {currentStep === 1 && (
              <PersonalInfo
                data={signupData}
                updateData={updateSignupData}
                onNext={() => setCurrentStep(2)}
              />
            )}

            {currentStep === 2 && (
              <AddressInfo
                data={signupData}
                updateData={updateSignupData}
                onNext={() => setCurrentStep(3)}
              />
            )}

            {currentStep === 3 && (
              <DocumentUpload
                data={signupData}
                updateData={updateSignupData}
                onNext={() => setCurrentStep(4)}
              />
            )}

            {currentStep === 4 && (
              <ReviewSignup
                data={signupData}
                onBack={() => setCurrentStep(3)}
                onSubmit={handleSubmit}
              />
            )}

          </div>

          {/* Previous Button */}

          {currentStep < 4 && (
            <div className="signup-navigation">

              <button
                type="button"
                className="signup-previous-btn"
                disabled={currentStep === 1}
                onClick={() => setCurrentStep(currentStep - 1)}
              >
                ← Previous
              </button>

            </div>
          )}

        </div>

        {/* Footer */}

        <div className="signup-footer">
          <ShieldCheck size={16} />

          <span>
            Your information is protected and securely processed.
          </span>

          <p>
            © 2026 G Mark Software Pvt. Ltd. All Rights Reserved.
          </p>
        </div>

      </div>

    </div>
  );
}

export default Signup;
