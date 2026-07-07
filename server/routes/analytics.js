const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.json({
    totalUsers: 250,
    totalRevenue: 185000,
    totalSales: 480,
    monthlySales: [30, 45, 60, 50, 75, 90],
    recentTransactions: [
      { id: 1, customer: "Rahul", amount: 1200 },
      { id: 2, customer: "Priya", amount: 2500 },
      { id: 3, customer: "Arun", amount: 1800 }
    ]
  });
});

module.exports = router;