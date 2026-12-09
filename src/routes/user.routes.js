import { Router } from "express"
import { chat } from "../controllers/user.contollers.js"
import { movieSearch } from "../controllers/user.contollers.js"

const router = Router() //Creating a router object.

router.post("/chat", chat)
router.post("/movie-search", movieSearch)

export default router