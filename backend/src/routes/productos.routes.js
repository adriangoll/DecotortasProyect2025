import { Router } from "express";
import {getProductos, getProductoById, updateProducto,
    createProducto, deleteProducto}  from "../controllers/productos.controller.js";

const router = Router();

// Definir las rutas para productos
router.get("/", getProductos);
router.get("/:id", getProductoById);
router.post("/", createProducto);
router.put("/:id", updateProducto);
router.delete("/:id", deleteProducto);

export default router;