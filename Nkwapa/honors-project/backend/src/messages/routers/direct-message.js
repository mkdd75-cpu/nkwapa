import express from "express";
import DirectMessage from "../models/DirectMessage.js";
import User from "../../users/models/User.js";

const router = express.Router();

/**
 * @route   GET /directmessages/:userId/:partnerId
 * @desc    Fetch chat history between two users
 */
router.get("/message/:userId/:partnerId", async (req, res) => {
  try {
    const { userId, partnerId } = req.params;

    // Find existing DM thread or create one
    let chat = await DirectMessage.findOne({
      participants: { $all: [userId, partnerId] },
    }).populate("messages.sender", "firstname lastname email role");

    if (!chat) {
      // If no existing chat, create one
      chat = await DirectMessage.create({
        participants: [userId, partnerId],
        messages: [],
      });
    }

    res.json(chat);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch direct messages" });
  }
});

/**
 * @route   POST /directmessages/:userId/:partnerId
 * @desc    Send a new message
 */
router.post("/directmessages/:userId/:partnerId", async (req, res) => {
  try {
    const { userId, partnerId } = req.params;
    const { content } = req.body;

    if (!content) {
      return res.status(400).json({ error: "Message content is required" });
    }

    // Find or create a conversation
    let chat = await DirectMessage.findOne({
      participants: { $all: [userId, partnerId] },
    });

    if (!chat) {
      chat = await DirectMessage.create({
        participants: [userId, partnerId],
        messages: [],
      });
    }

    // Add message
    const newMessage = {
      sender: userId,
      content,
      timestamp: new Date(),
    };

    chat.messages.push(newMessage);
    await chat.save();

    // Populate sender info before sending back
    const populatedMessage = await DirectMessage.findById(chat._id)
      .populate("messages.sender", "firstname lastname email role");

    res.status(201).json(populatedMessage);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to send message" });
  }
});

router.get("/mymessages/:user_id",async  (req,res)=>{
  let userId = req.params.user_id;
  try{
    let chats = await DirectMessage.find({
      participants: {$in: [userId]}
    })
    res.json(chats)
  }
  catch(err){
    console.log(err);
    res.status(500).json({ error: "Failed to get direct messages" });
  }
})

export default router;
