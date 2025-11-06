exports.login = (req, res) => {
  const jwt = require("jsonwebtoken")
  const { username, password } = req.body
  if (username === "user" && password === "pass") {
    const token = jwt.sign({ username }, "secretkey", { expiresIn: "1h" })
    return res.json({ token })
  }
  res.status(401).json({ error: "Invalid Credentials" })
}

exports.getBalance = (req, res) => {
  res.json({ balance: 18500 })
}

exports.transferAmount = (req, res) => {
  const { amount, toAccount } = req.body
  res.json({ status: "Transfer Successful", amount, toAccount })
}
