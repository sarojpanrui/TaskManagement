const mongoose=require('mongoose');

const dbConnect =()=>{
    mongoose.connect(process.env.DB_URL).then(()=>{
        console.log("Database connected successfully")
    }).catch((err)=>{
        console.log("Error in database connection", err)
    })  


}

module.exports=dbConnect;