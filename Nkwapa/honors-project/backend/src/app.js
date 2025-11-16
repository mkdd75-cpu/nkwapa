// import './db/mongoose.js'
// import express from 'express'
// import cors from 'cors'
// import patientRouter from './users/routers/patient.js'
// import doctorRouter from './users/routers/doctor.js'
// import preceptorRouter from './users/routers/preceptor.js'
// import userRouter from './users/routers/user'

// const app = express() 
// app.use(express.json()) 
// app.use(cors()) 
// app.use(function (req, res, next) { 
//     res.header("Access-Control-Allow-Origin", "*"); 
//     res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept"); 
//     next(); 
// });  

// app.use(userRouter) 
// const port = process.env.PORT 
// app.listen(port, () => { 
//     console.log('User listening on port ' + port) 
// })

// app.use(patientRouter) 
// const port = process.env.PORT 
// app.listen(port, () => { 
//     console.log('Patient listening on port ' + port) 
// })

// app.use(doctorRouter) 
// app.listen(port, () => { 
//     console.log('Doctor listening on port ' + port) 
// })

// app.use(preceptorRouter) 
// app.listen(port, () => { 
//     console.log('Preceptor listening on port ' + port) 
// })

import './db/mongoose.js'
import express from 'express';
import cors from 'cors';
import userRouter from './users/routers/user.js';
import directMessageRouter from "./messages/routers/direct-message.js";

const app = express();
app.use(express.json());

app.use(cors());
app.use((req,res,next)=>{
    res.header("Access-Control-Allow-Origin","*");
    res.header("Access-Control-Allow-Headers","Origin, X-Requested-With, Content-Type, Accept");
    next();
});


app.use(userRouter);
app.use(directMessageRouter);

app.listen(3000, () => console.log('Server running on port 3000'));