const User = require("../../models/user.model");
const RoomChat = require("../../models/room-chat.model");

// [GET] /room-chat
module.exports.roomChat = async (req, res) => {
  const userId = res.locals.user.id;

  const listRoomChat = await RoomChat.find({
    "users.user_id": userId,
    typeRoom: "group",
    deleted: false,
  });

  res.render("client/pages/rooms-chat/index", {
    pageTitle: "Room Chat Page",
    listRoomChat: listRoomChat,
  });
};

// [GET] /room-chat/create
module.exports.create = async (req, res) => {
  const friendList = res.local.user.friendList;

  for (const friend of friendList) {
    const infoFriend = await User.findOne({
      _id: friend.user_id,
    }).select("fullName avatar");

    friend.infoFriend = infoFriend;
  }

  res.render("client/pages/rooms-chat/create", {
    pageTitle: "Create Room Chat",
    friendList: friendList,
  });
};

// [POST] /room-chat/create
module.exports.createPost = async (req, res) => {
  const title = req.body.title;
  const usersId = req.body.usersId;

  const dataChat = {
    title: title,
    typeRoom: "group",
    users: [],
  };

  usersId.forEach((userId) => {
    dataChat.users.push({
      user_id: userId,
      role: "user",
    });
  });

  dataChat.users.push({
    user_id: res.locals.user.id,
    role: "superAdmin",
  });

  const room = new RoomChat(dataChat);
  room.save();

  res.redirect(`/chat/${room.id}`);
};
