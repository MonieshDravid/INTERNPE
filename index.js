document.addEventListener("DOMContentLoaded", () => {
    const cartButtons = document.querySelectorAll(".add-to-cart");
    const buyButtons = document.querySelectorAll(".buy");
    const cartButton = document.getElementById("cart-button");
    const cartSection = document.getElementById("cart-section");
    const cartItems = document.getElementById("cart-items");
    let cartCount = 0; 

    cartButtons.forEach(button => {
        button.addEventListener("click", () => {
            cartCount++; 
            cartButton.textContent = `Cart (${cartCount})`; 
            alert("Item added to cart!");
        });
    });

    
    buyButtons.forEach(button => {
        button.addEventListener("click", (event) => {
            const product = event.target.closest(".product");
            const productName = product.getAttribute("data-name");
            const productPrice = product.getAttribute("data-price");

            
            const cartItem = document.createElement("div");
            cartItem.classList.add("cart-item");
            cartItem.innerHTML = `<p><strong>${productName}</strong> - $${productPrice}</p>`;
            cartItems.appendChild(cartItem);

            
            cartSection.style.display = "block";

            cartCount++;
            cartButton.textContent = `Cart (${cartCount})`; 
        });
    });
    document.addEventListener("DOMContentLoaded", () => {
        const urlParams = new URLSearchParams(window.location.search);
        const product = urlParams.get('product'); 
    
        if (product === 'tshirt') {
            document.querySelector("h3").textContent = "T-Shirt";
            document.querySelector("img").src = "images/product1.jpg";
            document.querySelector("p").textContent = "A comfortable and stylish T-shirt, perfect for casual wear.";
            document.querySelector(".price").textContent = "$19.99";
        }
    
        
    });
    
});
