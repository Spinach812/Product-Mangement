const Products = require("../../models/product.model");
const Accounts = require("../../models/account.model");

const filterStatusHelper = require("../../helpers/filterStatus");
const searchBarHelper = require("../../helpers/searchBar");
const paginationHelper = require("../../helpers/pagination");

// [GET] /admin/products
module.exports.index = async (req, res) => {
  try {
    let find = {
      deleted: false,
    };

    // Filter Status
    const filterStatus = filterStatusHelper(req.query);
    if (req.query.status) {
      find.status = req.query.status;
    }

    // Search Bar
    const searchBar = searchBarHelper(req.query);
    if (searchBar.regex) {
      find.title = searchBar.regex;
    }
    // Pagination
    let objectPagination = {
      currentPage: 1,
      limitItems: 4,
    };
    const countProduct = await Products.countDocuments(find);
    const pagination = paginationHelper(
      objectPagination,
      req.query,
      countProduct,
    );
    // Sort
    let sort = {};
    if (req.query.sortKey && req.query.sortValue) {
      sort[req.query.sortKey] = req.query.sortValue;
    } else {
      sort.position = "desc";
    }

    const products = await Products.find(find)
      .sort(sort)
      .limit(objectPagination.limitItems)
      .skip(objectPagination.skip);

    for (const product of products) {
      const user = await Accounts.findOne({
        _id: product.createdBy.account_id,
      });

      if (user) {
        product.accountFullName = user.fullName;
      }
    }

    res.render("admin/pages/products/index", {
      pageTitle: "Product Page",
      products: products,
      filterStatus: filterStatus,
      objectPagination: pagination,
    });
  } catch (error) {
    console.error("Error fetching products:", error);
    res.status(500).send("Error fetching products");
  }
};

// [PATCH] /admin/products/change-status/:status/:id
module.exports.changeStatus = async (req, res) => {
  const status = req.params.status;
  const id = req.params.id;

  await Product.updateOne({ _id: id }, { status: status });
  const redirectPath = req.get("Referrer");
  res.redirect(redirectPath);
};

// [PATCH] /admin/products/change-multi
module.exports.changeMulti = async (req, res) => {
  const type = req.body.type;
  const ids = req.body.ids.split(", ");

  switch (type) {
    case "active":
      await Product.updateMany({ _id: { $in: ids } }, { status: "active" });
      break;
    case "inactive":
      await Product.updateMany({ _id: { $in: ids } }, { status: "inactive" });
      break;
    default:
      break;
  }
  const redirectPath = req.get("Referrer");
  res.redirect(redirectPath);
};

// [DELETE] /admin/products/delete/:id
module.exports.deleteItem = async (req, res) => {
  const id = req.params.id;

  await Products.updateOne(
    { _id: id },
    {
      deleted: true,
      deletedBy: {
        account_id: res.locals.user.id,
        deletedAt: new Date(),
      },
    },
  );
  req.flash("info", "Update successfull");
  const redirectPath = req.get("Referrer");
  res.redirect(redirectPath);
};

// [GET] /admin/products/create
module.exports.create = (req, res) => {
  res.render("admin/pages/products/create", { pageTitle: "Product List" });
};

// [POST] /admin/products/create
module.exports.createProduct = async (req, res) => {
  req.body.price = parseInt(req.body.price);
  req.body.discountPercentage = parseInt(req.body.discountPercentage);
  req.body.stock = parseInt(req.body.stock);

  if (req.file) {
    req.body.thumbnail = `/uploads/${req.file.filename}`;
  }

  req.body.createdBy = {
    account_id: res.locals.user.id,
  };

  const product = new Products(req.body);
  await product.save();

  const redirectPath = req.get("Referrer");
  res.redirect(redirectPath);
};

// [GET] /admin/products/edit/:id
module.exports.editItem = async (req, res) => {
  try {
    let find = {
      deleted: false,
      _id: req.params.id,
    };
    const product = await Products.findOne(find);

    res.render("admin/pages/products/edit", {
      pageTitle: "Edit Product Page",
      product: product,
    });
  } catch (error) {
    res.redirect(`${systemConfig.prefixAdmin}/products`);
  }
};
