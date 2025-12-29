import Conversations from '../models/Conversations.js'

export const getUserConversations = async(userId)=>{
    const userConversations = await Conversations.find({memberIds:userId})
    return userConversations
}