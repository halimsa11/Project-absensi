import {sign,verify} from 'hono/jwt'

const SECRET = process.env.JWT_SECRET

if (!SECRET) {
    throw new error ('jwt_secret belum diset di envirotment variable');
}