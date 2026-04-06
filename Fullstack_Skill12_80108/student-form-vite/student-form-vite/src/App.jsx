import { useState } from "react";
import axios from "axios";
import API from "./api";

function App() {
  const [name, setName] = useState("");
  const [id, setId] = useState("");
  const [branch, setBranch] = useState("");

  const handleSubmit = async () => {
  const student = { id, name, branch };

  try {
    const res = await API.post("/students", student);
    console.log(res.data);

    alert("Student Saved ✅");

    fetchStudents();

    setName("");
    setId("");
    setBranch("");

  } catch (error) {
    console.error(error);
  }
};

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>Student Form</h2>

      <input
        placeholder="Enter Name"
        onChange={(e) => setName(e.target.value)}
      /><br /><br />

      <input
        placeholder="Enter ID"
        onChange={(e) => setId(e.target.value)}
      /><br /><br />

      <input
        placeholder="Enter Branch"
        onChange={(e) => setBranch(e.target.value)}
      /><br /><br />

      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
}

export default App;