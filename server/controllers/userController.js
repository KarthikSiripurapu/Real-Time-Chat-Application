import User from "../models/User.js";
import Message from "../models/Message.js";

export const getUsers = async (req, res) => {

    try {

        const users = await User.find().select("-password");

        const usersWithLastMessage = await Promise.all(

            users.map(async (user) => {

                const lastMessage = await Message.findOne({

                    $or: [
                        { sender: user._id },
                        { receiver: user._id }
                    ]

                })
                    .sort({ createdAt: -1 });

                return {

                    ...user.toObject(),

                    lastMessage: lastMessage
                        ? lastMessage.message
                        : "No messages yet"

                };

            })

        );

        res.json(usersWithLastMessage);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};