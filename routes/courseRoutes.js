const express = require('express');
const router = express.Router();
const courseController = require('../controllers/courseController');

router.get('/', courseController.getAllCourses);
router.get('/add', (req, res) => res.render('add'));
router.post('/add', courseController.addCourse);
router.get('/edit/:id', courseController.editCoursePage);
router.post('/edit/:id', courseController.updateCourse);
router.get('/delete/:id', courseController.deleteCourse);

module.exports = router;