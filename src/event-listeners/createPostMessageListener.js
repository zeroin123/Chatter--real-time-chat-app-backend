import {
    addMessageToConversation,
    getCanUserAccessConversation,
    getConversation,
} from '../db/index.js';

export const createPostMessageListener = (socket, io) => ({
    name: 'postMessage',
    handler: async ({ text, conversationId }) => {
        const { uid: userId } = socket.user;
        const userIsAuthorized = await getCanUserAccessConversation(userId, conversationId);
        if (userIsAuthorized) {
            await addMessageToConversation(text, userId, conversationId);
            const updatedConversation = await getConversation(conversationId);
            console.log(
                updatedConversation.messages.map(m => ({
                    text: m.text,
                    postedBy: m.postedBy?.name,
                }))
                );

            io.emit('messagesUpdated', updatedConversation.messages);
        }
    },
})