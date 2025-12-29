import Users from '../models/Users.js'

export const getUser = async (userId) => {
    const user = await Users.findOne({ id: userId });
    return user;
}