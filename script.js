 let cart = JSON.parse(localStorage.getItem("cart")) || [];

/* ADD TO CART */
function addToCart(name, price, image) {

    let existing = cart.find(item => item.name === name);

    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({
            name: name,
            price: price,
            image: image,
            quantity: 1
        });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    showToast();
}

/* TOAST MESSAGE */
function showToast() {
    let toast = document.getElementById("toast");
    if (!toast) return;

    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2000);
}