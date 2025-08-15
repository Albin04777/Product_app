import React from 'react'
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';

const Login = () => {
  return (
    
       <Box
      component="form"
      sx={{ '& > :not(style)': { m: 1, width: '25ch' } }}
      noValidate
      autoComplete="off"   
    > 
  <div style={{ textAlign:'center',marginLeft:650 ,marginTop:150}}>
          <h1>Login</h1>
        
        <div>
          <TextField
            id="username"
            label="Username"
            variant="outlined"
          />
        </div><br />
        <div>
          <TextField
            id="password"
            label="Password"
            type="password"
            variant="outlined"
          />
        </div><br />
        <div style={{ textAlign: 'center' }}>
          <Button variant="contained">Login</Button>
        </div>  



</div>
    </Box>
    
  )
}

export default Login

