import 'dotenv/config';
import express from "express";
import { toNodeHandler } from 'better-auth/node';
import { auth } from './auth/auth';

const app = express();
const port = process.env.PORT;

app.all('/auth/{*any}', toNodeHandler(auth));

app.get('/', (req, res) => {
    res.send('Express App Expressing!');
});

app.listen(port, () => {
    console.log(`Express App Listening on port ${port}.`);
})