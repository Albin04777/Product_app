import React, { useEffect, useState } from 'react'
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import axios from 'axios';

const Home = () => {
//     const rows= [
//         { title:"TV",
//             description:"55inch",
//             status:"avaliable",
//             imageURL:"https://www.mohitele.com/wp-content/uploads/2022/06/zoom21811.jpg"
//     },
//     {
//         title:"Fridge",
//             description:"5 star rating",
//             status:"avalible",
//             imageURL:"https://www.electrolux.in/contentassets/3ddf61ff44ac428ca03bee505168c496/pseerf220ma00001-750x730.jpg?width=464"
//     },
//     {
//         title:"washing machine",
//             description:"fast ",
//             status:"avaliable",
//             imageURL:"https://static.vecteezy.com/system/resources/thumbnails/031/156/560/small_2x/white-front-load-washing-machine-isolated-on-white-background-modern-washer-with-electronic-control-panel-side-view-of-household-and-domestic-major-appliance-home-innovation-generative-ai-photo.jpg"
//     }
// ]
const[Products,setProducts]=useState([])
useEffect(()=>{
    axios.get('http://localhost:5000/product/')
    .then((res)=>{
        setProducts(res.data)
    })
    .catch((err)=>{
        console.log(err)
    })

},[])

  return (
    
    <div style={{display:'flex',gap:'1rem',flexWrap:'wrap',marginTop:30}}>

        {Products.map((Product)=>(
        <Card sx={{ maxWidth: 345 }}>
        <CardMedia
        component="img"
        alt={Product.title}
        height="200"
        image={Product.imageURL}
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {Product.title}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          
          {Product.description}
        </Typography>
      </CardContent>
      <CardActions>
        <Button size="small">Share</Button>
        <Button size="small">Learn More</Button>
      </CardActions>
    </Card>
    
        ))}
        </div>

  
      
  )
}

export default Home

