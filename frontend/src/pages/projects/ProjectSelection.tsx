
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

type Project = 'Gramunnti' | '4M';

function ProjectSelection() {
  const navigate = useNavigate();

  const [selectedProject, setSelectedProject] = useState<Project | null>(
    () => localStorage.getItem('selectedProject') as Project | null
  );

  const [message, setMessage] = useState('');

  const handleEnroll = (project: Project) => {
    if (selectedProject) {
      setMessage('You are already enrolled in a project.');
      return;
    }

    localStorage.setItem('selectedProject', project);
    setSelectedProject(project);
    setMessage(`Successfully enrolled in ${project} project!`);

    navigate('/project-dashboard');
  };

  return (
    <div className="container py-5">

      {/* Header */}
      <div className="text-center mb-5">
        <h2 className="fw-bold">
          Welcome to G Mark Software Pvt. Ltd.
        </h2>

        <p className="text-muted fs-5">
          Select your project and start working.
        </p>
      </div>

      {/* Enrollment Message */}
      {selectedProject ? (
        <div className="alert alert-success text-center mb-4">
          <h4>Project Enrollment Successful!</h4>

          <p>
            You are enrolled in <strong>{selectedProject}</strong> project.
          </p>

          <button
            className="btn btn-primary mt-2"
            onClick={() => navigate('/project-dashboard')}
          >
            Go to Project Dashboard
          </button>
        </div>
      ) : (
        <div className="alert alert-info text-center mb-4">
          Please select only one project for your enrollment.
        </div>
      )}

      {message && !selectedProject && (
        <div className="alert alert-warning">{message}</div>
      )}

      {/* Project Cards */}
      <div className="row justify-content-center g-4">

        {/* Gramunnti Project */}
        <div className="col-md-5">
          <div
            className="card shadow-lg border-0 h-100 overflow-hidden"
            style={{
              borderRadius: '18px',
              transition: '0.3s'
            }}
          >

            <img
  src="/images/gramunnti.jpg"
  alt="Gramunnti Project"
  style={{
    width: '100%',
    height: '280px',
    objectFit: 'contain',
    backgroundColor: '#f8f9fa',
    padding: '10px'
  }}
/>

            <div className="card-body text-center p-4">

              <h3 className="fw-bold text-success">
                Gramunnti
              </h3>

              <p className="text-muted">
                Rural Development Project
              </p>

              <p>
                Work on the Gramunnti project and contribute
                to rural development and growth.
              </p>

              <button
                className={`btn w-100 ${
                  selectedProject === 'Gramunnti'
                    ? 'btn-success'
                    : 'btn-primary'
                }`}
                disabled={selectedProject !== null}
                onClick={() => handleEnroll('Gramunnti')}
              >
                {selectedProject === 'Gramunnti'
                  ? 'Enrolled'
                  : selectedProject
                    ? 'Not Available'
                    : 'Enroll Now'}
              </button>

            </div>
          </div>
        </div>

        {/* 4M Project */}
        <div className="col-md-5">
          <div
            className="card shadow-lg border-0 h-100 overflow-hidden"
            style={{
              borderRadius: '18px',
              transition: '0.3s'
            }}
          >

            <img
              src="/images/4m.png"
              alt="4M Project - Man Machine Method Management"
              style={{
                width: '100%',
                height: '260px',
                objectFit: 'cover'
              }}
            />

            <div className="card-body text-center p-4">

              <h3 className="fw-bold text-primary">
                4M Project
              </h3>

              <p className="text-muted">
                Man • Machine • Method • Management
              </p>

              <p>
                A complete framework focused on people,
                machines, effective methods and management.
              </p>

              <button
                className={`btn w-100 ${
                  selectedProject === '4M'
                    ? 'btn-success'
                    : 'btn-primary'
                }`}
                disabled={selectedProject !== null}
                onClick={() => handleEnroll('4M')}
              >
                {selectedProject === '4M'
                  ? 'Enrolled'
                  : selectedProject
                    ? 'Not Available'
                    : 'Enroll Now'}
              </button>

            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default ProjectSelection;
