
import { useEffect, useRef, useState } from 'react';
import type { ChangeEvent, CSSProperties } from 'react';
import type { SignupData } from './Signup';

type DocumentFieldName = 'photo' | 'aadhaar' | 'pan' | 'resume';

interface DocumentUploadProps {
  data: SignupData;
  updateData: (data: Partial<SignupData>) => void;
  onNext: () => void;
}

interface DocumentFieldProps {
  label: string;
  name: DocumentFieldName;
  file: File | null;
  accept: string;
  hint: string;
  onFileSelect: (name: DocumentFieldName, file: File) => boolean;
  onRemove: (name: DocumentFieldName) => void;
}

function DocumentField({
  label,
  name,
  file,
  accept,
  hint,
  onFileSelect,
  onRemove,
}: DocumentFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);

  useEffect(() => {
    if (!file || !file.type.startsWith('image/')) {
      setPreview(null);
      return;
    }

    const url = URL.createObjectURL(file);
    setPreview(url);

    return () => URL.revokeObjectURL(url);
  }, [file]);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];

    if (!selectedFile) return;

    const accepted = onFileSelect(name, selectedFile);

    if (!accepted) {
      e.target.value = '';
    }
  };

  const handleRemove = () => {
    onRemove(name);

    if (inputRef.current) {
      inputRef.current.value = '';
    }
  };

  return (
    <div className="card shadow-sm mb-4">
      <div className="card-body">
        <h5 className="card-title">{label}</h5>

        <p className="text-muted small">{hint}</p>

        <input
          ref={inputRef}
          type="file"
          name={name}
          accept={accept}
          className="form-control"
          onChange={handleChange}
        />

        {file && (
          <div className="mt-3">
            {preview ? (
              <img
                src={preview}
                alt={`${label} Preview`}
                style={{
                  width: '180px',
                  height: '160px',
                  objectFit: 'contain',
                  border: '1px solid #ddd',
                  borderRadius: '8px',
                  padding: '5px',
                  background: '#f8f9fa',
                } as CSSProperties}
              />
            ) : (
              <div className="d-flex align-items-center gap-2 p-3 bg-light rounded">
                <span className="fs-2">📄</span>
                <span className="text-muted">
                  Document selected
                </span>
              </div>
            )}

            <div className="mt-3">
              <p className="mb-1">
                <strong>File Name:</strong> {file.name}
              </p>

              <p className="mb-2">
                <strong>File Size:</strong>{' '}
                {(file.size / 1024 / 1024).toFixed(2)} MB
              </p>

              <button
                type="button"
                className="btn btn-outline-primary btn-sm me-2"
                onClick={() => inputRef.current?.click()}
              >
                Change File
              </button>

              <button
                type="button"
                className="btn btn-outline-danger btn-sm"
                onClick={handleRemove}
              >
                Remove
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function DocumentUpload({
  data,
  updateData,
  onNext,
}: DocumentUploadProps) {
  const [error, setError] = useState('');

  const handleFileSelect = (
    name: DocumentFieldName,
    file: File
  ): boolean => {
    const allowedTypes: Record<DocumentFieldName, string[]> = {
      photo: ['image/jpeg', 'image/png'],
      aadhaar: ['image/jpeg', 'image/png', 'application/pdf'],
      pan: ['image/jpeg', 'image/png', 'application/pdf'],
      resume: ['application/pdf'],
    };

    if (!allowedTypes[name].includes(file.type)) {
      setError(`Invalid file format for ${name}. Please select an allowed format.`);
      return false;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError('File size must be less than or equal to 5 MB.');
      return false;
    }

    setError('');
    updateData({ [name]: file } as Partial<SignupData>);

    return true;
  };

  const handleRemove = (name: DocumentFieldName) => {
    updateData({ [name]: null } as Partial<SignupData>);
    setError('');
  };

  const handleSubmit = () => {
    setError('');

    if (!data.photo || !data.aadhaar || !data.pan || !data.resume) {
      setError('Please upload all required documents.');
      return;
    }

    onNext();
  };

  return (
    <div>
      <h4>Step 3: Document Upload</h4>

      <p className="text-muted">
        Upload all required documents. Maximum file size: 5 MB per document.
      </p>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit();
        }}
      >
        <DocumentField
          label="Profile Photo *"
          name="photo"
          file={data.photo}
          accept=".jpg,.jpeg,.png,image/jpeg,image/png"
          hint="Allowed formats: JPG, JPEG, PNG | Maximum size: 5 MB"
          onFileSelect={handleFileSelect}
          onRemove={handleRemove}
        />

        <DocumentField
          label="Aadhaar Card *"
          name="aadhaar"
          file={data.aadhaar}
          accept=".jpg,.jpeg,.png,.pdf,image/jpeg,image/png,application/pdf"
          hint="Allowed formats: JPG, JPEG, PNG, PDF | Maximum size: 5 MB"
          onFileSelect={handleFileSelect}
          onRemove={handleRemove}
        />

        <DocumentField
          label="PAN Card *"
          name="pan"
          file={data.pan}
          accept=".jpg,.jpeg,.png,.pdf,image/jpeg,image/png,application/pdf"
          hint="Allowed formats: JPG, JPEG, PNG, PDF | Maximum size: 5 MB"
          onFileSelect={handleFileSelect}
          onRemove={handleRemove}
        />

        <DocumentField
          label="Resume *"
          name="resume"
          file={data.resume}
          accept=".pdf,application/pdf"
          hint="Allowed format: PDF | Maximum size: 5 MB"
          onFileSelect={handleFileSelect}
          onRemove={handleRemove}
        />

        {error && (
          <div className="alert alert-danger">
            {error}
          </div>
        )}

        <button type="submit" className="btn btn-primary">
          Complete Signup
        </button>
      </form>
    </div>
  );
}

export default DocumentUpload;
