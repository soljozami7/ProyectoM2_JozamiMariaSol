import {
   getAllAuthors,
   getAuthorById,
   createAuthor,
   updateAuthor,
   deleteAuthor,

} from '../services/authors.service.js';
import { authorCreateSchema, authorUpdateSchema, parseWithSchema } from '../utils/validation.js';

const getAll = async (req, res, next) => {
    try {
        const authors = await getAllAuthors();
        res.json(authors);
    } catch (error) {
        next(error);
    }
};

const getById = async (req, res, next) => {
    try {
        const author = await getAuthorById(req.params.id);

        if (!author) {
            return res.status(404).json({ error: "Author not found" });
        }

        res.json(author);

    } catch (error) {
        next(error);
    }
};


const create = async (req, res, next) => {
    try {
        const parsed = parseWithSchema(authorCreateSchema, req.body);
        if (!parsed.success) {
            return res.status(400).json({error: parsed.error});
        }
       const {name, email, bio} = parsed.data;

       const author = await createAuthor({
        name, 
        email, 
        bio
       });
       res.status(201).json(author);
    } catch (error) {
        if (error.code === "23505")
            return res.status (409).json({error: "Email ya esta en uso"});
        next(error);
    }
};


const update = async (req, res, next) => {
    try {
        const parsed = parseWithSchema(authorUpdateSchema,req.body);

        if (!parsed.success) {
            return res.status(400).json({error: parsed.error});}

       const {name, email, bio }  = parsed.data;
       const author = await updateAuthor(req.params.id, {
        name, 
        email, 
        bio
       });

       if(!author){
         return res.status(404).json({error: "Autor no encontrado"});
       } 
       res.json(author);
    } catch (error) {
        if(error.code === "23505")
            return res.status(409).json({error: "Email ya esta en uso"})
        next(error);
    }
};


const remove = async (req, res, next) => {
    try {
        const deleted = await deleteAuthor(req.params.id);
        if (!deleted) return res.status(404).json({error:"Autor no encontrado"});

        res.status(204).send();
    } catch (error) {
        next(error);
    }
};

export { getAll, getById, create, update, remove };