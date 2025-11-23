import { useState } from "react";
import "./EmployeeForm.css";

const EmployeeForm = ({ onSubmit, initialData = {}, buttonLabel = "Add Employee" }) => {
  const [formData, setFormData] = useState({
    name: initialData.name || "",
    email: initialData.email || "",
    role: initialData.role || "",
    department: initialData.department || "",
    salary: initialData.salary || "",
    joiningDate: initialData.joiningDate || "",
  });

  const handleChange = (e) => {
    setFormData({ 
      ...formData, 
      [e.target.name]: e.target.value 
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="employee-form-container">
      <h2 className="form-title">{buttonLabel}</h2>

      <form className="employee-form" onSubmit={handleSubmit}>
        
        <div className="form-group">
          <label>Name</label>
          <input 
            type="text" 
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Email</label>
          <input 
            type="email" 
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Role</label>
          <input 
            type="text" 
            name="role"
            value={formData.role}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Department</label>
          <select 
            name="department" 
            value={formData.department}
            onChange={handleChange}
            required
          >
            <option value="">Select</option>
            <option value="HR">HR</option>
            <option value="Finance">Finance</option>
            <option value="Tech">Tech</option>
            <option value="Sales">Sales</option>
          </select>
        </div>

        <div className="form-group">
          <label>Salary (₹)</label>
          <input 
            type="number" 
            name="salary"
            value={formData.salary}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Joining Date</label>
          <input 
            type="date" 
            name="joiningDate"
            value={formData.joiningDate}
            onChange={handleChange}
            required
          />
        </div>

        <button className="submit-btn" type="submit">
          {buttonLabel}
        </button>
      </form>
    </div>
  );
};

export default EmployeeForm;
