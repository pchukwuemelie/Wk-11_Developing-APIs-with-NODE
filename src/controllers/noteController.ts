import { Request, Response, NextFunction } from 'express';
import Note from '../models/Note';
import { AppError } from '../utils/AppError';

export const getAllNote = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const notes = await Note.find();

        res.status(200).json(notes);
    } catch (error) {
        next(error);
    }
};

export const getNoteById = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const note = await Note.findById(req.params.id);

        if (!note) {
            return next(new AppError("Note not found", 404));
        }

        res.status(200).json(note);
    } catch (error) {
        next(error);
    }
};

export const createNote = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const { title, content } = req.body;

        const note = await Note.create({ 
            title, 
            content,
        });

        res.status(201).json(note);
    } catch (error) {
        next(error);
    }
};

export const deleteNote = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try{
    const note = await Note.findByIdAndDelete(req.params.id);

    if (!note) {
        return next(new AppError("Note not found", 404));
    }

    res.status(200).json({
        message: "Note deleted successfully",
    });
} catch (error) {
    next(error);
}
};
