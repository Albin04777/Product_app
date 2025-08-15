const express=require('express')
require('dotenv').config()
const app=express()

const connectDB=require('./db/connection')
const productRoutes=require('./Routes/productRoutes')
const userRoutes=require('./Routes/userRoutes')
const morgan=require('morgan')
const cors=require('cors')
connectDB()
app.use(cors())
app.use(morgan('dev'))
app.use(express.json())
app.use('/product',productRoutes)
app.use('/user',userRoutes)

app.listen(process.env.PORT,()=>{
    console.log(`server is running at PORT ${process.env.PORT}`)
} )