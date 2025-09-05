import jwt from "jsonwebtoken"
import { createUser,findUserByEmail } from "../dao/user.dao"
import { ForbiddenError } from "../utils/errorHandler"
import { signToken } from "../utils/helper"

export const registerUser = async( name ,email,password)  => {
    const user = await findUserByEmail({email})
    if(user)  throw new ForbiddenError("User already exitst");

    const newUser = await createUser(name,email,password);
    const token = await signToken({id:newUser._id})
    return token
}