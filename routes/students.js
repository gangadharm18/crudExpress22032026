const express=require('express')
const route=express.Router();

const students = [
{ id: 1, name: "Alice" },
{ id: 2, name: "Bob" },
{ id: 3, name: "Charlie" }
];

route.get('/',(req,res)=>{
 res.send(students)
})
route.post('/',(req,res)=>{
   
   
  const newStudent = req.body; // requires express.json() middleware in app.js
  students.push(newStudent);
  res.status(201).json(newStudent);


})
route.get('/:id',(req,res)=>{
    const studentId=parseInt(req.params.id);
    
    const student=students.find(s=>s.id===studentId)
    if(student){
         res.send(`Student: ${student.name}`)
    }else{
        res.status(404).send("Student not found")
    }
 
})

module.exports=route;