import { Request, Response, NextFunction } from 'express';
import Message from '../models/Message';
import { sendContactNotification } from '../services/mail.service';

export const submitContact = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { name, email, message } = req.body;
    const contact = await Message.create({ name, email, message, source: 'public' });
    await sendContactNotification(contact);
    return res.status(201).json({ message: 'Message received', contactId: contact.id });
  } catch (error) {
    next(error);
  }
};
