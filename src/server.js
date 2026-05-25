require("dotenv").config();
const app = require('./app');
const PORT = process.env.PORT || 3000;
const connectDB = require("./config/db");
// console.log(process.env.MONGO_URI);
connectDB();




app.listen(PORT,()=>{
    console.log(`Server is running on PORT: ${PORT}`);
});