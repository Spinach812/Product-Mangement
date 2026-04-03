const User = require("../../models/user.model");
const RoomChat = require("../../models/room-chat.model");

module.exports = async (res) => {
  _io.once("connection", (socket) => {
    // Send Add Friend Request
    socket.on("CLIENT_ADD_FRIEND", async (userId) => {
      const myUserId = res.locals.user.id;

      const existUserAccept = await User.findOne({
        _id: userId,
        acceptFriends: myUserId,
      });

      if (!existUserAccept) {
        await User.updateOne(
          { _id: userId },
          { $push: { acceptFriends: myUserId } },
        );
      }
      const existUserRequest = await User.findOne({
        _id: myUserId,
        requestFriends: userId,
      });

      if (!existUserRequest) {
        await User.updateOne(
          { _id: myUserId },
          { $push: { requestFriends: userId } },
        );
      }

      const infoUser = await User.findOne({
        _id: userId,
      });

      const lengthAcceptFriends = infoUser.acceptFriends.length;

      socket.broadcast.emit("SERVER_RETURN_LENGTH_ACCEPT_FRIEND", {
        userId: userId,
        lengthAcceptFriends: lengthAcceptFriends,
      });

      const myInfoUser = await User.findOne({
        _id: myUserId,
      }).select("id avatar fullName");

      socket.broadcast.emit("SERVER_RETURN_INFO_ACCEPT_FRIEND", {
        userId: userId,
        infoUser: myInfoUser,
      });
    });

    // Cancel Add Friend Request
    socket.on("CLIENT_CANCEL_FRIEND", async (userId) => {
      const myUserId = res.locals.user.id;

      const existUserAccept = await User.findOne({
        _id: userId,
        acceptFriends: myUserId,
      });

      if (existUserAccept) {
        await User.updateOne(
          { _id: userId },
          { $pull: { acceptFriends: myUserId } },
        );
      }
      const existUserRequest = await User.findOne({
        _id: myUserId,
        requestFriends: userId,
      });

      if (existUserRequest) {
        await User.updateOne(
          { _id: myUserId },
          { $pull: { requestFriends: userId } },
        );
      }

      const infoUser = await User.findOne({
        _id: userId,
      });

      const lengthAcceptFriends = infoUser.acceptFriends.length;

      socket.broadcast.emit("SERVER_RETURN_LENGTH_ACCEPT_FRIEND", {
        userId: userId,
        lengthAcceptFriends: lengthAcceptFriends,
      });

      socket.broadcast.emit("SERVER_RETURN_USER_ID_CANCEL_FRIEND", {
        userId: userId,
        myUserId: myUserId,
      });
    });

    // Refuse Add Friend
    socket.on("CLIENT_REFUSE_FRIEND", async (userId) => {
      const myUserId = res.locals.user.id;

      const existUserAccept = await User.findOne({
        _id: myUserId,
        acceptFriends: userId,
      });

      if (existUserAccept) {
        await User.updateOne(
          { _id: myUserId },
          { $pull: { acceptFriends: userId } },
        );
      }
      const existUserRequest = await User.findOne({
        _id: userId,
        requestFriends: myUserId,
      });

      if (existUserRequest) {
        await User.updateOne(
          { _id: userId },
          { $pull: { requestFriends: myUserId } },
        );
      }
    });

    // Accept Add Friend
    socket.on("CLIENT_ACCEPT_FRIEND", async (userId) => {
      const myUserId = res.locals.user.id;

      const existUserAccept = await User.findOne({
        _id: myUserId,
        acceptFriends: userId,
      });
      const existUserRequest = await User.findOne({
        _id: userId,
        requestFriends: myUserId,
      });

      let roomChat;
      if (existUserAccept && existUserRequest) {
        roomChat = new RoomChat({
          typeRoom: "friend",
          users: [
            {
              user_id: userId,
              role: "superAdmin",
            },
            {
              user_id: myUserId,
              role: "superAdmin",
            },
          ],
        });
        await roomChat.save();
      }

      if (existUserAccept) {
        await User.updateOne(
          { _id: myUserId },
          {
            $push: {
              friendList: {
                user_id: userId,
                room_chat_id: roomChat.id,
              },
            },
            $pull: { acceptFriends: userId },
          },
        );
      }

      if (existUserRequest) {
        await User.updateOne(
          { _id: userId },
          {
            $push: {
              friendList: {
                user_id: myUserId,
                room_chat_id: roomChat.id,
              },
            },
            $pull: { requestFriends: myUserId },
          },
        );
      }
    });
  });
};
