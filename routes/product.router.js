import express from "express";
import {Add, deleteProduct, getAll, updateProduct} from "../controller/product.controller.js";
const router = express.Router();

router.post("/add",Add);
router.get("/get",getAll);
router.put("/update/:id",updateProduct);
router.delete("/delete/:id",deleteProduct);

export default router;
