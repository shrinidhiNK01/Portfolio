import express from 'express';
import cors from 'cors';
import sqlite3 from 'sqlite3';
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Database Setup
const db = new sqlite3.Database('./contacts.db', (err) => {
  if (err) {
    console.error('Database opening error: ', err);
  } else {
    console.log('Connected to SQLite database.');
    db.run(`CREATE TABLE IF NOT EXISTS messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      message TEXT NOT NULL,
      timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);
  }
});

// Email Setup (Nodemailer)
const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 465,
  secure: true, // true for 465, false for other ports
  auth: {
    user: process.env.EMAIL_USER || 'your-email@gmail.com', // Sender email
    pass: process.env.EMAIL_PASS || 'your-app-password',    // App password
  },
  // Sometimes required on cloud servers to prevent IPv6 timeout issues
  tls: {
    rejectUnauthorized: false
  }
});

// API Routes
app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body;
  
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'All fields are required.' });
  }

  // 1. Save to Database
  db.run('INSERT INTO messages (name, email, message) VALUES (?, ?, ?)', [name, email, message], function(err) {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Failed to save message to database.' });
    }
    
    // 2. Send Email
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: 'kulkarnishrinidhi0001@gmail.com', // Sending to yourself
      subject: `New Portfolio Message from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
    };

    transporter.sendMail(mailOptions, (error, info) => {
      if (error) {
        console.error('Error sending email:', error);
        // We still return 200 since it was saved to DB, but log email failure
      } else {
        console.log('Email sent: ' + info.response);
      }
    });

    res.status(200).json({ success: true, id: this.lastID, message: 'Message received and stored.' });
  });
});

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
  console.log(`IMPORTANT: Create a .env file in the backend directory with EMAIL_USER and EMAIL_PASS to enable email forwarding.`);
});
