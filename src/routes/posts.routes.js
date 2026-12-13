import express from "express";
import {getAll, getById, getByAuthorId, create, update, remove} from "../controllers/posts.controllers.js";


router.get("/",getAll);
router.get("/:id", getById);
router.get("/author/:author_id", getByAuthorId)
router.post("/", create);
router.put("/:id", update)
router.delete("/:id", remove);


export default router