import { asyncHandler } from "../utils/AyncHandler.js"
import { ApiError } from "../utils/ApiError.js"
import { GoogleGenAI } from "@google/genai"
import { apiResponse } from "../utils/ApiResponse.js"
import { Identity } from "../models/Identity.models.js"

const AI = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
})

const chat = asyncHandler(async (req, res) => {
    const { message } = req.body

    if (typeof message !== "string" || !message.trim()) {
        throw new ApiError(400, "Message is required")
    }

    if (!process.env.GEMINI_API_KEY) {
        throw new ApiError(500, "Gemini API key is not configured")
    }

    const gemini = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY })
    const interaction = await gemini.interactions.create({
        model: "gemini-3.5-flash-lite",
        input: message.trim(),
    })

    const reply = interaction.output_text
    if (typeof reply !== "string" || !reply.trim()) {
        throw new ApiError(502, "Gemini returned no text")
    }

    return res
        .status(200)
        .json(new apiResponse(200, { reply }, "Chat response"))
})

const movieSearch = asyncHandler(async (req, res) => {
    const { Nameofthemovie } = req.body

    if (!Nameofthemovie || typeof Nameofthemovie !== "string" || !Nameofthemovie.trim()) {
        throw new ApiError(400, "Movie name is required")
    }
    const url = `https://www.omdbapi.com/?apikey=${process.env.MOVIE_DATABASE_API_KEY}&t=${encodeURIComponent(Nameofthemovie)}`
    const r = await fetch(url)
    const data = await r.json()
    if (!data || data.Response === "False") {
        throw new ApiError(404, "Movie not found")
    }

    const similarMovies = await AI.models.generateContent({
        model: "gemini-3.5-flash-lite",
        contents: `Find similar movies to ${Nameofthemovie} and provide a brief description for each.`,
    })

    return res.status(200).json(new apiResponse(200, { ...data, similarMovies: similarMovies.text }, "Movie search response"))

})

const signUp = asyncHandler(async (req, res) => {

    const { username, email, displayName, phoneNumber, password, role } = req.body

    console.log("User-name: ", username)
    console.log("Email: ", email)
    console.log("Display Name: ", displayName)
    console.log("Phone Number: ", phoneNumber)
    console.log("Password: ", password)
    console.log("Role: ", role)

    if (!username || !email || !displayName || !password) {
        throw new ApiError(400, "Missing required fields")
    }

    const existingIdentity = await Identity.findOne({
        $or: [
            { username: username.toLowerCase().trim() },
            { email: email.toLowerCase().trim() },
            ...(phoneNumber ? [{ phoneNumber: phoneNumber.trim() }] : [])
        ]
    }).select("_id")

    if (existingIdentity) {
        throw new ApiError(409, "User already exists")
    }

    const identity = await Identity.create({
        username: username.toLowerCase().trim(),
        email: email.toLowerCase().trim(),
        displayName: displayName.trim(),
        phoneNumber: phoneNumber ? phoneNumber.trim() : undefined,
        password,
        role
    })

    return res.status(201).json(new apiResponse(201, identity, "User created successfully"))
})

export { chat, movieSearch, signUp }
