const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Course = sequelize.define('Course', {
    name: { type: DataTypes.STRING, allowNull: false },
    duration: { type: DataTypes.STRING, allowNull: false },
    fees: { type: DataTypes.DECIMAL(10, 2), allowNull: false }
});

module.exports = Course;