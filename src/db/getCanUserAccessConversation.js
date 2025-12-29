import { getConversation } from './getConversation.js';

export const getCanUserAccessConversation = async (userId, conversationId) => {
    const conversation = await getConversation(conversationId);
    return conversation.memberIds.includes(userId);
}