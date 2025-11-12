const express = require("express")
const router = express.Router()
const Review = require("../models/Review")
const Game = require("../models/Game")

// GET all reviews
router.get("/", async (req, res) => {
  try {
    const reviews = await Review.find().sort({ createdAt: -1 })
    res.json(reviews)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// GET reviews for a specific game
router.get("/game/:gameId", async (req, res) => {
  try {
    const reviews = await Review.find({ gameId: req.params.gameId }).sort({ createdAt: -1 })
    res.json(reviews)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// POST new review
router.post("/", async (req, res) => {
  try {
    // Verify game exists
    const game = await Game.findById(req.body.gameId)
    if (!game) {
      return res.status(404).json({ message: "Juego no encontrado" })
    }

    const review = new Review({
      gameId: req.body.gameId,
      gameTitle: game.title,
      rating: req.body.rating,
      content: req.body.content,
    })

    const newReview = await review.save()
    res.status(201).json(newReview)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

// PUT update review
router.put("/:id", async (req, res) => {
  try {
    const review = await Review.findById(req.params.id)
    if (!review) {
      return res.status(404).json({ message: "Reseña no encontrada" })
    }

    if (req.body.rating !== undefined) review.rating = req.body.rating
    if (req.body.content) review.content = req.body.content

    const updatedReview = await review.save()
    res.json(updatedReview)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

// DELETE review
router.delete("/:id", async (req, res) => {
  try {
    const review = await Review.findById(req.params.id)
    if (!review) {
      return res.status(404).json({ message: "Reseña no encontrada" })
    }

    await review.deleteOne()
    res.json({ message: "Reseña eliminada correctamente" })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

module.exports = router
