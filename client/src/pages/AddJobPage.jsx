import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createJob } from '../services/api';

const AddJobPage = () => {
    const [formData, setFormData] = useState({
        company: '',
        position: '',
        status: 'To Apply'
    });

    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
      e.preventDefault();
      try {
          await createJob(formData);
          navigate('/'); // Only redirect if successful
      } catch (error) {
          console.error("Failed to create job:", error);
          alert("Error adding job. Please check the console for details.");
      }
    };

    return (
    <div className="w-full max-w-md mx-auto mt-4 md:mt-10 bg-white p-4 md:p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6">Add New Job</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        
        {/* Company Input */}
        <div>
          <label className="block text-sm font-medium">Company</label>
          <input
            type="text"
            name="company"
            value={formData.company}
            onChange={handleChange}
            className="w-full p-2 border rounded mt-1"
            required
          />
        </div>

        {/* Position Input */}
        <div>
          <label className="block text-sm font-medium">Position</label>
          <input
            type="text"
            name="position"
            value={formData.position}
            onChange={handleChange}
            className="w-full p-2 border rounded mt-1"
            required
          />
        </div>

        {/* Status Dropdown */}
        <div>
          <label className="block text-sm font-medium">Status</label>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="w-full p-2 border rounded mt-1"
          >
            <option>To Apply</option>
            <option>Applied</option>
            <option>Interviewing</option>
            <option>Offer</option>
            <option>Rejected</option>
          </select>
        </div>

        <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
          Save Job
        </button>
      </form>
    </div>
  );
};


export default AddJobPage;