import mongoose, { Schema } from "mongoose"

const IdentitySchema = new Schema({
    username: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
    },
    displayName: {
        type: String,
        required: true,
        trim: true,
    },
    phoneNumber: {
        type: String,
        required: false,
        unique: true,
        sparse: true,
    },
    password: {
        type: String,
        required: true,
        minlength: 6,
    },
    role:{
        type: String,
        enum: ['user','theatre', 'admin'],
        default: 'user',
    },
    isApproved: {
        type: Boolean,
        default: false,
    }
} ,{ timestamps: true })

export const Identity = mongoose.model("Identity", IdentitySchema)

