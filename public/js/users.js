// Send Request
const lisBtnAddFriend = document.querySelectorAll("[btn-add-friend]");
if (lisBtnAddFriend.length > 0) {
  lisBtnAddFriend.forEach((button) => {
    button.addEventListener("click", () => {
      button.closest(".box-user").classList.add("add");

      const userId = button.getAttribute("btn-add-friend");

      socket.emit("CLIENT_ADD_FRIEND", userId);
    });
  });
}
// End Send Request

// Cancel Request Sent
const lisBtnCancelFriend = document.querySelectorAll("[btn-cancel-friend]");
if (lisBtnCancelFriend.length > 0) {
  lisBtnCancelFriend.forEach((button) => {
    button.addEventListener("click", () => {
      button.closest(".box-user").classList.remove("add");

      const userId = button.getAttribute("btn-cancel-friend");
      socket.emit("CLIENT_CANCEL_FRIEND", userId);
    });
  });
}
// End Cancel Request Sent

// Refuse Add Friend
const lisBtnRefuseFriend = document.querySelectorAll("[btn-refuse-friend]");
if (lisBtnRefuseFriend.length > 0) {
  lisBtnRefuseFriend.forEach((button) => {
    button.addEventListener("click", () => {
      button.closest(".box-user").classList.add("refuse");

      const userId = button.getAttribute("btn-refuse-friend");

      socket.emit("CLIENT_REFUSE_FRIEND", userId);
    });
  });
}
// End Refuse Add Friend

// Accept Add Friend
const lisBtnAcceptFriend = document.querySelectorAll("[btn-accept-friend]");
if (lisBtnAcceptFriend.length > 0) {
  lisBtnAcceptFriend.forEach((button) => {
    button.addEventListener("click", () => {
      button.closest(".box-user").classList.add("accepted");

      const userId = button.getAttribute("btn-accept-friend");

      socket.emit("CLIENT_ACCEPT_FRIEND", userId);
    });
  });
}
// End Accept Add Friend

// SERVER RETURN LENGTH ACCEPT FRIEND
socket.on("SERVER_RETURN_LENGTH_ACCEPT_FRIEND", (data) => {
  const badgeUsersAccept = document.querySelector("[badge-users-accept]");
  const userId = badgeUsersAccept.getAttribute("badge-users-accept");
  console.log(userId);
  if (userId == data.userId) {
    badgeUsersAccept.innerHTML = data.lengthAcceptFriends;
  }
});
// End SERVER RETURN LENGTH ACCEPT FRIEND

// SERVER_RETURN_INFO_ACCEPT_FRIEND
socket.on("SERVER_RETURN_INFO_ACCEPT_FRIEND", (data) => {
  const dataUsersAccept = document.querySelector("[data-users-accept]");
  if (dataUsersAccept) {
    const userId = dataUsersAccept.getAttribute("data-users-accept");

    if (userId == data.userId) {
      const newBoxUser = document.createElement("div");
      newBoxUser.classList.add("col-6");
      newBoxUser.setAttribute("user-id", data.infoUser._id);

      newBoxUser.innerHTML = `
      <div class="box-user">
        <div class="inner-avatar">
          <img src="" alt="${data.infoUser.fullName}">
        </div>
        <div class="inner-info">
          <div class="inner-name">${data.infoUser.fullName}</div>
          <div class="inner-button">
            <button
              class="btn btn-sm btn-primary mr-1"
              btn-accept-friend="${data.infoUser._id}"
            > Accept </button>
            <button
              class="btn btn-sm btn-secondary mr-1"
              btn-refuse-friend="${data.infoUser._id}"
            > Delete </button>
            <button 
              class="btn btn-sm btn-secondary mr-1"
              btn-delete-friend=""
              disabled
            > Deleted </button>
            <button 
              class="btn btn-sm btn-primary mr-1"
              btn-accepted-friend=""
              disabled
            > Accepted </button>
          </div>
        </div>
      </div>
    `;

      dataUsersAccept.appendChild(newBoxUser);

      // Delete Add Friend
      const btnRefuseFriend = newBoxUser.querySelector("[btn-refuse-friend]");
      if (btnRefuseFriend) {
        btnRefuseFriend.addEventListener("click", () => {
          btnRefuseFriend.closest(".box-user").classList.add("refuse");

          const userId = btnRefuseFriend.getAttribute("btn-refuse-friend");

          socket.emit("CLIENT_REFUSE_FRIEND", userId);
        });
      }
      // End Delete Add Friend

      // Accept Friend Request
      const btnAcceptFriend = newBoxUser.querySelector("[btn-accept-friend]");
      if (btnAcceptFriend) {
        btnAcceptFriend.addEventListener("click", () => {
          btnAcceptFriend.closest(".box-user").classList.add("accepted");

          const userId = btnAcceptFriend.getAttribute("btn-accept-friend");

          socket.emit("CLIENT_ACCEPT_FRIEND", userId);
        });
      }
      // End Accept Friend Request
    }
  }

  const dataUsersNotFriend = document.querySelector("[data-users-not-friend]");
  if (dataUsersNotFriend) {
    const userId = dataUsersNotFriend.getAttribute("data-users-not-friend");

    if (userId == data.userId) {
      const boxUserRemove = dataUsersNotFriend.querySelector(
        `[user-id="${data.infoUser._id}"]`,
      );
      if (boxUserRemove) {
        dataUsersNotFriend.removeChild(boxUserRemove);
      }
    }
  }
});
// End SERVER_RETURN_INFO_ACCEPT_FRIEND

// SERVER_RETURN_USER_ID_CANCEL_FRIEND
socket.on("SERVER_RETURN_USER_ID_CANCEL_FRIEND", (data) => {
  const dataUserAccept = document.querySelector("[data-users-accept]");
  const userId = dataUserAccept.getAttribute("data-users-accept");

  if (userId == data.userId) {
    const boxUserRemove = dataUserAccept.querySelector(
      `[user-id="${data.myUserId}"]`,
    );
    if (boxUserRemove) {
      dataUserAccept.removeChild(boxUserRemove);
    }
  }
});
// End SERVER_RETURN_USER_ID_CANCEL_FRIEND

// SERVER_RETURN_USER_ONLINE
socket.on("SERVER_RETURN_USER_ONLINE", (userId) => {
  const dataUsersFriend = document.querySelector("[data-users-friend]");
  if (dataUsersFriend) {
    const boxUser = dataUsersFriend.querySelector(`[user-id="${userId}"]`);
    if (boxUser) {
      boxUser.querySelector("[status]").setAttribute("status", "online");
    }
  }
});
// End SERVER_RETURN_USER_ONLINE

// SERVER_RETURN_USER_OFFLINE
socket.on("SERVER_RETURN_USER_ONLINE", (userId) => {
  const dataUsersFriend = document.querySelector("[data-users-friend]");
  if (dataUsersFriend) {
    const boxUser = dataUsersFriend.querySelector(`[user-id="${userId}"]`);
    if (boxUser) {
      boxUser.querySelector("[status]").setAttribute("status", "offline");
    }
  }
});
// End SERVER_RETURN_USER_OFFLINE
