
import { useEffect, useState } from 'react';
import axios from 'axios';

interface OtpVerificationProps {
  userId: string;
  onVerified: () => void;
}

function OtpVerification({
  userId,
  onVerified,
}: OtpVerificationProps) {

  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [secondsRemaining, setSecondsRemaining] = useState(60);

  // 60 Seconds Countdown Timer
  useEffect(() => {
    if (secondsRemaining <= 0) {
      return;
    }

    const timer = setInterval(() => {
      setSecondsRemaining(previous => previous - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [secondsRemaining]);

  // Verify OTP
  const handleVerify = async () => {
    if (otp.length !== 6) {
      alert('Please enter a valid 6-digit OTP.');
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        `/api/otp/verify/${userId}`,
        { otp }
      );

      alert(response.data.message || 'Email verified successfully!');

      onVerified();

    } catch (error) {
      if (axios.isAxiosError(error)) {
        const message = error.response?.data?.message;

        alert(
          Array.isArray(message)
            ? message.join(', ')
            : message || 'OTP verification failed!'
        );
      } else {
        alert('Something went wrong!');
      }
    } finally {
      setLoading(false);
    }
  };

  // Resend OTP
  const handleResendOtp = async () => {
    try {
      setResending(true);

      const response = await axios.post(
        `/api/otp/resend/${userId}`
      );

      alert(response.data.message || 'New OTP sent successfully!');

      setOtp('');
      setSecondsRemaining(60);

    } catch (error) {
      if (axios.isAxiosError(error)) {
        const message = error.response?.data?.message;

        alert(
          Array.isArray(message)
            ? message.join(', ')
            : message || 'Unable to resend OTP!'
        );
      } else {
        alert('Something went wrong!');
      }
    } finally {
      setResending(false);
    }
  };

  return (
    <div className="container mt-5">
      <div
        className="card shadow p-4 mx-auto"
        style={{ maxWidth: '450px' }}
      >
        <h3 className="text-center mb-3">
          Email Verification
        </h3>

        <p className="text-center text-muted">
          Enter the 6-digit OTP sent to your registered email.
        </p>

        <input
          type="text"
          className="form-control text-center mb-3"
          placeholder="Enter 6-digit OTP"
          value={otp}
          maxLength={6}
          onChange={(e) =>
            setOtp(e.target.value.replace(/\D/g, ''))
          }
        />

        <button
          className="btn btn-primary w-100"
          onClick={handleVerify}
          disabled={loading || otp.length !== 6}
        >
          {loading ? 'Verifying...' : 'Verify OTP'}
        </button>

        <div className="text-center mt-4">

          {secondsRemaining > 0 ? (
            <p className="text-muted">
              Resend OTP available in{' '}
              <strong>
                00:{String(secondsRemaining).padStart(2, '0')}
              </strong>
            </p>
          ) : (
            <p className="text-success">
              You can resend OTP now!
            </p>
          )}

          <button
            className="btn btn-outline-primary"
            onClick={handleResendOtp}
            disabled={secondsRemaining > 0 || resending}
          >
            {resending ? 'Sending OTP...' : 'Resend OTP'}
          </button>

        </div>
      </div>
    </div>
  );
}

export default OtpVerification;
