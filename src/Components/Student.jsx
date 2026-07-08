import { useState,useEffect } from "react";
import axios from "axios";

function Student(){
    const[student,setStudents]=useState([]);
    const[id,setId]=useState("");
    const[name,setName]=useState("");
    const[course,setCourse]=useState("");

    useEffect(()=>{
        getStudents();
    },[])
    function getStudents(){
        axios.get("http://localhost:3000/students")
        .then((response)=>{
            setStudent(response.data);
        }).catch((error)=>{
            console.log("data not found");
        });
    
        
    }
    function addStudents(){
         axios.post("http://localhost:3000/students",{
            name:name,
            course:course}).then(()=>{
                getStudents();
                setName("");
                setCourse("");
            })
         }
         function editStudents(student){
            setId("");
            setName("");
            setCourse("");
         }
         
         function updateStudent(){

         axios.put('http://localhost:3000/students/${id}',{
          id:id,
        name:name,
        course:course}).then(()=>{
        getStudents("");
        setId("");
        setName("");
        setCourse("");
    }).catch((error)=>{
        console.log("data not updated");
    })
}
    function deleteStudent(id){
        axios.delete('http://localhost:3000/students/${id}')
        .then(()=>{
            getStudents();
        }).catch((error)=>{
            console.log("error")
        })
        }
    


         
    
    return(
        <div style={{textAlign:"centre"}}>
            <h1>CRUD OPERATION</h1>
            <br/>
            <input type="text" placeholder="Enter Your Name" value={name} onChange={(e)=> setName(e.target.value )}/>
            
                <br></br>
                <input type="text" placeholder="Enter Your Course" value={course} onChange={(e)=> setCourse(e.target.value)}/>

                <br></br>
                <button style={{marginleft:"10px"}}>Update data</button>
                <br></br>
                <tabel border={"1"} align="centre" cellpadding={20}>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>NAME</th>
                        <th>COURSE</th>
                        <th>EDIT</th>
                        <th>DELETE</th>
                    </tr>
                </thead>
                </tabel>
                <tbody>
                    {
                        getStudents.map((student)=>(
                            <tr key={student.id}>
                                <td>{student.id}</td>
                                <td>{student.name}</td>
                                <td>{student.course}</td>
                                <td><button onClick={(editstudent)}>Edit</button></td>
                        
                                <td><button onClick={deleteStudent}>Delete</button></td>
                            </tr>
                        ))
                        
                    }
                </tbody>

            
                </div>
                );
            }
            export default Student;

    

