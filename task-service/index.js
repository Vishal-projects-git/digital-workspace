const express = require('express');
const AWS = require('aws-sdk');
const app = express();
app.use(express.json());

const sns = new AWS.SNS({ region: process.env.AWS_REGION || 'ap-south-1' });

app.get('/health', (req, res) => res.json({ status: 'UP', service: 'task-service' }));

app.get('/tasks', (req, res) => {
  res.json([
    { id: 1, title: 'Deploy ECS', status: 'In Progress' },
    { id: 2, title: 'Setup CI/CD', status: 'Pending' }
  ]);
});

app.post('/tasks', async (req, res) => {
  const task = req.body;
  // Publish event to SNS
  await sns.publish({
    TopicArn: process.env.SNS_TOPIC_ARN,
    Message: JSON.stringify({ event: 'TASK_CREATED', task }),
    Subject: 'New Task Created'
  }).promise();
  res.status(201).json({ message: 'Task created & event published', task });
});

app.listen(3002, () => console.log('Task Service running on port 3002'));
