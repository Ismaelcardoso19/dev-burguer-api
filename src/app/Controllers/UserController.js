import bcrypt from 'bcrypt';
import User from '../models/User.js';
import * as Yup from 'yup';
import { v4 } from 'uuid';

/*
store -> cria dados
index -> lista todos os dados
show -> mostra um dado especifico
update -> atualiza um dado
destroy -> deleta um dado
delete -> deleta um dado
 */

class UserController {
    async store(request, response) {
        const schema = Yup.object({
            name: Yup.string().required(),
            email: Yup.string().email().required(),
            password: Yup.string().required().min(6).required(),
            admin: Yup.boolean(),
        });
        try {
            schema.validateSync(request.body, {
                abortEarly: false,
                strict: true,
            });
        } catch (err) {
            return response.status(400).json({ error: err.errors });
        }

        const { name, email, password, admin } = request.body;

        const existingUser = await User.findOne({
            where: {
                email,
            },
        });

        if (existingUser) {
            return response.status(400).json({ message: 'Email already taken!' });
        }

        const password_hash = await bcrypt.hash(password, 10);

        const user = await User.create({
            id: v4(),
            name,
            email,
            password_hash,
            admin,
        });
        return response.status(201).json({
            id: user.id,
            name: user.name,
            email: user.email,
            admin: user.admin,
        });
    }
}
export default new UserController();
