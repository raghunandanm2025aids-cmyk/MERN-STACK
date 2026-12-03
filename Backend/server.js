const express = require("express")
const cors = require("cors")
const userRoutes=require("./routes/userroutes")
const app = express()
const connectDB = require("./config/db")
const dotenv = require("dotenv")
dotenv.config()
connectDB()
app.use(cors())
app.use(express.json())
app.get("/api/get", (req, res) => {
    res.json({
        success: true,
        message:"ok success"
    })
})
app.use("/api/user",userRoutes)
app.listen(5001, () => {
    console.log("port is running on 5001")

})