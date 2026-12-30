import { useState } from "react";
import "./EmployeeDirectory.css";

const EmployeeDirectory = () => {
  const [employees, setEmployees] = useState([
    {
      id: 1,
      name: "Revati Tapkir",
      role: "Frontend Developer",
      department: "Engineering",
      email: "revati@company.com",
      active: true,
    },
    {
      id: 2,
      name: "Rohan Kulkarni",
      role: "UI/UX Designer",
      department: "Design",
      email: "rohan@company.com",
      active: true,
    },
    {
      id: 3,
      name: "Meera Joshi",
      role: "QA Engineer",
      department: "Engineering",
      email: "meera@company.com",
      active: false,
    },
  ]);

  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [department, setDepartment] = useState("Engineering");
  const [email, setEmail] = useState("");

  const [search, setSearch] = useState("");
  const [deptFilter, setDeptFilter] = useState("all");
  const [showForm, setShowForm] = useState(false);

  const [editId, setEditId] = useState(null);
  const [editRole, setEditRole] = useState("");
  const [editDept, setEditDept] = useState("Engineering");

  const addEmployee = () => {
    if (name.trim() === "" || role.trim() === "" || email.trim() === "") {
      alert("Please fill in name, role, and email");
      return;
    }

    const newEmployee = {
      id: Date.now(),
      name: name.trim(),
      role: role.trim(),
      department,
      email: email.trim(),
      active: true,
    };

    setEmployees([...employees, newEmployee]);
    setName("");
    setRole("");
    setDepartment("Engineering");
    setEmail("");
    setShowForm(false);
  };

  const toggleStatus = (id) => {
    setEmployees(
      employees.map((emp) =>
        emp.id === id ? { ...emp, active: !emp.active } : emp
      )
    );
  };

  const deleteEmployee = (id) => {
    setEmployees(employees.filter((emp) => emp.id !== id));
    if (editId === id) setEditId(null);
  };

  const startEdit = (emp) => {
    setEditId(emp.id);
    setEditRole(emp.role);
    setEditDept(emp.department);
  };

  const saveEdit = (id) => {
    if (editRole.trim() === "") return;
    setEmployees(
      employees.map((emp) =>
        emp.id === id
          ? { ...emp, role: editRole.trim(), department: editDept }
          : emp
      )
    );
    setEditId(null);
  };

  const filteredEmployees = employees.filter((emp) => {
    const matchesSearch =
      emp.name.toLowerCase().includes(search.toLowerCase()) ||
      emp.role.toLowerCase().includes(search.toLowerCase()) ||
      emp.email.toLowerCase().includes(search.toLowerCase());

    const matchesDept =
      deptFilter === "all" || emp.department === deptFilter;

    return matchesSearch && matchesDept;
  });

  const activeCount = employees.filter((e) => e.active).length;

  return (
    <div className="emp-container">
      <h1>Employee Directory</h1>
      <p>Manage team members, roles, and active status.</p>

      <div className="emp-stats">
        <span>Total: {employees.length}</span>
        <span>Active: {activeCount}</span>
        <span>Inactive: {employees.length - activeCount}</span>
      </div>

      <button onClick={() => setShowForm(!showForm)}>
        {showForm ? "Cancel" : "+ Add Employee"}
      </button>

      {showForm && (
        <div className="emp-form">
          <input
            type="text"
            placeholder="Full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="text"
            placeholder="Role / Title"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          />
          <select
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
          >
            <option value="Engineering">Engineering</option>
            <option value="Design">Design</option>
            <option value="HR">HR</option>
            <option value="Sales">Sales</option>
          </select>
          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button onClick={addEmployee}>Save Employee</button>
        </div>
      )}

      <div className="emp-controls">
        <input
          type="text"
          placeholder="Search by name, role, or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={deptFilter}
          onChange={(e) => setDeptFilter(e.target.value)}
        >
          <option value="all">All Departments</option>
          <option value="Engineering">Engineering</option>
          <option value="Design">Design</option>
          <option value="HR">HR</option>
          <option value="Sales">Sales</option>
        </select>
      </div>

      <div className="emp-grid">
        {filteredEmployees.map((emp) => (
          <div className="emp-card" key={emp.id}>
            <div className="emp-header">
              <h3>{emp.name}</h3>
              <span className={emp.active ? "badge active" : "badge inactive"}>
                {emp.active ? "Active" : "Inactive"}
              </span>
            </div>

            {editId === emp.id ? (
              <div className="emp-edit">
                <input
                  type="text"
                  value={editRole}
                  onChange={(e) => setEditRole(e.target.value)}
                />
                <select
                  value={editDept}
                  onChange={(e) => setEditDept(e.target.value)}
                >
                  <option value="Engineering">Engineering</option>
                  <option value="Design">Design</option>
                  <option value="HR">HR</option>
                  <option value="Sales">Sales</option>
                </select>
                <button onClick={() => saveEdit(emp.id)}>Save</button>
                <button onClick={() => setEditId(null)}>Cancel</button>
              </div>
            ) : (
              <>
                <p>
                  <strong>Role:</strong> {emp.role}
                </p>
                <p>
                  <strong>Department:</strong> {emp.department}
                </p>
                <p>
                  <strong>Email:</strong> {emp.email}
                </p>
              </>
            )}

            <div className="emp-actions">
              <button onClick={() => startEdit(emp)}>Edit</button>
              <button onClick={() => toggleStatus(emp.id)}>
                {emp.active ? "Deactivate" : "Activate"}
              </button>
              <button onClick={() => deleteEmployee(emp.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EmployeeDirectory;