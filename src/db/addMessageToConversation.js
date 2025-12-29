import Conversations from '../models/Conversations.js';

export const addMessageToConversation = async (
  messageText,
  userId,
  conversationId
) => {
  const newMessage = {
    text: messageText,
    postedById: userId,
  };

  await Conversations.updateOne(
    { _id: conversationId },
    { $push: { messages: newMessage } }
  );
};
