const Course = require('../models/course');

// 1. List all courses
exports.getAllCourses = async (req, res) => {
    const courses = await Course.findAll();
    res.render('index', { courses });
};

// 2. Add Course (Logic)
exports.addCourse = async (req, res) => {
    const { name, duration, fees } = req.body;
    await Course.create({ name, duration, fees });
    res.redirect('/');
};

// 3. Edit Course (Show Form)
exports.editCoursePage = async (req, res) => {
    const course = await Course.findByPk(req.params.id);
    res.render('edit', { course });
};

// 4. Update Course (Logic)
exports.updateCourse = async (req, res) => {
    await Course.update(req.body, { where: { id: req.params.id } });
    res.redirect('/');
};

// 5. Delete Course
exports.deleteCourse = async (req, res) => {
    await Course.destroy({ where: { id: req.params.id } });
    res.redirect('/');
};