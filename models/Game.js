const mongoose = require("mongoose")

const gameSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    platform: {
      type: String,
      required: true,
      trim: true,
    },
    genre: {
      type: String,
      required: true,
      trim: true,
    },
    coverImage: {
      type: String,
      default: "",
    },
    rating: {
      type: Number,
      min: 0,
      max: 5,
      default: 0,
    },
    status: {
      type: String,
      enum: ["playing", "completed", "backlog", "wishlist"],
      default: "backlog",
    },
    hoursPlayed: {
      type: Number,
      default: 0,
      min: 0,
    },
  },
  {
    timestamps: true,
  },
)

// Index para búsquedas más rápidas
gameSchema.index({ title: "text", genre: "text" })

module.exports = mongoose.model("Game", gameSchema)
