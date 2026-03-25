import mongoose from 'mongoose'

const connectDb = async () => {
    try {
        await mongoose.connect("")
        console.log("MongoDb is connected")
    } 
    catch (error) 
    {
        console.error(error)
        process.exit(1)

    } finally{

    }
}