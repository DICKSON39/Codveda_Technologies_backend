import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

const app = express();

dotenv.config();

const PORT = process.env.PORT;


app.use(cors());
app.use(express.json());



app.get('/', (req,res)=> {
// Not needed but had to add that trycatch 
    try {



      return    res.status(200).json({
        message: 'Welcome to my server✅✅✅'
    });

        
    } catch (error) {
        console.error(error.message)
      return  res.status(500).json({
            message: 'Server error'
        })
        
    }
  

})

app.listen(PORT, ()=> {
    console.log(`App is running on port: ${PORT}`)
});