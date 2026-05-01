import type { Response } from "express";

export const response = {
  ok<T>(res: Response, data: T) {
    return res.status(200).json(data);
  },
  created<T>(res: Response, data: T) {
    return res.status(201).json(data);
  },
  badRequest(res: Response, message: string) {
    return res.status(400).json({ message });
  },
  unauthorized(res: Response, message: string) {
    return res.status(401).json({ message });
  },
  notFound(res: Response, message: string) {
    return res.status(404).json({ message });
  },
};

