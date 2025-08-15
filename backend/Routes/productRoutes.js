const express=require('express')
const router = express.Router()
const posts=require('../Model/productData')


router.use(express.json())
router.use(express.urlencoded({extended:true}))

router.get('/',async(req,res)=>{
    try{
        const data=await posts.find()
        res.status(200).send(data)
    }catch(error){
        console.error(error)
        res.status(400).send("Data not found")
    }
})


router.post('/add',async(req,res)=>{
    try{
        const post=req.body
        const data=await posts(post).save()
        res.status(200).send({ message:"product added",products :data})
    }catch(error){
        console.error(error)
        res.status(500).send("failed to add product")
    }
})

router.delete('/delete/:id',async (req,res)=>{
    try{
        const id=req.params.id
        await posts.findByIdAndDelete(id)
        res.status(200).send({message:"product removed"})
    }catch(error){
        res.status(500).send("failed to remove the product")
    }
})

router.post('/update/:id',async (req,res)=>{
    try{
        await posts.findByIdAndUpdate(req.params.id,req.body)
        res.redirect('/product')    
    }catch(err){
        res.status(500).send(err.message)
    }
})

module.exports=router
