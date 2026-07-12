require('dotenv').config()
const express=require('express')
const ejs=require('ejs')
const path=require('path')
const dbConnection=require('./app/config/db')
const cors=require('cors')

const app=express()
dbConnection()

const cookieParser = require("cookie-parser");

app.use(cookieParser());

app.set('view engine','ejs')
app.set('views','views')
app.use(express.json())
app.use(express.urlencoded({extended:true}))

app.use(express.static('public'))

 app.use(express.static(path.join(__dirname,'public'))) 
 app.use('uploads',express.static(path.join(__dirname,'/uploads')))
 
 //corse middleware
 app.use(cors())


const authRoute=require('./app/routes/authRoute')
app.use('/',authRoute)

const userRoute=require('./app/routes/userRoute')
app.use('/',userRoute)

const roleRoute=require('./app/routes/roleRoute')
app.use('/',roleRoute)

const categoryRoute=require('./app/routes/categoryRoute')
app.use('/',categoryRoute)

const productRoute=require('./app/routes/productRoute')
app.use('/',productRoute)

const dashboardRoute=require('./app/routes/dashboardRoute')
app.use('/',dashboardRoute)

const productEjsRoute=require('./app/routes/productEjsRoute')
app.use('/',productEjsRoute)


const Port=5002

app.listen(Port,()=>{
    console.log(`server is running on port ${Port}`)
})





