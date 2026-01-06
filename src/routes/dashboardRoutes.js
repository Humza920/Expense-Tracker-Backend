const express =  require("express")
const {protect} = require("../middlewares/auth")
const {getDashboardData , getLastSixMonthsTrend} = require("../controllers/dashboardController")
const dashboardRouter = express.Router()

dashboardRouter.get("/" , protect , getDashboardData)
dashboardRouter.get("/recentmonths" , protect , getLastSixMonthsTrend)



module.exports = dashboardRouter