require('dotenv').config();
const PORT = process.env.PORT || 3000;
const connectDB = require('./config/db');
const app = require('./app');


app.listen(PORT,async () => {
    await connectDB();
    console.log(`Server is running on port ${PORT}`);
});     