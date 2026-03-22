const express=require('express')
const route=express.Router();

const courses = [
{ id: 1, name: "Frontend", description: "HTML, CSS, JS, React" },
{ id: 2, name: "Backend", description: "Node.js, Express, MongoDB" }
];
route.get('/',(req,res)=>{
 res.send(courses)
})
route.post('/',(req,res)=>{
   const newcourse = req.body; // requires express.json() middleware in app.js
  courses.push(newcourse);
  res.status(201).json(newcourse);
})

route.get('/:id',(req,res)=>{
    const courseId=parseInt(req.params.id);
    
    const course=courses.find(c=>c.id===courseId)
    if(course){
         res.send(`Course: ${course.name}, Description:${course.description}`)
    }else{
        res.status(404).send("Course not found")
    }
 
})
module.exports=route;