module.exports = (query) => {
  let filterStatus = [
    {
      name: "All",
      status: "",
      setClass: "active",
    },
    {
      name: "Active",
      status: "active",
      setClass: "",
    },
    {
      name: "Inactive",
      status: "inactive",
      setClass: "",
    },
  ];

  if (query.status) {
    filterStatus.forEach((item) => {
      if (item.status === query.status) {
        item.setClass = "active";
      } else {
        item.setClass = "";
      }
    });
  }
  return filterStatus;
};
