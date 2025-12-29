import Users from '../models/Users.js'

export const getAllUsers = async()=>{
    const allUsers = await Users.find({})
    return allUsers
}