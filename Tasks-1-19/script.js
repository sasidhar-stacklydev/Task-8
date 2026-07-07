// Task 1 – Show Product Count

function task1() {

    fetch("https://fakestoreapi.com/products")

    .then((response) => response.json())

    .then((products) => {

        document.getElementById("count").innerHTML =
            "Total Products : " + products.length;

    })

    .catch(() => {

        document.getElementById("products").innerHTML =
            "<h2>Unable to Load Products</h2>";

    });

}

// Task 2 – Display Only Product Names

function task2() {

    fetch("https://fakestoreapi.com/products")

    .then((response) => response.json())

    .then((products) => {

        let result = "";

        products.forEach((product) => {

            result += `
            <div class="card">

                <h3>${product.title}</h3>

            </div>
            `;

        });

        document.getElementById("products").innerHTML = result;

    })

    .catch(() => {

        document.getElementById("products").innerHTML =
            "<h2>Unable to Load Products</h2>";

    });

}

// Task 3 – Display Products Below $100

function task3() {

    fetch("https://fakestoreapi.com/products")

    .then((response) => response.json())

    .then((products) => {

        let result = "";

        products.forEach((product) => {

            if (product.price < 100) {

                result += `
                <div class="card">

                    <img src="${product.image}">

                    <h3>${product.title}</h3>

                    <h4>Price : $${product.price}</h4>

                </div>
                `;

            }

        });

        document.getElementById("products").innerHTML = result;

    })

    .catch(() => {

        document.getElementById("products").innerHTML =
            "<h2>Unable to Load Products</h2>";

    });

}

// Task 4 – Display Products Above $100

function task4() {

    fetch("https://fakestoreapi.com/products")

    .then((response) => response.json())

    .then((products) => {

        let result = "";

        products.forEach((product) => {

            if (product.price > 100) {

                result += `
                <div class="card">

                    <img src="${product.image}">

                    <h3>${product.title}</h3>

                    <h4>Price : $${product.price}</h4>

                </div>
                `;

            }

        });

        document.getElementById("products").innerHTML = result;

    })

    .catch(() => {

        document.getElementById("products").innerHTML =
            "<h2>Unable to Load Products</h2>";

    });

}

// Task 5 – Show Category

function task5() {

    fetch("https://fakestoreapi.com/products")

    .then((response) => response.json())

    .then((products) => {

        let result = "";

        products.forEach((product) => {

            result += `
            <div class="card">

                <img src="${product.image}">

                <h3>${product.title}</h3>

                <p>Category : ${product.category}</p>

                <h4>Price : $${product.price}</h4>

            </div>
            `;

        });

        document.getElementById("products").innerHTML = result;

    })

    .catch(() => {

        document.getElementById("products").innerHTML =
            "<h2>Unable to Load Products</h2>";

    });

}

// Task 6 – Display Rating

function task6() {

    fetch("https://fakestoreapi.com/products")

    .then((response) => response.json())

    .then((products) => {

        let result = "";

        products.forEach((product) => {

            result += `
            <div class="card">

                <img src="${product.image}">

                <h3>${product.title}</h3>

                <p>Price : $${product.price}</p>

                <p>Rating : ⭐ ${product.rating.rate}</p>

            </div>
            `;

        });

        document.getElementById("products").innerHTML = result;

    })

    .catch(() => {

        document.getElementById("products").innerHTML =
        "<h2>Unable to Load Products</h2>";

    });

}

// Task 7 – Product Search

function task7() {
    fetch("https://fakestoreapi.com/products")
        .then((response) => response.json())
        .then((products) => {

            let search = document.getElementById("search").value.toLowerCase();
            let result = "";

            products.forEach((product) => {
                if (product.title.toLowerCase().includes(search)) {
                    result += `
                        <div class="card">
                            <img src="${product.image}">
                            <h3>${product.title}</h3>
                            <p>Price : $${product.price}</p>
                        </div>
                    `;
                }
            });

            if (result === "") {
                document.getElementById("products").innerHTML =
                    "<h2>No Products Found</h2>";
            } else {
                document.getElementById("products").innerHTML = result;
            }
        })

        .catch(() => {
            document.getElementById("products").innerHTML =
                "<h2>Unable to Load Products</h2>";
        });
}

// Task 8 – Electronics Products

function task8() {

    fetch("https://fakestoreapi.com/products")

    .then((response) => response.json())

    .then((products) => {

        let result = "";

        products.forEach((product) => {

            if (product.category === "electronics") {

                result += `
                <div class="card">

                    <img src="${product.image}">

                    <h3>${product.title}</h3>

                    <p>Category : ${product.category}</p>

                    <p>Price : $${product.price}</p>

                </div>
                `;

            }

        });

        document.getElementById("products").innerHTML = result;

    })

    .catch(() => {

        document.getElementById("products").innerHTML =
        "<h2>Unable to Load Products</h2>";

    });

}

// Task 9 – Men's Clothing

function task9() {

    fetch("https://fakestoreapi.com/products")

    .then((response) => response.json())

    .then((products) => {

        let result = "";

        products.forEach((product) => {

            if (product.category === "men's clothing") {

                result += `
                <div class="card">

                    <img src="${product.image}">

                    <h3>${product.title}</h3>

                    <p>Price : $${product.price}</p>

                </div>
                `;

            }

        });

        document.getElementById("products").innerHTML = result;

    })

    .catch(() => {

        document.getElementById("products").innerHTML =
        "<h2>Unable to Load Products</h2>";

    });

}

// Task 10 – Women's Clothing

function task10() {

    fetch("https://fakestoreapi.com/products")

    .then((response) => response.json())

    .then((products) => {

        let result = "";

        products.forEach((product) => {

            if (product.category === "women's clothing") {

                result += `
                <div class="card">

                    <img src="${product.image}">

                    <h3>${product.title}</h3>

                    <p>Price : $${product.price}</p>

                </div>
                `;

            }

        });

        document.getElementById("products").innerHTML = result;

    })

    .catch(() => {

        document.getElementById("products").innerHTML =
        "<h2>Unable to Load Products</h2>";

    });

}

// Task 11 – Jewellery Products

function task11() {

    fetch("https://fakestoreapi.com/products")

    .then((response) => response.json())

    .then((products) => {

        let result = "";

        products.forEach((product) => {

            if (product.category === "jewelery") {

                result += `
                <div class="card">

                    <img src="${product.image}">

                    <h3>${product.title}</h3>

                    <p>Category : ${product.category}</p>

                    <p>Price : $${product.price}</p>

                </div>
                `;

            }

        });

        document.getElementById("products").innerHTML = result;

    })

    .catch(() => {

        document.getElementById("products").innerHTML =
        "<h2>❌ Unable to Load Products</h2>";

    });

}

// Task 12 – Show First 5 Products

function task12() {

    fetch("https://fakestoreapi.com/products")

    .then((response) => response.json())

    .then((products) => {

        let result = "";

        for (let i = 0; i < 5; i++) {

            result += `
            <div class="card">

                <img src="${products[i].image}">

                <h3>${products[i].title}</h3>

                <p>Price : $${products[i].price}</p>

            </div>
            `;

        }

        document.getElementById("products").innerHTML = result;

    })

    .catch(() => {

        document.getElementById("products").innerHTML =
        "<h2>❌ Unable to Load Products</h2>";

    });

}

// Task 13 – Show Last 5 Products

function task13() {

    fetch("https://fakestoreapi.com/products")

    .then((response) => response.json())

    .then((products) => {

        let result = "";

        for (let i = products.length - 5; i < products.length; i++) {

            result += `
            <div class="card">

                <img src="${products[i].image}">

                <h3>${products[i].title}</h3>

                <p>Price : $${products[i].price}</p>

            </div>
            `;

        }

        document.getElementById("products").innerHTML = result;

    })

    .catch(() => {

        document.getElementById("products").innerHTML =
        "<h2>❌ Unable to Load Products</h2>";

    });

}

// Task 14 – Add Serial Number

function task14() {

    fetch("https://fakestoreapi.com/products")

    .then((response) => response.json())

    .then((products) => {

        let result = "";

        products.forEach((product, index) => {

            result += `
            <div class="card">

                <h2>Product ${index + 1}</h2>

                <img src="${product.image}">

                <h3>${product.title}</h3>

                <p>Price : $${product.price}</p>

            </div>
            `;

        });

        document.getElementById("products").innerHTML = result;

    })

    .catch(() => {

        document.getElementById("products").innerHTML =
        "<h2>❌ Unable to Load Products</h2>";

    });

}

// Task 15 – Long Description

function task15() {

    fetch("https://fakestoreapi.com/products")

    .then((response) => response.json())

    .then((products) => {

        let result = "";

        products.forEach((product) => {

            let description = product.description;

            if (description.length > 100) {

                description = description.substring(0, 100) + "... Read More";

            }

            result += `
            <div class="card">

                <img src="${product.image}">

                <h3>${product.title}</h3>

                <p>${description}</p>

            </div>
            `;

        });

        document.getElementById("products").innerHTML = result;

    })

    .catch(() => {

        document.getElementById("products").innerHTML =
        "<h2>❌ Unable to Load Products</h2>";

    });

}

// Task 16 – Highest Rated Product


function task16() {

    fetch("https://fakestoreapi.com/products")

    .then((response) => response.json())

    .then((products) => {

        let highest = products[0];

        products.forEach((product) => {

            if (product.rating.rate > highest.rating.rate) {

                highest = product;

            }

        });

        document.getElementById("products").innerHTML = `

        <div class="card">

            <img src="${highest.image}">

            <h3>${highest.title}</h3>

            <p>Price : $${highest.price}</p>

            <p>Rating : ⭐ ${highest.rating.rate}</p>

        </div>

        `;

    })

    .catch(() => {

        document.getElementById("products").innerHTML =
        "<h2>❌ Unable to Load Products</h2>";

    });

}

// Task 17 – Cheapest Product

function task17() {

    fetch("https://fakestoreapi.com/products")

    .then((response) => response.json())

    .then((products) => {

        let cheapest = products[0];

        products.forEach((product) => {

            if (product.price < cheapest.price) {

                cheapest = product;

            }

        });

        document.getElementById("products").innerHTML = `

        <div class="card">

            <img src="${cheapest.image}">

            <h3>${cheapest.title}</h3>

            <p>Price : $${cheapest.price}</p>

        </div>

        `;

    })

    .catch(() => {

        document.getElementById("products").innerHTML =
        "<h2>❌ Unable to Load Products</h2>";

    });

}


// Task 18 – Costliest Product

function task18() {

    fetch("https://fakestoreapi.com/products")

    .then((response) => response.json())

    .then((products) => {

        let costliest = products[0];

        products.forEach((product) => {

            if (product.price > costliest.price) {

                costliest = product;

            }

        });

        document.getElementById("products").innerHTML = `

        <div class="card">

            <img src="${costliest.image}">

            <h3>${costliest.title}</h3>

            <p>Price : $${costliest.price}</p>

        </div>

        `;

    })

    .catch(() => {

        document.getElementById("products").innerHTML =
        "<h2>❌ Unable to Load Products</h2>";

    });

}



// Task 19 – Error Handling

function task19() {

    fetch("https://fakestoreapi.com/products123")

    .then((response) => response.json())

    .then((products) => {

        let result = "";

        products.forEach((product) => {

            result += `
            <div class="card">

                <h3>${product.title}</h3>

            </div>
            `;

        });

        document.getElementById("products").innerHTML = result;

    })

    .catch(() => {

        document.getElementById("products").innerHTML = `

        <h2>❌ Unable to Load Products</h2>

        <p>Please try again later.</p>

        `;

    });

}


/* // Task 20 – Company-Level Mini Project

function loadProducts() {

    fetch("https://fakestoreapi.com/products")

    .then((response) => response.json())

    .then((products) => {

        let search = document.getElementById("search").value.toLowerCase();
        let category = document.getElementById("category").value;

        let result = "";
        let count = 0;

        products.forEach((product) => {

            let show = true;

            if (search !== "" && !product.title.toLowerCase().includes(search)) {
                show = false;
            }

            if (category !== "all" && product.category !== category) {
                show = false;
            }

            if (show) {

                count++;

                result += `
                <div class="card">

                    <img src="${product.image}">

                    <h3>${product.title}</h3>

                    <p>Category : ${product.category}</p>

                    <p>Price : $${product.price}</p>

                    <p>Rating : ⭐ ${product.rating.rate}</p>

                    <button>Buy Now</button>

                </div>
                `;
            }

        });

        document.getElementById("count").innerHTML =
            "Total Products : " + count;

        if (count === 0) {

            document.getElementById("products").innerHTML =
                "<h2>No Products Found</h2>";

        } else {

            document.getElementById("products").innerHTML = result;

        }

    })

    .catch(() => {

        document.getElementById("products").innerHTML = `
        <h2>❌ Unable to Load Products</h2>
        <p>Please try again later.</p>
        `;

    });

}

loadProducts();
 */

