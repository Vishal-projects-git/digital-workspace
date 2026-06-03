const express = require('express');
const app = express();
app.use(express.json());

app.get('/health', (req, res) => res.json({ status: 'UP', service: 'user-service' }));

app.get('/users', (req, res) => {
  res.json([
    { id: 1, name: 'Alice', role: 'Admin' },
    { id: 2, name: 'Bob',   role: 'Developer' }
  ]);
});

app.listen(3001, () => console.log('User Service running on port 3001'));
