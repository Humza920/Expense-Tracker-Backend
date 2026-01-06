const express =  require("express")
const {protect} = require("../middlewares/auth")
const {getDashboardData , getLastSixMonthsTrend} = require("../controllers/dashboardController")
const getAISuggestion = require("../controllers/aiController")
const dashboardRouter = express.Router()

dashboardRouter.get("/" , protect , getDashboardData)
dashboardRouter.get("/recentmonths" , protect , getLastSixMonthsTrend)
dashboardRouter.post("/ai" , protect , getAISuggestion)


module.exports = dashboardRouter