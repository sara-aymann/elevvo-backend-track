import { Request, Response } from 'express';

// Mock data — same idea as your Module 2 users array
const users = [
  { id: 1, name: "Ali", role: "Developer" },
  { id: 2, name: "Sara", role: "Designer" }
];

export const getAllUsers = (_req: Request, res: Response): void => {
  res.status(200).json(users);
};

export const getUserProfile = (req: Request, res: Response): void => {
  const userId = req.params.id;
  res.status(200).json({ id: userId, name: "Elevvo Intern", status: "Active" });
};

export const getHealthStatus = (_req: Request, res: Response): void => {
  res.status(200).json({
    status: "OK",
    timestamp: new Date().toISOString()
  });
};