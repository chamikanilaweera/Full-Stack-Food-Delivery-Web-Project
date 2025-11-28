import mongoose from "mongoose";

export const connectDB =async () => {
    (await mongoose.connect('mongodb+srv://chamika:124681sl@cluster0.nxnxqyd.mongodb.net/food-del')).isObjectIdOrHexString(()=>console.log("DB Connected"));
}