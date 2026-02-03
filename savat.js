let cart = JSON.parse(localStorage.getItem("cart")) || [];
let cartDiv = document.getElementById("cart");
let totalDiv = document.getElementById("total");

function render(){
  cartDiv.innerHTML = "";
  let total = 0;

  if(cart.length === 0){
    cartDiv.innerHTML = "<p style='text-align:center'>Savat bo‘sh</p>";
    totalDiv.innerHTML = "";
    return;
  }

  cart.forEach((item, index) => {
    total += item.price * item.count;

    cartDiv.innerHTML += `
      <div class="item">
        <h3>${item.name}</h3>
        <p>Narxi: ${item.price}$</p>
        <p>Miqdor: ${item.count}</p>

        <div class="controls">
          <button onclick="plus(${index})">+</button>
          <button onclick="minus(${index})">-</button>
          <button class="delete" onclick="del(${index})">❌ Delete</button>
        </div>
      </div>
    `;
  });

  totalDiv.innerHTML = "Jami: " + total + " $";
  localStorage.setItem("cart", JSON.stringify(cart));
}

function plus(i){
  cart[i].count++;
  render();
}

function minus(i){
  if(cart[i].count > 1){
    cart[i].count--;
  }
  render();
}

function del(i){
  cart.splice(i, 1);
  render();
}

render();
