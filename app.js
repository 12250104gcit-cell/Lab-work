// 1. Import Express
const { globalErrorHandler } = require('./controllers/errorController');
const express = require('express');
const app = express();
const authRouter = require('./routes/authRoutes');
const viewRouter = require('./routes/viewRoutes');
const cookieParser = require('cookie-parser');
const newsRouter = require('./routes/newsRoutes');


// 2. Import user routes
const userRouter = require('./routes/userRoutes');

// 3. Middleware (PUT IT HERE)
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.get('/test', (req, res) => {
    res.status(200).send('Express is working!');
});
app.use(express.static(`${__dirname}/public`));

console.log("UserRouter type:", typeof userRouter);
console.log("UserRouter value:", userRouter);
// 4. Register routes

app.use('/api/v1/users', authRouter);
app.use('/api/v1/users', userRouter);
app.use('/api/v1/news', newsRouter);

app.use('/', viewRouter);

app.use(globalErrorHandler);
// 5. Export app
module.exports = app;

