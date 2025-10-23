import { Response } from 'express';
import { prisma } from '../utils/prisma';
import { AuthRequest } from '../middleware/auth.middleware';
import { getPhilosophicalResponse } from '../services/ai.service';

export const chat = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { message } = req.body;
    const userId = req.user?.userId;

    if (!userId) {
      res.status(401).json({ error: 'Not authenticated' });
      return;
    }

    if (!message || typeof message !== 'string') {
      res.status(400).json({ error: 'Message is required' });
      return;
    }

    // Get user context for personalized responses
    const userContext = await prisma.user.findUnique({
      where: { id: userId },
      include: {
        profile: true,
        philosophicalAlignment: true,
      },
    });

    // Get recent chat history
    const recentMessages = await prisma.chatMessage.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      take: 10,
    });

    // Save user message
    await prisma.chatMessage.create({
      data: {
        userId,
        role: 'user',
        content: message,
      },
    });

    // Get AI response
    const assistantResponse = await getPhilosophicalResponse(
      message,
      userContext,
      recentMessages.reverse()
    );

    // Save assistant message
    await prisma.chatMessage.create({
      data: {
        userId,
        role: 'assistant',
        content: assistantResponse,
      },
    });

    res.json({ message: assistantResponse });
  } catch (error) {
    console.error('Chat error:', error);
    res.status(500).json({ error: 'Failed to process chat message' });
  }
};

export const getHistory = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user?.userId;
    const { limit = '50', offset = '0' } = req.query;

    if (!userId) {
      res.status(401).json({ error: 'Not authenticated' });
      return;
    }

    const messages = await prisma.chatMessage.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      take: parseInt(limit as string),
      skip: parseInt(offset as string),
    });

    res.json(messages.reverse());
  } catch (error) {
    console.error('Get history error:', error);
    res.status(500).json({ error: 'Failed to get chat history' });
  }
};

export const provideFeedback = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { messageId, feedback } = req.body;

    // In a production app, you would store this feedback
    // for improving the AI responses
    res.json({ message: 'Feedback received, thank you!' });
  } catch (error) {
    console.error('Feedback error:', error);
    res.status(500).json({ error: 'Failed to submit feedback' });
  }
};
