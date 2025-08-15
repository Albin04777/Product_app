const mongoose=require('mongoose')
const Schema= new mongoose.Schema({
    title:String,
    description:String,
    status:String,
    imageURL:String
})
module.exports= mongoose.model('product',Schema)
