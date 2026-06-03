const express = require('express');
const AWS = require('aws-sdk');
const app = express();
app.use(express.json());

const sqs = new AWS.SQS({ region: process.env.AWS_REGION || 'ap-south-1' });

app.get('/health', (req, res) => res.json({ status: 'UP', service: 'notification-service' }));

// Poll SQS for messages
async function pollQueue() {
  const params = {
    QueueUrl: process.env.SQS_QUEUE_URL,
    MaxNumberOfMessages: 5,
    WaitTimeSeconds: 10
  };
  try {
    const data = await sqs.receiveMessage(params).promise();
    if (data.Messages) {
      for (const msg of data.Messages) {
        console.log('📨 Notification received:', msg.Body);
        await sqs.deleteMessage({
          QueueUrl: process.env.SQS_QUEUE_URL,
          ReceiptHandle: msg.ReceiptHandle
        }).promise();
      }
    }
  } catch (err) {
    console.error('SQS polling error:', err);
  }
  setTimeout(pollQueue, 5000);
}

app.listen(3003, () => {
  console.log('Notification Service running on port 3003');
  pollQueue();
});
