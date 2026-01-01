const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.get('/', (req, res) => {
  res.send('TechNova API is running');
});

app.get('/api/status', (req, res) => {
  res.json({ status: 'active', service: 'Node.js Backend', timestamp: new Date() });
});

app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body;
  
  // In a real application, you would save this to a database or send an email
  console.log('Received Contact Form Submission:');
  console.log('Name:', name);
  console.log('Email:', email);
  console.log('Message:', message);
  
  // Simulate processing delay
  setTimeout(() => {
    res.status(200).json({ 
      success: true, 
      message: 'Message received successfully!',
      data: { name, email } 
    });
  }, 1000);
});

// Helper for Java integration demo
app.get('/api/proxy/java-service', async (req, res) => {
  try {
     // This would call the Spring Boot service in a real microservices architecture
     // const response = await fetch('http://localhost:8080/api/java-status');
     // const data = await response.json();
     res.json({ message: "Mock response from Microservice Link" });
  } catch (error) {
     res.status(500).json({ error: "Service unavailable" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
