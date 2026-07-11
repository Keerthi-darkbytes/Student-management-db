import { useEffect, useState } from "react";
import axios from "axios";

function Student() {
    const [students, setStudents] = useState([]);
    const [id, setId] = useState("");
    const [name, setName] = useState("");
    const [course, setCourse] = useState("");
    const [isEditing, setIsEditing] = useState(false);

    useEffect(() => {
        getStudents();
    }, []);

    function getStudents() {
        axios
            .get("http://localhost:3000/students")
            .then((response) => {
                setStudents(response.data);
            })
            .catch((error) => {
                console.log("data not found", error);
            });
    }

    function addStudents() {
        if (!name || !course) {
            alert("Please fill in both name and course");
            return;
        }

        axios
            .post("http://localhost:3000/students", {
                name: name,
                course: course,
            })
            .then(() => {
                getStudents();
                setName("");
                setCourse("");
            })
            .catch((error) => {
                console.log("data not added", error);
            });
    }

    function editStudents(student) {
        setId(student.id);
        setName(student.name);
        setCourse(student.course);
        setIsEditing(true);
    }

    function updateStudent() {
        if (!id) return;

        axios
            .put(`http://localhost:3000/students/${id}`, {
                id: id,
                name: name,
                course: course,
            })
            .then(() => {
                getStudents();
                setId("");
                setName("");
                setCourse("");
                setIsEditing(false);
            })
            .catch((error) => {
                console.log("data not updated", error);
            });
    }

    function deleteStudent(studentId) {
        axios
            .delete(`http://localhost:3000/students/${studentId}`)
            .then(() => {
                getStudents();
            })
            .catch((error) => {
                console.log("error", error);
            });
    }

    function handleSubmit() {
        if (isEditing) {
            updateStudent();
        } else {
            addStudents();
        }
    }

    function cancelEdit() {
        setId("");
        setName("");
        setCourse("");
        setIsEditing(false);
    }

    return (
        <div style={{ textAlign: "center" }}>
            <h1>CRUD OPERATION</h1>
            <br />
            <input
                type="text"
                placeholder="Enter Your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />
            <br />
            <input
                type="text"
                placeholder="Enter Your Course"
                value={course}
                onChange={(e) => setCourse(e.target.value)}
            />
            <br />
            <button type="button" onClick={handleSubmit} style={{ margin: "10px" }}>
                {isEditing ? "Update Student" : "Add Student"}
            </button>
            {isEditing && (
                <button type="button" onClick={cancelEdit} style={{ margin: "10px" }}>
                    Cancel
                </button>
            )}
            <br />
            <table border="1" align="center" cellPadding={20}>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>NAME</th>
                        <th>COURSE</th>
                        <th>EDIT</th>
                        <th>DELETE</th>
                    </tr>
                </thead>
                <tbody>
                    {students.map((student) => (
                        <tr key={student.id}>
                            <td>{student.id}</td>
                            <td>{student.name}</td>
                            <td>{student.course}</td>
                            <td>
                                <button type="button" onClick={() => editStudents(student)}>
                                    Edit
                                </button>
                            </td>
                            <td>
                                <button type="button" onClick={() => deleteStudent(student.id)}>
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Student;

