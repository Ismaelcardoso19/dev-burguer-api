import jwt from 'jsonwebtoken'
import auth from '../../config/auth.js';


const authMiddleware = (request, response, next) => {
    console.log(request.headers);

    const authToken = request.headers.authorization

    if (!authToken) {
        return response.status(401).json({ error: 'Token not provided' })
    }

    const token = authToken.split(' ')[1]

    try {

        jwt.verify(token, auth.secret, (error, decoded) => {
            if (error) {
                throw Error()

            }

            request.userId = decoded.id;
            request.userName = decoded.name;
            request.userIsAdmin = decoded.admin
        })


    } catch (_error) {
        return response.status(401).json({ error: 'Invalid Token' })
    }

    return next();
};

export default authMiddleware;
