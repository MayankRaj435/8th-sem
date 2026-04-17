import { useState } from 'react';
import ChildMessageForm from './components/ChildMessageForm';
import './App.css';

function App() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    role: 'Student',
  });
  const [latestChildMessage, setLatestChildMessage] = useState('No message received yet.');

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleChildData = (messageFromChild) => {
    setLatestChildMessage(messageFromChild);
  };

  return (
    <div className="App">
      <main className="page">
        <h1>Week 4 React Activity and Assignment</h1>

        <section className="panel">
          <h2>Activity: Controlled Form Components and State Management</h2>
          <p className="panel-text">
            All input values below are controlled by React state and updated through onChange handlers.
          </p>

          <form className="form-grid" onSubmit={(event) => event.preventDefault()}>
            <label>
              Full Name
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleInputChange}
                placeholder="Enter full name"
              />
            </label>

            <label>
              Email
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Enter email"
              />
            </label>

            <label>
              Role
              <select name="role" value={formData.role} onChange={handleInputChange}>
                <option>Student</option>
                <option>Intern</option>
                <option>Developer</option>
              </select>
            </label>
          </form>

          <div className="preview-box">
            <h3>Live Input Preview</h3>
            <p>
              <strong>Name:</strong> {formData.fullName || 'Not provided'}
            </p>
            <p>
              <strong>Email:</strong> {formData.email || 'Not provided'}
            </p>
            <p>
              <strong>Role:</strong> {formData.role}
            </p>
          </div>
        </section>

        <section className="panel">
          <h2>Assignment: Child-to-Parent Communication Using Callback Functions</h2>
          <p className="panel-text">
            The child component sends message data to this parent component through a callback function.
          </p>

          <ChildMessageForm onSendMessage={handleChildData} />

          <div className="preview-box">
            <h3>Parent Received Data</h3>
            <p>{latestChildMessage}</p>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
