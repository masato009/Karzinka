function addToCart(name, price){
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  let product = cart.find(item => item.name === name);

  if(product){
    product.count++;
  }else{
    cart.push({
      name:name,
      price:price,
      count:1
    });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Mahsulot savatga qo‘shildi 🛒");
}