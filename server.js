// backend/server.js
const express = require('express');
const cors = require('cors');
const { 
    getSessions, 
    getNewSessionId, 
    getSessionHistory, 
    addChatMessage 
} = require('./mockData');

const app = express();
const port = 5000;

// Middleware
app.use(cors());  
app.use(express.json());  

app.get('/api/sessions', (req, res) => {
    res.json(getSessions());
});

 app.get('/api/new-chat', (req, res) => {
    const newId = getNewSessionId();
    res.json({ sessionId: newId });
});

app.get('/api/session/:sessionId', (req, res) => {
    const { sessionId } = req.params;
    const history = getSessionHistory(sessionId);
    if (history.length > 0) {
        res.json(history);
    } else {
        res.json([]);
    }
});

 app.post('/api/chat/:sessionId', (req, res) => {
    const { sessionId } = req.params;
    const { message } = req.body;

    if (!message) {
        return res.status(400).json({ error: 'Message is required.' });
    }

    const response = addChatMessage(sessionId, message);
    if (response) {
        res.json(response);
    } else {
        res.status(404).json({ error: 'Session not found.' });
    }
});

app.listen(port, () => {
    console.log(`✅ Backend Mock API Server running on http://localhost:${port}`);
});