import express from "express";
import { PORT, mongoDBURL } from "../dotenv/config.js";
import taskRoute from './routes/task.routes.js';
import mongoose from "mongoose";
import cors from "cors";

const app = express();

app.use(express.json());

app.use(cors())

app.get('/', (request, response) => {
    console.log(request)
    return response.status(234).send('MERN Task-Tracker')
})

app.use('/tasks', taskRoute)

app.use((err, req, res, next) => {
    console.error(err.stack);

    const status = err.status || 500;
    res.status(status).json({
        message: err.message || "Internal Server Error",
    });
});

mongoose
    .connect(mongoDBURL)
    .then(()=> {
        console.log('App connected to database')
        app.listen(PORT, () => {
            console.log(`App is listening to port: ${PORT}`)
        })
    })
    .catch((error) => {
        console.log(error)
    })