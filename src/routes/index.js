export {protectRouteMiddleware} from './protectRouteMiddleware.js'
import { getAllUsersRoute } from './getAllUsersRoute.js';
import { getUserConversationsRoute } from './getUserConversationsRoute.js';
import { createConversationRoute } from './createConversationRoute.js';

export const routes = [
    getUserConversationsRoute,
    getAllUsersRoute,
    createConversationRoute
];