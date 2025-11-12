const express = require("express")
const router = express.Router()
const Game = require("../models/Game")

// GET all games
router.get("/", async (req, res) => {
  try {
    const games = await Game.find().sort({ createdAt: -1 })
    res.json(games)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// GET single game
router.get("/:id", async (req, res) => {
  try {
    const game = await Game.findById(req.params.id)
    if (!game) {
      return res.status(404).json({ message: "Juego no encontrado" })
    }
    res.json(game)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// POST new game
router.post("/", async (req, res) => {
  const game = new Game({
    title: req.body.title,
    platform: req.body.platform,
    genre: req.body.genre,
    coverImage: req.body.coverImage || "",
    rating: req.body.rating || 0,
    status: req.body.status || "backlog",
    hoursPlayed: req.body.hoursPlayed || 0,
  })

  try {
    const newGame = await game.save()
    res.status(201).json(newGame)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

// PUT update game
router.put("/:id", async (req, res) => {
  try {
    const game = await Game.findById(req.params.id)
    if (!game) {
      return res.status(404).json({ message: "Juego no encontrado" })
    }

    if (req.body.title) game.title = req.body.title
    if (req.body.platform) game.platform = req.body.platform
    if (req.body.genre) game.genre = req.body.genre
    if (req.body.coverImage !== undefined) game.coverImage = req.body.coverImage
    if (req.body.rating !== undefined) game.rating = req.body.rating
    if (req.body.status) game.status = req.body.status
    if (req.body.hoursPlayed !== undefined) game.hoursPlayed = req.body.hoursPlayed

    const updatedGame = await game.save()
    res.json(updatedGame)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

// DELETE game
router.delete("/:id", async (req, res) => {
  try {
    const game = await Game.findById(req.params.id)
    if (!game) {
      return res.status(404).json({ message: "Juego no encontrado" })
    }

    await game.deleteOne()
    res.json({ message: "Juego eliminado correctamente" })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

module.exports = router
