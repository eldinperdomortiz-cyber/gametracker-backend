const mongoose = require("mongoose")

const reviewSchema = new mongoose.Schema(
  {
    gameId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Game",
      required: true,
    },
    gameTitle: {
      type: String,
      required: true,
    },
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
    },
    content: {
      type: String,
      required: true,
      trim: true,
    },
  },
  {
    timestamps: true,
  },
)

// Index para búsquedas
reviewSchema.index({ gameId: 1 })
reviewSchema.index({ gameTitle: "text", content: "text" })

module.exports = mongoose.model("Review", reviewSchema)
