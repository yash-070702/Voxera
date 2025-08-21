const FriendRequest = require("../models/friendRequest");
const User = require("../models/User");

const FriendRequest = require("../models/FriendRequest");
const User = require("../models/User");

// Send Friend Request
exports.sendFriendRequest = async (req, res, io) => {
    try {
        const { senderId, recipientId } = req.body;

        // Check if request already exists
        const existingRequest = await FriendRequest.findOne({
            sender: senderId,
            recipient: recipientId,
        });

        if (existingRequest) {
            return res.status(400).json({ message: "Friend request already sent!" });
        }

        // Create new request
        const newRequest = new FriendRequest({
            sender: senderId,
            recipient: recipientId,
        });

        await newRequest.save();

        // Emit real-time notification to recipient
        io.to(recipientId).emit("friend_request_received", {
            senderId,
            message: "You have a new friend request!",
        });

        res.status(201).json({ message: "Friend request sent successfully!" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};