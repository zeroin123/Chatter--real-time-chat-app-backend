import Conversations from '../models/Conversations.js'

export const createConversation = async(name,memberIds)=>{
    const newConvo = await Conversations.create({
        name,
        memberIds,
        messages: []
    })
    return newConvo._id.toString();
}