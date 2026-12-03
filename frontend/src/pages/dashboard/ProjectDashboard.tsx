
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

type Tab =
  | 'overview'
  | 'profile'
  | 'project'
  | 'tasks'
  | 'attendance'
  | 'leave'
  | 'notifications';

type Task = {
  id: number;
  title: string;
  completed: boolean;
};

type Leave = {
  id: number;
  date: string;
  reason: string;
  status: string;
};

function ProjectDashboard() {
  const navigate = useNavigate();

  const employeeEmail = localStorage.getItem('employeeEmail') || 'Not Available';
  const selectedProject = localStorage.getItem('selectedProject') || 'Not Selected';

  const [activeTab, setActiveTab] = useState<Tab>('overview');

  const [tasks, setTasks] = useState<Task[]>(() => {
    return JSON.parse(localStorage.getItem('employeeTasks') || '[]');
  });

  const [newTask, setNewTask] = useState('');

  const [leaves, setLeaves] = useState<Leave[]>(() => {
    return JSON.parse(localStorage.getItem('employeeLeaves') || '[]');
  });

  const [leaveDate, setLeaveDate] = useState('');
  const [leaveReason, setLeaveReason] = useState('');

  const [attendance, setAttendance] = useState(() => {
    return JSON.parse(
      localStorage.getItem('employeeAttendance') || '{"checkIn":"","checkOut":""}'
    );
  });

  const [message, setMessage] = useState('');

  const saveTasks = (updatedTasks: Task[]) => {
    setTasks(updatedTasks);
    localStorage.setItem('employeeTasks', JSON.stringify(updatedTasks));
  };

  const handleAddTask = () => {
    if (!newTask.trim()) {
      alert('Please enter task name!');
      return;
    }

    const updatedTasks = [
      ...tasks,
      {
        id: Date.now(),
        title: newTask.trim(),
        completed: false
      }
    ];

    saveTasks(updatedTasks);
    setNewTask('');
    setMessage('Task added successfully!');
  };

  const handleCompleteTask = (id: number) => {
    const updatedTasks = tasks.map(task =>
      task.id === id
        ? { ...task, completed: !task.completed }
        : task
    );

    saveTasks(updatedTasks);
  };

  const handleCheckIn = () => {
    if (attendance.checkIn) {
      alert('You have already checked in today!');
      return;
    }

    const now = new Date().toLocaleTimeString();

    const updatedAttendance = {
      checkIn: now,
      checkOut: ''
    };

    setAttendance(updatedAttendance);
    localStorage.setItem(
      'employeeAttendance',
      JSON.stringify(updatedAttendance)
    );

    setMessage('Check In successful!');
  };

  const handleCheckOut = () => {
    if (!attendance.checkIn) {
      alert('Please Check In first!');
      return;
    }

    if (attendance.checkOut) {
      alert('You have already checked out!');
      return;
    }

    const updatedAttendance = {
      ...attendance,
      checkOut: new Date().toLocaleTimeString()
    };

    setAttendance(updatedAttendance);
    localStorage.setItem(
      'employeeAttendance',
      JSON.stringify(updatedAttendance)
    );

    setMessage('Check Out successful!');
  };

  const handleApplyLeave = () => {
    if (!leaveDate || !leaveReason.trim()) {
      alert('Please enter leave date and reason!');
      return;
    }

    const updatedLeaves = [
      ...leaves,
      {
        id: Date.now(),
        date: leaveDate,
        reason: leaveReason.trim(),
        status: 'Pending'
      }
    ];

    setLeaves(updatedLeaves);
    localStorage.setItem('employeeLeaves', JSON.stringify(updatedLeaves));

    setLeaveDate('');
    setLeaveReason('');
    setMessage('Leave application submitted successfully!');
  };

  const handleLogout = () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('employeeEmail');
    navigate('/login');
  };

  const completedTasks = tasks.filter(task => task.completed).length;

  const menuItems: { id: Tab; label: string; icon: string }[] = [
    { id: 'overview', label: 'Dashboard', icon: '🏠' },
    { id: 'profile', label: 'Employee Profile', icon: '👤' },
    { id: 'project', label: 'Project Details', icon: '📁' },
    { id: 'tasks', label: 'Project Tasks', icon: '📋' },
    { id: 'attendance', label: 'Attendance', icon: '🕒' },
    { id: 'leave', label: 'Leave Management', icon: '📅' },
    { id: 'notifications', label: 'Notifications', icon: '🔔' }
  ];

  const pageTitle =
    menuItems.find(item => item.id === activeTab)?.label || 'Dashboard';

  return (
    <div className="container-fluid bg-light min-vh-100 p-0">

      <div className="row g-0">

        {/* Sidebar */}
        <div className="col-md-3 col-lg-2 bg-dark text-white min-vh-100 p-3">

          <h4 className="text-center mb-1">G MARK</h4>
          <p className="text-center text-secondary small">
            SOFTWARE PVT. LTD.
          </p>

          <hr />

          <p className="small text-secondary">MAIN MENU</p>

          {menuItems.map(item => (
            <button
              key={item.id}
              className={`btn w-100 text-start mb-2 ${
                activeTab === item.id
                  ? 'btn-primary'
                  : 'btn-dark text-white'
              }`}
              onClick={() => {
                setActiveTab(item.id);
                setMessage('');
              }}
            >
              <span className="me-2">{item.icon}</span>
              {item.label}
            </button>
          ))}

          <hr />

          <button
            className="btn btn-danger w-100"
            onClick={handleLogout}
          >
            🚪 Logout
          </button>

        </div>

        {/* Main Content */}
        <div className="col-md-9 col-lg-10">

          {/* Top Navbar */}
          <div className="bg-white shadow-sm p-3 d-flex justify-content-between align-items-center">
            <div>
              <h5 className="mb-0">{pageTitle}</h5>
              <small className="text-muted">
                G Mark Employee Portal
              </small>
            </div>

            <div className="text-end">
              <strong>Employee</strong>
              <div className="small text-muted">{employeeEmail}</div>
            </div>
          </div>

          <div className="p-4">

            {message && (
              <div className="alert alert-success alert-dismissible">
                {message}
                <button
                  className="btn-close"
                  onClick={() => setMessage('')}
                />
              </div>
            )}

            {/* Dashboard Overview */}
            {activeTab === 'overview' && (
              <>
                <h3>Welcome to G Mark Software!</h3>
                <p className="text-muted">
                  Manage your employee activities from one place.
                </p>

                <div className="row g-3 mt-3">

                  <div className="col-md-6 col-xl-3">
                    <div className="card shadow-sm border-0 h-100">
                      <div className="card-body">
                        <h6 className="text-muted">Selected Project</h6>
                        <h4 className="text-primary">{selectedProject}</h4>
                        <span>📁 Project Enrollment</span>
                      </div>
                    </div>
                  </div>

                  <div className="col-md-6 col-xl-3">
                    <div className="card shadow-sm border-0 h-100">
                      <div className="card-body">
                        <h6 className="text-muted">Total Tasks</h6>
                        <h4>{tasks.length}</h4>
                        <span>📋 Assigned Tasks</span>
                      </div>
                    </div>
                  </div>

                  <div className="col-md-6 col-xl-3">
                    <div className="card shadow-sm border-0 h-100">
                      <div className="card-body">
                        <h6 className="text-muted">Completed Tasks</h6>
                        <h4 className="text-success">{completedTasks}</h4>
                        <span>✅ Completed Work</span>
                      </div>
                    </div>
                  </div>

                  <div className="col-md-6 col-xl-3">
                    <div className="card shadow-sm border-0 h-100">
                      <div className="card-body">
                        <h6 className="text-muted">Leave Applications</h6>
                        <h4>{leaves.length}</h4>
                        <span>📅 Total Applications</span>
                      </div>
                    </div>
                  </div>

                </div>

                <div className="card shadow-sm border-0 mt-4">
                  <div className="card-body p-4">
                    <h5>Employee Information</h5>
                    <hr />
                    <p><strong>Email:</strong> {employeeEmail}</p>
                    <p><strong>Selected Project:</strong> {selectedProject}</p>
                    <p><strong>Account Status:</strong> Active Login Session</p>
                  </div>
                </div>
              </>
            )}

            {/* Employee Profile */}
            {activeTab === 'profile' && (
              <div className="card shadow-sm border-0">
                <div className="card-body p-4">
                  <h4>Employee Profile</h4>
                  <hr />

                  <div className="text-center mb-4">
                    <div className="display-1">👤</div>
                    <h5>Employee</h5>
                    <span className="badge bg-success">Active</span>
                  </div>

                  <p><strong>Email Address:</strong> {employeeEmail}</p>
                  <p><strong>Project:</strong> {selectedProject}</p>

                  <div className="alert alert-info">
                    Additional profile details can be added when they are
                    available from your signup information.
                  </div>
                </div>
              </div>
            )}

            {/* Project Details */}
            {activeTab === 'project' && (
              <div className="card shadow-sm border-0">
                <div className="card-body p-4">
                  <h4>Project Details</h4>
                  <hr />

                  <h3 className="text-primary">{selectedProject}</h3>

                  <p>
                    {selectedProject === 'Gramunnti'
                      ? 'Rural Development Project'
                      : '4M Company Project'}
                  </p>

                  <span className="badge bg-success">Enrolled</span>

                  <p className="mt-3">
                    You are enrolled in this project at G Mark Software Pvt. Ltd.
                  </p>
                </div>
              </div>
            )}

            {/* Project Tasks */}
            {activeTab === 'tasks' && (
              <div className="card shadow-sm border-0">
                <div className="card-body p-4">
                  <h4>Project Tasks</h4>
                  <p className="text-muted">
                    Add and manage your personal task list.
                  </p>

                  <div className="input-group mb-4">
                    <input
                      className="form-control"
                      placeholder="Enter new task..."
                      value={newTask}
                      onChange={e => setNewTask(e.target.value)}
                    />

                    <button
                      className="btn btn-primary"
                      onClick={handleAddTask}
                    >
                      Add Task
                    </button>
                  </div>

                  {tasks.length === 0 ? (
                    <p className="text-muted">No tasks added yet.</p>
                  ) : (
                    tasks.map(task => (
                      <div
                        key={task.id}
                        className="d-flex justify-content-between align-items-center border rounded p-3 mb-2"
                      >
                        <span className={task.completed ? 'text-decoration-line-through text-muted' : ''}>
                          {task.title}
                        </span>

                        <button
                          className={`btn btn-sm ${
                            task.completed ? 'btn-secondary' : 'btn-success'
                          }`}
                          onClick={() => handleCompleteTask(task.id)}
                        >
                          {task.completed ? 'Completed' : 'Mark Complete'}
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {/* Attendance */}
            {activeTab === 'attendance' && (
              <div className="card shadow-sm border-0">
                <div className="card-body p-4">
                  <h4>Attendance Management</h4>
                  <hr />

                  <p>
                    <strong>Today's Date:</strong>{' '}
                    {new Date().toLocaleDateString()}
                  </p>

                  <div className="row g-3 mt-2">

                    <div className="col-md-6">
                      <div className="bg-light rounded p-4">
                        <h6>Check In Time</h6>
                        <h4 className="text-success">
                          {attendance.checkIn || '--:--'}
                        </h4>
                      </div>
                    </div>

                    <div className="col-md-6">
                      <div className="bg-light rounded p-4">
                        <h6>Check Out Time</h6>
                        <h4 className="text-danger">
                          {attendance.checkOut || '--:--'}
                        </h4>
                      </div>
                    </div>

                  </div>

                  <div className="mt-4 d-flex gap-2 flex-wrap">
                    <button
                      className="btn btn-success"
                      onClick={handleCheckIn}
                      disabled={Boolean(attendance.checkIn)}
                    >
                      Check In
                    </button>

                    <button
                      className="btn btn-danger"
                      onClick={handleCheckOut}
                      disabled={!attendance.checkIn || Boolean(attendance.checkOut)}
                    >
                      Check Out
                    </button>
                  </div>

                  <div className="alert alert-warning mt-4">
                    Demo attendance: this record is stored only in this browser.
                  </div>
                </div>
              </div>
            )}

            {/* Leave Management */}
            {activeTab === 'leave' && (
              <div className="card shadow-sm border-0">
                <div className="card-body p-4">
                  <h4>Leave Management</h4>
                  <hr />

                  <h5>Apply for Leave</h5>

                  <label className="form-label mt-2">Leave Date</label>
                  <input
                    type="date"
                    className="form-control mb-3"
                    value={leaveDate}
                    onChange={e => setLeaveDate(e.target.value)}
                  />

                  <label className="form-label">Leave Reason</label>
                  <textarea
                    className="form-control mb-3"
                    rows={3}
                    placeholder="Enter reason for leave..."
                    value={leaveReason}
                    onChange={e => setLeaveReason(e.target.value)}
                  />

                  <button
                    className="btn btn-primary"
                    onClick={handleApplyLeave}
                  >
                    Submit Leave Application
                  </button>

                  <hr className="my-4" />

                  <h5>Leave History</h5>

                  {leaves.length === 0 ? (
                    <p className="text-muted">No leave applications found.</p>
                  ) : (
                    <div className="table-responsive">
                      <table className="table table-bordered mt-3">
                        <thead>
                          <tr>
                            <th>Date</th>
                            <th>Reason</th>
                            <th>Status</th>
                          </tr>
                        </thead>

                        <tbody>
                          {leaves.map(leave => (
                            <tr key={leave.id}>
                              <td>{leave.date}</td>
                              <td>{leave.reason}</td>
                              <td>
                                <span className="badge bg-warning text-dark">
                                  {leave.status}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Notifications */}
            {activeTab === 'notifications' && (
              <div className="card shadow-sm border-0">
                <div className="card-body p-4">
                  <h4>Notifications</h4>
                  <hr />

                  <div className="alert alert-info">
                    <strong>Welcome!</strong>
                    <p className="mb-0">
                      Your employee portal is ready.
                    </p>
                  </div>

                  <div className="alert alert-light border">
                    <strong>Project Update</strong>
                    <p className="mb-0">
                      Your selected project is {selectedProject}.
                    </p>
                  </div>

                  <div className="alert alert-light border">
                    <strong>Task Reminder</strong>
                    <p className="mb-0">
                      Keep your project tasks updated.
                    </p>
                  </div>
                </div>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}

export default ProjectDashboard;
