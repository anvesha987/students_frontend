import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import axios from "axios";
import { useState, useEffect } from "react";
const API = "https://students-1-wrqs.onrender.com/students";

function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ name: "", age: "" });

  const fetchStudents = () => {
    axios.get(API).then((info) => setStudents(info.data));
  };

  //Runs only once that is when the component mounts
  useEffect(() => {
    fetchStudents();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (form._id) {
      // UPDATE
      axios
        .put(`${API}/${form._id}`, {
          name: form.name,
          age: form.age,
        })
        .then(() => {
          setForm({ name: "", age: "" });
          fetchStudents();
        });
    } else {
      // ADD
      axios
        .post(API, {
          name: form.name,
          age: form.age,
        })
        .then(() => {
          setForm({ name: "", age: "" });
          fetchStudents();
        });
    }
  };

  const deleteStudent = (id) => {
    axios.delete(`${API}/${id}`).then(() => fetchStudents());
  };

  const updateStudent = (stud) => {
    setForm(stud); // load student data into form
  };

  return (
    <>
      <h1 className="text-center mt-5">Student Data Management</h1>
      <div className="container mt-4">
        <form className="row g-3 align-items-end" onSubmit={handleSubmit}>
          <div className="col-md-5">
            <label htmlFor="exampleInputName" className="form-label">
              Name
            </label>
            <input
              type="text"
              className="form-control"
              name="name"
              value={form.name}
              onChange={handleChange}
              id="exampleInputName"
              placeholder="Enter Name"
              required
            />
          </div>

          <div className="col-md-3">
            <label htmlFor="exampleInputAge" className="form-label">
              Age
            </label>
            <input
              type="number"
              className="form-control"
              name="age"
              value={form.age}
              onChange={handleChange}
              id="exampleInputAge"
              placeholder="Enter Age"
              required
            />
          </div>

          <div className="col-md-2">
            <button
              type="submit"
              className="btn btn-primary"
              style={{ width: "150px" }}
            >
              {form._id ? "Update Student" : "Add Student"}
            </button>
          </div>
        </form>
      </div>

      <br></br>
      <div className="container mt-4">
        <table className="table table-bordered table-hover text-center mx-3">
          <thead className="table-dark">
            <tr>
              <th scope="col">ID</th>
              <th scope="col">Name</th>
              <th scope="col">Age</th>
              <th scope="col" style={{ width: "350px" }}>
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="table-primary">
            {students.map((ss, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>{ss.name}</td>
                <td>{ss.age}</td>
                <td style={{ width: "350px" }} className="text-nowrap">
                  <button
                    className="btn btn-success btn-sm me-2"
                    onClick={() => updateStudent(ss)}
                  >
                    Update
                  </button>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => deleteStudent(ss._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default App;
