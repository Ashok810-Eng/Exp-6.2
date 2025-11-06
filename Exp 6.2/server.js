const express = require("express")
const bodyParser = require("body-parser")
const bankingRoutes = require("./routes/bankingRoutes")

const app = express()
app.use(bodyParser.json())
app.use("/api", bankingRoutes)

app.listen(3000)
