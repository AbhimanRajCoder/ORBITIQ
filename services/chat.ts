import { ChatMessage, ISSPosition, NewsArticle, Astronaut } from '@/types';

/**
 * Build context from dashboard data for the AI chatbot
 */
function buildDashboardContext(
  issPosition: ISSPosition | null,
  issSpeed: number,
  astronauts: Astronaut[],
  newsArticles: NewsArticle[],
  positionHistory: ISSPosition[],
  nearestLocation: string
): string {
  let context = '=== DASHBOARD DATA CONTEXT ===\n\n';

  // ISS Data
  if (issPosition) {
    context += `ISS CURRENT POSITION:\n`;
    context += `- Latitude: ${issPosition.latitude.toFixed(4)}°\n`;
    context += `- Longitude: ${issPosition.longitude.toFixed(4)}°\n`;
    context += `- Speed: ${issSpeed} km/h\n`;
    context += `- Nearest Location: ${nearestLocation}\n`;
    context += `- Tracked Positions: ${positionHistory.length}\n`;
    context += `- Last Updated: ${new Date(issPosition.timestamp * 1000).toISOString()}\n\n`;
  }

  // Astronauts
  if (astronauts.length > 0) {
    context += `ASTRONAUTS IN SPACE: ${astronauts.length}\n`;
    astronauts.forEach((a) => {
      context += `- ${a.name} (${a.craft})\n`;
    });
    context += '\n';
  }

  // News
  if (newsArticles.length > 0) {
    context += `RECENT SPACE NEWS (${newsArticles.length} articles):\n`;
    newsArticles.slice(0, 10).forEach((article, i) => {
      context += `${i + 1}. "${article.title}" - ${article.source.name} (${new Date(article.publishedAt).toLocaleDateString()})\n`;
      if (article.description) {
        context += `   Summary: ${article.description.substring(0, 150)}...\n`;
      }
    });
    context += '\n';
  }

  context += '=== END DASHBOARD DATA ===\n';
  return context;
}

/**
 * Send a message to the AI chatbot via our API route
 */
export async function sendChatMessage(
  userMessage: string,
  chatHistory: ChatMessage[],
  issPosition: ISSPosition | null,
  issSpeed: number,
  astronauts: Astronaut[],
  newsArticles: NewsArticle[],
  positionHistory: ISSPosition[],
  nearestLocation: string
): Promise<string> {
  const context = buildDashboardContext(
    issPosition,
    issSpeed,
    astronauts,
    newsArticles,
    positionHistory,
    nearestLocation
  );

  const systemPrompt = `You are OrbitIQ Assistant, an AI helper embedded in the OrbitIQ space dashboard. You MUST ONLY answer questions using the dashboard data provided below. If a user asks about anything NOT related to ISS tracking, astronauts currently in space, or the space news displayed on the dashboard, respond with: "I can only answer questions about data displayed on the OrbitIQ dashboard, including ISS tracking, astronauts in space, and recent space news."

IMPORTANT RULES:
1. Only use the data provided in the context below
2. Never make up information
3. Never use your general knowledge about the world
4. Be concise and helpful
5. Reference specific data points when answering
6. If asked about historical events, politics, general science, or anything outside the dashboard, politely refuse

${context}`;

  const recentHistory = chatHistory.slice(-10).map((msg) => ({
    role: msg.role,
    content: msg.content,
  }));

  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message: userMessage,
        systemPrompt,
        history: recentHistory,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || `API error: ${response.status}`);
    }

    const data = await response.json();
    return data.response;
  } catch (error) {
    console.error('Chat error:', error);
    throw error;
  }
}
