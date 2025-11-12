const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")
require("dotenv").config()

const app = express()

// Middleware
app.use(cors())
app.use(express.json())

// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI

mongoose
  .connect(MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ MongoDB conectado correctamente"))
  .catch((err) => console.error("❌ Error conectando a MongoDB:", err))

// Import routes
const gamesRouter = require("./routes/games")
const reviewsRouter = require("./routes/reviews")
const statsRouter = require("./routes/stats")

// Use routes
app.use("/api/games", gamesRouter)
app.use("/api/reviews", reviewsRouter)
app.use("/api/stats", statsRouter)

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "ok", message: "GameTracker API está funcionando!!!" })
})

const PORT = process.env.PORT || 3001

app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en puerto ${PORT}`)
})