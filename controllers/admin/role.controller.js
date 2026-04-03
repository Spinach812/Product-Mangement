const Role = require("../../models/role.model");
const systemConfig = require("../../config/system");

// [GET] /admin/role
module.exports.index = async (req, res) => {
  let find = {
    deleted: false,
  };

  const records = await Role.find(find);

  res.render("admin/pages/roles/index", {
    pageTitle: "Authorization Page",
    records: records,
  });
};

// [GET] /admin/roles/create
module.exports.create = async (req, res) => {
  res.render("admin/pages/roles/create", {
    pageTitle: "Create a role",
  });
};

//[POST] /admin/roles/create
module.exports.createRole = async (req, res) => {
  const record = new Role(req.body);

  await record.save();

  const redirectPath = req.get("Referrer");
  res.redirect(redirectPath);
};

// [GET] /admin/roles/edit/:id
module.exports.edit = async (req, res) => {
  try {
    const id = req.params.id;

    let find = {
      _id: id,
      deleted: false,
    };
    const data = await Role.findOne(find);

    res.render("admin/pages/roles/edit", {
      pageTitle: "Edit group permission",
      data: data,
    });
  } catch (error) {
    res.redirect(`${systemConfig.prefixAdmin}/roles`);
  }
};

// [PATCH] /admin/roles/edit/:id
module.exports.editPatch = async (req, res) => {
  const id = req.params.id;
  let find = {
    _id: id,
    deleted: false,
  };

  await Role.updateOne({ _id: id }, req.body);

  const redirectPath = req.get("Referrer");
  res.redirect(redirectPath);
};

// [GET] /admin/roles/permissions
module.exports.permissions = async (req, res) => {
  let find = {
    deleted: false,
  };

  const records = await Role.find(find);

  res.render("admin/pages/roles/permissions", {
    pageTitle: "Permission",
    records: records,
  });
};

// [PATCH] /admin/roles/permissions
module.exports.permissionsPatch = async (req, res) => {
  try {
    const permissions = JSON.parse(req.body.permissions);

    for (const item of permissions) {
      await Role.updateOne({ _id: item.id }, { permissions: item.permissions });
    }

    req.flash("success", "Update successful");

    const redirectPath = req.get("Referrer");
    res.redirect(redirectPath);
  } catch (error) {
    req.flash("error", "Failed to update");
  }
};
