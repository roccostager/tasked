import express from "express";

const organisations = express.Router({ caseSensitive: true, strict: true });

organisations.get('/', (req, res) => {
    // Route will get all organisations
    res.json({ response: 'Hello, /organisations' });
});

organisations.post('/new', (req, res) => {
    // Route will create a new organisation
    res.json({ response: "Created a post" });
});

organisations.get('/:organisationId', (req, res) => {
    // Route will get a specific organisation
    const { organisationId } = req.params;
});

export { organisations };