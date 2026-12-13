
const products = [

    {
        id: 1,
        name: "Pizza Margherita",
        category: "Pizza",
        description: "Salcë domatesh, mozzarella dhe borzilok.",
        price: 5.50,
        image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=800"
    },
    {
        id: 2,
        name: "Pizza Pepperoni",
        category: "Pizza",
        description: "Mozzarella, salcë domatesh dhe pepperoni.",
        price: 6.50,
        image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=800"
    },
    {
        id: 3,
        name: "Pizza Capricciosa",
        category: "Pizza",
        description: "Proshutë, kërpudha, mozzarella dhe ullinj.",
        price: 7.00,
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800"
    },
    {
        id: 4,
        name: "Pizza Quattro Formaggi",
        category: "Pizza",
        description: "Katër lloje djathërash dhe mozzarella.",
        price: 7.50,
        image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=800"
    },
    {
        id: 5,
        name: "Pizza BBQ Chicken",
        category: "Pizza",
        description: "Pulë, salcë BBQ, mozzarella dhe qepë.",
        price: 7.50,
        image: "https://images.unsplash.com/photo-1594007654729-407eedc4be65?w=800"
    },
    {
        id: 6,
        name: "Pizza Vegetariana",
        category: "Pizza",
        description: "Speca, kërpudha, domate dhe ullinj.",
        price: 6.50,
        image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=800"
    },

    // BURGER
    {
        id: 7,
        name: "Classic Burger",
        category: "Burger",
        description: "Mish viçi, sallatë, domate dhe salcë speciale.",
        price: 4.80,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800"
    },
    {
        id: 8,
        name: "Cheeseburger",
        category: "Burger",
        description: "Mish viçi, cheddar dhe salcë burger.",
        price: 5.30,
        image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=800"
    },
    {
        id: 9,
        name: "Double Burger",
        category: "Burger",
        description: "Dy mishra viçi, djathë dhe perime.",
        price: 6.50,
        image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=800"
    },
    {
        id: 10,
        name: "Chicken Burger",
        category: "Burger",
        description: "Fileto pule krokante, sallatë dhe salcë.",
        price: 5.50,
        image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=800"
    },
    {
        id: 11,
        name: "BBQ Burger",
        category: "Burger",
        description: "Mish viçi, cheddar, qepë dhe BBQ.",
        price: 6.00,
        image: "https://images.unsplash.com/photo-1553979459-d2229ba7433a?w=800"
    },

   
    {
        id: 12,
        name: "Pasta Alfredo",
        category: "Pasta",
        description: "Pasta me pulë, krem dhe parmesan.",
        price: 6.00,
        image: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=800"
    },
    {
        id: 13,
        name: "Pasta Bolognese",
        category: "Pasta",
        description: "Pasta me mish të bluar dhe salcë domatesh.",
        price: 6.20,
        image: "https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?w=800"
    },
    {
        id: 14,
        name: "Pasta Carbonara",
        category: "Pasta",
        description: "Pasta me krem, parmesan dhe mish.",
        price: 6.50,
        image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=800"
    },
    {
        id: 15,
        name: "Pasta Pesto",
        category: "Pasta",
        description: "Pasta me pesto, parmesan dhe borzilok.",
        price: 6.00,
        image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=800"
    },
    {
        id: 16,
        name: "Pasta Four Cheese",
        category: "Pasta",
        description: "Pasta kremoze me katër lloje djathërash.",
        price: 7.00,
        image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=800"
    },

  
    {
        id: 17,
        name: "Sallatë Cezar",
        category: "Sallata",
        description: "Sallatë, pulë, parmesan dhe salcë Cezar.",
        price: 4.50,
        image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=800"
    },
    {
        id: 18,
        name: "Sallatë Greke",
        category: "Sallata",
        description: "Domate, kastravec, ullinj dhe djathë feta.",
        price: 4.20,
        image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800"
    },
    {
        id: 19,
        name: "Sallatë me Ton",
        category: "Sallata",
        description: "Ton, sallatë e freskët, misër dhe domate.",
        price: 5.00,
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800"
    },
    {
        id: 20,
        name: "Mix Sallatë",
        category: "Sallata",
        description: "Perime të freskëta dhe salcë speciale.",
        price: 3.80,
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800"
    },


    {
        id: 21,
        name: "Cheesecake",
        category: "Ëmbëlsira",
        description: "Cheesecake me fruta të freskëta.",
        price: 3.50,
        image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=800"
    },
    {
        id: 22,
        name: "Brownie",
        category: "Ëmbëlsira",
        description: "Brownie me çokollatë të zezë.",
        price: 3.20,
        image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=800"
    },
    {
        id: 23,
        name: "Tiramisu",
        category: "Ëmbëlsira",
        description: "Ëmbëlsirë italiane me mascarpone dhe kafe.",
        price: 3.80,
        image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=800"
    },
    {
        id: 24,
        name: "Waffle",
        category: "Ëmbëlsira",
        description: "Waffle me çokollatë dhe fruta.",
        price: 4.00,
        image: "https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=800"
    },
    {
        id: 25,
        name: "Pancakes",
        category: "Ëmbëlsira",
        description: "Pancakes me çokollatë dhe banane.",
        price: 3.80,
        image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=800"
    }
];

const foodGrid = document.getElementById("foodGrid");
const searchInput = document.getElementById("searchInput");
const categoryButtons = document.querySelectorAll(".categories button");

const cart = document.getElementById("cart");
const cartOverlay = document.getElementById("cartOverlay");
const cartItems = document.getElementById("cartItems");

const cartCount = document.getElementById("cartCount");
const totalPrice = document.getElementById("totalPrice");
const checkoutButton = document.getElementById("checkoutButton");

let basket = [];
let selectedCategory = "Të gjitha";




function displayProducts() {

    const search = searchInput.value.toLowerCase();

    const filteredProducts = products.filter(product => {

        const matchesCategory =
            selectedCategory === "Të gjitha" ||
            product.category === selectedCategory;

        const matchesSearch =
            product.name.toLowerCase().includes(search);

        return matchesCategory && matchesSearch;
    });

    foodGrid.innerHTML = "";

    document.getElementById("emptyMessage").hidden =
        filteredProducts.length !== 0;

    filteredProducts.forEach(product => {

        const card = document.createElement("div");

        card.className = "food-card";

        card.innerHTML = `
            <img src="${product.image}"
                 alt="${product.name}"
                 onerror="this.style.display='none'">

            <div class="food-info">

                <span class="food-category">
                    ${product.category}
                </span>

                <h3>${product.name}</h3>

                <p>${product.description}</p>

                <div class="food-bottom">

                    <span class="price">
                        ${product.price.toFixed(2)} €
                    </span>

                    <button class="add-button"
                        onclick="addToCart(${product.id})">
                        +
                    </button>

                </div>

            </div>
        `;

        foodGrid.appendChild(card);

    });
}


// KLIKIMI I KATEGORIVE

categoryButtons.forEach(button => {

    button.addEventListener("click", () => {

        categoryButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        selectedCategory = button.dataset.category;

        displayProducts();

    });

});


// KËRKIMI

searchInput.addEventListener("input", displayProducts);


// SHTIMI NË SHPORTË

function addToCart(id) {

    const product = products.find(p => p.id === id);

    const existing = basket.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        basket.push({
            ...product,
            quantity: 1
        });
    }

    displayCart();
}




function changeQuantity(id, amount) {

    const item = basket.find(p => p.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        basket = basket.filter(p => p.id !== id);
    }

    displayCart();
}




function displayCart() {

    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    if (basket.length === 0) {

        cartItems.innerHTML =
            '<p class="empty-cart">Shporta është e zbrazët.</p>';

    }

    basket.forEach(item => {

        total += item.price * item.quantity;
        count += item.quantity;

        const div = document.createElement("div");

        div.className = "cart-item";

        div.innerHTML = `
            <div>
                <h4>${item.name}</h4>

                <small>${item.price.toFixed(2)} € / copë</small>

                <div class="quantity">

                    <button onclick="changeQuantity(${item.id}, -1)">-</button>

                    <span>${item.quantity}</span>

                    <button onclick="changeQuantity(${item.id}, 1)">+</button>

                </div>
            </div>

            <strong>
                ${(item.price * item.quantity).toFixed(2)} €
            </strong>
        `;

        cartItems.appendChild(div);

    });

    cartCount.textContent = count;

    totalPrice.textContent = total.toFixed(2) + " €";

    checkoutButton.disabled = basket.length === 0;
}




document.getElementById("openCart").addEventListener("click", () => {

    cart.classList.add("open");
    cartOverlay.classList.add("open");

});



document.getElementById("closeCart").addEventListener("click", closeCart);

cartOverlay.addEventListener("click", closeCart);

function closeCart() {

    cart.classList.remove("open");
    cartOverlay.classList.remove("open");

}




checkoutButton.addEventListener("click", () => {

    alert(
        "Porosia jote është gati!\n\n" +
        "Totali: " + totalPrice.textContent
    );

});




displayProducts();
displayCart();