const express = require("express")
const router = express.Router()
const bankingController = require("../controllers/bankingController")
const auth = require("../middleware/auth")

router.post("/login", bankingController.login)
router.get("/balance", auth, bankingController.getBalance)
router.post("/transfer", auth, bankingController.transferAmount)

module.exports = router
