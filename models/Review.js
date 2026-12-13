// TODO: write the schema and model for Review.
import mongoose from "mongoose";
const reviewSchema = new mongoose({
    restaurant :{
        type : mongoose.Schema.Types.ObjectId,
        ref : 're'
    }
})
