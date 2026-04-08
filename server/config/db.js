import mongoose from 'mongoose'
import 'dotenv/config'

const connectDB = async()=>{
  try{
      console.log("inside connect",process.env.MONGO_URI);
      const connect = await mongoose.connect(process.env.MONGO_URI);
      console.log("connected");
  }catch(e){
    console.error(e.message);
    process.exit(1);
  }
 
}
export default connectDB;
