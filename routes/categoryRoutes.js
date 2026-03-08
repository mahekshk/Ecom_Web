import express from "express";
import { isAdmin, requireSignIn } from "./../middlewares/authMiddleware.js";
import { categoryController, CreateCategoryController, deletecategoryController, singleCategoryController, UpdateCategoryController } from "../controllers/categoryController.js";

const router = express.Router()

//routes
// create category
router.post(
    "/create-category",
    requireSignIn,
    isAdmin,
    CreateCategoryController
  );

  //update category
  router.put('/update-category/:id',requireSignIn, isAdmin, UpdateCategoryController)

  //getAll category
  router.get('/get-category', categoryController)

  //single category
  router.get('/single-category/:slug', singleCategoryController)

  //delete category
  router.delete('/delete-category/:id', requireSignIn, isAdmin, deletecategoryController)
  



export default router
