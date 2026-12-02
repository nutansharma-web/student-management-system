const db = require('./db');
const express= require('express');
const cors = require('cors');
const studentRoutes = require('./routes/studentRoutes');
const app = express();
app.use(cors());

 app.use(express.json());
 app.use((req, res, next) => {

  console.log('Middleware is running!');
  console.log(req.url);
  next();

});

 app.get('/students/search', (req, res) => {

  const studentName = req.query.name;
  const studentCourse = req.query.course;

  console.log(studentName);
  console.log(studentCourse);

  res.send(`You searched for ${studentName} in course ${studentCourse}`);

});
app.get('/',(req,res) =>{
    res.send('student management backend is running!')
});
app.get('/about',(req,res) =>{
    res.send('this is about page')
});



app.use('/students', studentRoutes);
app.listen(5000,() =>{
    console.log('server is runnig on port 5000');
});
