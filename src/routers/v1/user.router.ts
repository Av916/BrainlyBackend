import express from "express"
import { authMiddleware } from "../../middlewares/auth.middleware";
import { meController } from "../../controllers/me.controller";
const userRouter = express.Router()

userRouter.get('/', authMiddleware, meController)


export default userRouter;