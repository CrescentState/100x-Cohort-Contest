const totalPriceElement = document.getElementById("total-price");
const addButton = document.querySelector(".add-to-cart-btn"); 
const itemDetails = document.querySelector(".item-details");  

let cart = [];

function addToCart() {
  const currentPriceText = totalPriceElement.innerText; 
  console.log("Current Total:", currentPriceText);

  if (itemDetails) {
    const item = itemDetails.innerText; 
    console.log("Item added:", item);
    cart.push(item);
  } else {
    console.error("Item details element not found");
  }
}

if (addButton) {
  addButton.addEventListener("click", addToCart);
}   