import { Response } from 'express';
import { prisma } from '../utils/prisma';
import { AuthRequest } from '../middleware/auth.middleware';

export const getAllPaths = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { philosophy, difficulty } = req.query;

    const paths = await prisma.learningPath.findMany({
      where: {
        isPublished: true,
        ...(philosophy && { philosophy: philosophy as string }),
        ...(difficulty && { difficulty: difficulty as string }),
      },
      include: {
        modules: {
          select: {
            id: true,
            title: true,
            type: true,
            order: true,
            estimatedMinutes: true,
          },
          orderBy: { order: 'asc' },
        },
      },
      orderBy: { order: 'asc' },
    });

    res.json(paths);
  } catch (error) {
    console.error('Get paths error:', error);
    res.status(500).json({ error: 'Failed to get learning paths' });
  }
};

export const getPath = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const path = await prisma.learningPath.findUnique({
      where: { id },
      include: {
        modules: {
          include: {
            lessons: { orderBy: { order: 'asc' } },
            exercises: { orderBy: { order: 'asc' } },
          },
          orderBy: { order: 'asc' },
        },
      },
    });

    if (!path) {
      res.status(404).json({ error: 'Learning path not found' });
      return;
    }

    res.json(path);
  } catch (error) {
    console.error('Get path error:', error);
    res.status(500).json({ error: 'Failed to get learning path' });
  }
};

export const enrollInPath = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const userId = req.user?.userId;

    if (!userId) {
      res.status(401).json({ error: 'Not authenticated' });
      return;
    }

    // Check if path exists
    const path = await prisma.learningPath.findUnique({ where: { id } });
    if (!path) {
      res.status(404).json({ error: 'Learning path not found' });
      return;
    }

    // Check if already enrolled
    const existing = await prisma.learningProgress.findUnique({
      where: { userId_pathId: { userId, pathId: id } },
    });

    if (existing) {
      res.status(400).json({ error: 'Already enrolled in this path' });
      return;
    }

    const progress = await prisma.learningProgress.create({
      data: {
        userId,
        pathId: id,
        progress: 0,
        completedModules: [],
      },
    });

    res.status(201).json(progress);
  } catch (error) {
    console.error('Enroll in path error:', error);
    res.status(500).json({ error: 'Failed to enroll in learning path' });
  }
};

export const getProgress = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { userId } = req.params;

    if (req.user?.userId !== userId) {
      res.status(403).json({ error: 'Not authorized' });
      return;
    }

    const progress = await prisma.learningProgress.findMany({
      where: { userId },
      include: {
        path: {
          select: {
            id: true,
            title: true,
            description: true,
            philosophy: true,
            difficulty: true,
            imageUrl: true,
          },
        },
      },
      orderBy: { lastAccessedAt: 'desc' },
    });

    res.json(progress);
  } catch (error) {
    console.error('Get progress error:', error);
    res.status(500).json({ error: 'Failed to get learning progress' });
  }
};

export const updateProgress = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { userId, pathId } = req.params;
    const { currentModuleId, completedModules, progress } = req.body;

    if (req.user?.userId !== userId) {
      res.status(403).json({ error: 'Not authorized' });
      return;
    }

    const updatedProgress = await prisma.learningProgress.update({
      where: { userId_pathId: { userId, pathId } },
      data: {
        currentModuleId,
        completedModules,
        progress,
        lastAccessedAt: new Date(),
      },
    });

    res.json(updatedProgress);
  } catch (error) {
    console.error('Update progress error:', error);
    res.status(500).json({ error: 'Failed to update learning progress' });
  }
};
