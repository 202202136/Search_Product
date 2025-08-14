// ✅ Get input elements by ID
var ProductName = document.getElementById("ProductName");
var ProductPrice = document.getElementById("ProductPrice");
var ProductCate = document.getElementById("ProductCate");
var ProductDesc = document.getElementById("ProductDes");
var searchInput = document.getElementById("search");

// ✅ Track update mode
var currentUpdateIndex = null;

// ✅ Initialize ProductList
var ProductList = [];

if (localStorage.getItem("Product") != null) {
  ProductList = JSON.parse(localStorage.getItem("Product"));
  displayProduct();
}

// ✅ Add or Update a product
function addProduct() {
  var Product = {
    name: ProductName.value,
    price: ProductPrice.value,
    category: ProductCate.value,
    desc: ProductDesc.value,
  };

  if (currentUpdateIndex !== null) {
    ProductList[currentUpdateIndex] = Product;
    currentUpdateIndex = null;
    document.getElementById("mainBtn").innerHTML = "Add Product";
  } else {
    ProductList.push(Product);
  }

  localStorage.setItem("Product", JSON.stringify(ProductList));
  displayProduct();
  clearProduct();
}

// ✅ Display product list (default or filtered)
function displayProduct(list = ProductList) {
  var cartona = "";

  for (var i = 0; i < list.length; i++) {
    cartona += `
      <tr>
        <td>${i + 1}</td>
        <td>${list[i].newName || list[i].name}</td>
        <td>${list[i].price}</td>
        <td>${list[i].category}</td>
        <td>${list[i].desc}</td>
        <td><button class="btn btn-outline-warning" onclick="updateProduct(${i})">Update</button></td>
        <td><button class="btn btn-outline-danger" onclick="deleteProduct(${i})">Delete</button></td>
      </tr>
    `;
  }

  document.getElementById("Tbody").innerHTML = cartona;
}

// ✅ Delete product
function deleteProduct(index) {
  ProductList.splice(index, 1);
  localStorage.setItem("Product", JSON.stringify(ProductList));
  displayProduct();
}

// ✅ Clear input fields
function clearProduct() {
  ProductName.value = '';
  ProductPrice.value = '';
  ProductCate.value = '';
  ProductDesc.value = '';
}

// ✅ Update product values
function updateProduct(index) {
  ProductName.value = ProductList[index].name;
  ProductPrice.value = ProductList[index].price;
  ProductCate.value = ProductList[index].category;
  ProductDesc.value = ProductList[index].desc;

  currentUpdateIndex = index;
  document.getElementById("mainBtn").innerHTML = "Update Product";
}

// ✅ Search product by name with highlight
function searchProduct(term) {
  var cartona = "";

  for (var i = 0; i < ProductList.length; i++) {
    if (ProductList[i].name.toLowerCase().includes(term.toLowerCase())) {
      let regex = new RegExp(`(${term})`, "ig");
      ProductList[i].newName = ProductList[i].name.replace(
        regex,
        `<span class="text-danger fw-bolder">$1</span>`
      );

      cartona += `
        <tr>
          <td>${i + 1}</td>
          <td>${ProductList[i].newName}</td>
          <td>${ProductList[i].price}</td>
          <td>${ProductList[i].category}</td>
          <td>${ProductList[i].desc}</td>
          <td><button class="btn btn-outline-warning" onclick="updateProduct(${i})">Update</button></td>
          <td><button class="btn btn-outline-danger" onclick="deleteProduct(${i})">Delete</button></td>
        </tr>
      `;
    }
  }

  document.getElementById("Tbody").innerHTML = cartona;
}

// ✅ Event listener for live search
searchInput.addEventListener("keyup", function () {
  if (this.value.trim() === "") {
    displayProduct();
  } else {
    searchProduct(this.value);
  }
});