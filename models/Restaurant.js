// TODO: write the schema and model for Restaurant.
import mongoose from "mongoose";
const restaurantSchema = new mongoose.Schema({
 name :{
    type : string,
    required : true,
    trim : true,
 },
 address :{
    type :string,
    required : true,
    trim : true,
 },
    timestamps :true,
 
})
export const restaurantModel = mongoose.model(restaurantSchema) 