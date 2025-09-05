const express = require('express');
const app = express();
require('dotenv').config();
const cors = require('cors');

// Import DB connection
const dbConnect = require('./config/db');
dbConnect();

// Middleware
app.use(express.json());

// ✅ Proper CORS config
const corsOptions = {
  origin: 'http://localhost:5173', 
  credentials: true, 
  methods: ['GET', 'POST', 'PUT', 'DELETE'], // 
  allowedHeaders: ['Content-Type', 'Authorization'], 
};


app.use(cors(corsOptions));

const cookieParser = require("cookie-parser");
app.use(cookieParser());


// Routes
const routes = require('./routes/user');
app.use('/api/v1', routes);

// Server
const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
