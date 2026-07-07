let allProducts = [];

let productsDiv = document.getElementById("products");
let search = document.getElementById("search");
let category = document.getElementById("category");
let price = document.getElementById("price");
let count = document.getElementById("count");
let message = document.getElementById("message");

fetch("https://fakestoreapi.com/products")
.then(function(response) {
    return response.json();
})
.then(function(data) {

    allProducts = data;

    data.forEach(function(product) {

        let exists = false;

        for (let i = 0; i < category.options.length; i++) {

            if (category.options[i].value == product.category) {
                exists = true;
            }

        }

        if (!exists) {

            let option = document.createElement("option");

            option.value = product.category;
            option.textContent = product.category;

            category.appendChild(option);

        }

    });

    displayProducts(allProducts);

})
.catch(function() {

    message.innerHTML = "Error Loading Products";

});



function displayProducts(products) {

    productsDiv.innerHTML = "";
    message.innerHTML = "";

    count.innerHTML = `Total Products : ${products.length}`;

    if (products.length == 0) {

        message.innerHTML = "No Products Found";

    }

    products.forEach(function(product) {

        productsDiv.innerHTML += `

        <div class="card">

            <img src="${product.image}">

            <h3>${product.title}</h3>

            <p><strong>Category:</strong> ${product.category}</p>

            <p><strong>Price:</strong> $${product.price}</p>

            <p><strong>Rating:</strong> ⭐ ${product.rating.rate}</p>

            <button>Buy Now</button>

        </div>

        `;

    });

}



function filterProducts() {

    let searchValue = search.value.toLowerCase();
    let categoryValue = category.value;
    let priceValue = price.value;

    let result = [];

    allProducts.forEach(function(product) {

        let searchMatch = false;
        let categoryMatch = false;
        let priceMatch = false;

        if (product.title.toLowerCase().includes(searchValue)) {
            searchMatch = true;
        }

        if (categoryValue == "all") {
            categoryMatch = true;
        }
        else if (product.category == categoryValue) {
            categoryMatch = true;
        }

        if (priceValue == "all") {
            priceMatch = true;
        }
        else if (product.price < Number(priceValue)) {
            priceMatch = true;
        }

        if (searchMatch && categoryMatch && priceMatch) {
            result.push(product);
        }

    });

    displayProducts(result);

}


search.addEventListener("keyup", filterProducts);

category.addEventListener("change", filterProducts);

price.addEventListener("change", filterProducts);