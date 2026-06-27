const express = require("express")
const mongoose = require("mongoose")
const app = express()

app.use(express.json())
app.use(express.urlencoded({ extends: true }))

const connectDB = require("./config/db")



app.use("/api/user", require("./routes/user.route"))

app.get("/", (req, res) => {
    res.send("Server is live")
})

connectDB()
app.listen(3000, () => {
    console.log("Server is running on port 3000")
})

// /api/user/create