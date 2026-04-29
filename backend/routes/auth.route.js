import express from "express"
import { login, logOut, signUP } from "../controllers/auth.controller.js"

const authRouter = express.Router()

authRouter.post("/signup",signUP)
authRouter.post("/login",login)
authRouter.post("/logout",logOut)

export default authRouter