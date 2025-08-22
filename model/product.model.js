import mongoose from "mongoose";

const productSchema = mongoose.Schema({
    name:{
        type:String
    },
    price:{
        type:Number
    },
    description:{
        type:String
    }
});

export const Product = mongoose.model("product",productSchema);