import 'dotenv/config';
import express from "express";
import { toNodeHandler } from 'better-auth/node';
import { auth } from './auth/auth';
import cors from 'cors';

const app = express();
const port = process.env.PORT;

app.use(
    cors({
        origin: [process.env.API_URL as string],
        credentials: true,
        methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
        allowedHeaders: ["Content-Type", "Authorization"],
    })
);

app.all('/auth/{*any}', toNodeHandler(auth));

app.use(express.json());

app.get('/', (req, res) => {
    res.send('Express App Expressing!');
});

app.listen(port, () => {
    console.log(`Express App Listening on port ${port}.`);
})