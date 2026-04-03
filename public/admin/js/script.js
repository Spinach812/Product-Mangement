// Button Status
const button = document.querySelectorAll("[button-status]");
if (button.length > 0) {
  let url = new URL(window.location.href);
  button.forEach((item) => {
    item.addEventListener("click", () => {
      const status = item.getAttribute("button-status");
      if (status) {
        url.searchParams.set("status", status);
      } else {
        url.searchParams.delete("status");
      }
      window.location.href = url.href;
    });
  });
}
// Form Search
const formSearch = document.getElementById("searchForm");
if (formSearch) {
  formSearch.addEventListener("submit", (e) => {
    e.preventDefault();
    const searchValue = e.target.elements.search.value;
    let url = new URL(window.location.href);
    if (searchValue) {
      url.searchParams.set("search", searchValue);
    } else {
      url.searchParams.delete("search");
    }
    window.location.href = url.href;
  });
}

// Pagination
const buttonPagination = document.querySelectorAll("[button-pagination]");
if (buttonPagination) {
  buttonPagination.forEach((item) => {
    item.addEventListener("click", () => {
      let url = new URL(window.location.href);
      const page = item.getAttribute("button-pagination");
      if (page) {
        url.searchParams.set("page", page);
      } else {
        url.searchParams.delete("page");
      }
      window.location.href = url.href;
    });
  });
}

// CheckBox Multi
const checkboxAll = document.querySelector("[checkbox-multi]");
if (checkboxAll) {
  const inputCheckAll = checkboxAll.querySelector("input[name='checkall']");
  const inputCheckIds = checkboxAll.querySelectorAll("input[name='id']");
  inputCheckAll.addEventListener("click", () => {
    if (inputCheckAll.checked) {
      inputCheckIds.forEach((input) => {
        input.checked = true;
      });
    } else {
      inputCheckIds.forEach((input) => {
        input.checked = false;
      });
    }
  });
  inputCheckIds.forEach((input) => {
    input.addEventListener("click", () => {
      const countBoxChecked = checkboxAll.querySelectorAll(
        "input[name='id']:checked",
      ).length;
      if (countBoxChecked == inputCheckIds.length) {
        inputCheckAll.checked = true;
      } else {
        inputCheckAll.checked = false;
      }
    });
  });
}

// Form Change Multi
const formChangeMulti = document.querySelector("[form-change-multi]");
if (formChangeMulti) {
  formChangeMulti.addEventListener("submit", (e) => {
    e.preventDefault();

    const checkboxAll = document.querySelector("[checkbox-multi]");
    const inputChekedIds = checkboxAll.querySelectorAll(
      "input[name='id']:checked",
    );
    if (inputChekedIds.length > 0) {
      let ids = [];
      const inputIds = formChangeMulti.querySelector("input[name='ids']");
      inputChekedIds.forEach((item) => {
        const id = item.value;
        ids.push(id);
      });
      inputIds.value = ids.join(", ");
      formChangeMulti.submit();
    } else {
      alert("Please choose at least one record");
    }
  });
}
// Delete Item
const deleteItem = document.querySelectorAll("[delete-item]");
if (deleteItem.length > 0) {
  const deleteForm = document.querySelector("#form-delete-item");
  deleteItem.forEach((item) => {
    item.addEventListener("click", () => {
      const id = item.getAttribute("data-id");
      const path = deleteForm.getAttribute("data-path");
      const action = path + `/${id}?_method=DELETE`;
      deleteForm.action = action;

      deleteForm.submit();
    });
  });
}

// Flash
const flash = document.querySelector("[notification-set]");
if (flash) {
  const closeBtn = flash.querySelector(".closeBtn");
  if (closeBtn) {
    closeBtn.addEventListener("click", () => {
      flash.classList.add("hidden");
    });
  }
  setTimeout(() => {
    flash.classList.add("hidden");
  }, 5000);
}

// Preview Upload Image
const uploadImage = document.querySelector("[upload-image]");
if (uploadImage) {
  const uploadImageInput = document.querySelector("[upload-image-input]");
  const uploadImagePreview = document.querySelector("[upload-image-preview]");

  uploadImageInput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (file) {
      uploadImagePreview.src = URL.createObjectURL(file);
    }
  });
}

// Sort
const sort = document.querySelector("[sort]");
if (sort) {
  let url = new URL(window.location.href);

  const sortSelect = sort.querySelector("[sort-select]");
  const sortClear = sort.querySelector("[sort-clear]");

  sortSelect.addEventListener("change", (e) => {
    const value = e.target.value;
    const [sortKey, sortValue] = value.split("-");
    url.searchParams.set("sortKey", sortKey);
    url.searchParams.set("sortValue", sortValue);

    window.location.href = url.href;
  });

  // Delete Sort
  const deleteSort = sort.querySelector("[sort-clear]");
  deleteSort.addEventListener("click", () => {
    url.searchParams.delete("sortKey");
    url.searchParams.delete("sortValue");
  });

  // Adding Selected
  const sortKey = url.searchParams.get("sortKey");
  const sortValue = url.searchParams.get("sortValue");

  if (sortKey && sortValue) {
    const stringSort = `${sortKey}-${sortValue}`;
    const optionSelected = sortSelect.querySelector(
      `option[value=${stringSort}]`,
    );
    optionSelected.selected = true;
  }
}
