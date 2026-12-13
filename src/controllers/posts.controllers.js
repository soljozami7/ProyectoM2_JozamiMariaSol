import {
    getAllposts, 
    getPostById, 
    getPostByAuthorId, 
    updatePost, 
    createPost, 
    deletePost   

} from '../services/post.services.js'; 
import { postCreateSchema, postUpdateSchema, parseWithSchema } from "../utils/validation.js";


const getAll = async (req, res, next) => {
    try {
        const posts = await getAllposts ();
        res.json(posts);
    } catch (error) {
     next (error)   
    }
};

const getById = async (req, res, next) => {
 try {
        const post = await getPostsById(req.params.id);
        if(!author) return res.status(404).json({error:"Post not found"});
        res.json(post);
    } catch (error) {
    next(error);
    }
};


const getByAuthorId = async (req, res, next) => {
    try {
        const posts = await getPostByAuthorId(req.params.authorId);
        res.json(posts);
    } catch (err) {
        next (err);
    }
};


const create = async (req, res, next) => {
    try { 
        const parsed = parseWithSchema(postCreateSchema, req.body);

        if (!parsed.success) {
            return res.status(400).json({error: parsed.error});
        }
        const {title, content, author_id, published} = parsed.data;
        const post = await createPost({
            title,
            content, 
            author_id, 
            published,
        });
        res.status(201).json(post);
    } catch (error) {
        if (error.code === "23503")
         return res.status(400).json({error: "author_id no existe"})       
        next (error);    
    }
};


const update = async (req, res, next) => {
  try {
    const parsed = parseWithSchema(postUpdateSchema, req.body);

    if (!parsed.success) {
      return res.status(400).json({ error: parsed.error });
    }

    const { title, content, author_id, published } = parsed.data;

    const post = await updatePost(req.params.id, {
      title,
      content,
      author_id,
      published,
    });
    if (!post) return res.status(404).json({ error: "Post no encontrado" });
    res.json(post);
  } catch (err) {
    if (err.code === "23503")
      return res.status(400).json({ error: "author_id no existe" });
    next(err);
  }
};

const remove = async (req, res, next) => {
  try {
    const deleted = await deletePost(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Post no encontrado" });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};



export { getAll, getById, getByAuthorId, create, update, remove}