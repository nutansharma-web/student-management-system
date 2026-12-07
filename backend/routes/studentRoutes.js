const db = require('../db');
const express = require('express');

const router = express.Router();

router.get('/', (req, res) => {
  const sql = 'SELECT * FROM students';

  db.query(sql, (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).send('Error fetching students');
    }

    res.send(result);
  });
});

router.post('/', (req, res) => {
  const { name, email, mobileNumber, course} = req.body;
  const sql = 'insert into students (name,email, mobileNumber,course) values(?,?,?,?)'
  db.query(sql,[name,email,mobileNumber,course], (err, result) =>{
    if(err){
      console.log(err);
      return res.status(500).send('error saving student')
          }
         res.status(201).res.send('student registered successfully!');
  })
});

router.delete('/:id', (req, res) => {
  const studentId = req.params.id;

  const sql = 'DELETE FROM students WHERE id = ?';

  db.query(sql, [studentId], (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).send('Error deleting student');
    }

    if (result.affectedRows === 0) {
      return res.status(404).send('Student not found');
    }

    res.send('Student deleted successfully!');
  });
});

router.put('/:id', (req, res) => {
  const studentId = req.params.id;
  const { name, email, mobileNumber, course } = req.body;

  const sql = `
    UPDATE students
    SET name = ?, email = ?, mobileNumber = ?, course = ?
    WHERE id = ?
  `;

  db.query(sql, [name, email, mobileNumber, course, studentId], (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).send('Error updating student');
    }

    if (result.affectedRows === 0) {
      
      return res.status(404).send('Student not found');
    }
    

    res.send('Student updated successfully!');
  });
});
  
  
  
  
  
module.exports = router;