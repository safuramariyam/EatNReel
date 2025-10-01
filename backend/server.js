// filepath: c:\Users\safur\Desktop\zomato\backend\server.js
require('dotenv').config();
const app = require('./src/app');
const connectDB = require('./src/db/db');

connectDB();


console.log('Starting server...');
app.listen(3000, () => {
  console.log('Server is running on port 3000');
});