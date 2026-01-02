import express from "express"
import { signinHandler, signupHandler } from "../../controllers/user.controller";
import { validateRequestBody } from "../../validators/index.validator";
import { signupSchema, signinSchema } from "../../validators/auth.validator";
const authRouter = express.Router()


authRouter.post('/signup', validateRequestBody(signupSchema), signupHandler)
authRouter.post('/signin', validateRequestBody(signinSchema), signinHandler)



export default authRouter;
