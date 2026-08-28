import { Request, Response } from 'express';
import { prisma } from '../lib/prismaClient';

export const getAllUsers = async (_req: Request, res: Response): Promise<void> => {
  try {
    const users = await prisma.user.findMany({
      select: { id: true, email: true, role: true, createdAt: true },
    });
    res.status(200).json(users);
  } catch (error) {
    console.error('Database error in getAllUsers:', error);
    res.status(500).json({ error: 'Failed to fetch users' });
  }
};

export const getUserProfile = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = Number(req.params.id);

    if (isNaN(userId)) {
      res.status(400).json({ error: 'Invalid user ID' });
      return;
    }

    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, email: true, role: true, createdAt: true },
    });

    if (!user) {
      res.status(404).json({ error: 'User not found' });
      return;
    }

    res.status(200).json(user);
  } catch (error) {
    console.error('Database error in getUserProfile:', error);
    res.status(500).json({ error: 'Failed to fetch user profile' });
  }
};

export const getHealthStatus = async (_req: Request, res: Response): Promise<void> => {
  try {
    // A lightweight query to confirm the database connection is alive
    await prisma.$queryRaw`SELECT 1`;
    res.status(200).json({
      status: 'OK',
      database: 'connected',
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Database error in getHealthStatus:', error);
    res.status(503).json({ status: 'ERROR', database: 'disconnected' });
  }
};