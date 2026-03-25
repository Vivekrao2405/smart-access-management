import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Basic health check route
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ok', message: 'Smart Access API is running' });
});

// Mock login endpoint simulating auth
app.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body;
  
  if (username === 'admin' && password === 'admin') {
    return res.json({ id: 1, name: 'Admin User', role: 'admin', username });
  } else if (username === 'user' && password === 'user') {
    return res.json({ id: 2, name: 'Employee User', role: 'user', username });
  }
  
  return res.status(401).json({ message: 'Invalid credentials' });
});

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
