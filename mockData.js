// backend/mockData.js
const { v4: uuidv4 } = require('uuid');

// --- Mock Data Store ---
const sessions = [
    { 
        id: 'Lokesh@123', 
        title: 'Q1 Sales Analysis', 
        history: [
            { sender: 'user', message: 'Show me the sales data for Q1 2024.' },
            { sender: 'assistant', message: 'Certainly! Here is the Q1 2024 sales performance data. The total revenue exceeded expectations by 15% due to strong performance in the North region.', responseType: 'tabular', data: [
                { id: 1, region: 'North', revenue: '$5,200,000', units: 15000, margin: '45%' },
                { id: 2, region: 'South', revenue: '$3,100,000', units: 9500, margin: '33%'},
                { id: 3, region: 'East', revenue: '$4,500,000', units: 12000, margin: '42%' },
                { id: 4, region: 'West', revenue: '$2,800,000', units: 7500, margin: '35%' },
            ]}
        ]
    },
    { 
        id: 'sess_def456', 
        title: 'Inventory Audit Report', 
        history: [
            { sender: 'user', message: 'What is the current status of the main warehouse inventory?' },
            { sender: 'assistant', message: 'The current inventory levels are stable. Here is the breakdown by product category. Note the high stock levels for electronics, which may require a future promotion.', responseType: 'tabular', data: [
                { id: 1, category: 'Apparel', stock: 12500, status: 'Normal' },
                { id: 2, category: 'Electronics', stock: 25000, status: 'High' },
                { id: 3, category: 'Home Goods', stock: 8000, status: 'Normal' },
            ]}
        ]
    }
];

// --- Mock Responses ---
const mockStructuredResponse = (question) => ({
    message: `Thank you for your question: "${question}". Based on your request, I have retrieved the following simulated structured data. This data is relevant to operational efficiency across departments.`,
    responseType: 'tabular',
    data: [
        { id: 101, department: 'HR', metric: 'Turnover Rate', value: '12%', target: '10%' },
        { id: 102, department: 'Finance', metric: 'Budget Variance', value: '-5%', target: '0%' },
        { id: 103, department: 'Operations', metric: 'On-time Delivery', value: '98%', target: '95%' },
        { id: 104, department: 'IT', metric: 'System Uptime', value: '99.9%', target: '99.9%' },
    ]
});

// --- API Functions ---

const getSessions = () => sessions.map(s => ({ id: s.id, title: s.title }));

const getNewSessionId = () => {
    const newId = uuidv4();
    sessions.unshift({ id: newId, title: 'New Chat - ' + newId.substring(0, 4), history: [] });
    return newId;
};

const getSessionHistory = (id) => {
    const session = sessions.find(s => s.id === id);
    return session ? session.history : [];
};

const addChatMessage = (id, userMessage) => {
    const session = sessions.find(s => s.id === id);
    if (!session) return null;

    session.history.push({ sender: 'user', message: userMessage });

    const assistantResponse = mockStructuredResponse(userMessage);
    session.history.push({ sender: 'assistant', ...assistantResponse });

    
    if (session.history.length === 2) {
        session.title = `Chat about ${userMessage.substring(0, 20)}...`;
    }

    return assistantResponse;
};

module.exports = {
    getSessions,
    getNewSessionId,
    getSessionHistory,
    addChatMessage
};