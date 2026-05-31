import express from 'express';
import {
    getAllNote,
    getNoteById,
    createNote,
    deleteNote,
} from '../controllers/noteController';

const router = express.Router();

router.get("/", getAllNote);
router.get("/:id", getNoteById);
router.post("/", createNote);
router.delete("/:id", deleteNote);

export default router;