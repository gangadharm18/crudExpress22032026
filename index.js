const express=require('express')
const app=express();
app.use(express.json());

const homeRoute=require('./routes/home.js')
const studentRoute=require('./routes/students.js')

const courseRoute=require('./routes/course.js')

app.use('/',homeRoute)
app.use('/students',studentRoute)
app.use('/courses',courseRoute)

app.use((req,res)=>{
    res.send("Page not found")
})

app.listen(3000,()=>{
    console.log('server started')
})
