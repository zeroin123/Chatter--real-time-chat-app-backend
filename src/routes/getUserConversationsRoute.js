import {getUserConversations} from '../db/index.js'

export const getUserConversationsRoute = {
    method: 'get',
    path: '/users/:id/conversations',
    handler: async(req,res)=>{
        const {id:userId} = req.params
        const user = req.user

        if(user.uid!=userId){
            return res.status(403).json({
                message:'Users can only access their own conversations'
            })
        }
        const conversations = await getUserConversations(userId)
        res.status(200).json(conversations)
    }
}