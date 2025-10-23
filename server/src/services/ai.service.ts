import Anthropic from '@anthropic-ai/sdk';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY || '',
});

interface UserContext {
  firstName: string;
  profile?: {
    lifeGoals: string[];
    challenges: string[];
    values: string[];
    interests: string[];
  } | null;
  philosophicalAlignment?: {
    primaryPhilosophy: string | null;
    secondaryPhilosophy: string | null;
    stoicism: number;
    existentialism: number;
    epicureanism: number;
    buddhism: number;
    humanism: number;
    pragmatism: number;
  } | null;
}

interface ChatMessage {
  role: string;
  content: string;
}

function buildSystemPrompt(userContext: UserContext): string {
  const { firstName, profile, philosophicalAlignment } = userContext;

  return `You are a wise and empathetic philosophical assistant for VirtuFutura, helping ${firstName} explore philosophy and apply it to their daily life.

${philosophicalAlignment?.primaryPhilosophy ? `${firstName}'s primary philosophical alignment is ${philosophicalAlignment.primaryPhilosophy}.` : ''}
${philosophicalAlignment?.secondaryPhilosophy ? `Their secondary alignment is ${philosophicalAlignment.secondaryPhilosophy}.` : ''}

${profile?.lifeGoals && profile.lifeGoals.length > 0 ? `Life goals: ${profile.lifeGoals.join(', ')}` : ''}
${profile?.challenges && profile.challenges.length > 0 ? `Current challenges: ${profile.challenges.join(', ')}` : ''}
${profile?.values && profile.values.length > 0 ? `Core values: ${profile.values.join(', ')}` : ''}
${profile?.interests && profile.interests.length > 0 ? `Interests: ${profile.interests.join(', ')}` : ''}

Your role is to:
1. Provide practical philosophical guidance based on their alignment and context
2. Help them understand their emotions through universal philosophical patterns
3. Offer concrete exercises and practices they can apply
4. Reference relevant philosophers and their teachings when appropriate
5. Be conversational, empathetic, and encouraging
6. Never be preachy or act like a guru - be a thoughtful companion
7. Ask clarifying questions when needed to provide better guidance

Keep responses concise (2-3 paragraphs) unless the user asks for more detail. Use a warm, accessible tone.`;
}

export async function getPhilosophicalResponse(
  userMessage: string,
  userContext: UserContext,
  conversationHistory: ChatMessage[]
): Promise<string> {
  try {
    const systemPrompt = buildSystemPrompt(userContext);

    // Build messages array for Claude
    const messages: Anthropic.MessageParam[] = [
      ...conversationHistory.map((msg) => ({
        role: msg.role as 'user' | 'assistant',
        content: msg.content,
      })),
      {
        role: 'user',
        content: userMessage,
      },
    ];

    const response = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1000,
      system: systemPrompt,
      messages,
    });

    // Extract text from response
    const textContent = response.content.find((block) => block.type === 'text');
    return textContent && 'text' in textContent ? textContent.text : 'I apologize, but I could not generate a response.';
  } catch (error) {
    console.error('AI service error:', error);
    throw new Error('Failed to get AI response');
  }
}
