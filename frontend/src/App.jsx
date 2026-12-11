import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [course, setCourse] = useState('');
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState('');
  const [editId, setEditId] = useState(null);
  const [activePage, setActivePage] = useState('dashboard');
  const [error, setError] = useState('');

  const filteredStudents = students.filter((student) => {
  return (
    student.name.toLowerCase().includes(search.toLowerCase()) ||
    student.course.toLowerCase().includes(search.toLowerCase())
  );
});
  useEffect(() => {
  fetch('http://localhost:5000/students')
    .then((res) => res.json())
    .then((data) => {
      setStudents(data);
      setError('');
    })
    .catch((err) => {
      console.log('Error fetching students:', err);
       setError('Unable to load students. Please try again.');

    });
}, []);

// delete ka kaam
function handleDelete(id) {
  fetch(`http://localhost:5000/students/${id}`, {
    method: 'DELETE'
  })
  .then((res) => res.text())
    .then((message) => {
      alert(message);

      return fetch('http://localhost:5000/students');
    })
    .then((res) => res.json())
    .then((data) => {
      setStudents(data);
    })
    .catch((err) => {
      console.log('Error deleting student:', err);
    });

}
// add or edit ka kaam
function handleSubmit(e) {
  e.preventDefault();

  if (name.trim() === '') {
  alert('Please enter student name');
  return;
}
if (email.trim() === '') {
  alert('Please enter student email');
  return;
}
if (mobileNumber.trim() === '') {
  alert('Please enter student mobile number');
  return;
}
if (mobileNumber.length !== 10) {
  alert('Mobile number must be at least 10 digits');
  return;
}
if (course.trim() === '') {
  alert('Please enter student course');
  return;
}
  const newStudent = {
    name,
    email,
    mobileNumber,
    course
  };

 if (editId === null) {
  fetch('http://localhost:5000/students', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(newStudent)
  })
    .then((res) => res.text())
    .then((data) => {
      alert(data);

      fetch('http://localhost:5000/students')
        .then((res) => res.json())
        .then((data) => setStudents(data));
    })
    .catch((err) => console.log(err));

} 
else {
  fetch(`http://localhost:5000/students/${editId}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(newStudent)
  })
   .then((res) => res.text())
    .then((message) => {
      alert(message);

      fetch('http://localhost:5000/students')
        .then((res) => res.json())
        .then((data) => setStudents(data));

      setEditId(null);
    })
    .catch((err) => console.log(err));

}

  setName('');
  setEmail('');
  setMobileNumber('');
  setCourse('');
}
const totalCourses = [...new Set(
  students.map((student) => student.course)
)].length;

// ui
  return (
    <div className="dashboard">

  <aside className="sidebar">
    <h2>Student Portal</h2>

    <nav>
  <p 
    className={activePage === 'dashboard' ? 'active' : ''}
  onClick={() => setActivePage('dashboard')}>
    Dashboard
  </p>

  <p className={activePage === 'students' ? 'active' : ''}
   onClick={() => setActivePage('students')}>
    Students
  </p>

  <p className={activePage === 'addStudent' ? 'active' : ''}
   onClick={() => setActivePage('addStudent')}>
    Add Student
  </p>
</nav>
  </aside>

  <main className="main-content">
<div className='form-card'>
    <h1>Student Management System</h1>
    
    <div className="stats-container">

  <div className="stat-card">
    <h3>Total Students</h3>
    <h2>{students.length}</h2>
  </div>

  <div className="stat-card">
    <h3>Total Courses</h3>
    <h2>{totalCourses}</h2>
  </div>

  <div className="stat-card">
     <h3>Recent Students</h3>
  <h2>{students.slice(-3).length}</h2>

  </div>

</div>
    

    
      
      <h2>Student Registration Form</h2>

      <form onSubmit={handleSubmit}>
        
  

        <input 
        type="text" 
        placeholder="Enter Student Name" 
        value={name}
         onChange={(e) => setName(e.target.value)} />

        <input 
        type="email" 
        placeholder="Enter Email" 
        value={email}
         onChange={(e) => setEmail(e.target.value)} />

        <input
         type="tel" 
         placeholder="Enter Mobile Number" 
         value={mobileNumber}
         onChange={(e) => setMobileNumber(e.target.value)} />

        <input
         type="text"
         placeholder="Enter Course Name"
         value={course}
         onChange={(e) => setCourse(e.target.value)} />
<button type="submit">
  {editId === null ? 'Register Student' : 'Update Student'}
</button>
      </form>
      
    
      </div>
      

    
<div className="table-card">
  <h2>Registered Students</h2>
<input
  type="text"
  className='search-input'
  placeholder="Search by name or course..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
/>
{error && <p className="error-message">{error}</p>}
  <table>
    <thead>
      <tr>
        <th>ID</th>
        <th>Name</th>
        <th>Email</th>
        <th>Mobile</th>
        <th>Course</th>
        <th>Actions</th>
      </tr>
    </thead>

    <tbody>
      {filteredStudents.map((student) => (
        <tr key={student.id}>
          <td>{student.id}</td>
          <td>{student.name}</td>
          <td>{student.email}</td>
          <td>{student.mobileNumber}</td>
          <td>{student.course}</td>

          <td>
            <button 
            className='edit-btn'
            onClick={() => {
              setName(student.name);
              setEmail(student.email);
              setMobileNumber(student.mobileNumber);
              setCourse(student.course);
              setEditId(student.id);
            }}>
              Edit
            </button>

            <button 
            className='delete-btn'
            onClick={() => handleDelete(student.id)}>
              Delete
            </button>
          </td>
        </tr>
      ))}
    </tbody>
  </table>
</div>
    

 
    
    </main>
    </div>
  
  )
}

export default App