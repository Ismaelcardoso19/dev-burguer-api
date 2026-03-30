
import * as Yup from 'yup';
import bcrypt from 'bcrypt';
import User from '../models/User.js';
import jwt from 'jsonwebtoken'
import auth from '../../config/auth.js';


class SessionController {
    async store(request, response) {

        const schema = Yup.object({

            email: Yup.string().email().required(),
            password: Yup.string().min(6).required(),

        });

        const emailOrPasswordIncorrect = () => {
            return response.status(400).json({ error: 'Email or password incorrect!' })
        }

        try {
            await schema.validate(request.body, { abortEarly: false })
        } catch (err) {
            return response.status(400).json({ error: err.errors })
        }

        const { email, password } = request.body;


        const existingUser = await User.findOne({
            where: {
                email
            }
        })

        if (!existingUser) {
            emailOrPasswordIncorrect();
        }

        const isPasswordCorrect = await bcrypt.compare(password, existingUser.password_hash);

        if (!isPasswordCorrect) {
            return response.status(400).json({ error: 'Validation incorrect!' })
        }

        const token = jwt.sign({ id: existingUser.id, admin: existingUser.admin, name: existingUser.name },
            auth.secret,
            {
                expiresIn: auth.expiresIn,
            });
        return response.status(200).json({

            id: existingUser.id,
            name: existingUser.name,
            email: existingUser.email,
            admin: existingUser.admin,
            token,



        })
    }

}

export default new SessionController();
