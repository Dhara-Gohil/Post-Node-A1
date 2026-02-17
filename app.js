const express = require('express');
const sequelize = require('./config/database');
const courseRoutes = require('./routes/courseRoutes');

const app = express();

// View Engine
app.set('view engine', 'ejs');

// Middleware to parse form data
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/', courseRoutes);

const PORT = 3000;

// Sync Database and Start Server
// { alter: true } ensures the table is updated if you change your model
sequelize.sync({ alter: true })
    .then(() => {
        console.log('Database synced successfully (SQLite)');
        app.listen(PORT, () => {
            console.log(`Server is running at http://localhost:${PORT}`);
        });
    })
    .catch(err => console.log('Error syncing database: ' + err));