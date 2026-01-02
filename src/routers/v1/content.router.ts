import { addContent, getContent } from "../../controllers/content.controller"
import { authMiddleware } from "../../middlewares/auth.middleware"
import { createContentSchema } from "../../validators/content.validator"
import { validateRequestBody } from "../../validators/index.validator"
import express from "express"
const contentRouter = express.Router()

contentRouter.post("/", authMiddleware, validateRequestBody(createContentSchema), addContent)

contentRouter.get("/", authMiddleware, getContent)




export default contentRouter