const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const app = express();
// Middleware
app.use(cors());
app.use(express.json());
// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/ticketDB')
  .then(() => console.log('Mongo DB Connected...'))
  .catch(err => console.log(err));
const ticketRoute = require('./routes/TicketRoutes');
app.use('/api/tickets', ticketRoute);
app.listen(5000, () => console.log('Server is running on port 5000'));
