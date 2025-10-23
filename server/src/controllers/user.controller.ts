import { Response } from 'express';
import { prisma } from '../utils/prisma';
import { AuthRequest } from '../middleware/auth.middleware';

export const getUser = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const user = await prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        avatar: true,
        bio: true,
        location: true,
        profession: true,
        birthDate: true,
        createdAt: true,
        profile: true,
        philosophicalAlignment: true,
      },
    });

    if (!user) {
      res.status(404).json({ error: 'User not found' });
      return;
    }

    res.json(user);
  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({ error: 'Failed to get user' });
  }
};

export const updateUser = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { firstName, lastName, avatar, bio, location, profession, birthDate } = req.body;

    // Check authorization
    if (req.user?.userId !== id) {
      res.status(403).json({ error: 'Not authorized to update this user' });
      return;
    }

    const user = await prisma.user.update({
      where: { id },
      data: {
        firstName,
        lastName,
        avatar,
        bio,
        location,
        profession,
        birthDate: birthDate ? new Date(birthDate) : undefined,
      },
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        avatar: true,
        bio: true,
        location: true,
        profession: true,
        birthDate: true,
        updatedAt: true,
      },
    });

    res.json(user);
  } catch (error) {
    console.error('Update user error:', error);
    res.status(500).json({ error: 'Failed to update user' });
  }
};

export const updateProfile = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { lifeGoals, challenges, values, interests, preferredLearningStyle, dailyReflectionTime } = req.body;

    // Check authorization
    if (req.user?.userId !== id) {
      res.status(403).json({ error: 'Not authorized to update this profile' });
      return;
    }

    const profile = await prisma.userProfile.upsert({
      where: { userId: id },
      update: {
        lifeGoals,
        challenges,
        values,
        interests,
        preferredLearningStyle,
        dailyReflectionTime,
      },
      create: {
        userId: id,
        lifeGoals,
        challenges,
        values,
        interests,
        preferredLearningStyle,
        dailyReflectionTime,
      },
    });

    res.json(profile);
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({ error: 'Failed to update profile' });
  }
};

export const updatePhilosophicalAlignment = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const { id } = req.params;
    const { stoicism, existentialism, epicureanism, buddhism, humanism, pragmatism } = req.body;

    // Check authorization
    if (req.user?.userId !== id) {
      res.status(403).json({ error: 'Not authorized to update this alignment' });
      return;
    }

    // Calculate primary and secondary philosophies
    const scores = {
      stoicism,
      existentialism,
      epicureanism,
      buddhism,
      humanism,
      pragmatism,
    };

    const sortedPhilosophies = Object.entries(scores)
      .sort(([, a], [, b]) => b - a)
      .map(([name]) => name);

    const alignment = await prisma.philosophicalAlignment.upsert({
      where: { userId: id },
      update: {
        stoicism,
        existentialism,
        epicureanism,
        buddhism,
        humanism,
        pragmatism,
        primaryPhilosophy: sortedPhilosophies[0],
        secondaryPhilosophy: sortedPhilosophies[1],
        lastAssessmentDate: new Date(),
      },
      create: {
        userId: id,
        stoicism,
        existentialism,
        epicureanism,
        buddhism,
        humanism,
        pragmatism,
        primaryPhilosophy: sortedPhilosophies[0],
        secondaryPhilosophy: sortedPhilosophies[1],
      },
    });

    res.json(alignment);
  } catch (error) {
    console.error('Update alignment error:', error);
    res.status(500).json({ error: 'Failed to update philosophical alignment' });
  }
};
