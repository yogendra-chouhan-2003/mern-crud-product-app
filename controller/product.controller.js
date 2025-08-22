import { Product } from "../model/product.model.js";

export const Add = async(req,res)=>{
    try{
        let {name,price,description} = req.body;
        
        let product = await Product.create({name,price,description});
        return res.status(201).json({message:"product is created successfully!",product});

    }catch(err){
        console.log(err);
        return res.status(500).json({error:"internal server error!"});
    }
}

export const getAll = async(req,res)=>{
    try{
        let products = await Product.find();
        return res.status(201).json({message:"All products fetched!",products});

    }catch(err){
        console.log(err);
        return res.status(500).json({error:"internal server error!"});
    }
}
export const updateProduct = async(req,res)=>{
    try{
        let id = req.params.id;
        let {name,price,description} = req.body;
        const productData = {}
        if(name)
            productData.name = name
        if(price)
            productData.price = price
        if(description)
            productData.description = description
        let product = await Product.findByIdAndUpdate(id,productData,{new:true});
        return res.status(201).json({message:"product is updated successfully!",product});

    }catch(err){
        console.log(err);
        return res.status(500).json({error:"internal server error!"});
    }
}

export const deleteProduct = async(req,res)=>{
    try{
        let {id} = req.params;
        let product = await Product.findByIdAndDelete(id);
        return res.status(201).json({message:"product is deleted successfully!",product});

    }catch(err){
        console.log(err);
        return res.status(500).json({error:"internal server error!"});
    }
}
