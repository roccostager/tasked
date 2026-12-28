import 'dotenv/config';
import express from "express";
import { toNodeHandler } from 'better-auth/node';
import { auth } from './auth/auth';
import cors from 'cors';
import { organisations } from '@/routes/organisation';
import { tasks } from "@/routes/tasks";

const app = express();
const port = process.env.PORT;

app.use(cors({ origin: process.env.APP_URL, credentials: true }));

// Mount Auth (better auth) BEFORE body-parsing middleware
app.all('/auth/{*any}', toNodeHandler(auth));

// Body-parsing middleware
app.use(express.json());

// API Routes
app.use('/organisations', organisations);
app.use('/tasks', tasks);

app.listen(port, () => {
    console.log(`Express App Listening on port ${port}.`);
})