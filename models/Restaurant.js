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
 category:{
   type : string,
   required : true,
   trim : true,
 },
 phone:{
   type : string,
   required : false,
   trim : true,
 },
 rating:{
   type : number,
   required : false,
   trim : true,
 },
    timestamps :true,
    isOpen : true,
 
})
export const restaurantModel = mongoose.model(restaurantSchema) 