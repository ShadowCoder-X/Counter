const product = {
  id: 1,
  name: "Laptop",
  price: 2,
};
//quantity: 5;

const decreaseBtn = document.getElementById("decrease-btn");
const increaseBtn = document.getElementById("increase-btn");
const quantityDisplay = document.getElementById("quantity");
const priceTotal = document.getElementById("priceTotal");

let quantity = 1;
priceTotal.textContent = product.price;
//function calTotal(product) {}
//calTotal(product);

increaseBtn.addEventListener("click", function () {
  //quantity = quantity + 1;
  quantity++;

  quantityDisplay.textContent = quantity;

  priceTotal.textContent = product.price * quantity;

  console.log(quantity);
});
