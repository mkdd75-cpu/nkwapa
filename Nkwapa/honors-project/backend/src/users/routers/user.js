import express from 'express';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import MedicalRecord from '../models/MedicalRecord.js';
import Encounter from "../models/Encounter.js";

const router = express.Router();

const hashPassword = async (password) => {
  const salt = await bcrypt.genSalt(10);
  return await bcrypt.hash(password, salt);
};
router.get('/user', (req, res) => {
  res.send('User endpoint is working!');
}); 

router.get("/encounter/:user_id", async(req , res) =>{
  console.log("get encounters",req.params.user_id);
  try{
    let encounters = await Encounter.find({
      role: req.params.user_id
    })
    console.log(encounters)
    res.json(encounters);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
})
router.post("/encounter/:user_id", async(req , res) =>{
  try{
    let {name,date,type,reason,who} = req.query;
    console.log({name,date,type,reason});
    let encounters = await Encounter.insertOne({
      role: req.params.user_id,
      name,
      visitDate:date,
      visitType:type,
      reason,
      receiver:who
    })
    res.sendStatus(201);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: err.message });
  }
})

router.get("/users/:id", async (req, res) => {
  try {
    const user = await User.findById(
      req.params.id,
    );
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.patch("/users/:id", async (req, res) => {
  try {
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true }
    );
    res.json(updatedUser);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/user/signin', async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ error: 'User doesn\'t exist' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // remove password from response for security
    const userData = user.toObject();
    delete userData.password;

    res.json({ message: 'Login successful', user: userData });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ error: 'Server error during login' });
  }
});

router.get("/users",async (req,res)=>{
  try{
    let {
      firstname,
      // lastname,
      // email,
      // rating
    } = req.query;

    console.log("TRYING TO SEARCH FOR USERS",{firstname})

    let users = await User.find({
      firstname:{
        $regex:`.*${firstname}.*`
      }
      // firstname:firstname
    });

    res.status(200).json(users);
  }
  catch(err){
    if (err.name === 'ValidationError') {
      return res.status(400).json({
        error: 'Validation failed',
        details: err.errors,
      });
    }

    if (err.code === 11000 && err.keyPattern?.email) {
      return res.status(400).json({ error: 'Email already exists' });
    }

    console.error(err);
    res.status(500).json({ error: 'Internal server error', message: err.message });
  }
});

router.post('/user', async (req, res) => {
  try {
    const {
      firstname,
      middlename,
      lastname,
      email,
      phone,
      dob,
      gender,
      address,
      role,
      cohort,
      specialization,
      emergencyContact,
      nhisStatus,
      nhisExpiry,
      nationalId,
      password, // plain text from client
    } = req.body;

    // hash the password before saving
    const hashedPassword = await hashPassword(password);

    const newUser = new User({
      firstname,
      middlename,
      lastname,
      email,
      phone,
      dob,
      gender,
      address,
      role,
      cohort,
      specialization,
      emergencyContact,
      nhisStatus,
      nhisExpiry,
      nationalId,
      password: hashedPassword,
    });

    // If role is patient, automatically create a MedicalRecord document
    if (role === 'patient') {
      const medRecord = await MedicalRecord.create({ patient: newUser._id });
      newUser.medicalRecords.push(medRecord._id);
    }

    await newUser.save();

    // Return user info (omit password)
    const userResponse = newUser.toObject();
    delete userResponse.password;

    res.status(201).json({ message: 'User created successfully', user: userResponse });
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({
        error: 'Validation failed',
        details: err.errors,
      });
    }

    if (err.code === 11000 && err.keyPattern?.email) {
      return res.status(400).json({ error: 'Email already exists' });
    }

    console.error(err);
    res.status(500).json({ error: 'Internal server error', message: err.message });
  }
});

export default router;
