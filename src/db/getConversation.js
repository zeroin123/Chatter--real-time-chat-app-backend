import Conversations from '../models/Conversations.js'
import { getUser } from './getUser.js';

export const getConversation = async (conversationId) => {
    const conversation = await Conversations.findOne({ _id: conversationId });
    const members = await Promise.all(
        conversation.memberIds.map(id => getUser(id)),
    );
    const usersForMessages = await Promise.all(
        conversation.messages.map(message => getUser(message.postedById)),
    );
    const populatedMessages = conversation.messages.map((message, i) => ({
        ...message._doc,
        postedBy: usersForMessages[i],
    }));
    const populatedConversation = {
        ...conversation._doc,
        members,
        messages: populatedMessages,
    };
    return populatedConversation;
}