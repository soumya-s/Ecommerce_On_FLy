import express from 'express';
import 'dotenv/config';
import './config/db.js';
import connectDB from './config/db.js';


import booksRoute from './routes/booksRoute.js';
import cors from "cors";
const app = express();

await connectDB();
app.use(express.json());
app.use(cors());
app.use('/books', booksRoute);

// app.use (bodyParser.json());

app.get('/',(req,res)=>{
    console.log("inside get");
    res.send("get api");
});


app.use('/books', booksRoute);


app.listen(process.env.PORT,()=>{
    console.log("trial");

    
})


