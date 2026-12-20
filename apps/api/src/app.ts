import 'dotenv/config';

import express from "express";
const app = express();
const port = process.env.PORT;

app.get('/', (req, res) => {
    res.send('Express App Expressing!');
});

app.listen(port, () => {
    console.log(`Express App Listening on port ${port}.`);
})