require('dotenv').config();

const express = require('express');
const cors = require('cors');
const rateLimit = require('express-rate-limit');

const aiRoutes = require('./src/routes/aiRoutes');
const trackingRoutes = require('./src/routes/trackingRoutes');

const app = express();
app.set('trust proxy', 1);

// CORS
const allowedOrigins = [
  "https://your-website.com",
];

app.use(cors({
  origin: function(origin, callback) {

    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error("Blocked by CORS"));
    }
  }
}));

app.use(express.json());

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100
});

app.use(limiter);

// API key protection
app.use((req, res, next) => {

  // allow OPTIONS requests
  if (req.method === "OPTIONS") {
    return next();
  }

  const key = req.headers['x-api-key'];

  if (key !== process.env.INTERNAL_API_KEY) {
    return res.status(403).json({
      error: "Forbidden"
    });
  }

  next();
});

// Routes
app.use('/', aiRoutes);

app.use('/', trackingRoutes);

// Health check
app.get('/', (req, res) => {
  res.send("AI Backend Running 🚀");
});

// Server
app.listen(process.env.PORT || 3000, () => {
  console.log("Server running");
});