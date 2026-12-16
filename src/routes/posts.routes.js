import express from "express";
import {getAll, getById, getByAuthorId, create, update, remove} from "../controllers/posts.controllers.js";


const router = express.Router ()
router.get("/",getAll);
router.get("/author/:author_id", getByAuthorId)
router.get("/:id", getById);
router.post("/", create);
router.put("/:id", update)
router.delete("/:id", remove);


export default router