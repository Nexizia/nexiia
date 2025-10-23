import { Response } from 'express';
import { prisma } from '../utils/prisma';
import { AuthRequest } from '../middleware/auth.middleware';

export const getChallenges = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { philosophy, type } = req.query;

    const challenges = await prisma.challenge.findMany({
      where: {
        ...(philosophy && { philosophy: philosophy as string }),
        ...(type && { type: type as string }),
      },
      include: {
        participants: {
          select: {
            userId: true,
            status: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    res.json(challenges);
  } catch (error) {
    console.error('Get challenges error:', error);
    res.status(500).json({ error: 'Failed to get challenges' });
  }
};

export const getChallenge = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const challenge = await prisma.challenge.findUnique({
      where: { id },
      include: {
        participants: {
          include: {
            user: {
              select: {
                id: true,
                firstName: true,
                lastName: true,
                avatar: true,
              },
            },
          },
        },
      },
    });

    if (!challenge) {
      res.status(404).json({ error: 'Challenge not found' });
      return;
    }

    res.json(challenge);
  } catch (error) {
    console.error('Get challenge error:', error);
    res.status(500).json({ error: 'Failed to get challenge' });
  }
};

export const participateInChallenge = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const { id } = req.params;
    const userId = req.user?.userId;

    if (!userId) {
      res.status(401).json({ error: 'Not authenticated' });
      return;
    }

    // Check if already participating
    const existing = await prisma.userChallenge.findUnique({
      where: { userId_challengeId: { userId, challengeId: id } },
    });

    if (existing) {
      res.status(400).json({ error: 'Already participating in this challenge' });
      return;
    }

    const participation = await prisma.userChallenge.create({
      data: {
        userId,
        challengeId: id,
        status: 'active',
        progress: 0,
      },
    });

    res.status(201).json(participation);
  } catch (error) {
    console.error('Participate in challenge error:', error);
    res.status(500).json({ error: 'Failed to participate in challenge' });
  }
};

export const updateChallengeProgress = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const { id } = req.params;
    const userId = req.user?.userId;
    const { progress, status } = req.body;

    if (!userId) {
      res.status(401).json({ error: 'Not authenticated' });
      return;
    }

    const participation = await prisma.userChallenge.update({
      where: { userId_challengeId: { userId, challengeId: id } },
      data: {
        progress,
        status,
        ...(status === 'completed' && { completedAt: new Date() }),
      },
    });

    res.json(participation);
  } catch (error) {
    console.error('Update challenge progress error:', error);
    res.status(500).json({ error: 'Failed to update challenge progress' });
  }
};
