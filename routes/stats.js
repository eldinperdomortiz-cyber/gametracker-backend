const express = require("express")
const router = express.Router()
const Game = require("../models/Game")
const Review = require("../models/Review")

// GET statistics
router.get("/", async (req, res) => {
  try {
    const games = await Game.find()

    // Basic stats
    const totalGames = games.length
    const totalHours = games.reduce((sum, game) => sum + game.hoursPlayed, 0)
    const avgRating = totalGames > 0 ? games.reduce((sum, game) => sum + game.rating, 0) / totalGames : 0

    // Count by status
    const byStatus = {
      playing: games.filter((g) => g.status === "playing").length,
      completed: games.filter((g) => g.status === "completed").length,
      backlog: games.filter((g) => g.status === "backlog").length,
      wishlist: games.filter((g) => g.status === "wishlist").length,
    }

    // Count by genre
    const genreMap = {}
    games.forEach((game) => {
      genreMap[game.genre] = (genreMap[game.genre] || 0) + 1
    })
    const byGenre = Object.entries(genreMap)
      .map(([genre, count]) => ({ genre, count }))
      .sort((a, b) => b.count - a.count)

    // Top rated games
    const topRated = games
      .filter((g) => g.rating > 0)
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 5)
      .map((g) => ({ title: g.title, rating: g.rating }))

    res.json({
      totalGames,
      totalHours,
      averageRating: Number.parseFloat(avgRating.toFixed(1)),
      completedGames: byStatus.completed,
      byStatus,
      byGenre,
      topRated,
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

module.exports = router
