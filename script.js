const product = {
  id: 1,
  name: "Laptop",
  price: 999.99,
};
quantity: 5,

const decreaseBtn = document.getElementById("decrease-btn");
const increaseBtn = document.getElementById("increase-btn");
const quantityDIsplay = document.getElementById("quantity");
const priceTotal = document.getElementById("priceTotal");

function calTotal (product) {

}
calTotal(product);

increaseBtn.addEventListener('click', function () {
    quantityDIsplay + 1
})