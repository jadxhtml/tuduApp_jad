import mongoose from 'mongoose'

export const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_CONNECTIONSTRING);

        console.log("ket noi db thanh cong");
    } catch (error) {
        console.error("loi ket noi db: ", error);
        process.exit(1);
    }
}