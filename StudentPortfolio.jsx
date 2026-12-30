import { useState } from "react";
import "./StudentPortfolio.css";

const StudentPortfolio = () => {
  const [student, setStudent] = useState({
    name: "Revati Tapkir ",
    age: 21,
    degree: "B.Tech",
    college: "XYZ College",
    photo: "https://static.vecteezy.com/system/resources/thumbnails/074/677/858/small/happy-cartoon-girl-with-red-pigtails-smiling-avatar-face-of-a-school-girl-vector.jpg",
  });

  const [skills, setSkills] = useState(["Java", "React", "MySQL"]);
  const [projects, setProjects] = useState([]);
  const [editMode, setEditMode] = useState(false);
  const [showDetails, setShowDetails] = useState(true);

  const [newSkill, setNewSkill] = useState("");
  const [newProject, setNewProject] = useState("");

  const addSkill = () => {
    if (newSkill.trim() === "") return;
    setSkills([...skills, newSkill.trim()]);
    setNewSkill("");
  };

  const removeSkill = (skillToRemove) => {
    setSkills(skills.filter((skill) => skill !== skillToRemove));
  };

  const addProject = () => {
    if (newProject.trim() === "") return;
    setProjects([...projects, { id: Date.now(), title: newProject.trim() }]);
    setNewProject("");
  };

  const removeProject = (id) => {
    setProjects(projects.filter((project) => project.id !== id));
  };

  return (
    <div className="portfolio-container">
      <h1>Student Portfolio</h1>

      <div className="profile-top">
        <img src={student.photo} alt={student.name} className="profile-photo" />
        <div>
          <h2>{student.name}</h2>
          <button onClick={() => setShowDetails(!showDetails)}>
            {showDetails ? "Hide Details" : "Show Details"}
          </button>
          <button onClick={() => setEditMode(!editMode)}>
            {editMode ? "Done Editing" : "Edit Profile"}
          </button>
        </div>
      </div>

      {showDetails && (
        <div className="profile-details">
          <p>Age: {student.age}</p>
          <p>Degree: {student.degree}</p>
          <p>College: {student.college}</p>
        </div>
      )}

      {editMode && (
        <div className="edit-box">
          <input
            type="text"
            value={student.name}
            placeholder="Name"
            onChange={(e) => setStudent({ ...student, name: e.target.value })}
          />
          <input
            type="number"
            value={student.age}
            placeholder="Age"
            onChange={(e) => setStudent({ ...student, age: e.target.value })}
          />
          <input
            type="text"
            value={student.degree}
            placeholder="Degree"
            onChange={(e) => setStudent({ ...student, degree: e.target.value })}
          />
          <input
            type="text"
            value={student.college}
            placeholder="College"
            onChange={(e) => setStudent({ ...student, college: e.target.value })}
          />
          <input
            type="text"
            value={student.photo}
            placeholder="Photo URL"
            onChange={(e) => setStudent({ ...student, photo: e.target.value })}
          />
        </div>
      )}

      <div className="section-box">
        <h3>Skills</h3>
        <input
          type="text"
          value={newSkill}
          placeholder="Add skill"
          onChange={(e) => setNewSkill(e.target.value)}
        />
        <button onClick={addSkill}>Add Skill</button>
        <div className="tag-list">
          {skills.map((skill) => (
            <span className="tag" key={skill}>
              {skill}{" "}
              <button onClick={() => removeSkill(skill)}>x</button>
            </span>
          ))}
        </div>
      </div>

      <div className="section-box">
        <h3>Projects ({projects.length})</h3>
        <input
          type="text"
          value={newProject}
          placeholder="Add project title"
          onChange={(e) => setNewProject(e.target.value)}
        />
        <button onClick={addProject}>Add Project</button>
        <div className="tag-list">
          {projects.map((project) => (
            <span className="tag" key={project.id}>
              {project.title}{" "}
              <button onClick={() => removeProject(project.id)}>x</button>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StudentPortfolio;