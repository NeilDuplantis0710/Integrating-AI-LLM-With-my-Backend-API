import { Router } from "express"
import { chat } from "../controllers/user.contollers.js"
import { movieSearch } from "../controllers/user.contollers.js"
import { signUp } from "../controllers/user.contollers.js"

const router = Router() //Creating a router object.

router.post("/chat", chat)
router.post("/movie-search", movieSearch)
router.post("/registerUser", signUp)

export default router