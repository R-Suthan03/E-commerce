

function navbar() {
  var header = document.createElement("header");
  header.innerHTML = `
    <nav>
     <div class="left-side">
      <div class="logo">
        <a href="#">FashionMart</a>
        <span class="online-shop">online shop</span>
      </div>
         <a href="#"><i class='bx bx-search-alt-2'></i></a>
         <input type="search" placeholder="Search for products" class="search-box">
      </div>

      <ul>
         <li><a href="#" id="profile">Profile<i class='bx bx-user'></i></a></li>
         <li><a href="#" id="whichlist">Wishlist<i class='bx bx-heart'></i></a></li>
         <li><a href="#" id="add_to_cart">Bag<i class='bx bx-shopping-bag'></i></a></li>
      </ul>
    </nav>
  `;
  return header;
}

export default navbar;


function collectionNavbar(){
  var product_head = document.createElement("div")
  product_head.class = "product_title"
  product_head.innerHTML = `
  
<nav class="navbar">
  <div class="nav-header">
    <a href="#" class="menu-icon"><i class='bx bx-menu'></i></a>
    <h2 class="ul-head">Products</h2>
  </div>

  <ul class="product_ul">
    <li><a href="#" class="men">Men</a></li>
    <li><a href="#" class="women">Women</a></li>
    <li><a href="#" class="mobile">Mobiles</a></li>
    <li><a href="#" class="home">Home</a></li>
    <li><a href="#" class="electronic">Electronics</a></li>
    <li><a href="#" class="offer-sale">Offer Sale</a></li>
  </ul>
</nav>
`
  return product_head;
}

export {collectionNavbar}

// function value(){
  
// }

// export {value}