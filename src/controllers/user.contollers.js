import { asyncHandler } from "../utils/AyncHandler.js"
import { ApiError } from "../utils/ApiError.js"
import { GoogleGenAI } from "@google/genai"
import { apiResponse } from "../utils/ApiResponse.js"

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

export { chat }
