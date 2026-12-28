import 'dotenv/config';
import express from "express";
import { toNodeHandler } from 'better-auth/node';
import { auth } from './auth/auth';
import cors from 'cors';
import { organisations } from '@/routes/organisation';

const app = express();
const port = process.env.PORT;

app.use(cors({ origin: process.env.APP_URL, credentials: true }));

app.all('/auth/{*any}', toNodeHandler(auth));

app.use(express.json());

app.use('/organisations', organisations);

app.get('/', (req, res) => {
    res.send('Express App Expressing!');
});

app.listen(port, () => {
    console.log(`Express App Listening on port ${port}.`);
})