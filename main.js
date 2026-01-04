// main.js

import navbar from "./navbar.js";
import { collectionNavbar } from "./navbar.js";
import { bestSaleProducts, dress, electronics, flats_data, formal_pants, girl_jeans, homes, lahanga } from "./raw_data/products.js"
import { buy_page } from "./raw_data/products.js";
import { trending_style } from "./raw_data/products.js";
import { footer } from "./footer.js";
import { tracking_buy_page } from "./raw_data/products.js";
import { menFormalShirts } from "./raw_data/products.js";
import { tShirt_collections , casual_shrit_collections,jeans,casual_pants,shorts_collections,men_cargo_pants,sports_shoes,casual_shoes,formal_shoes,sandals}from "./raw_data/products.js";
import { mobiles } from "./raw_data/products.js";
import { mens_BuyPage } from "./raw_data/products.js";
import { saree , women_tShirts, women_pant_data , heel_data, women_casual_shoe_data , offer} from "./raw_data/products.js";



function homePage(){
  
function get_nav(){
var navbar_section = navbar()
const container = document.querySelector(".root");
container.appendChild(navbar_section)
}
get_nav()

function get_collection_navbar(){
  var product_title = collectionNavbar()
  const container = document.querySelector(".root");
  container.appendChild(product_title)
}
get_collection_navbar()


const menuIcon = document.querySelector('.menu-icon');
console.log(menuIcon)
const productUl = document.querySelector('.product_ul');

menuIcon.addEventListener('click', (e) => {
  e.preventDefault();
  console.log("menu")
  productUl.classList.toggle('show');
});



function imageSlider(){
  const container = document.querySelector(".root");
  var image_container = document.createElement("div")
  image_container.className = "image_container"
  image_container.innerHTML = `
  <div class="slider">
  <img src="./images/Banner ecommerce smartwatch electronics store product promotion dropshipping offer instagram stories.png" class="active">
  <img src="./images/Brown and White Elegant New Arrivals Fashion Email Header.png">
  <img src="./images/mobile-slide-image.webp">
  <img src="./images/White Brown Furniture Collection Banner Free.png" alt="img">
  <button class="prev"><i class="fa-solid fa-arrow-left"></i></button>
  <button class="next"><i class="fa-solid fa-arrow-right"></i></button>
  </div>
  `
  container.appendChild(image_container)
  console.log(image_container);
}
imageSlider()

  const images = document.querySelectorAll('.slider img');
  const prev = document.querySelector('.prev');
  const next = document.querySelector('.next');

  let index = 0;
  console.log(index)

function showSlide(i) {
    // console.log(i);
    images.forEach(img => img.classList.remove('active'));
    images[i].classList.add('active');
  }

  function nextSlide() {
    index = (index + 1) % images.length;
    // console.log(index)
    showSlide(index);
  }

  function prevSlide() {
    index = (index - 1 + images.length) % images.length;
    // console.log(index)
    showSlide(index);
  }

  // Buttons
  next.addEventListener('click', nextSlide);
  prev.addEventListener('click', prevSlide);

  // slider set intervel 
  setInterval(nextSlide, 3000);




var whichlist_icon = document.getElementById('whichlist');
whichlist_icon.addEventListener('click', whichlist_show);



function whichlist_show() {
  console.log("Showing wishlist");

  var container = document.querySelector(".root");
  container.innerHTML = "";
  container.appendChild(navbar());

  container.innerHTML += `
    <div class="favorite_container">
      <div class="favorite_title">
          <a href="#" class="back-icon" id="back_btn"><i class="fa-solid fa-angle-left"></i>Back</a>
        <h1>Favorites</h1>
      </div>
      <div class="favorite_products" id="wishlist-products"></div>
    </div>
  `;
  
 var back_btn = document.getElementById("back_btn")
 console.log(back_btn)
 back_btn.addEventListener('click',(e)=>{
  e.preventDefault;
  returnFunction();
 })

let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
let favContainer = document.getElementById("wishlist-products");

if (wishlist.length === 0) {
  favContainer.innerHTML = `
    <div class="empty-wishlist">
      <p>No favorites added yet 💔</p>
      <a href="#" class="back-home-btn"><i class='bx bx-left-arrow-alt'></i> Back to Home</a>
    </div>
  `;
  document.querySelector(".back-home-btn").addEventListener("click", () => {
    container.innerHTML = "";
    homePage();
  });
  return;
}

wishlist.forEach((item, index) => {
  let card = document.createElement("div");
  card.classList.add("card", "product_cards");

  card.innerHTML = `
    <div class="card-body">
      <img src="${item.image}" alt="">
      <h5 class="best-product-title">${item.name || item.productName}</h5>
      <p class="card-text description">${item.description}</p>
      <div class="price-box">
        <h6> Rs. ${item.price}</h6>
      </div>
      <div class="rating">
        <span>${item.rating} <i class='bx bxs-star rating-star'></i></span>
      </div>
      <a href="#" class="remove-button" id="fav_remove">Remove ❌</a>
    </div>
  `;

 //  inside your whichlist_show() when creating each card
card.addEventListener("click", (e) => {
  if (e.target.classList.contains("remove-button")) return;

  // Save selected product (so buyPage can read it reliably)
  localStorage.setItem("selectedProduct", JSON.stringify(item));

  // Call existing buyPage
  buyPage(id);       
});


  // REMOVE PRODUCT
  card.querySelector(".remove-button").addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    wishlist.splice(index, 1);
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
    whichlist_show(); // refresh
  });

  favContainer.appendChild(card);
});

}



let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
console.log(wishlist,"whichlist")


// bestSaleProducts
function getBestSaleProducts(){
  var container = document.querySelector(".root")
  var bestOverAll = document.createElement("div")
  bestOverAll.className = "best-overall"

  var best_product_container = document.createElement("div")
  best_product_container.className = "best_product_container"

  var best_head = document.createElement("div")
  best_head.innerHTML = `<h3 class="best-sale-title">Best of Products</h3>`
  bestOverAll.appendChild(best_head)
  console.log("over", bestOverAll)

  var best_product_container = document.createElement("div")
  best_product_container.className = "best_product_container"


  bestSaleProducts.forEach((value,index)=>{
  console.log("index",index);
  var best_sale = document.createElement("div")
  best_sale.innerHTML = `
  <div class="card product_cards">
  <div class="card-body">

    <!-- HEART ICON HERE -->
      <div class="wishlist-icon">
        <i class='bx bxs-heart'></i>
      </div>

    <img src="${value.image}" alt="">
    <h5 class="best-product-title">${value.name}</h5>
    <p class="card-text description">${value.description}</p>

    <div class="price-box">
       <h6> Rs. ${value.price}</h6>
       <span class="discount">( ${value.discount} <span class="discount">off )</span></span>
    </div>
    
    <div class="rating">
      <span>${value.rating}<i class='bx bxs-star rating-star'></i></span>
    </div>

  </div>
    `
   // Wishlist click
  const heartIcon = best_sale.querySelector(".wishlist-icon i");

  // Check if already in wishlist and color red
  const exists = wishlist.some(item => item.name === value.name);
  if (exists) {
    heartIcon.style.color = "red";
  }

  // Add event listener for wishlist click
  heartIcon.addEventListener("click", (e) => {
    e.stopPropagation();
    e.preventDefault();

    // Check if already in wishlist
    const exists = wishlist.some(item => item.name === value.name);

    if (!exists) {
      wishlist.push(value);
      localStorage.setItem("wishlist", JSON.stringify(wishlist));
      heartIcon.style.color = "red";
      alert(`${value.name} added to wishlist`);
    } else {
      alert("Already in wishlist!");
    }
  });
    
    // best_sale.appendChild(price_box)
    best_product_container.appendChild(best_sale)
  })
  console.log(best_product_container);
  
  bestOverAll.appendChild(best_product_container)
  container.appendChild(bestOverAll)
  console.log(container)

}
getBestSaleProducts()


// // trending style section
function trendingStyle(){

var trending_data =  trending_style 
console.log(trending_data)
 var container = document.querySelector(".root")
  var trend_container = document.createElement("div")
  trend_container.className = "trend-container"

  var trend_head = document.createElement("div")
  trend_head.className = "trend-head"
  trend_head.innerHTML = `<h1 class="trend-title">
  <span>T</span><span>r</span><span>e</span><span>n</span><span>d</span><span>i</span><span>n</span><span>g</span>
  <span>&nbsp;</span>
  <span>C</span><span>o</span><span>l</span><span>l</span><span>e</span><span>c</span><span>t</span><span>i</span><span>o</span><span>n</span>
  </h1>`
  
  trend_container.appendChild(trend_head)
  var trend_product_container = document.createElement("div")
  trend_product_container.className = "trend-product-container"
  trend_container.appendChild(trend_product_container)


trending_data.forEach((response) => {
  var trend_products = document.createElement("div");
  trend_products.classList.add("product-card");

  trend_products.innerHTML = `
  <div class="card trending_cards">
    <div class="card-body">

      <!-- Heart icon -->
      <div class="wishlist-icon">
        <i class='bx bxs-heart'></i>
      </div>

      <img src="${response.image}" alt="">
      <h5 class="best-product-title">${response.name}</h5>
      <p class="card-text description">${response.description}</p>

      <div class="price-box">
        <h6> Rs. ${response.price}</h6>
        <span class="discount">(${response.discount}% <span class="discount">off</span>)</span>
      </div>

      <div class="rating">
        <span>${response.rating}<i class='bx bxs-star rating-star'></i></span>
      </div>

    </div>
  </div>`;

  // Wishlist click
  const heartIcon = trend_products.querySelector(".wishlist-icon i");
  heartIcon.addEventListener("click", (e) => {
    // Stop navigation or other click events
    e.stopPropagation();
    e.preventDefault();

    // Check if already in wishlist
    const exists = wishlist.some(item => item.name === response.name);
    if (!exists) {
      wishlist.push(response);
      localStorage.setItem("wishlist", JSON.stringify(wishlist));
      heartIcon.style.color = "red";
      alert(`${response.name} added to wishlist`);
    } else {
      alert("Already in wishlist!");
    }
  });

  trend_product_container.appendChild(trend_products);
  container.appendChild(trend_container);
});
}
trendingStyle()


function getFooter(){
  var footer_section =  footer();
  const container = document.querySelector(".root");
  container.appendChild(footer_section);
}
getFooter();



//  ------------------------------- Buy Page ------------------------------------------ //

var cart = JSON.parse(localStorage.getItem("cart"))

var product_cards = document.querySelectorAll(".product_cards");
console.log(product_cards)

product_cards.forEach((card, index) => {

  card.setAttribute("data-id", index);
  console.log("card",card)

  card.addEventListener('click', ()=>{
    // console.log(function())
    buyPage(index);   
    console.log(index)
  });
});
  
function buyPage(id) {
  console.log(id);

  // get the selected product
  let product = JSON.parse(localStorage.getItem("selectedProduct"));
  if (!product) return;

  var container = document.querySelector(".root");
  container.innerHTML = ``;

  get_nav();
  get_collection_navbar();


  var buy_page_data = buy_page;
  var item = buy_page_data[id];
  console.log(item);

  container.innerHTML += `
    <div>
      <a href="#" class="back-icon buy-page-back" id="back_btn"><i class="fa-solid fa-angle-left"></i>Back</a>
    </div>

    <div class="buy-container">
      <div class="product-content-section">
        <div class="multiple-images">
          <div class="click-image"><img src="${item.image}" alt="" class="small_img"></div>
          <div class="click-image"><img src="${item.image1}" alt="" class="small_img"></div>
          <div class="click-image"><img src="${item.image2}" alt="" class="small_img"></div>
          <div class="click-image"><img src="${item.image3}" alt="" class="small_img"></div>
        </div>

        <div class="image-box">
          <div class="product-image">
            <img src="${item.image}" alt="" id="main_img">
          </div>
        </div>

        <div class="content">
          <h3>${item.name}</h3>
          <p>${item.details}</p>
          <h1>₹${item.price} <span>${item.discount} off</span></h1>

          <h4>Available offers</h4>
          <p><i class='bx bxs-check-square'></i>${item.offer1}</p>
          <p><i class='bx bxs-check-square'></i>${item.offer2}</p>
          <p><i class='bx bxs-check-square'></i>${item.offer3}</p>

          <div class="button-sections">
            <button id="add_button"><span><i class='bx bxs-cart-add'></i></span>ADD TO CART</button>
            <button id="buy_button"><span><i class="fas fa-bolt"></i></span>BUY NOW</button>
          </div>
        </div>
      </div>
    </div>
  `;

  // back button
  var back_btn = document.getElementById("back_btn");
  back_btn.addEventListener('click', (e) => {
    e.preventDefault();
    returnFunction();
  });

  // ------------------------------------------------Buy Now----------------------------------------------------------------
  var buy_button = document.getElementById("buy_button");
  buy_button.addEventListener('click', {
    // buyOrder(item); // ✅ pass the product object
  });


}



function buyPage(id){
  console.log(id)

  // get the selected product
  let product = JSON.parse(localStorage.getItem("selectedProduct"));
  if (!product) return; 

  var container = document.querySelector(".root");
  container.innerHTML = ``;
  
  get_nav();
  get_collection_navbar();
 

  var buy_page_data = buy_page;

  var item = buy_page_data[id];
  console.log(item)

 container.innerHTML += `

 <div>
  <a href="#" class="back-icon buy-page-back" id="back_btn"><i class="fa-solid fa-angle-left"></i>Back</a>
 </div>

 <div class="buy-container">
  <div class="product-content-section ">
    <div class="multiple-images">
      <div class="click-image">
        <img src="${item.image}" alt="" class="small_img">
      </div>
      <div class="click-image">
        <img src="${item.image1}" alt="" class="small_img" ">
      </div>
      <div class="click-image">
        <img src="${item.image2}" alt="" class="small_img item-img"">
      </div>
      <div class="click-image">
        <img src="${item.image3}" alt="" class="small_img">
      </div>
    </div>

    <div class="image-box">
      <div class="product-image">
        <img src="${item.image}" alt="" id="main_img">
      </div>
    </div>

    <div class="content">
      <h3>${item.name}</h3>
      <p>${item.details}</p>
      <h1>₹${item.price} <span>${item.discount} off</span></h1>
  
     
      <h4>Available offers</h4>
      <p><i class='bx bxs-check-square'></i>${item.offer1}</p>
      <p><i class='bx bxs-check-square'></i>${item.offer2}</p>
      <p><i class='bx bxs-check-square'></i>${item.offer3}</p>

      <div class="button-sections">
        <button id="add_button"> <span><i class='bx bxs-cart-add'></i></span>ADD TO CART</button>
        <button id="buy_button"> <span><i class="fas fa-bolt"></i></span>BUY NOW</button>
      </div>
    </div>
  </div>
 </div>
 `;

 var back_btn = document.getElementById("back_btn")
 console.log(back_btn)
 back_btn.addEventListener('click',(e)=>{
  e.preventDefault;
  returnFunction();
 })

 const menuIcon = document.querySelector('.menu-icon');
console.log(menuIcon)
const productUl = document.querySelector('.product_ul');

menuIcon.addEventListener('click', (e) => {
  e.preventDefault();
  console.log("menu")
  productUl.classList.toggle('show');
});


// --------Buy Now----------

 var buy_button = document.getElementById("buy_button");
 console.log("buy", buy_button); 

 buy_button.addEventListener('click', buyOrder)


 function buyOrder(){
     var container = document.querySelector(".root")
     container.innerHTML = ``

     
     container.append(navbar())

      var box1 = document.createElement("div");
      box1.className = "box1";
      box1.innerHTML += `
      
      <div class="box">
    <div class="phone-title">
      <h3>Login or signup</h3>
    </div>

    <div class="phone-advantage-container">
      <!-- Step 1: Enter phone -->
      <div class="phone-verify-section">
        <div id="phone-section">
          <input type="tel" id="phone" placeholder="Enter Mobile number" class="number-input">
          <p>By continuing, you agree to Flipkart's <span>Terms of Use</span> and <span>Privacy Policy.</span></p>
          <a href="#" id="continue-btn">CONTINUE</a>
        </div>

        <!-- Step 2: Enter OTP -->
        <div id="otp-section">
          <div class="otp-container">
            <input type="text" maxlength="1" class="otp-input" id="otp1">
            <input type="text" maxlength="1" class="otp-input" id="otp2">
            <input type="text" maxlength="1" class="otp-input" id="otp3">
            <input type="text" maxlength="1" class="otp-input" id="otp4">
          </div>
          <a href="#" id="verify-btn">Verify</a>
        </div>
      </div>

      <div class="advantages-container">
        <h6>Advatages of our secure login</h6>
        <span><i class='bx bxs-truck'></i>Easily Track Orders, Hassle free Returns</span> <br>
        <span><i class='bx bxs-bell'></i>Get Relevant Alerts and Recommendation</span> <br>
        <span><i class='bx bxs-star'></i>Wishlist, Reviews, Ratings and more.</span>
      </div>
    </div>
  </div>
      `

    container.append(box1)
     
var continue_btn = document.getElementById("continue-btn")
continue_btn.addEventListener('click',sendOTP)

let generatedOTP = ""; 

function sendOTP() {
  var phone = document.getElementById("phone").value;
  var otp_section = document.getElementById("otp-section");

  // Check if phone number has exactly 10 digits
  if (phone.length === 10 && !isNaN(phone)) {
    generatedOTP = Math.floor(Math.random() * 9000) + 1000;
    alert("Your otp is " + generatedOTP);
    console.log(generatedOTP);

    var inputs = document.querySelectorAll(".otp-input");
    console.log(inputs);

    inputs.forEach(function (input) {
      input.addEventListener("input", function (e) {
        console.log("Input changed:", e.target.value);
        var target = e.target;
        var val = e.target.value;
        if (isNaN(val)) {
          target.value = "";
          return;
        }
        if (val != "") {
          var next_input = target.nextElementSibling;
          if (next_input) {
            next_input.focus();
          }
        }

        input.addEventListener("keyup", function (e) {
          var target = e.target;
          var key = e.key.toLowerCase();

          if (key === "backspace" || key === "delete") {
            target.value = "";
            var pre_input = target.previousElementSibling;
            if (pre_input) {
              pre_input.focus();
            }
            return;
          }
        });
      });
    });

    otp_section.style = "display:block";
  } else {
    alert("Invalid Phone Number! Enter Correct Number");
    otp_section.style = "display:none"; // hide OTP section if invalid
  }
}

var verify_btn = document.getElementById("verify-btn")
verify_btn.addEventListener('click',verifyOTP)

function verifyOTP() {
  var input1 = document.getElementById("otp1").value;
  var input2 = document.getElementById("otp2").value;
  var input3 = document.getElementById("otp3").value;
  var input4 = document.getElementById("otp4").value;

  var otp_check = input1 + input2 + input3 + input4;

  if (otp_check === generatedOTP.toString()) {

    alert("✅ OTP verified successfully!");
    var otp_section = document.getElementById("otp-section");
    otp_section.style = "display:none";
    // generatedOTP = ""

     box1.innerHTML += `
    
  <form id="addressForm" novalidate>
    <div class="form-row">
      <div class="form-group">
        <label>Name</label>
        <input type="text" id="name" class="form-input" required>
        <span class="error" id="nameError"></span>
      </div>

      <div class="form-group">
        <label>10-digit mobile number</label>
        <input type="text" id="mobile" maxlength="10" class="form-input" required>
        <span class="error" id="mobileError"></span>
      </div>
    </div>

    <div class="form-row">
      <div class="form-group">
        <label>Pincode</label>
        <input type="text" id="pincode" maxlength="6"class="form-input"  required>
        <span class="error" id="pincodeError"></span>
      </div>

      <div class="form-group">
        <label>Alternate Phone <span class="optional">(Optional)</span></label>
        <input type="text" id="altPhone" class="form-input" maxlength="10">
      </div>
    </div>

    <div class="form-group">
      <label>Address (Area and Street)</label>
      <input type="text" id="address" class="form-input" required >
      <span class="error" id="addressError"></span>
    </div>

    <div class="form-row">
      <div class="form-group">
        <label>City/District/Town</label>
        <input type="text" id="city" required class="form-input">
        <span class="error" id="cityError"></span>
      </div>

      <div class="form-group">
        <label>State</label>
        <select id="state" required>
          <option value="">--Select State--</option>
          <option>Tamil Nadu</option>
          <option>Kerala</option>
          <option>Karnataka</option>
          <option>Andhra Pradesh</option>
          <option>Maharashtra</option>
        </select>
        <span class="error" id="stateError"></span>
      </div>
    </div>

    <div class="address-type">
      <label><input type="radio" name="type" value="home" required> Home (All day delivery)</label>
      <label><input type="radio" name="type" value="work"> Work (Delivery between 10 AM - 5 PM)</label>
      <span class="error" id="typeError"></span>
    </div>

    <div class="buttons">
      <a href="#" type="submit" class="btn-save">DELIVER HERE</button>
      <a href="#" type="button" class="btn-cancel" onclick="resetForm()">CANCEL</button>
    </div>
  </form>
  `
   const form = document.getElementById("addressForm");

    form.addEventListener("submit", function(e) {
      e.preventDefault();
      let valid = true;

      // Clear old errors
      document.querySelectorAll(".error").forEach(el => el.textContent = "");

      const name = document.getElementById("name").value.trim();
      const mobile = document.getElementById("mobile").value.trim();
      const pincode = document.getElementById("pincode").value.trim();
      const address = document.getElementById("address").value.trim();
      const city = document.getElementById("city").value.trim();
      const state = document.getElementById("state").value;
      const type = document.querySelector('input[name="type"]:checked');

      if (name === "") {
        document.getElementById("nameError").textContent = "Please enter your name";
        valid = false;
      }

      if (!/^[0-9]{10}$/.test(mobile)) {
        document.getElementById("mobileError").textContent = "Enter valid 10-digit number";
        valid = false;
      }

      if (!/^[0-9]{6}$/.test(pincode)) {
        document.getElementById("pincodeError").textContent = "Enter valid 6-digit pincode";
        valid = false;
      }


      if (address === "") {
        document.getElementById("addressError").textContent = "Please enter full address";
        valid = false;
      }

      if (city === "") {
        document.getElementById("cityError").textContent = "Please enter city or town";
        valid = false;
      }

      if (state === "") {
        document.getElementById("stateError").textContent = "Please select your state";
        valid = false;
      }

      if (!type) {
        document.getElementById("typeError").textContent = "Please select address type";
        valid = false;
      }

      if (valid) {
        alert("✅ Address Saved Successfully!");
        form.reset();
      }
    });

    var btn_cancel = document.querySelector(".btn-cancel")
    btn_cancel.addEventListener('click', resetForm)

    function resetForm() {
      document.getElementById("addressForm").reset();
      document.querySelectorAll(".error").forEach(el => el.textContent = "");
    }

    var btn_save = document.querySelector(".btn-save")
    btn_save.addEventListener('click', delivery)

    function delivery(){
      var container = document.querySelector(".root")
      container.innerHTML = ``
      
     container.append(navbar())

     container.innerHTML += `
      <div class="order-success">
         <span class="check-circle"><i class='bx bxs-check-circle'></i></span>
         <h1>Order Successful</h1>
         <p>Thank you for your order! Your order will be prepared and shipped by courier within 1-2 days.</p>
         <a href="#" class="order-continue">Continue Shopping</a>
      </div>
     ` 
    //  container.style = "background-color:rgba(0,0,0,0.4); width:100%; height: 83vh;display: flex;"

     document.querySelector(".order-continue").addEventListener("click", () => {
     document.querySelector(".root").innerHTML = "";
    //  container.style = ""
      homePage();
     });
 }

  } else {
    alert("❌ Incorrect OTP! Try again.");
  } 
  
}
 }


 var add_button = document.getElementById("add_button");
 add_button.addEventListener("click", function() {
  addToCart(item.id);
 });


 //  Product quantity

  var main_img = document.getElementById("main_img")
  var small_img = document.getElementsByClassName("small_img")

  for(var i = 0; i < small_img.length; i++) {
  small_img[i].addEventListener("click", function() {
    main_img.src = this.src; 
  });
 }

  // nav bag icon selector 
    var add_to_cart = document.getElementById("add_to_cart")
    console.log(add_to_cart)
    add_to_cart.addEventListener('click',cardDisplay)

}



// bag icon click
var add_to_cart = document.getElementById("add_to_cart")
add_to_cart.addEventListener('click',cardDisplay)


// === Add to Cart ===
function addToCart(id) {
  console.log("Add to cart:", id);

  // find the product from array
  const product = buy_page.find(p => p.id === id);

  if (!product) {
    console.log("Product not found!");
    return;
  }

  // check if already in cart
  var existingItem = cart.find(item => item.id === product.id);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1
    });
  }

  // Save to localStorage
  localStorage.setItem("cart", JSON.stringify(cart));
  console.log(localStorage)

  alert(product.name + " added to cart!");
  console.log("Cart:", cart);
}

// === Cart Display ===
function cardDisplay() {
  var container = document.querySelector(".root");
  container.innerHTML = ``;

  get_nav();
  get_collection_navbar();

  cart = JSON.parse(localStorage.getItem("cart")) 

  if (cart.length === 0) {
    container.innerHTML += `
      <div class="empty-cart">
        <h3>Your Cart Is Empty</h3>
        <p>Add some products to your cart!</p>
        <a id="continue-shopping">Continue Shopping</a>
      </div>
    `;
    
   var continue_shopping =  document.getElementById("continue-shopping")
   continue_shopping.addEventListener("click", (event) => {
      event.preventDefault();
      returnFunction();
  });
    return;
  }

  // Start table
  container.innerHTML += `
    <div class="bill-table-container">
      <div class="product-details-table">
        <table id="cart-table">
          <tr>
            <th>Product Image</th>
            <th>Product name</th>
            <th>Product Price</th>
            <th>Quantity</th>
            <th>Total</th>
            <th>Remove</th>
          </tr>
        </table>
      </div>

      <div class="bill-card">
        <div class="cart-summary">
          <h4 class="summary-title">Price Details</h4>
          <div class="summary-item">
              <span>Subtotal</span>
              <span id="subtotal">₹0</span>
          </div>
          <div class="summary-item">
              <span>Shipping fee</span>
              <span id="shipping">9.99</span>
          </div>
          <div class="summary-total">
              <span>Total Amount</span>
              <span id="grand-total">0</span>
          </div>
          <div class="order_section">
          <a href="#" class="place_order_btn">Place Order</a>
          <a id="continue-shopping">Continue Shopping</a>
          </div>
        </div>
      </div>
    </div>
  `;


  // place order button 
  var place_order = document.querySelector(".place_order_btn")
  place_order.addEventListener('click',(e)=>{
    e.preventDefault()
    buyOrder()
  })
  
  // Insert products inside table
  let table = document.getElementById("cart-table");

  cart.forEach((item, index) => {
    let row = document.createElement("tr");
    row.innerHTML = `
      <td><img src="${item.image}" alt="" width="50"></td>
      <td>${item.name}</td>
      <td class="price">${item.price}</td>
      <td><input type="number" value="${item.quantity}" min="1" class="quantity-input" data-index="${index}"></td>
      <td class="item-total">${item.price * item.quantity}</td>
      <td><a class="remove-button"><i class='bx bx-x' id="table_remove_icon"></i></a></td>
    `;
    table.appendChild(row);

  });

  var remove_button = document.querySelectorAll(".remove-button");
console.log(remove_button);

remove_button.forEach(btn => {
  btn.addEventListener("click", (e) => {
    let index = Number(e.target.getAttribute("data-index")); // convert to number
    removeFromCart(index);
  });
});

function removeFromCart(index) {
  cart.splice(index, 1); 
  localStorage.setItem("cart", JSON.stringify(cart)); 
  cardDisplay(); 
}


  // Add event listeners
  document.querySelectorAll(".quantity-input").forEach(input => {
    input.addEventListener("change", updateQuantity);
  });

  calculateTotal();

  document.getElementById("continue-shopping")
    .addEventListener("click", (event) => {
      event.preventDefault();
      returnFunction();
    });
}



//  Update quantity 
function updateQuantity(e) {
  let index = e.target.getAttribute("data-index");
  let qty = parseInt(e.target.value);

  if (qty < 1) qty = 1;

  cart[index].quantity = qty;

  localStorage.setItem("cart", JSON.stringify(cart));

  calculateTotal();
}


//   Calculate total 
function calculateTotal() {
  let rows = document.querySelectorAll("#cart-table tr");
  let subtotal = 0;

  rows.forEach((row, index) => {
    if (index === 0) return;

    let price = parseFloat(row.querySelector(".price").textContent);
    let qty = parseInt(row.querySelector(".quantity-input").value);
    let total = price * qty;

    row.querySelector(".item-total").textContent = total;

    subtotal += total;
  });

 var subtotal1 = document.getElementById("subtotal")
 subtotal1.textContent = "₹ " + subtotal.toFixed(2);
  let shipping = parseFloat(document.getElementById("shipping").textContent);
  document.getElementById("grand-total").textContent = "₹ " + (subtotal + shipping).toFixed(2);
}

//  Back to product list 
function returnFunction() {
  console.log("Returning to product page...");
  var container = document.querySelector(".root");
  container.innerHTML = "";

  homePage();       
  attachProductCardListeners();
}

// === Attach product click events ===
function attachProductCardListeners() {
  var product_cards = document.querySelectorAll(".product_cards");
  product_cards.forEach((card, index) => {
    card.onclick = () => buyPage(index);
  });
}
}

homePage()



// === Global cart setup ===
if (typeof cart === "undefined") {
  var cart = JSON.parse(localStorage.getItem("cart"))
}

var trending_cards = document.querySelectorAll(".trending_cards");
console.log(trending_cards);

trending_cards.forEach((value, index) => {
  console.log("value", value, index);
  value.setAttribute("value-id", index);

  value.addEventListener("click",() => {
    trendingBuyPage(index);
  });
});

function trendingBuyPage(id) {
  var container = document.querySelector(".root");
  container.innerHTML = ``;

  // Navbar
  function get_nav() {
    var navbar_section = navbar();
    const container = document.querySelector(".root");
    container.appendChild(navbar_section);
  }
  get_nav();

  // Collection Navbar
  function get_collection_navbar() {
    var product_title = collectionNavbar();
    const container = document.querySelector(".root");
    container.appendChild(product_title);
  }
  get_collection_navbar();

  var trending_data = tracking_buy_page;
  console.log(trending_data);

  var items = trending_data[id];
  console.log("Selected Item:", items);

  container.innerHTML += `
  <div class="buy-container">
    <div class="back-section">
      <a href="#" class="back-icon buy-page-back" id="back_btn"><i class="fa-solid fa-angle-left"></i> Back</a>
    </div>

    <div class="product-content-section">
      <div class="multiple-images">
        <img src="${items.image}" alt="" class="small_img">
        <img src="${items.small1}" alt="" class="small_img">
        <img src="${items.small2}" alt="" class="small_img">
        <img src="${items.small3}" alt="" class="small_img">
      </div>

      <div class="image-box">
        <div class="product-image">
          <img src="${items.image}" alt="" id="main_img">
        </div>
      </div>

      <div class="content">
        <h3 class="product_name">${items.name}</h3>
        <p>${items.styleDescription}</p>
        <h1 class="price">₹${items.price} <span>${items.discount}% off</span></h1>

        <h4>Available offers</h4>
        <p><i class='bx bxs-check-square'></i>${items.offer1}</p>
        <p><i class='bx bxs-check-square'></i>${items.offer2}</p>
        <p><i class='bx bxs-check-square'></i>${items.offer3}</p>

        <div class="button-sections">
          <button id="add_button" class="add-btn"><span><i class='bx bxs-cart-add'></i></span> ADD TO CART</button>
          <button id="buy_button"><span><i class="fas fa-bolt"></i></span> BUY NOW</button>
        </div>
      </div>
    </div>
  </div>
  `;

  // === Add to cart ===
  var add_button = document.getElementById("add_button");
  add_button.addEventListener("click", function () {
    addToCart(items); // full object pass
  });


 var buy_button = document.getElementById("buy_button");
 console.log("buy", buy_button); 

 buy_button.addEventListener('click', buyOrder)


 function buyOrder(){
     var container = document.querySelector(".root")
     container.innerHTML = ``

     
     container.append(navbar())

      var box1 = document.createElement("div");
      box1.className = "box1";
      box1.innerHTML += `
      
      <div class="box">
    <div class="phone-title">
      <h3>Login or signup</h3>
    </div>

    <div class="phone-advantage-container">
      <!-- Step 1: Enter phone -->
      <div class="phone-verify-section">
        <div id="phone-section">
          <input type="tel" id="phone" placeholder="Enter Mobile number" class="number-input">
          <p>By continuing, you agree to Flipkart's <span>Terms of Use</span> and <span>Privacy Policy.</span></p>
          <a href="#" id="continue-btn">CONTINUE</a>
        </div>

        <!-- Step 2: Enter OTP -->
        <div id="otp-section">
          <div class="otp-container">
            <input type="text" maxlength="1" class="otp-input" id="otp1">
            <input type="text" maxlength="1" class="otp-input" id="otp2">
            <input type="text" maxlength="1" class="otp-input" id="otp3">
            <input type="text" maxlength="1" class="otp-input" id="otp4">
          </div>
          <a href="#" id="verify-btn">Verify</a>
        </div>
      </div>

      <div class="advantages-container">
        <h6>Advatages of our secure login</h6>
        <span><i class='bx bxs-truck'></i>Easily Track Orders, Hassle free Returns</span> <br>
        <span><i class='bx bxs-bell'></i>Get Relevant Alerts and Recommendation</span> <br>
        <span><i class='bx bxs-star'></i>Wishlist, Reviews, Ratings and more.</span>
      </div>
    </div>
  </div>
      `

    container.append(box1)
     
var continue_btn = document.getElementById("continue-btn")
continue_btn.addEventListener('click',sendOTP)

let generatedOTP = ""; 

function sendOTP() {
  var phone = document.getElementById("phone").value;
  var otp_section = document.getElementById("otp-section");

  // Check if phone number has exactly 10 digits
  if (phone.length === 10 && !isNaN(phone)) {
    generatedOTP = Math.floor(Math.random() * 9000) + 1000;
    alert("Your otp is " + generatedOTP);
    console.log(generatedOTP);

    var inputs = document.querySelectorAll(".otp-input");
    console.log(inputs);

    inputs.forEach(function (input) {
      input.addEventListener("input", function (e) {
        console.log("Input changed:", e.target.value);
        var target = e.target;
        var val = e.target.value;
        if (isNaN(val)) {
          target.value = "";
          return;
        }
        if (val != "") {
          var next_input = target.nextElementSibling;
          if (next_input) {
            next_input.focus();
          }
        }

        input.addEventListener("keyup", function (e) {
          var target = e.target;
          var key = e.key.toLowerCase();

          if (key === "backspace" || key === "delete") {
            target.value = "";
            var pre_input = target.previousElementSibling;
            if (pre_input) {
              pre_input.focus();
            }
            return;
          }
        });
      });
    });

    otp_section.style = "display:block";
  } else {
    alert("Invalid Phone Number! Enter Correct Number");
    otp_section.style = "display:none"; // hide OTP section if invalid
  }
}

var verify_btn = document.getElementById("verify-btn")
verify_btn.addEventListener('click',verifyOTP)

function verifyOTP() {
  var input1 = document.getElementById("otp1").value;
  var input2 = document.getElementById("otp2").value;
  var input3 = document.getElementById("otp3").value;
  var input4 = document.getElementById("otp4").value;

  var otp_check = input1 + input2 + input3 + input4;

  if (otp_check === generatedOTP.toString()) {

    alert("✅ OTP verified successfully!");
    var otp_section = document.getElementById("otp-section");
    otp_section.style = "display:none";
    // generatedOTP = ""

     box1.innerHTML += `
    
  <form id="addressForm" novalidate>
    <div class="form-row">
      <div class="form-group">
        <label>Name</label>
        <input type="text" id="name" class="form-input" required>
        <span class="error" id="nameError"></span>
      </div>

      <div class="form-group">
        <label>10-digit mobile number</label>
        <input type="text" id="mobile" maxlength="10" class="form-input" required>
        <span class="error" id="mobileError"></span>
      </div>
    </div>

    <div class="form-row">
      <div class="form-group">
        <label>Pincode</label>
        <input type="text" id="pincode" maxlength="6"class="form-input"  required>
        <span class="error" id="pincodeError"></span>
      </div>

      <div class="form-group">
        <label>Alternate Phone <span class="optional">(Optional)</span></label>
        <input type="text" id="altPhone" class="form-input" maxlength="10">
      </div>
    </div>

    <div class="form-group">
      <label>Address (Area and Street)</label>
      <input type="text" id="address" class="form-input" required >
      <span class="error" id="addressError"></span>
    </div>

    <div class="form-row">
      <div class="form-group">
        <label>City/District/Town</label>
        <input type="text" id="city" required class="form-input">
        <span class="error" id="cityError"></span>
      </div>

      <div class="form-group">
        <label>State</label>
        <select id="state" required>
          <option value="">--Select State--</option>
          <option>Tamil Nadu</option>
          <option>Kerala</option>
          <option>Karnataka</option>
          <option>Andhra Pradesh</option>
          <option>Maharashtra</option>
        </select>
        <span class="error" id="stateError"></span>
      </div>
    </div>

    <div class="address-type">
      <label><input type="radio" name="type" value="home" required> Home (All day delivery)</label>
      <label><input type="radio" name="type" value="work"> Work (Delivery between 10 AM - 5 PM)</label>
      <span class="error" id="typeError"></span>
    </div>

    <div class="buttons">
      <a href="#" type="submit" class="btn-save">DELIVER HERE</button>
      <a href="#" type="button" class="btn-cancel" onclick="resetForm()">CANCEL</button>
    </div>
  </form>
  `
   const form = document.getElementById("addressForm");

    form.addEventListener("submit", function(e) {
      e.preventDefault();
      let valid = true;

      // Clear old errors
      document.querySelectorAll(".error").forEach(el => el.textContent = "");

      const name = document.getElementById("name").value.trim();
      const mobile = document.getElementById("mobile").value.trim();
      const pincode = document.getElementById("pincode").value.trim();
      const address = document.getElementById("address").value.trim();
      const city = document.getElementById("city").value.trim();
      const state = document.getElementById("state").value;
      const type = document.querySelector('input[name="type"]:checked');

      if (name === "") {
        document.getElementById("nameError").textContent = "Please enter your name";
        valid = false;
      }

      if (!/^[0-9]{10}$/.test(mobile)) {
        document.getElementById("mobileError").textContent = "Enter valid 10-digit number";
        valid = false;
      }

      if (!/^[0-9]{6}$/.test(pincode)) {
        document.getElementById("pincodeError").textContent = "Enter valid 6-digit pincode";
        valid = false;
      }


      if (address === "") {
        document.getElementById("addressError").textContent = "Please enter full address";
        valid = false;
      }

      if (city === "") {
        document.getElementById("cityError").textContent = "Please enter city or town";
        valid = false;
      }

      if (state === "") {
        document.getElementById("stateError").textContent = "Please select your state";
        valid = false;
      }

      if (!type) {
        document.getElementById("typeError").textContent = "Please select address type";
        valid = false;
      }

      if (valid) {
        alert("✅ Address Saved Successfully!");
        form.reset();
      }
    });

    var btn_cancel = document.querySelector(".btn-cancel")
    btn_cancel.addEventListener('click', resetForm)

    function resetForm() {
      document.getElementById("addressForm").reset();
      document.querySelectorAll(".error").forEach(el => el.textContent = "");
    }

    var btn_save = document.querySelector(".btn-save")
    btn_save.addEventListener('click', delivery)

    function delivery(){
      var container = document.querySelector(".root")
      container.innerHTML = ``
      
     container.append(navbar())

     container.innerHTML += `
      <div class="order-success">
         <span class="check-circle"><i class='bx bxs-check-circle'></i></span>
         <h1>Order Successful</h1>
         <p>Thank you for your order! Your order will be prepared and shipped by courier within 1-2 days.</p>
         <a href="#" class="order-continue">Continue Shopping</a>
      </div>
     ` 
    //  container.style = "background-color:rgba(0,0,0,0.4); width:100%; height: 83vh;display: flex;"

     document.querySelector(".order-continue").addEventListener("click", () => {
     document.querySelector(".root").innerHTML = "";
    //  container.style = ""
      homePage();
     });
 }

  } else {
    alert("❌ Incorrect OTP! Try again.");
  } 
  
}
 }




  // === Back button ===
  var back_btn = document.getElementById("back_btn");
  console.log(back_btn);
  back_btn.addEventListener("click", (e) => {
    e.preventDefault();
    returnFunction();
  });

var add_to_cart = document.getElementById("add_to_cart")
console.log(add_to_cart)
add_to_cart.addEventListener('click',cardDisplay)

// card display
function cardDisplay() {
  var container = document.querySelector(".root");
  container.innerHTML = ``;

  get_nav();
  get_collection_navbar();

  cart = JSON.parse(localStorage.getItem("cart")) 

  if (cart.length === 0) {
    container.innerHTML += `
      <div class="empty-cart">
        <h3>Your Cart Is Empty</h3>
        <p>Add some products to your cart!</p>
        <a id="continue-shopping">Continue Shopping</a>
      </div>
    `;
    
   var continue_shopping =  document.getElementById("continue-shopping")
   continue_shopping.addEventListener("click", (event) => {
      event.preventDefault();
      returnFunction();
  });
    return;
  }

  // Start table
  container.innerHTML += `
    <div class="bill-table-container">
      <div class="product-details-table">
        <table id="cart-table">
          <tr>
            <th>Product Image</th>
            <th>Product name</th>
            <th>Product Price</th>
            <th>Quantity</th>
            <th>Total</th>
            <th>Remove</th>
          </tr>
        </table>
      </div>

      <div class="bill-card">
        <div class="cart-summary">
          <h4 class="summary-title">Price Details</h4>
          <div class="summary-item">
              <span>Subtotal</span>
              <span id="subtotal">₹0</span>
          </div>
          <div class="summary-item">
              <span>Shipping fee</span>
              <span id="shipping">9.99</span>
          </div>
          <div class="summary-total">
              <span>Total Amount</span> 
              <span id="grand-total">0</span>
          </div>
          <div class="order_section">
          <a href="#" class="place_order_btn">Place Order</a>
          <a id="continue-shopping">Continue Shopping</a>
          </div>
        </div>
      </div>
    </div>
  `;
  
  // Insert products inside table
  let table = document.getElementById("cart-table");

  cart.forEach((item, index) => {
    let row = document.createElement("tr");
    row.innerHTML = `
      <td><img src="${item.image}" alt="" width="50"></td>
      <td>${item.name}</td>
      <td class="price">${item.price}</td>
      <td><input type="number" value="${item.quantity}" min="1" class="quantity-input" data-index="${index}"></td>
      <td class="item-total">${item.price * item.quantity}</td>
      <td><a class="remove-button"><i class='bx bx-x'></i></a></td>
    `;
    table.appendChild(row);

  });

  var remove_button = document.querySelectorAll(".remove-button");
console.log(remove_button);

remove_button.forEach(btn => {
  btn.addEventListener("click", (e) => {
    let index = Number(e.target.getAttribute("data-index")); // convert to number
    removeFromCart(index);
  });
});

function removeFromCart(index) {
  cart.splice(index, 1); 
  localStorage.setItem("cart", JSON.stringify(cart)); 
  cardDisplay(); 
}


  // Add event listeners
  document.querySelectorAll(".quantity-input").forEach(input => {
    input.addEventListener("change", updateQuantity);
  });
  calculateTotal();

  document.getElementById("continue-shopping")
    .addEventListener("click", (event) => {
      event.preventDefault();
      returnFunction();
    });
}

function updateQuantity(e) {
  let index = e.target.getAttribute("data-index");
  let qty = parseInt(e.target.value);

  if (qty < 1) qty = 1;

  cart[index].quantity = qty;

  localStorage.setItem("cart", JSON.stringify(cart));

  calculateTotal();
}

  function returnFunction() {
    console.log("Returning to product page...");
    var container = document.querySelector(".root");
    container.innerHTML = "";

    homePage();
    attachProductCardListeners();
  }

  // === Attach product click events again ===
  function attachProductCardListeners() {
    var product_cards = document.querySelectorAll(".trending_cards");
    product_cards.forEach((card, index) => {
      card.onclick = () => trendingBuyPage(index);
    });
  }

  // === Image change ===
  var main_img = document.getElementById("main_img");
  var small_img = document.getElementsByClassName("small_img");

  for (var i = 0; i < small_img.length; i++) {
    small_img[i].addEventListener("click", function () {
      main_img.src = this.src;
    });
  }
}

//   Calculate total 
function calculateTotal() {
  let rows = document.querySelectorAll("#cart-table tr");
  let subtotal = 0;

  rows.forEach((row, index) => {
    if (index === 0) return;

    let price = parseFloat(row.querySelector(".price").textContent);
    let qty = parseInt(row.querySelector(".quantity-input").value);
    let total = price * qty;

    row.querySelector(".item-total").textContent = total;

    subtotal += total;
  });

 var subtotal1 = document.getElementById("subtotal")
 subtotal1.textContent = "₹ " + subtotal.toFixed(2);
  let shipping = parseFloat(document.getElementById("shipping").textContent);
  document.getElementById("grand-total").textContent = "₹ " + (subtotal + shipping).toFixed(2);
}


// === Global AddToCart Function ===
function addToCart(product) {
  console.log("Add to cart:", product);

  if (!product) return;

  // check if already in cart
  var existingItem = cart.find(item => item.id === product.id);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1
    });
  }

  // Save to localStorage
  localStorage.setItem("cart", JSON.stringify(cart));
  console.log("Cart Updated:", cart);

  alert(product.name + " added to cart!");
  // cardDisplay()
}



//  Men collections section

var men = document.querySelector('.men')
console.log(men)

men.addEventListener('click', menCollection)
function menCollection() {
  var container = document.querySelector(".root");
  container.innerHTML = ``;

  // Navbar
  function get_nav() {
    var navbar_section = navbar();
    const container = document.querySelector(".root");
    container.appendChild(navbar_section);
  }
  get_nav();

  // Collection Navbar
  function get_collection_navbar() {
    var product_title = collectionNavbar();
    const container = document.querySelector(".root");
    container.appendChild(product_title);
  }
  get_collection_navbar();

  container.innerHTML += `
  <div class="men-collection-container">
    <div class="men-sidebar">
      <div class="men-title">
       <a href="#" id="back-home"><i class='bx bx-left-arrow-alt'></i></a>
    
        <h5 class="mens-top-head">Men Top Wear</h5>
      </div>

      <div class="product-list">
        <a href="#" id="formal_shirt">Formal Shirts</a>
        <a href="#" id="t-shirt">T-Shirts</a>
        <a href="#" id="casual-shirt">Casual Shirts</a>
      </div>

      <div class="men-title">
        <h5>Bottom Wear</h5>
      </div>

      <div class="product-list">
        <a href="#" class="jean">Jeans</a>
        <a href="#" class="formal-trousers">Formal Trousers</a>
        <a href="#" class="casual-trousers">Casual Trousers</a>
        <a href="#" class="shorts">Shorts</a>
        <a href="#" class="cargo">Cargos</a>
      </div>

      <div class="men-title">
        <h5>Footwear</h5>
      </div>

      <div class="product-list">
        <a href="#" class="sport-shoe">Sport Shoes</a>
        <a href="#" class="casual-shoe">Casual Shoes</a>
        <a href="#" class="formal-shoe">Formal Shoes</a>
        <a href="#" class="sandal">Sandals & Floaters</a>
      </div>
    </div>

    <div class="men-products">
    <h3 class="formal-shirt-heading men-headings"></h3>
    <span><i class='bx bx-menu'></i></span>
    
    </div>
    </div>
    `

  var man_back_home = document.getElementById("back-home")
  man_back_home.addEventListener('click', (e)=>{
    e.preventDefault
    container.innerHTML = ``
    homePage()
  })

   const menuIcon = document.querySelector('.menu-icon');
  console.log(menuIcon)
  const productUl = document.querySelector('.product_ul');

  menuIcon.addEventListener('click', (e) => {
    e.preventDefault();
    console.log("menu")
    productUl.classList.toggle('show');
  });


  // Formal Shirts
  var formal_click = document.getElementById("formal_shirt")
  formal_click.addEventListener('click', (e) => {
    e.preventDefault();
    formalShirt();
  })

  function formalShirt() {
    var men_products = document.querySelector(".men-products")
    men_products.innerHTML = ``

    var men_head = document.createElement("h3")
    men_head.className = "men-headings"
    men_head.innerText = "Formal Collections"
    men_products.appendChild(men_head)

    var menCard = document.createElement("div")
    menCard.className = "men-cards-container men-section"
    men_products.appendChild(menCard)

    var men_data = menFormalShirts
    men_data.map((value, index) => {
      menCard.innerHTML += `
      <div class="card product_cards men_product_card" data-id="${index}">
        <div class="card-body">

        <!-- Heart icon -->
        <div class="wishlist-icon">
          <i class='bx bxs-heart'></i>
        </div>
         
          <img src="${value.image}" alt="">
          <h5 class="best-product-title">${value.productName}</h5>
          <div class="price-box">
            <h6> Rs. ${value.price}</h6>
            <span class="dis">( ${value.discount} <span class="off">off )</span></span>
          </div>
          <div class="rating">
            <span>${value.rating}<i class='bx bxs-star rating-star'></i></span>
          </div>
        </div>
      </div>
      `;
    })

    var cards = menCard.querySelectorAll(".men_product_card");
    cards.forEach(card => {
      card.addEventListener("click", function () {
        const id = parseInt(this.dataset.id);
        buyPage(id, "formal");
      });
    });


// Wishlist click
  const heart_icons = menCard.querySelectorAll(".wishlist-icon i");
  heart_icons.forEach((heartIcon, index) => {
    heartIcon.addEventListener("click", (e) => {
      e.stopPropagation();
      e.preventDefault();

      let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
      const product = men_data[index];

      // Check if product already exists
      const exists = wishlist.some(item => item.productName === product.productName);

      if (exists) {
        alert("Already in wishlist");
      } else {
        wishlist.push(product);
        localStorage.setItem("wishlist", JSON.stringify(wishlist));
        heartIcon.style.color = "red";
        alert(`${product.productName} added to wishlist ❤️`);
      }
    });
  });
  container.appendChild(footer())
}
formalShirt()

  //  T-Shirts
  var tShirt = document.getElementById("t-shirt")
  tShirt.addEventListener('click', tShirt_products)

  function tShirt_products() {
    var men_products = document.querySelector(".men-products")
    men_products.innerHTML = ``

    var tshrit_head = document.createElement("h3")
    tshrit_head.className = "men-headings"
    tshrit_head.innerText = "T-Shirt Collections"
    men_products.appendChild(tshrit_head)

    var tshirt_card = document.createElement("div")
    tshirt_card.className = "t_shirt-container men-section"
    men_products.appendChild(tshirt_card)

    var t_shirt_products = tShirt_collections
    t_shirt_products.map((res, index) => {
      tshirt_card.innerHTML += `
      <div class="card product_cards men_product_card" data-id="${index}">
        <div class="card-body">

        <!-- Heart icon -->
        <div class="wishlist-icon">
          <i class='bx bxs-heart'></i>
        </div>

          <img src="${res.image}" alt="">
          <h5 class="best-product-title">${res.productName}</h5>
          <div class="price-box">
            <h6> Rs. ${res.price}</h6>
            <span class="discount">( ${res.discount} <span class="discount">off )</span></span>
          </div>
          <div class="rating">
            <span>${res.rating}<i class='bx bxs-star rating-star'></i></span>
          </div>
        </div>
      </div>
      `;
    })

    var cards = tshirt_card.querySelectorAll(".men_product_card");
    cards.forEach(card => {
      card.addEventListener("click", function () {
        const id = parseInt(this.dataset.id);
        buyPage(id, "tshirt");
      });
    });

  // whichlist  
  const heart_icons = tshirt_card.querySelectorAll(".wishlist-icon i");
  heart_icons.forEach((heartIcon, index) => {
  heartIcon.addEventListener("click", (e) => {
    e.stopPropagation();
    e.preventDefault();

    let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    const product = t_shirt_products[index];

    // Check if product already exists
    const exists = wishlist.some(item => item.productName === product.productName);

    if (exists) {
      alert("Already in wishlist");
    } else {
      wishlist.push(product);
      localStorage.setItem("wishlist", JSON.stringify(wishlist));
      heartIcon.style.color = "red";
      alert(`${product.productName} added to wishlist ❤️`);
    }
  });
});

  }

  //  Casual Shirts
  var casual = document.getElementById("casual-shirt")
  casual.addEventListener('click', casual_shirt)

  function casual_shirt() {
    var men_products = document.querySelector(".men-products")
    men_products.innerHTML = ``

    var casual_head = document.createElement("h3")
    casual_head.className = "men-headings"
    casual_head.innerText = "Casual Shirt Collections"
    men_products.appendChild(casual_head)

    var casual_card = document.createElement("div")
    casual_card.className = "t_shirt-container men-section"
    men_products.appendChild(casual_card)

    var casual_shirt_data = casual_shrit_collections
    casual_shirt_data.map((res, index) => {
      casual_card.innerHTML += `
      <div class="card product_cards men_product_card" data-id="${index}">
        <div class="card-body">

        <!-- Heart icon -->
        <div class="wishlist-icon">
           <i class='bx bxs-heart'></i>
        </div>
          
          <img src="${res.image}" alt="">
          <h6 class="best-product-title">${res.productName}</h6>
          <div class="price-box">
            <h6> Rs. ${res.price}</h6>
            <span class="discount">( ${res.discount} <span class="discount">off )</span></span>
          </div>
          <div class="rating">
            <span>${res.rating}<i class='bx bxs-star rating-star'></i></span>
          </div>
        </div>
      </div>
      `;
    })

    var cards = casual_card.querySelectorAll(".men_product_card");
    cards.forEach(card => {
      card.addEventListener("click", function () {
        const id = parseInt(this.dataset.id);
        buyPage(id, "casual");
      });
    });

    // whichlist  
  const heart_icons = casual_card.querySelectorAll(".wishlist-icon i");
  heart_icons.forEach((heartIcon, index) => {
  heartIcon.addEventListener("click", (e) => {
    e.stopPropagation();
    e.preventDefault();

    let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    const product = casual_shirt_data[index];

    // Check if product already exists
    const exists = wishlist.some(item => item.productName === product.productName);

    if (exists) {
      alert("Already in wishlist");
    } else {
      wishlist.push(product);
      localStorage.setItem("wishlist", JSON.stringify(wishlist));
      heartIcon.style.color = "red";
      alert(`${product.productName} added to wishlist ❤️`);
    }
  });
  });
  }

  // Jeans
  var jean = document.querySelector(".jean")
  jean.addEventListener('click', jean_collections)

  function jean_collections() {
    var men_products = document.querySelector(".men-products")
    men_products.innerHTML = ``

    var jean_head = document.createElement("h3")
    jean_head.className = "men-headings"
    jean_head.innerText = "Jeans Collections"
    men_products.appendChild(jean_head)

    var jean_card = document.createElement("div")
    jean_card.className = "t_shirt-container men-section"
    men_products.appendChild(jean_card)

    var jean_data = jeans
    jean_data.map((res, index) => {
      jean_card.innerHTML += `
      <div class="card product_cards men_product_card" data-id="${index}">
        <div class="card-body">

          <!-- Heart icon -->
         <div class="wishlist-icon">
          <i class='bx bxs-heart'></i>
         </div> 

          <img src="${res.image}" alt="">
          <h5 class="best-product-title">${res.productName}</h5>
          <div class="price-box">
            <h6> Rs. ${res.price}</h6>
            <span class="discount">( ${res.discount} <span class="discount">off )</span></span>
          </div>
          <div class="rating">
            <span>${res.rating}<i class='bx bxs-star rating-star'></i></span>
          </div>
        </div>
      </div>
      `;
    })

    var cards = jean_card.querySelectorAll(".men_product_card");
    cards.forEach(card => {
      card.addEventListener("click", function () {
        const id = parseInt(this.dataset.id);
        buyPage(id, "jeans");
      });
    });

  // whichlist  
  const heart_icons = jean_card.querySelectorAll(".wishlist-icon i");
  heart_icons.forEach((heartIcon, index) => {
  heartIcon.addEventListener("click", (e) => {
    e.stopPropagation();
    e.preventDefault();

    let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    const product = jeans[index];

    // Check if product already exists
    const exists = wishlist.some(item => item.productName === product.productName);

    if (exists) {
      alert("Already in wishlist");
    } else {
      wishlist.push(product);
      localStorage.setItem("wishlist", JSON.stringify(wishlist));
      heartIcon.style.color = "red";
      alert(`${product.productName} added to wishlist ❤️`);
    }
  });
  });
  }

  var formal_pant = document.querySelector(".formal-trousers")
  console.log(formal_pant)
  formal_pant.addEventListener('click', formal_trousers)

  function formal_trousers() {
    var men_products = document.querySelector(".men-products")
    men_products.innerHTML = ``

    var formal_pant_head = document.createElement("h3")
    formal_pant_head.className = "men-headings"
    formal_pant_head.innerText = "Formal Trousers"
    men_products.appendChild(formal_pant_head)

    var formal_card = document.createElement("div")
    formal_card.className = "formal-container men-section"
    men_products.appendChild(formal_card)

    formal_pants.map((res, index) => {
      formal_card.innerHTML += `
      <div class="card product_cards men_product_card" data-id="${index}">
        <div class="card-body">

         <!-- Heart icon -->
         <div class="wishlist-icon">
          <i class='bx bxs-heart'></i>
         </div>
  
          <img src="${res.image}" alt="">
          <h5 class="best-product-title">${res.name}</h5>
          <div class="price-box">
            <h6> Rs. ${res.price}</h6>
            <span class="discount">( ${res.discount} <span class="discount">off )</span></span>
          </div>
          <div class="rating">
            <span>${res.rating}<i class='bx bxs-star rating-star'></i></span>
          </div>
        </div>
      </div>
      `;
    })

    var cards = formal_card.querySelectorAll(".men_product_card");
    cards.forEach(card => {
      card.addEventListener("click", function () {
        const id = parseInt(this.dataset.id);
        buyPage(id, "formal-trousers");
      });
    });

  // whichlist  
  const heart_icons = formal_card.querySelectorAll(".wishlist-icon i");
  heart_icons.forEach((heartIcon, index) => {
  heartIcon.addEventListener("click", (e) => {
    e.stopPropagation();
    e.preventDefault();

    let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    const product = formal_pants[index];

    // Check if product already exists
    const exists = wishlist.some(item => item.productName === product.productName);

    if (exists) {
      alert("Already in wishlist");
    } else {
      wishlist.push(product);
      localStorage.setItem("wishlist", JSON.stringify(wishlist));
      heartIcon.style.color = "red";
      alert(`${product.productName} added to wishlist ❤️`);
    }
  });
  });
  }

  var casual_pant = document.querySelector(".casual-trousers")
  console.log(formal_pant)
  casual_pant.addEventListener('click', casual_trousers)

  function casual_trousers() {
    var men_products = document.querySelector(".men-products")
    men_products.innerHTML = ``

    var casual_pant_head = document.createElement("h3")
    casual_pant_head.className = "men-headings"
    casual_pant_head.innerText = "Casual Trousers"
    men_products.appendChild(casual_pant_head)

    var casual_card = document.createElement("div")
    casual_card.className = "casual-container men-section"
    men_products.appendChild(casual_card)

    casual_pants.map((res, index) => {
      casual_card.innerHTML += `
      <div class="card product_cards men_product_card" data-id="${index}">
        <div class="card-body">
      
         <!-- Heart icon -->
         <div class="wishlist-icon">
          <i class='bx bxs-heart'></i>
         </div>

          <img src="${res.image}" alt="">
          <h5 class="best-product-title">${res.name}</h5>
          <div class="price-box">
            <h6> Rs. ${res.price}</h6>
            <span class="discount">( ${res.discount} <span class="discount">off )</span></span>
          </div>
          <div class="rating">
            <span>${res.rating}<i class='bx bxs-star rating-star'></i></span>
          </div>
        </div>
      </div>
      `;
    })

    var cards = casual_card.querySelectorAll(".men_product_card");
    cards.forEach(card => {
      console.log(card ,"casual card")
      card.addEventListener("click", function () {
        const id = parseInt(this.dataset.id);
        buyPage(id, "casual-trousers");
      });
    });

  // whichlist  
  const heart_icons = casual_card.querySelectorAll(".wishlist-icon i");

  heart_icons.forEach((heartIcon, index) => {
  heartIcon.addEventListener("click", (e) => {
    e.stopPropagation();
    e.preventDefault();

    let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    const product = casual_pants[index];
    const productName = product.productName || product.name;

    //Check if product already exists
    const exists = wishlist.some(
      (item) => (item.productName || item.name) === productName
    );

    if (exists) {
      alert("Already in wishlist ❤️");
    } else {
      wishlist.push(product);
      localStorage.setItem("wishlist", JSON.stringify(wishlist));
      heartIcon.style.color = "red";
      alert(`${productName} added to wishlist ❤️`);
    }
  });
  });
  }

  var shorts_section = document.querySelector(".shorts")
  console.log(shorts_section)
  shorts_section.addEventListener('click', shorts)

  function shorts() {
    var men_products = document.querySelector(".men-products")
    men_products.innerHTML = ``

    var shorts_section_head = document.createElement("h3")
    shorts_section_head.className = "men-headings"
    shorts_section_head.innerText = "Men Shorts"
    men_products.appendChild(shorts_section_head)

    var shorts_card = document.createElement("div")
    shorts_card.className = "shorts-container men-section"
    men_products.appendChild(shorts_card)

    shorts_collections.map((res, index) => {
      shorts_card.innerHTML += `
      <div class="card product_cards men_product_card" data-id="${index}">
        <div class="card-body">

         <!-- Heart icon -->
         <div class="wishlist-icon">
          <i class='bx bxs-heart'></i>
         </div>

          <img src="${res.image}" alt="">
          <h5 class="best-product-title">${res.name}</h5>
          <div class="price-box">
            <h6> Rs. ${res.price}</h6>
            <span class="discount">( ${res.discount} <span class="discount">off )</span></span>
          </div>
          <div class="rating">
            <span>${res.rating}<i class='bx bxs-star rating-star'></i></span>
          </div>
        </div>
      </div>
      `;
    })

    var cards = shorts_card.querySelectorAll(".men_product_card");
    cards.forEach(card => {
      card.addEventListener("click", function () {
        const id = parseInt(this.dataset.id);
        buyPage(id, "shorts");
      });
    });

  // whichlist  
  const heart_icons = shorts_card.querySelectorAll(".wishlist-icon i");

  heart_icons.forEach((heartIcon, index) => {
  heartIcon.addEventListener("click", (e) => {
    e.stopPropagation();
    e.preventDefault();

    let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    const product = shorts_collections[index];
    const productName = product.productName || product.name;

    // Check if product already exists
    const exists = wishlist.some(
      (item) => (item.productName || item.name) === productName
    );

    if (exists) {
      alert("Already in wishlist ❤️");
    } else {
      wishlist.push(product);
      localStorage.setItem("wishlist", JSON.stringify(wishlist));
      heartIcon.style.color = "red";
      alert(`${productName} added to wishlist ❤️`);
    }
  });
  });
  }


  var cargo_section = document.querySelector(".cargo")
  console.log(cargo_section)
  cargo_section.addEventListener('click', cargo)

  function cargo() {
    var men_products = document.querySelector(".men-products")
    men_products.innerHTML = ``

    var cargo_section_head = document.createElement("h3")
    cargo_section_head.className = "men-headings"
    cargo_section_head.innerText = "Men Cargo"
    men_products.appendChild(cargo_section_head)

    var cargo_card = document.createElement("div")
    cargo_card.className = "cargo-container men-section"
    men_products.appendChild(cargo_card)

    men_cargo_pants.map((res, index) => {
      cargo_card.innerHTML += `
      <div class="card product_cards men_product_card" data-id="${index}">
        <div class="card-body">

         <!-- Heart icon -->
         <div class="wishlist-icon">
          <i class='bx bxs-heart'></i>
         </div>

          <img src="${res.image}" alt="">
          <h5 class="best-product-title">${res.name}</h5>
          <div class="price-box">
            <h6> Rs. ${res.price}</h6>
            <span class="discount">( ${res.discount} <span class="discount">off )</span></span>
          </div>
          <div class="rating">
            <span>${res.rating}<i class='bx bxs-star rating-star'></i></span>
          </div>
        </div>
      </div>
      `;
    })

    var cards = cargo_card.querySelectorAll(".men_product_card");
    cards.forEach(card => {
      card.addEventListener("click", function () {
        const id = parseInt(this.dataset.id);
        buyPage(id, "cargo");
      });
    });

  // whichlist  
  const heart_icons = cargo_card.querySelectorAll(".wishlist-icon i");

  heart_icons.forEach((heartIcon, indexVal) => {
  heartIcon.addEventListener("click", (e) => {
    e.stopPropagation();
    e.preventDefault();

    let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    const product = men_cargo_pants[indexVal];
    const productName = product.productName || product.name; 

    // check if product already exists
    const exists = wishlist.some(
      (item) => (item.productName || item.name) === productName
    );

    if (exists) {
      alert("Already in wishlist ❤️");
    } else {
      wishlist.push(product);
      localStorage.setItem("wishlist", JSON.stringify(wishlist));
      heartIcon.style.color = "red";
      alert(`${productName} added to wishlist ❤️`);
    }
  });
  });
  }


  // sports shoes
  var sport_shoe_section = document.querySelector(".sport-shoe")
  console.log(sport_shoe_section)
  sport_shoe_section.addEventListener('click', sports_shoe)

  function sports_shoe() {
    var men_products = document.querySelector(".men-products")
    men_products.innerHTML = ``

    var sport_shoe_section_head = document.createElement("h3")
    sport_shoe_section_head.className = "men-headings"
    sport_shoe_section_head.innerText = "Sport Shoes"
    men_products.appendChild(sport_shoe_section_head)

    var sport_shoe_card = document.createElement("div")
    sport_shoe_card.className = "sport-shoe-container men-section"
    men_products.appendChild(sport_shoe_card)

    sports_shoes.map((res, index) => {
      sport_shoe_card.innerHTML += `
      <div class="card product_cards men_product_card" data-id="${index}">
        <div class="card-body">

         <!-- Heart icon -->
         <div class="wishlist-icon">
          <i class='bx bxs-heart'></i>
         </div>

          <img src="${res.image}" alt="">
          <h5 class="best-product-title">${res.name}</h5>
          <div class="price-box">
            <h6> Rs. ${res.price}</h6>
            <span class="discount">( ${res.discount} <span class="discount">off )</span></span>
          </div>
          <div class="rating">
            <span>${res.rating}<i class='bx bxs-star rating-star'></i></span>
          </div>
        </div>
      </div>
      `;
    })

    var cards = sport_shoe_card.querySelectorAll(".men_product_card");
    cards.forEach(card => {
      card.addEventListener("click", function () {
        const id = parseInt(this.dataset.id);
        buyPage(id, "sports-shoe");
      });
    });

  // whichlist  
  const heart_icons = sport_shoe_card.querySelectorAll(".wishlist-icon i");
  heart_icons.forEach((heartIcon, index) => {
  heartIcon.addEventListener("click", (e) => {
    e.stopPropagation();
    e.preventDefault();

    let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    const product = sports_shoes[index];

    // Check if product already exists
    const exists = wishlist.some(item => item.name === product.name);

    if (exists) {
      alert("Already in wishlist");
    } else {
      wishlist.push(product);
      localStorage.setItem("wishlist", JSON.stringify(wishlist));
      heartIcon.style.color = "red";
      alert(`${product.name} added to wishlist ❤️`);
    }
  });
  });

  }
  // var add_to_cart = document.getElementById("add_to_cart")
  // console.log(add_to_cart)
  // add_to_cart.addEventListener('click',cardDisplay)

  // casual shoes
  var casual_shoe_section = document.querySelector(".casual-shoe")
  console.log(casual_shoe_section)
  casual_shoe_section.addEventListener('click', casual_shoe)

  function casual_shoe() {
    var men_products = document.querySelector(".men-products")
    men_products.innerHTML = ``

    var casual_shoe_section_head = document.createElement("h3")
    casual_shoe_section_head.className = "men-headings"
    casual_shoe_section_head.innerText = "Casual Shoes"
    men_products.appendChild(casual_shoe_section_head)

    var casual_shoe_card = document.createElement("div")
    casual_shoe_card.className = "casual-shoe-container men-section"
    men_products.appendChild(casual_shoe_card)

    casual_shoes.map((res, index) => {
      casual_shoe_card.innerHTML += `
      <div class="card product_cards men_product_card" data-id="${index}">
        <div class="card-body">

         <!-- Heart icon -->
         <div class="wishlist-icon">
          <i class='bx bxs-heart'></i>
         </div>

          <img src="${res.image}" alt="">
          <h5 class="best-product-title">${res.name}</h5>
          <div class="price-box">
            <h6> Rs. ${res.price}</h6>
            <span class="discount">( ${res.discount} <span class="discount">off )</span></span>
          </div>
          <div class="rating">
            <span>${res.rating}<i class='bx bxs-star rating-star'></i></span>
          </div>
        </div>
      </div>
      `;
    })

    var cards = casual_shoe_card.querySelectorAll(".men_product_card");
    cards.forEach(card => {
      card.addEventListener("click", function () {
        const id = parseInt(this.dataset.id);
        buyPage(id, "casual-shoe");
      });
    });


    // whichlist  
  const heart_icons = casual_shoe_card.querySelectorAll(".wishlist-icon i");
  heart_icons.forEach((heartIcon, index) => {
  heartIcon.addEventListener("click", (e) => {
    e.stopPropagation();
    e.preventDefault();

    let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    const product = casual_shoes[index];

    // Check if product already exists
    const exists = wishlist.some(item => item.name === product.name);

    if (exists) {
      alert("Already in wishlist");
    } else {
      wishlist.push(product);
      localStorage.setItem("wishlist", JSON.stringify(wishlist));
      heartIcon.style.color = "red";
      alert(`${product.name} added to wishlist ❤️`);
    }
  });
  });
  
  }


  // formal shoes
  var formal_shoe_section = document.querySelector(".formal-shoe")
  console.log(formal_shoe_section)
  formal_shoe_section.addEventListener('click', formal_shoe)

  function formal_shoe() {
    var men_products = document.querySelector(".men-products")
    men_products.innerHTML = ``

    var formal_shoe_section_head = document.createElement("h3")
    formal_shoe_section_head.className = "men-headings"
    formal_shoe_section_head.innerText = "Formal Shoes"
    men_products.appendChild(formal_shoe_section_head)

    var formal_shoe_card = document.createElement("div")
    formal_shoe_card.className = "formal-shoe-container men-section"
    men_products.appendChild(formal_shoe_card)

    formal_shoes.map((res, index) => {
      formal_shoe_card.innerHTML += `
      <div class="card product_cards men_product_card" data-id="${index}">
        <div class="card-body">

         <!-- Heart icon -->
         <div class="wishlist-icon">
          <i class='bx bxs-heart'></i>
         </div>

          <img src="${res.image}" alt="">
          <h5 class="best-product-title">${res.name}</h5>
          <div class="price-box">
            <h6> Rs. ${res.price}</h6>
            <span class="discount">( ${res.discount} <span class="discount">off )</span></span>
          </div>
          <div class="rating">
            <span>${res.rating}<i class='bx bxs-star rating-star'></i></span>
          </div>
        </div>
      </div>
      `;
    })

    var cards = formal_shoe_card.querySelectorAll(".men_product_card");
    cards.forEach(card => {
      card.addEventListener("click", function () {
        const id = parseInt(this.dataset.id);
        buyPage(id, "formal-shoe");
      });
    });

  // whichlist  
  const heart_icons = formal_shoe_card.querySelectorAll(".wishlist-icon i");
  heart_icons.forEach((heartIcon, index) => {
  heartIcon.addEventListener("click", (e) => {
    e.stopPropagation();
    e.preventDefault();

    let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    const product = formal_shoes[index];

    // Check if product already exists
    const exists = wishlist.some(item => item.name === product.name);

    if (exists) {
      alert("Already in wishlist");
    } else {
      wishlist.push(product);
      localStorage.setItem("wishlist", JSON.stringify(wishlist));
      heartIcon.style.color = "red";
      alert(`${product.name} added to wishlist ❤️`);
    }
  });
  });

  }


  // Sandals section

  var sandal_section = document.querySelector(".sandal")
  console.log(sandal_section)
  sandal_section.addEventListener('click', sandal)

  function sandal() {
    var men_products = document.querySelector(".men-products")
    men_products.innerHTML = ``

    var sandal_head = document.createElement("h3")
    sandal_head.className = "men-headings"
    sandal_head.innerText = "Section"
    men_products.appendChild(sandal_head)

    var sandal_card = document.createElement("div")
    sandal_card.className = "formal-shoe-container men-section"
    men_products.appendChild(sandal_card)

    sandals.map((res, index) => {
      sandal_card.innerHTML += `
      <div class="card product_cards men_product_card" data-id="${index}">
        <div class="card-body">

         <!-- Heart icon -->
         <div class="wishlist-icon">
          <i class='bx bxs-heart'></i>
         </div>

          <img src="${res.image}" alt="">
          <h5 class="best-product-title">${res.name}</h5>
          <div class="price-box">
            <h6> Rs. ${res.price}</h6>
            <span class="discount">( ${res.discount} <span class="discount">off )</span></span>
          </div>
          <div class="rating">
            <span>${res.rating}<i class='bx bxs-star rating-star'></i></span>
          </div>
        </div>
      </div>
      `;
    })

    var cards = sandal_card.querySelectorAll(".men_product_card");
    cards.forEach(card => {
      card.addEventListener("click", function () {
        const id = parseInt(this.dataset.id);
        buyPage(id, "sandal");
      });
    });

    
  // whichlist  
  const heart_icons = sandal_card.querySelectorAll(".wishlist-icon i");
  heart_icons.forEach((heartIcon, index) => {
  heartIcon.addEventListener("click", (e) => {
    e.stopPropagation();
    e.preventDefault();

    let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    const product = sandals[index];

    // Check if product already exists
    const exists = wishlist.some(item => item.name === product.name);

    if (exists) {
      alert("Already in wishlist");
    } else {
      wishlist.push(product);
      localStorage.setItem("wishlist", JSON.stringify(wishlist));
      heartIcon.style.color = "red";
      alert(`${product.name} added to wishlist ❤️`);
    }
  });
  });


  var whichlist_icon = document.getElementById('whichlist');
  whichlist_icon.addEventListener('click', whichlist_show);
  whichlist_show()

  }


  


  //  Buy Page Function 
  function buyPage(id, section) {
    console.log("Buy page id:", id, "Section:", section)
    var container = document.querySelector(".root");
    container.innerHTML = ``;

    get_nav();
    get_collection_navbar();

    var men_buy_data;
    if (section === "formal"){
        men_buy_data = mens_BuyPage;
        console.log("men_buy_data", men_buy_data)
    } 
    else if (section === "tshirt") {
        men_buy_data = tShirt_collections;
    } 
    else if (section === "casual"){
        men_buy_data = casual_shrit_collections;
    } 
    else if (section === "jeans"){
        men_buy_data = jeans;
    } 
    else if (section === "formal-trousers"){
        men_buy_data = formal_pants;
    } 
    else if (section === "casual-trousers"){
        men_buy_data = casual_pants;
    } 
    else if (section === "shorts"){
         men_buy_data = shorts_collections;
    }
    else if (section === "cargo"){
        men_buy_data = men_cargo_pants;
    } 
    else if (section === "sports-shoe"){
        men_buy_data = sports_shoes;
    } 
    else if (section === "casual-shoe"){
        men_buy_data = casual_shoes;
    } 
    else if (section === "formal-shoe"){
        men_buy_data = formal_shoes;
    } 
    else if (section === "sandal") {
        men_buy_data = sandals;
    }

    var item = men_buy_data[id];
    if (!item) {
      alert("Item not found for this section!");
      return;
    }

    container.innerHTML += `
    <div>
      <a href="#" class="back-icon buy-page-back" id="back_btn"><i class="fa-solid fa-angle-left"></i>Back</a>
    </div>
    <div class="buy-container">
      <div class="product-content-section ">
        <div class="multiple-images">
          <div class="click-image">
            <img src="${item.image}" alt="" class="small_img">
          </div>
          <div class="click-image">
            <img src="${item.small1}" alt="" class="small_img">
          </div>
          <div class="click-image">
            <img src="${item.small2}" alt="" class="small_img">
          </div>
          <div class="click-image">
            <img src="${item.small3}" alt="" class="small_img">
          </div>
        </div>
        <div class="image-box">
          <div class="product-image">
            <img src="${item.image}" alt="" id="main_img">
          </div>
        </div>

        <div class="content">
          <h3>${item.name || item.productName}</h3>
          <h1>₹${item.price} <span>${item.discount} off</span></h1>
          <h4>Available offers</h4>
          <p><i class='bx bxs-check-square'></i>${item.offer1}</p>
          <p><i class='bx bxs-check-square'></i>${item.offer2}</p>
          <p><i class='bx bxs-check-square'></i>${item.offer3}</p>
          <div class="button-sections">
            <button id="add_button"> <span><i class='bx bxs-cart-add'></i></span>ADD TO CART</button>
            <button id="buy_button"> <span><i class="fas fa-bolt"></i></span>BUY NOW</button>
          </div>
        </div>
      </div>
    </div>
    `;

    var back_btn =  document.getElementById("back_btn")
    back_btn.addEventListener("click", (e) => {
      e.preventDefault();
      menCollection();
    });

  const menuIcon = document.querySelector('.menu-icon');
  console.log(menuIcon)
  const productUl = document.querySelector('.product_ul');

  menuIcon.addEventListener('click', (e) => {
    e.preventDefault();
    console.log("menu")
    productUl.classList.toggle('show');
  });

  // ------------------------Buy Now code -----------------------------

  var buy_button = document.getElementById("buy_button");
 console.log("buy", buy_button); 

 buy_button.addEventListener('click', buyOrder)


  function buyOrder(){
     var container = document.querySelector(".root")
     container.innerHTML = ``

     
     container.append(navbar())

      var box1 = document.createElement("div");
      box1.className = "box1";
      box1.innerHTML += `
      
      <div class="box">
    <div class="phone-title">
      <h3>Login or signup</h3>
    </div>

    <div class="phone-advantage-container">
      <!-- Step 1: Enter phone -->
      <div class="phone-verify-section">
        <div id="phone-section">
          <input type="tel" id="phone" placeholder="Enter Mobile number" class="number-input">
          <p>By continuing, you agree to Flipkart's <span>Terms of Use</span> and <span>Privacy Policy.</span></p>
          <a href="#" id="continue-btn">CONTINUE</a>
        </div>

        <!-- Step 2: Enter OTP -->
        <div id="otp-section">
          <div class="otp-container">
            <input type="text" maxlength="1" class="otp-input" id="otp1">
            <input type="text" maxlength="1" class="otp-input" id="otp2">
            <input type="text" maxlength="1" class="otp-input" id="otp3">
            <input type="text" maxlength="1" class="otp-input" id="otp4">
          </div>
          <a href="#" id="verify-btn">Verify</a>
        </div>
      </div>

      <div class="advantages-container">
        <h6>Advatages of our secure login</h6>
        <span><i class='bx bxs-truck'></i>Easily Track Orders, Hassle free Returns</span> <br>
        <span><i class='bx bxs-bell'></i>Get Relevant Alerts and Recommendation</span> <br>
        <span><i class='bx bxs-star'></i>Wishlist, Reviews, Ratings and more.</span>
      </div>
    </div>
  </div>
      `

    container.append(box1)
     
var continue_btn = document.getElementById("continue-btn")
continue_btn.addEventListener('click',sendOTP)

let generatedOTP = ""; 

function sendOTP() {
  var phone = document.getElementById("phone").value;
  var otp_section = document.getElementById("otp-section");

  // Check if phone number has exactly 10 digits
  if (phone.length === 10 && !isNaN(phone)) {
    generatedOTP = Math.floor(Math.random() * 9000) + 1000;
    alert("Your otp is " + generatedOTP);
    console.log(generatedOTP);

    var inputs = document.querySelectorAll(".otp-input");
    console.log(inputs);

    inputs.forEach(function (input) {
      input.addEventListener("input", function (e) {
        console.log("Input changed:", e.target.value);
        var target = e.target;
        var val = e.target.value;
        if (isNaN(val)) {
          target.value = "";
          return;
        }
        if (val != "") {
          var next_input = target.nextElementSibling;
          if (next_input) {
            next_input.focus();
          }
        }

        input.addEventListener("keyup", function (e) {
          var target = e.target;
          var key = e.key.toLowerCase();

          if (key === "backspace" || key === "delete") {
            target.value = "";
            var pre_input = target.previousElementSibling;
            if (pre_input) {
              pre_input.focus();
            }
            return;
          }
        });
      });
    });

    otp_section.style = "display:block";
  } else {
    alert("Invalid Phone Number! Enter Correct Number");
    otp_section.style = "display:none"; // hide OTP section if invalid
  }
}

var verify_btn = document.getElementById("verify-btn")
verify_btn.addEventListener('click',verifyOTP)

function verifyOTP() {
  var input1 = document.getElementById("otp1").value;
  var input2 = document.getElementById("otp2").value;
  var input3 = document.getElementById("otp3").value;
  var input4 = document.getElementById("otp4").value;

  var otp_check = input1 + input2 + input3 + input4;

  if (otp_check === generatedOTP.toString()) {

    alert("✅ OTP verified successfully!");
    var otp_section = document.getElementById("otp-section");
    otp_section.style = "display:none";
    // generatedOTP = ""

     box1.innerHTML += `
    
  <form id="addressForm" novalidate>
    <div class="form-row">
      <div class="form-group">
        <label>Name</label>
        <input type="text" id="name" class="form-input" required>
        <span class="error" id="nameError"></span>
      </div>

      <div class="form-group">
        <label>10-digit mobile number</label>
        <input type="text" id="mobile" maxlength="10" class="form-input" required>
        <span class="error" id="mobileError"></span>
      </div>
    </div>

    <div class="form-row">
      <div class="form-group">
        <label>Pincode</label>
        <input type="text" id="pincode" maxlength="6"class="form-input"  required>
        <span class="error" id="pincodeError"></span>
      </div>

      <div class="form-group">
        <label>Alternate Phone <span class="optional">(Optional)</span></label>
        <input type="text" id="altPhone" class="form-input" maxlength="10">
      </div>
    </div>

    <div class="form-group">
      <label>Address (Area and Street)</label>
      <input type="text" id="address" class="form-input" required >
      <span class="error" id="addressError"></span>
    </div>

    <div class="form-row">
      <div class="form-group">
        <label>City/District/Town</label>
        <input type="text" id="city" required class="form-input">
        <span class="error" id="cityError"></span>
      </div>

      <div class="form-group">
        <label>State</label>
        <select id="state" required>
          <option value="">--Select State--</option>
          <option>Tamil Nadu</option>
          <option>Kerala</option>
          <option>Karnataka</option>
          <option>Andhra Pradesh</option>
          <option>Maharashtra</option>
        </select>
        <span class="error" id="stateError"></span>
      </div>
    </div>

    <div class="address-type">
      <label><input type="radio" name="type" value="home" required> Home (All day delivery)</label>
      <label><input type="radio" name="type" value="work"> Work (Delivery between 10 AM - 5 PM)</label>
      <span class="error" id="typeError"></span>
    </div>

    <div class="buttons">
      <a href="#" type="submit" class="btn-save">DELIVER HERE</button>
      <a href="#" type="button" class="btn-cancel" onclick="resetForm()">CANCEL</button>
    </div>
  </form>
  `
   const form = document.getElementById("addressForm");

    form.addEventListener("submit", function(e) {
      e.preventDefault();
      let valid = true;

      // Clear old errors
      document.querySelectorAll(".error").forEach(el => el.textContent = "");

      const name = document.getElementById("name").value.trim();
      const mobile = document.getElementById("mobile").value.trim();
      const pincode = document.getElementById("pincode").value.trim();
      const address = document.getElementById("address").value.trim();
      const city = document.getElementById("city").value.trim();
      const state = document.getElementById("state").value;
      const type = document.querySelector('input[name="type"]:checked');

      if (name === "") {
        document.getElementById("nameError").textContent = "Please enter your name";
        valid = false;
      }

      if (!/^[0-9]{10}$/.test(mobile)) {
        document.getElementById("mobileError").textContent = "Enter valid 10-digit number";
        valid = false;
      }

      if (!/^[0-9]{6}$/.test(pincode)) {
        document.getElementById("pincodeError").textContent = "Enter valid 6-digit pincode";
        valid = false;
      }


      if (address === "") {
        document.getElementById("addressError").textContent = "Please enter full address";
        valid = false;
      }

      if (city === "") {
        document.getElementById("cityError").textContent = "Please enter city or town";
        valid = false;
      }

      if (state === "") {
        document.getElementById("stateError").textContent = "Please select your state";
        valid = false;
      }

      if (!type) {
        document.getElementById("typeError").textContent = "Please select address type";
        valid = false;
      }

      if (valid) {
        alert("✅ Address Saved Successfully!");
        form.reset();
      }
    });

    var btn_cancel = document.querySelector(".btn-cancel")
    btn_cancel.addEventListener('click', resetForm)

    function resetForm() {
      document.getElementById("addressForm").reset();
      document.querySelectorAll(".error").forEach(el => el.textContent = "");
    }

    var btn_save = document.querySelector(".btn-save")
    btn_save.addEventListener('click', delivery)

    function delivery(){
      var container = document.querySelector(".root")
      container.innerHTML = ``
      
     container.append(navbar())

     container.innerHTML += `
      <div class="order-success">
         <span class="check-circle"><i class='bx bxs-check-circle'></i></span>
         <h1>Order Successful</h1>
         <p>Thank you for your order! Your order will be prepared and shipped by courier within 1-2 days.</p>
         <a href="#" class="order-continue">Continue Shopping</a>
      </div>
     ` 
    //  container.style = "background-color:rgba(0,0,0,0.4); width:100%; height: 83vh;display: flex;"

     document.querySelector(".order-continue").addEventListener("click", () => {
     document.querySelector(".root").innerHTML = "";
    //  container.style = ""
      homePage();
     });
 }

  } else {
    alert("❌ Incorrect OTP! Try again.");
  } 
  
}
 }

    var add_button = document.getElementById("add_button")
    add_button.addEventListener("click", (e) => {
      e.preventDefault();
      const cartItem = {
        id: id,
        section: section,
        image: item.image,
        name: item.name || item.productName,
        price: item.price,
        discount: item.discount,
        quantity: 1
      };
      addToCart(cartItem);
    });

    var main_img = document.getElementById("main_img")
    var small_img = document.getElementsByClassName("small_img")

    for (var i = 0; i < small_img.length; i++) {
      small_img[i].addEventListener("click", function () {
        main_img.src = this.src;
      });
    }
  }

  
var add_to_cart = document.getElementById("add_to_cart")
console.log(add_to_cart)
add_to_cart.addEventListener('click',cardDisplay)

// card display
function cardDisplay() {
  var container = document.querySelector(".root");
  container.innerHTML = ``;

  get_nav();
  get_collection_navbar();

  cart = JSON.parse(localStorage.getItem("cart")) 

  if (cart.length === 0) {
    container.innerHTML += `
      <div class="empty-cart">
        <h3>Your Cart Is Empty</h3>
        <p>Add some products to your cart!</p>
        <a id="continue-shopping">Continue Shopping</a>
      </div>
    `;
    
   var continue_shopping =  document.getElementById("continue-shopping")
   continue_shopping.addEventListener("click", (event) => {
      event.preventDefault();
      returnFunction();
  });
    return;
  }

  // Start table
  container.innerHTML += `
    <div class="bill-table-container">
      <div class="product-details-table">
        <table id="cart-table">
          <tr>
            <th>Product Image</th>
            <th>Product name</th>
            <th>Product Price</th>
            <th>Quantity</th>
            <th>Total</th>
            <th>Remove</th>
          </tr>
        </table>
      </div>

      <div class="bill-card">
        <div class="cart-summary">
          <h4 class="summary-title">Price Details</h4>
          <div class="summary-item">
              <span>Subtotal</span>
              <span id="subtotal">₹0</span>
          </div>
          <div class="summary-item">
              <span>Shipping fee</span>
              <span id="shipping">9.99</span>
          </div>
          <div class="summary-total">
              <span>Total Amount</span> 
              <span id="grand-total">0</span>
          </div>
          <div class="order_section">
          <a href="#" class="place_order_btn">Place Order</a>
          <a id="continue-shopping">Continue Shopping</a>
          </div>
        </div>
      </div>
    </div>
  `;
  
  // Insert products inside table
  let table = document.getElementById("cart-table");

  cart.forEach((item, index) => {
    let row = document.createElement("tr");
    row.innerHTML = `
      <td><img src="${item.image}" alt="" width="50"></td>
      <td>${item.name}</td>
      <td class="price">${item.price}</td>
      <td><input type="number" value="${item.quantity}" min="1" class="quantity-input" data-index="${index}"></td>
      <td class="item-total">${item.price * item.quantity}</td>
      <td><a class="remove-button"><i class='bx bx-x'></i></a></td>
    `;
    table.appendChild(row);

  });

var remove_button = document.querySelectorAll(".remove-button");
console.log(remove_button);

remove_button.forEach(btn => {
  btn.addEventListener("click", (e) => {
    let index = Number(e.target.getAttribute("data-index")); // convert to number
    removeFromCart(index);
  });
});

function removeFromCart(index) {
  cart.splice(index, 1); 
  localStorage.setItem("cart", JSON.stringify(cart)); 
  cardDisplay(); 
}


  // Add event listeners
  document.querySelectorAll(".quantity-input").forEach(input => {
    input.addEventListener("change", updateQuantity);
  });
  calculateTotal();

  document.getElementById("continue-shopping")
    .addEventListener("click", (event) => {
      event.preventDefault();
      returnFunction();
    });
}

function updateQuantity(e) {
  let index = e.target.getAttribute("data-index");
  let qty = parseInt(e.target.value);

  if (qty < 1) qty = 1;

  cart[index].quantity = qty;

  localStorage.setItem("cart", JSON.stringify(cart));

  calculateTotal();
}

function returnFunction() {
    console.log("Returning to product page...");
    var container = document.querySelector(".root");
    container.innerHTML = "";

    homePage();
}
}

//  Women Section

var women = document.querySelector(".women")
women.addEventListener('click',women_collections)

function women_collections(){
   console.log("women function")
   var container = document.querySelector(".root");
   container.innerHTML = "";

  // Navbar
  container.appendChild(navbar());
  console.log(navbar())

  // Collection Navbar
  container.appendChild(collectionNavbar());
  

  container.innerHTML += `
  <div class="men-collection-container">
    <div class="men-sidebar">
      <div class="men-title">
       <a href="#" id="back-home"><i class='bx bx-left-arrow-alt'></i></a>
    
        <h5 class="mens-top-head"> Women </h5>
      </div>

      <div class="product-list">
        <a href="#" id="saree">Saree</a>
        <a href="#" id="lahanga">Lahanga</a>
        <a href="#" id="midi">Midi</a>
        <a href="#" id="girl-tshirt">T-shirts</a>
      </div>

      <div class="men-title">
        <h5>Bottom Wear</h5>
      </div>

      <div class="product-list">
        <a href="#" class="girl-jean">Girl Jeans</a>
        <a href="#" class="women-pant">Pants</a>
      </div>

      <div class="men-title">
        <h5>Footwear</h5>
      </div>

      <div class="product-list">
        <a href="#" class="flats"> Flats</a>
        <a href="#" class="heels">Heels</a>
        <a href="#" class="casual-girl-shoe">Casual Shoes</a>
      </div>
    </div>

    <div class="men-products">
     <h3 class="women-headings"></h3>
    </div>
  </div>
  `

  var man_back_home = document.getElementById("back-home")
  man_back_home.addEventListener('click', (e)=>{
    e.preventDefault
    container.innerHTML = ``
    homePage()
  })

  const menuIcon = document.querySelector('.menu-icon');
  console.log(menuIcon)
  const productUl = document.querySelector('.product_ul');

  menuIcon.addEventListener('click', (e) => {
    e.preventDefault();
    console.log("menu")
    productUl.classList.toggle('show');
  });

  var saree_section = document.getElementById("saree")
  saree_section.addEventListener('click', saree_collections)

  function saree_collections() {
    var women_products = document.querySelector(".men-products")
    women_products.innerHTML = ``

    var saree_head = document.createElement("h3")
    saree_head.className = "men-headings"
    saree_head.innerText = "Saree Collections"
    women_products.appendChild(saree_head)

    var saree_card = document.createElement("div")
    saree_card.className = "saree-container"
    women_products.appendChild(saree_card)

    saree.map((res, index) => {
      saree_card.innerHTML += `
      <div class="card product_cards women_product_card" data-id="${index}">
        <div class="card-body">

         <!-- Heart icon -->
         <div class="wishlist-icon">
          <i class='bx bxs-heart'></i>
         </div>

          <img src="${res.image}" alt="">
          <h5 class="best-product-title">${res.name}</h5>
          <div class="price-box">
            <h6> Rs. ${res.price}</h6>
            <span class="discount">( ${res.discount} <span class="discount">off )</span></span>
          </div>
          <div class="rating">
            <span>${res.rating}<i class='bx bxs-star rating-star'></i></span>
          </div>
        </div>
      </div>
      `;
    })

    var cards = saree_card.querySelectorAll(".women_product_card");
    cards.forEach(card => {
      card.addEventListener("click", function () {
        const id = parseInt(this.dataset.id);
        buyPage(id, "saree");
      });
    });
    container.appendChild(footer())
  }
  saree_collections()

  var lahanga_section = document.getElementById("lahanga")
  lahanga_section.addEventListener('click', lahanga_collections)

  function lahanga_collections() {
    var women_products = document.querySelector(".men-products")
    women_products.innerHTML = ``

    var lahanga_head = document.createElement("h3")
    lahanga_head.className = "men-headings"
    lahanga_head.innerText = "Lahanga Collections"
    women_products.appendChild(lahanga_head)

    var lahanga_card = document.createElement("div")
    lahanga_card.className = "saree-container"
    women_products.appendChild(lahanga_card)

    lahanga.map((res, index) => {
      lahanga_card.innerHTML += `
      <div class="card product_cards women_product_card" data-id="${index}">
        <div class="card-body">

         <!-- Heart icon -->
         <div class="wishlist-icon">
          <i class='bx bxs-heart'></i>
         </div>

          <img src="${res.image}" alt="">
          <h5 class="best-product-title">${res.name}</h5>
          <div class="price-box">
            <h6> Rs. ${res.price}</h6>
            <span class="discount">( ${res.discount} <span class="discount">off )</span></span>
          </div>
          <div class="rating">
            <span>${res.rating}<i class='bx bxs-star rating-star'></i></span>
          </div>
        </div>
      </div>
      `;
    })

    var cards = lahanga_card.querySelectorAll(".women_product_card");
    cards.forEach(card => {
      card.addEventListener("click", function () {
        const id = parseInt(this.dataset.id);
        buyPage(id, "lahanga");
      });
    });
  }

  var lahanga_section = document.getElementById("midi")
  lahanga_section.addEventListener('click', midi_collections)

  function midi_collections() {
    var women_products = document.querySelector(".men-products")
    women_products.innerHTML = ``

    var midi_head = document.createElement("h3")
    midi_head.className = "men-headings"
    midi_head.innerText = "Midi Collections"
    women_products.appendChild(midi_head)

    var midi_card = document.createElement("div")
    midi_card.className = "saree-container"
    women_products.appendChild(midi_card)

    dress.map((res, index) => {
      midi_card.innerHTML += `
      <div class="card product_cards women_product_card" data-id="${index}">
        <div class="card-body">

         <!-- Heart icon -->
         <div class="wishlist-icon">
          <i class='bx bxs-heart'></i>
         </div>

          <img src="${res.image}" alt="">
          <h5 class="best-product-title">${res.name}</h5>
          <div class="price-box">
            <h6> Rs. ${res.price}</h6>
            <span class="discount">( ${res.discount} <span class="discount">off )</span></span>
          </div>
          <div class="rating">
            <span>${res.rating}<i class='bx bxs-star rating-star'></i></span>
          </div>
        </div>
      </div>
      `;
    })

    var cards = midi_card.querySelectorAll(".women_product_card");
    cards.forEach(card => {
      card.addEventListener("click", function () {
        const id = parseInt(this.dataset.id);
        buyPage(id, "midi");
      });
    });
  }


  //  Women T-Shirts
var women_tshirt = document.getElementById("girl-tshirt")
women_tshirt.addEventListener('click', women_tShirt_collections)

function women_tShirt_collections() {
    var women_products = document.querySelector(".men-products")
    women_products.innerHTML = ``

    var women_tShirt_head = document.createElement("h3")
    women_tShirt_head.className = "men-headings"
    women_tShirt_head.innerText = "T-Shirt Collections"
    women_products.appendChild(women_tShirt_head)

    var women_tShirt__card = document.createElement("div")
    women_tShirt__card.className = "saree-container"
    women_products.appendChild(women_tShirt__card)

    women_tShirts.map((res, index) => {
      women_tShirt__card.innerHTML += `
      <div class="card product_cards women_product_card" data-id="${index}">
        <div class="card-body">

         <!-- Heart icon -->
         <div class="wishlist-icon">
          <i class='bx bxs-heart'></i>
         </div>
      
          <img src="${res.image}" alt="">
          <h5 class="best-product-title">${res.name}</h5>
          <div class="price-box">
            <h6> Rs. ${res.price}</h6>
            <span class="discount">( ${res.discount} <span class="discount">off )</span></span>
          </div>
          <div class="rating">
            <span>${res.rating}<i class='bx bxs-star rating-star'></i></span>
          </div>
        </div>
      </div>
      `;
    })

    var cards = women_tShirt__card.querySelectorAll(".women_product_card");
    cards.forEach(card => {
      card.addEventListener("click", function () {
        const id = parseInt(this.dataset.id);
        buyPage(id, "women-tshirt");
      });
    });
}


  // Girl Jeans
  var girl_jean_section = document.querySelector(".girl-jean")
  girl_jean_section.addEventListener('click', girl_jean_collections)

  function girl_jean_collections() {
    var women_products = document.querySelector(".men-products")
    women_products.innerHTML = ``

    var girl_jean__head = document.createElement("h3")
    girl_jean__head.className = "men-headings"
    girl_jean__head.innerText = "Jean Collections"
    women_products.appendChild(girl_jean__head)

    var girl_jean_card = document.createElement("div")
    girl_jean_card.className = "saree-container"
    women_products.appendChild(girl_jean_card)

    girl_jeans.map((res, index) => {
      girl_jean_card.innerHTML += `
      <div class="card product_cards women_product_card" data-id="${index}">
        <div class="card-body">

         <!-- Heart icon -->
         <div class="wishlist-icon">
          <i class='bx bxs-heart'></i>
         </div>

          <img src="${res.image}" alt="">
          <h5 class="best-product-title">${res.name}</h5>
          <div class="price-box">
            <h6> Rs. ${res.price}</h6>
            <span class="discount">( ${res.discount} <span class="discount">off )</span></span>
          </div>
          <div class="rating">
            <span>${res.rating}<i class='bx bxs-star rating-star'></i></span>
          </div>
        </div>
      </div>
      `;
    })

    var cards = girl_jean_card.querySelectorAll(".women_product_card");
    cards.forEach(card => {
      card.addEventListener("click", function () {
        const id = parseInt(this.dataset.id);
        buyPage(id, "girl-jeans");
      });
    });
  }


// Women Pants
var women_pant = document.querySelector(".women-pant")
women_pant.addEventListener('click', women_pant_collections)

function women_pant_collections() {
    var women_products = document.querySelector(".men-products")
    women_products.innerHTML = ``

    var women_pant_head = document.createElement("h3")
    women_pant_head.className = "men-headings"
    women_pant_head.innerText = "T-Shirt Collections"
    women_products.appendChild(women_pant_head)

    var women_pant__card = document.createElement("div")
    women_pant__card.className = "saree-container"
    women_products.appendChild(women_pant__card)

    women_pant_data.map((res, index) => {
      women_pant__card.innerHTML += `
      <div class="card product_cards women_product_card" data-id="${index}">
        <div class="card-body">

         <!-- Heart icon -->
         <div class="wishlist-icon">
          <i class='bx bxs-heart'></i>
         </div>

          <img src="${res.image}" alt="">
          <h5 class="best-product-title">${res.name}</h5>
          <div class="price-box">
            <h6> Rs. ${res.price}</h6>
            <span class="discount">( ${res.discount} <span class="discount">off )</span></span>
          </div>
          <div class="rating">
            <span>${res.rating}<i class='bx bxs-star rating-star'></i></span>
          </div>
        </div>
      </div>
      `;
    })

    var cards = women_pant__card.querySelectorAll(".women_product_card");
    cards.forEach(card => {
      card.addEventListener("click", function () {
        const id = parseInt(this.dataset.id);
        buyPage(id, "women-pant");
      });
    });
}


// Flats

var flats = document.querySelector(".flats")
flats.addEventListener('click', falt_collections)

function falt_collections() {
    var women_products = document.querySelector(".men-products")
    women_products.innerHTML = ``

    var flat_head = document.createElement("h3")
    flat_head.className = "men-headings"
    flat_head.innerText = "Flats"
    women_products.appendChild(flat_head)

    var flat_card = document.createElement("div")
    flat_card.className = "saree-container"
    women_products.appendChild(flat_card)

    flats_data.map((res, index) => {
      flat_card.innerHTML += `
      <div class="card product_cards women_product_card" data-id="${index}">
        <div class="card-body">

         <!-- Heart icon -->
         <div class="wishlist-icon">
          <i class='bx bxs-heart'></i>
         </div>

          <img src="${res.image}" alt="">
          <h5 class="best-product-title">${res.name}</h5>
          <div class="price-box">
            <h6> Rs. ${res.price}</h6>
            <span class="discount">( ${res.discount} <span class="discount">off )</span></span>
          </div>
          <div class="rating">
            <span>${res.rating}<i class='bx bxs-star rating-star'></i></span>
          </div>
        </div>
      </div>
      `;
    })

    var cards = flat_card.querySelectorAll(".women_product_card");
    cards.forEach(card => {
      card.addEventListener("click", function () {
        const id = parseInt(this.dataset.id);
        buyPage(id, "flats");
      });
    });
}
  

// Heels Section

var heels = document.querySelector(".heels")
heels.addEventListener('click', heel_collections)

function heel_collections() {
    var women_products = document.querySelector(".men-products")
    women_products.innerHTML = ``

    var heel_head = document.createElement("h3")
    heel_head.className = "men-headings"
    heel_head.innerText = "Heels"
    women_products.appendChild(heel_head)

    var heel_card = document.createElement("div")
    heel_card.className = "saree-container"
    women_products.appendChild(heel_card)

    heel_data.map((res, index) => {
      heel_card.innerHTML += `
      <div class="card product_cards women_product_card" data-id="${index}">
        <div class="card-body">

         <!-- Heart icon -->
         <div class="wishlist-icon">
          <i class='bx bxs-heart'></i>
         </div>

          <img src="${res.image}" alt="">
          <h5 class="best-product-title">${res.name}</h5>
          <div class="price-box">
            <h6> Rs. ${res.price}</h6>
            <span class="discount">( ${res.discount} <span class="discount">off )</span></span>
          </div>
          <div class="rating">
            <span>${res.rating}<i class='bx bxs-star rating-star'></i></span>
          </div>
        </div>
      </div>
      `;
    })

    var cards = heel_card.querySelectorAll(".women_product_card");
    cards.forEach(card => {
      card.addEventListener("click", function () {
        const id = parseInt(this.dataset.id);
        buyPage(id, "heels");
      });
    });
}

// Women Casual Shoes

var women_casual_shoe = document.querySelector(".casual-girl-shoe")
women_casual_shoe.addEventListener('click', women_casual_collections)

function women_casual_collections() {
    var women_products = document.querySelector(".men-products")
    women_products.innerHTML = ``

    var women_casual_head = document.createElement("h3")
    women_casual_head.className = "men-headings"
    women_casual_head.innerText = "Women Casual Shoe"
    women_products.appendChild(women_casual_head)

    var women_casual_card = document.createElement("div")
    women_casual_card.className = "saree-container"
    women_products.appendChild(women_casual_card)

    women_casual_shoe_data.map((res, index) => {
      women_casual_card.innerHTML += `
      <div class="card product_cards women_product_card" data-id="${index}">
        <div class="card-body">

         <!-- Heart icon -->
         <div class="wishlist-icon">
          <i class='bx bxs-heart'></i>
         </div>

          <img src="${res.image}" alt="">
          <h5 class="best-product-title">${res.name}</h5>
          <div class="price-box">
            <h6> Rs. ${res.price}</h6>
            <span class="discount">( ${res.discount} <span class="discount">off )</span></span>
          </div>
          <div class="rating">
            <span>${res.rating}<i class='bx bxs-star rating-star'></i></span>
          </div>
        </div>
      </div>
      `;
    })

    var cards = women_casual_card.querySelectorAll(".women_product_card");
    cards.forEach(card => {
      card.addEventListener("click", function () {
        const id = parseInt(this.dataset.id);
        buyPage(id, "women-casual-shoe");
      });
    });

    container.appendChild(footer())
}




//  Buy Page Function 

function buyPage(id, section) {
    console.log("BuyPage ID:", id, "Section:", section)
    var container = document.querySelector(".root");
    container.innerHTML = ``;

    // Navbar
    container.appendChild(navbar());
    console.log(navbar())

    // Collection Navbar
    container.appendChild(collectionNavbar());

    var women_data ;
    if (section === "saree"){
        women_data = saree;
        console.log("saree",women_data)
    }
    else if(section === "lahanga"){
       women_data = lahanga;
    } 
    else if(section === "midi"){
       women_data = dress;
    } 
    else if(section === "women-tshirt"){
      women_data = women_tShirts
    }
    else if(section === "girl-jeans"){
       women_data = girl_jeans;
    } 
    else if(section === "women-pant"){
      women_data = women_pant_data
    }
    else if(section === "flats"){
      women_data = flats_data
    }
    else if(section === "heels"){
      women_data = heel_data
    }
    else if(section === "women-casual-shoe"){
      women_data = women_casual_shoe_data
    }
    
    

    var item = women_data[id];
    if (!item) {
      alert("Item not found for this section!");
      return;
    }

    container.innerHTML += `
    <div>
      <a href="#" class="back-icon buy-page-back" id="back_btn"><i class="fa-solid fa-angle-left"></i>Back</a>
    </div>
    <div class="buy-container">
      <div class="product-content-section ">
        <div class="multiple-images">
          <div class="click-image">
            <img src="${item.image}" alt="" class="small_img">
          </div>
          <div class="click-image">
            <img src="${item.small1}" alt="" class="small_img">
          </div>
          <div class="click-image">
            <img src="${item.small2}" alt="" class="small_img">
          </div>
          <div class="click-image">
            <img src="${item.small3}" alt="" class="small_img">
          </div>
        </div>
        <div class="image-box">
          <div class="product-image">
            <img src="${item.image}" alt="" id="main_img">
          </div>
        </div>

        <div class="content">
          <h3>${item.name || item.productName}</h3>
          <h1>₹${item.price} <span>${item.discount} off</span></h1>
          <h4>Available offers</h4>
          <p><i class='bx bxs-check-square'></i>${item.offer1}</p>
          <p><i class='bx bxs-check-square'></i>${item.offer2}</p>
          <p><i class='bx bxs-check-square'></i>${item.offer3}</p>
          <div class="button-sections">
            <button id="add_button"> <span><i class='bx bxs-cart-add'></i></span>ADD TO CART</button>
            <button id="buy_button"> <span><i class="fas fa-bolt"></i></span>BUY NOW</button>
          </div>
        </div>
      </div>
    </div>
    `;

    var back_btn =  document.getElementById("back_btn")
    back_btn.addEventListener("click", (e) => {
      e.preventDefault();
      women_collections();
    });
  
     var buy_button = document.getElementById("buy_button");
 console.log("buy", buy_button); 

 buy_button.addEventListener('click', buyOrder)


  function buyOrder(){
     var container = document.querySelector(".root")
     container.innerHTML = ``

     
     container.append(navbar())

      var box1 = document.createElement("div");
      box1.className = "box1";
      box1.innerHTML += `
      
      <div class="box">
    <div class="phone-title">
      <h3>Login or signup</h3>
    </div>

    <div class="phone-advantage-container">
      <!-- Step 1: Enter phone -->
      <div class="phone-verify-section">
        <div id="phone-section">
          <input type="tel" id="phone" placeholder="Enter Mobile number" class="number-input">
          <p>By continuing, you agree to Flipkart's <span>Terms of Use</span> and <span>Privacy Policy.</span></p>
          <a href="#" id="continue-btn">CONTINUE</a>
        </div>

        <!-- Step 2: Enter OTP -->
        <div id="otp-section">
          <div class="otp-container">
            <input type="text" maxlength="1" class="otp-input" id="otp1">
            <input type="text" maxlength="1" class="otp-input" id="otp2">
            <input type="text" maxlength="1" class="otp-input" id="otp3">
            <input type="text" maxlength="1" class="otp-input" id="otp4">
          </div>
          <a href="#" id="verify-btn">Verify</a>
        </div>
      </div>

      <div class="advantages-container">
        <h6>Advatages of our secure login</h6>
        <span><i class='bx bxs-truck'></i>Easily Track Orders, Hassle free Returns</span> <br>
        <span><i class='bx bxs-bell'></i>Get Relevant Alerts and Recommendation</span> <br>
        <span><i class='bx bxs-star'></i>Wishlist, Reviews, Ratings and more.</span>
      </div>
    </div>
  </div>
      `

    container.append(box1)
     
var continue_btn = document.getElementById("continue-btn")
continue_btn.addEventListener('click',sendOTP)

let generatedOTP = ""; 

function sendOTP() {
  var phone = document.getElementById("phone").value;
  var otp_section = document.getElementById("otp-section");

  // Check if phone number has exactly 10 digits
  if (phone.length === 10 && !isNaN(phone)) {
    generatedOTP = Math.floor(Math.random() * 9000) + 1000;
    alert("Your otp is " + generatedOTP);
    console.log(generatedOTP);

    var inputs = document.querySelectorAll(".otp-input");
    console.log(inputs);

    inputs.forEach(function (input) {
      input.addEventListener("input", function (e) {
        console.log("Input changed:", e.target.value);
        var target = e.target;
        var val = e.target.value;
        if (isNaN(val)) {
          target.value = "";
          return;
        }
        if (val != "") {
          var next_input = target.nextElementSibling;
          if (next_input) {
            next_input.focus();
          }
        }

        input.addEventListener("keyup", function (e) {
          var target = e.target;
          var key = e.key.toLowerCase();

          if (key === "backspace" || key === "delete") {
            target.value = "";
            var pre_input = target.previousElementSibling;
            if (pre_input) {
              pre_input.focus();
            }
            return;
          }
        });
      });
    });

    otp_section.style = "display:block";
  } else {
    alert("Invalid Phone Number! Enter Correct Number");
    otp_section.style = "display:none"; // hide OTP section if invalid
  }
}

var verify_btn = document.getElementById("verify-btn")
verify_btn.addEventListener('click',verifyOTP)

function verifyOTP() {
  var input1 = document.getElementById("otp1").value;
  var input2 = document.getElementById("otp2").value;
  var input3 = document.getElementById("otp3").value;
  var input4 = document.getElementById("otp4").value;

  var otp_check = input1 + input2 + input3 + input4;

  if (otp_check === generatedOTP.toString()) {

    alert("✅ OTP verified successfully!");
    var otp_section = document.getElementById("otp-section");
    otp_section.style = "display:none";
    // generatedOTP = ""

     box1.innerHTML += `
    
  <form id="addressForm" novalidate>
    <div class="form-row">
      <div class="form-group">
        <label>Name</label>
        <input type="text" id="name" class="form-input" required>
        <span class="error" id="nameError"></span>
      </div>

      <div class="form-group">
        <label>10-digit mobile number</label>
        <input type="text" id="mobile" maxlength="10" class="form-input" required>
        <span class="error" id="mobileError"></span>
      </div>
    </div>

    <div class="form-row">
      <div class="form-group">
        <label>Pincode</label>
        <input type="text" id="pincode" maxlength="6"class="form-input"  required>
        <span class="error" id="pincodeError"></span>
      </div>

      <div class="form-group">
        <label>Alternate Phone <span class="optional">(Optional)</span></label>
        <input type="text" id="altPhone" class="form-input" maxlength="10">
      </div>
    </div>

    <div class="form-group">
      <label>Address (Area and Street)</label>
      <input type="text" id="address" class="form-input" required >
      <span class="error" id="addressError"></span>
    </div>

    <div class="form-row">
      <div class="form-group">
        <label>City/District/Town</label>
        <input type="text" id="city" required class="form-input">
        <span class="error" id="cityError"></span>
      </div>

      <div class="form-group">
        <label>State</label>
        <select id="state" required>
          <option value="">--Select State--</option>
          <option>Tamil Nadu</option>
          <option>Kerala</option>
          <option>Karnataka</option>
          <option>Andhra Pradesh</option>
          <option>Maharashtra</option>
        </select>
        <span class="error" id="stateError"></span>
      </div>
    </div>

    <div class="address-type">
      <label><input type="radio" name="type" value="home" required> Home (All day delivery)</label>
      <label><input type="radio" name="type" value="work"> Work (Delivery between 10 AM - 5 PM)</label>
      <span class="error" id="typeError"></span>
    </div>

    <div class="buttons">
      <a href="#" type="submit" class="btn-save">DELIVER HERE</button>
      <a href="#" type="button" class="btn-cancel" onclick="resetForm()">CANCEL</button>
    </div>
  </form>
  `
   const form = document.getElementById("addressForm");

    form.addEventListener("submit", function(e) {
      e.preventDefault();
      let valid = true;

      // Clear old errors
      document.querySelectorAll(".error").forEach(el => el.textContent = "");

      const name = document.getElementById("name").value.trim();
      const mobile = document.getElementById("mobile").value.trim();
      const pincode = document.getElementById("pincode").value.trim();
      const address = document.getElementById("address").value.trim();
      const city = document.getElementById("city").value.trim();
      const state = document.getElementById("state").value;
      const type = document.querySelector('input[name="type"]:checked');

      if (name === "") {
        document.getElementById("nameError").textContent = "Please enter your name";
        valid = false;
      }

      if (!/^[0-9]{10}$/.test(mobile)) {
        document.getElementById("mobileError").textContent = "Enter valid 10-digit number";
        valid = false;
      }

      if (!/^[0-9]{6}$/.test(pincode)) {
        document.getElementById("pincodeError").textContent = "Enter valid 6-digit pincode";
        valid = false;
      }


      if (address === "") {
        document.getElementById("addressError").textContent = "Please enter full address";
        valid = false;
      }

      if (city === "") {
        document.getElementById("cityError").textContent = "Please enter city or town";
        valid = false;
      }

      if (state === "") {
        document.getElementById("stateError").textContent = "Please select your state";
        valid = false;
      }

      if (!type) {
        document.getElementById("typeError").textContent = "Please select address type";
        valid = false;
      }

      if (valid) {
        alert("✅ Address Saved Successfully!");
        form.reset();
      }
    });

    var btn_cancel = document.querySelector(".btn-cancel")
    btn_cancel.addEventListener('click', resetForm)

    function resetForm() {
      document.getElementById("addressForm").reset();
      document.querySelectorAll(".error").forEach(el => el.textContent = "");
    }

    var btn_save = document.querySelector(".btn-save")
    btn_save.addEventListener('click', delivery)

    function delivery(){
      var container = document.querySelector(".root")
      container.innerHTML = ``
      
     container.append(navbar())

     container.innerHTML += `
      <div class="order-success">
         <span class="check-circle"><i class='bx bxs-check-circle'></i></span>
         <h1>Order Successful</h1>
         <p>Thank you for your order! Your order will be prepared and shipped by courier within 1-2 days.</p>
         <a href="#" class="order-continue">Continue Shopping</a>
      </div>
     ` 
    //  container.style = "background-color:rgba(0,0,0,0.4); width:100%; height: 83vh;display: flex;"

     document.querySelector(".order-continue").addEventListener("click", () => {
     document.querySelector(".root").innerHTML = "";
    //  container.style = ""
      homePage();
     });
 }

  } else {
    alert("❌ Incorrect OTP! Try again.");
  } 
  
}
}

    var add_button = document.getElementById("add_button")
    add_button.addEventListener("click", (e) => {
      e.preventDefault();
      const cartItem = {
        id: id,
        section: section,
        image: item.image,
        name: item.name || item.productName,
        price: item.price,
        discount: item.discount,
        quantity: 1
      };
      addToCart(cartItem);
    });

    var main_img = document.getElementById("main_img")
    var small_img = document.getElementsByClassName("small_img")

    for (var i = 0; i < small_img.length; i++) {
      small_img[i].addEventListener("click", function () {
        main_img.src = this.src;
      });
    }
  }

  
var add_to_cart = document.getElementById("add_to_cart")
console.log(add_to_cart)
add_to_cart.addEventListener('click',cardDisplay)

// card display
function cardDisplay() {
  var container = document.querySelector(".root");
  container.innerHTML = ``;

  container.appendChild(navbar())
  container.appendChild(collectionNavbar())

  cart = JSON.parse(localStorage.getItem("cart")) 

  if (cart.length === 0) {
    container.innerHTML += `
      <div class="empty-cart">
        <h3>Your Cart Is Empty</h3>
        <p>Add some products to your cart!</p>
        <a id="continue-shopping">Continue Shopping</a>
      </div>
    `;
    
   var continue_shopping =  document.getElementById("continue-shopping")
   continue_shopping.addEventListener("click", (event) => {
      event.preventDefault();
      returnFunction();
  });
    return;
  }

  // Start table
  container.innerHTML += `
    <div class="bill-table-container">
      <div class="product-details-table">
        <table id="cart-table">
          <tr>
            <th>Product Image</th>
            <th>Product name</th>
            <th>Product Price</th>
            <th>Quantity</th>
            <th>Total</th>
            <th>Remove</th>
          </tr>
        </table>
      </div>

      <div class="bill-card">
        <div class="cart-summary">
          <h4 class="summary-title">Price Details</h4>
          <div class="summary-item">
              <span>Subtotal</span>
              <span id="subtotal">₹0</span>
          </div>
          <div class="summary-item">
              <span>Shipping fee</span>
              <span id="shipping">9.99</span>
          </div>
          <div class="summary-total">
              <span>Total Amount</span> 
              <span id="grand-total">0</span>
          </div>
          <div class="order_section">
          <a href="#" class="place_order_btn">Place Order</a>
          <a id="continue-shopping">Continue Shopping</a>
          </div>
        </div>
      </div>
    </div>
  `;
  
  // Insert products inside table
  let table = document.getElementById("cart-table");

  cart.forEach((item, index) => {
    let row = document.createElement("tr");
    row.innerHTML = `
      <td><img src="${item.image}" alt="" width="50"></td>
      <td>${item.name}</td>
      <td class="price">${item.price}</td>
      <td><input type="number" value="${item.quantity}" min="1" class="quantity-input" data-index="${index}"></td>
      <td class="item-total">${item.price * item.quantity}</td>
      <td><a class="remove-button"><i class='bx bx-x'></i></a></td>
    `;
    table.appendChild(row);

  });

var remove_button = document.querySelectorAll(".remove-button");
console.log(remove_button);

remove_button.forEach(btn => {
  btn.addEventListener("click", (e) => {
    let index = Number(e.target.getAttribute("data-index")); // convert to number
    removeFromCart(index);
  });
});

function removeFromCart(index) {
  cart.splice(index, 1); 
  localStorage.setItem("cart", JSON.stringify(cart)); 
  cardDisplay(); 
}


  // Add event listeners
  document.querySelectorAll(".quantity-input").forEach(input => {
    input.addEventListener("change", updateQuantity);
  });
  calculateTotal();

  document.getElementById("continue-shopping")
    .addEventListener("click", (event) => {
      event.preventDefault();
      returnFunction();
    });
}

function updateQuantity(e) {
  let index = e.target.getAttribute("data-index");
  let qty = parseInt(e.target.value);

  if (qty < 1) qty = 1;

  cart[index].quantity = qty;

  localStorage.setItem("cart", JSON.stringify(cart));

  calculateTotal();
}

function returnFunction() {
    console.log("Returning to product page...");
    var container = document.querySelector(".root");
    container.innerHTML = "";

    homePage();
}

}



//  Mobile section code
var mobile = document.querySelector(".mobile");
mobile.addEventListener("click", mobile_collections);

function mobile_collections() {
  var container = document.querySelector(".root");
  container.innerHTML = "";

  // Navbar
  container.appendChild(navbar());
  console.log(navbar())
  // Collection Navbar
  container.appendChild(collectionNavbar());


const menuIcon = document.querySelector('.menu-icon');
console.log(menuIcon)
const productUl = document.querySelector('.product_ul');

menuIcon.addEventListener('click', (e) => {
  e.preventDefault();
  console.log("menu")
  productUl.classList.toggle('show');
});

  // Title
  var mobile_title = document.createElement("div");
  mobile_title.className = "product_title";
  mobile_title.innerHTML = `
    <a href="#" id="back_btn"><i class="fa-solid fa-angle-left"></i> Back</a>
    <h1 class="mobile-head">Mobiles</h1>
  `;
  container.appendChild(mobile_title);

  // Products Container
  var mobile_products = document.createElement("div");
  mobile_products.className = "products_section";

  mobiles.forEach((res, index) => {
    mobile_products.innerHTML += `
      <div class="card trending_cards mobiles" data-id="${index}">
        <div class="card-body">

         <!-- Heart icon -->
         <div class="wishlist-icon">
          <i class='bx bxs-heart'></i>
         </div>

          <img src="${res.image}" alt="">
          <h5 class="best-product-title">${res.name}</h5>
          <p class="card-text description">${res.description1}</p>
          <div class="price-box">
            <h6>₹${res.price}</h6>
            <span class="discount">(${res.discount}% off)</span>
          </div>
          <div class="rating">
            <span>${res.rating} <i class='bx bxs-star rating-star'></i></span>
          </div>
        </div>
      </div>
    `;
  });

  container.appendChild(mobile_products);

   var back_btn = document.getElementById("back_btn")
   console.log(back_btn, "back button" )
   back_btn.addEventListener('click', (e)=>{
     e.preventDefault;
     container.innerHTML = ""
     homePage()
  })


  var cards = mobile_products.querySelectorAll(".mobiles");
  cards.forEach(card => {
    card.addEventListener("click", function () {
      const id = parseInt(this.getAttribute("data-id"));
      buyPage(id, "mobiles");
    });
  });

  
  var bagBtn = document.getElementById("add_to_cart");
  console.log(bagBtn,"bag") 

// Click event
  bagBtn.addEventListener("click", function() {
  console.log("bag function")
  cardDisplay(); // Cart page function call

});

// Wishlist click
  const heart_icons = mobile_products.querySelectorAll(".wishlist-icon i");
  heart_icons.forEach((heartIcon, index) => {
    heartIcon.addEventListener("click", (e) => {
      e.stopPropagation();
      e.preventDefault();

      let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
      const product = mobiles[index];

      // Check if product already exists
      const exists = wishlist.some(item => item.name === product.name);

      if (exists) {
        alert("Already in wishlist");
      } else {
        wishlist.push(product);
        localStorage.setItem("wishlist", JSON.stringify(wishlist));
        heartIcon.style.color = "red";
        alert(`${product.name} added to wishlist ❤️`);
      }
    });
  });
  container.appendChild(footer())
}

var electronic_section = document.querySelector(".electronic");
electronic_section.addEventListener("click", electronic_collections);

function electronic_collections(){
  var container = document.querySelector(".root");
  container.innerHTML = "";

  // Navbar
  container.appendChild(navbar());
  console.log(navbar())
  // Collection Navbar
  container.appendChild(collectionNavbar());
  const menuIcon = document.querySelector('.menu-icon');
console.log(menuIcon)
const productUl = document.querySelector('.product_ul');

menuIcon.addEventListener('click', (e) => {
  e.preventDefault();
  console.log("menu")
  productUl.classList.toggle('show');
});

  // Title
  var electronic_title = document.createElement("div");
  electronic_title.className = "product_title";
  electronic_title.innerHTML = `
    <a href="#" id="back_btn"><i class="fa-solid fa-angle-left"></i> Back</a>
    <h1 class="mobile-head">Electronics</h1>
  `;
  container.appendChild(electronic_title);

  // Products Container
  var electronic_products = document.createElement("div");
  electronic_products.className = "products_section";

  electronics.forEach((res, index) => {
    electronic_products.innerHTML += `
      <div class="card trending_cards electronic" data-id="${index}">
        <div class="card-body">

          <!-- Heart icon -->
         <div class="wishlist-icon">
          <i class='bx bxs-heart'></i>
         </div>

          <img src="${res.image}" alt="">
          <h5 class="best-product-title">${res.name}</h5>
          <p class="card-text description">${res.description}</p>
          <div class="price-box">
            <h6>₹${res.price}</h6>
            <span class="discount">(${res.discount}% off)</span>
          </div>
          <div class="rating">
            <span>${res.rating} <i class='bx bxs-star rating-star'></i></span>
          </div>
        </div>
      </div>
    `;
  });

  var back_btn = document.getElementById("back_btn")
  back_btn.addEventListener('click', (e)=>{
     e.preventDefault;
     container.innerHTML = ""
     homePage()
  })

  container.appendChild(electronic_products);

  var cards = electronic_products.querySelectorAll(".electronic");
  cards.forEach(card => {
    card.addEventListener("click", function () {
      const id = parseInt(this.getAttribute("data-id"));
      buyPage(id, "electronic");
    });
  });

  
  var bagBtn = document.getElementById("add_to_cart");
  console.log(bagBtn,"bag") 

// Click event
  bagBtn.addEventListener("click", function() {
  console.log("bag function")
  cardDisplay(); // Cart page function call

});

// Wishlist click
  const heart_icons = electronic_products.querySelectorAll(".wishlist-icon i");
  heart_icons.forEach((heartIcon, index) => {
    heartIcon.addEventListener("click", (e) => {
      e.stopPropagation();
      e.preventDefault();

      let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
      const product = electronics[index];

      // Check if product already exists
      const exists = wishlist.some(item => item.name === product.name);

      if (exists) {
        alert("Already in wishlist");
      } else {
        wishlist.push(product);
        localStorage.setItem("wishlist", JSON.stringify(wishlist));
        heartIcon.style.color = "red";
        alert(`${product.name} added to wishlist ❤️`);
      }
    });
  });
  container.appendChild(footer())
}

// Home section

var home = document.querySelector(".home")
home.addEventListener('click',home_collections)

function home_collections(){
  var container = document.querySelector(".root");
  container.innerHTML = "";

  // Navbar
  container.appendChild(navbar());
  console.log(navbar())
  // Collection Navbar
  container.appendChild(collectionNavbar());
  const menuIcon = document.querySelector('.menu-icon');
  console.log(menuIcon)
  const productUl = document.querySelector('.product_ul');

  menuIcon.addEventListener('click', (e) => {
    e.preventDefault();
    console.log("menu")
    productUl.classList.toggle('show');
  });


  // Title
  var home_title = document.createElement("div");
  home_title.className = "product_title";
  home_title.innerHTML = `
    <a href="#" id="back_btn"><i class="fa-solid fa-angle-left"></i> Back</a>
    <h1 class="mobile-head">Home</h1>
  `;
  container.appendChild(home_title);

  // Products Container
  var home_products = document.createElement("div");
  home_products.className = "products_section";

  homes.forEach((res, index) => {
    home_products.innerHTML += `
      <div class="card trending_cards home" data-id="${index}">
        <div class="card-body">

          <!-- Heart icon -->
         <div class="wishlist-icon">
          <i class='bx bxs-heart'></i>
         </div>

          <img src="${res.image}" alt="">
          <h5 class="best-product-title">${res.name}</h5>
          <p class="card-text description">${res.description}</p>
          <div class="price-box">
            <h6>₹${res.price}</h6>
            <span class="discount">(${res.discount}% off)</span>
          </div>
          <div class="rating">
            <span>${res.rating} <i class='bx bxs-star rating-star'></i></span>
          </div>
        </div>
      </div>
    `;
  });

  var back_btn = document.getElementById("back_btn")
  back_btn.addEventListener('click', (e)=>{
     e.preventDefault;
     container.innerHTML = ""
     homePage()
  })

  container.appendChild(home_products);

  var cards = home_products.querySelectorAll(".home");
  cards.forEach(card => {
    card.addEventListener("click", function () {
      const id = parseInt(this.getAttribute("data-id"));
      buyPage(id, "home");
    });
  });

  var bagBtn = document.getElementById("add_to_cart");
  console.log(bagBtn,"bag") 

// Click event
  bagBtn.addEventListener("click", function() {
  console.log("bag function")
  cardDisplay(); // Cart page function call
});

// Wishlist click
  const heart_icons = home_products.querySelectorAll(".wishlist-icon i");
  heart_icons.forEach((heartIcon, index) => {
    heartIcon.addEventListener("click", (e) => {
      e.stopPropagation();
      e.preventDefault();

      let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
      const product = homes[index];

      // Check if product already exists
      const exists = wishlist.some(item => item.name === product.name);

      if (exists) {
        alert("Already in wishlist");
      } else {
        wishlist.push(product);
        localStorage.setItem("wishlist", JSON.stringify(wishlist));
        heartIcon.style.color = "red";
        alert(`${product.name} added to wishlist ❤️`);
      }
    });
  });
  container.appendChild(footer())
}


// Offer Sale
var offer_sale = document.querySelector(".offer-sale")
offer_sale.addEventListener('click',offer_collections)


function offer_collections(){
  console.log("offer sale")
   var container = document.querySelector(".root");
  container.innerHTML = ``;

  // Navbar
  container.appendChild(navbar());
  console.log(navbar())
  // Collection Navbar
  container.appendChild(collectionNavbar());

  const menuIcon = document.querySelector('.menu-icon');
  console.log(menuIcon)
  const productUl = document.querySelector('.product_ul');

  menuIcon.addEventListener('click', (e) => {
    e.preventDefault();
    console.log("menu")
    productUl.classList.toggle('show');
  });

  // Title
  var offer_title = document.createElement("div");
  offer_title.className = "product_title";
  offer_title.innerHTML = `
    <a href="#" id="back_btn"><i class="fa-solid fa-angle-left"></i> Back</a>
    <h1 class="mobile-head">Top Deals</h1>
  `;
  container.appendChild(offer_title);

  // Products Container
  var offer_products = document.createElement("div");
  offer_products.className = "products_section";

  offer.forEach((res, index) => {
    offer_products.innerHTML += `
      <div class="card trending_cards offer" data-id="${index}">
        <div class="card-body">

          <!-- Heart icon -->
         <div class="wishlist-icon">
          <i class='bx bxs-heart'></i>
         </div>

          <img src="${res.image}" alt="">
          <h5 class="best-product-title">${res.name}</h5>
          <p class="card-text description">${res.description}</p>
          <div class="price-box">
            <h6>₹${res.price}</h6>
            <span class="discount">(${res.discount}% off)</span>
          </div>
          <div class="rating">
            <span>${res.rating} <i class='bx bxs-star rating-star'></i></span>
          </div>
        </div>
      </div>
    `;
  });

  var back_btn = document.getElementById("back_btn")
  back_btn.addEventListener('click', (e)=>{
     e.preventDefault;
     container.innerHTML = ``
     homePage()
  })

  container.appendChild(offer_products);

  var cards = offer_products.querySelectorAll(".offer");
  cards.forEach(card => {
    card.addEventListener("click", function () {
      const id = parseInt(this.getAttribute("data-id"));
      buyPage(id, "offer");
    });
  });

  var bagBtn = document.getElementById("add_to_cart");
  console.log(bagBtn,"bag") 

// Click event
  bagBtn.addEventListener("click", function() {
  console.log("bag function")
  cardDisplay(); // Cart page function call

});
  
// Wishlist click
  const heart_icons = offer_products.querySelectorAll(".wishlist-icon i");
  heart_icons.forEach((heartIcon, index) => {
    heartIcon.addEventListener("click", (e) => {
      e.stopPropagation();
      e.preventDefault();

      let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
      const product = offer[index];

      // Check if product already exists
      const exists = wishlist.some(item => item.name === product.name);

      if (exists) {
        alert("Already in wishlist");
      } else {
        wishlist.push(product);
        localStorage.setItem("wishlist", JSON.stringify(wishlist));
        heartIcon.style.color = "red";
        alert(`${product.name} added to wishlist ❤️`);
      }
    });
  });
  container.appendChild(footer())
}



function buyPage(id, section) {
  console.log("BuyPage ID:", id, "Section:", section);
  var container = document.querySelector(".root");
  container.innerHTML = "";

  container.appendChild(navbar());
  container.appendChild(collectionNavbar());


  var data;
  if (section === "mobiles") data = mobiles;
  else if (section === "electronic") data = electronics
  else if (section === "home") data = homes
  else if (section === "offer") data = offer

  var item = data[id];
  if (!item) {
    alert("Item not found for this section!");
    return;
  }

  container.innerHTML += `
    <div>
      <a href="#" class="back-icon buy-page-back" id="back_btn"><i class="fa-solid fa-angle-left"></i> Back</a>
    </div>
    <div class="buy-container">
      <div class="product-content-section">
        <div class="multiple-images">
          <div class="click-image"><img src="${item.image}" alt="" class="small_img"></div>
          <div class="click-image"><img src="${item.small1}" alt="" class="small_img"></div>
          <div class="click-image"><img src="${item.small2}" alt="" class="small_img"></div>
          <div class="click-image"><img src="${item.small3}" alt="" class="small_img"></div>
        </div>
        <div class="image-box">
          <div class="product-image">
            <img src="${item.image}" alt="" id="main_img">
          </div>
        </div>
        <div class="content">
          <h3>${item.name}</h3>
          <h1>₹${item.price} <span>${item.discount}% off</span></h1>
          <h4>Available offers</h4>
          <p><i class='bx bxs-check-square'></i>${item.offer1}</p>
          <p><i class='bx bxs-check-square'></i>${item.offer2}</p>
          <p><i class='bx bxs-check-square'></i>${item.offer3}</p>
          <div class="button-sections">
            <button id="add_button"><i class='bx bxs-cart-add'></i> ADD TO CART</button>
            <button id="buy_button"><i class="fas fa-bolt"></i> BUY NOW</button>
          </div>
        </div>
      </div>
    </div>
  `;

  const menuIcon = document.querySelector('.menu-icon');
  console.log(menuIcon)
  const productUl = document.querySelector('.product_ul');

  menuIcon.addEventListener('click', (e) => {
    e.preventDefault();
    console.log("menu")
    productUl.classList.toggle('show');
  });


   var buy_button = document.getElementById("buy_button");
 console.log("buy", buy_button); 

 buy_button.addEventListener('click', buyOrder)

 var place_order_btn = document.querySelector(".place_order_btn")
place_order_btn.addEventListener('click', buyOrder)


  function buyOrder(){
     var container = document.querySelector(".root")
     container.innerHTML = ``

     
     container.append(navbar())

      var box1 = document.createElement("div");
      box1.className = "box1";
      box1.innerHTML += `
      
      <div class="box">
    <div class="phone-title">
      <h3>Login or signup</h3>
    </div>

    <div class="phone-advantage-container">
      <!-- Step 1: Enter phone -->
      <div class="phone-verify-section">
        <div id="phone-section">
          <input type="tel" id="phone" placeholder="Enter Mobile number" class="number-input">
          <p>By continuing, you agree to Flipkart's <span>Terms of Use</span> and <span>Privacy Policy.</span></p>
          <a href="#" id="continue-btn">CONTINUE</a>
        </div>

        <!-- Step 2: Enter OTP -->
        <div id="otp-section">
          <div class="otp-container">
            <input type="text" maxlength="1" class="otp-input" id="otp1">
            <input type="text" maxlength="1" class="otp-input" id="otp2">
            <input type="text" maxlength="1" class="otp-input" id="otp3">
            <input type="text" maxlength="1" class="otp-input" id="otp4">
          </div>
          <a href="#" id="verify-btn">Verify</a>
        </div>
      </div>

      <div class="advantages-container">
        <h6>Advatages of our secure login</h6>
        <span><i class='bx bxs-truck'></i>Easily Track Orders, Hassle free Returns</span> <br>
        <span><i class='bx bxs-bell'></i>Get Relevant Alerts and Recommendation</span> <br>
        <span><i class='bx bxs-star'></i>Wishlist, Reviews, Ratings and more.</span>
      </div>
    </div>
  </div>
      `

    container.append(box1)
     
var continue_btn = document.getElementById("continue-btn")
continue_btn.addEventListener('click',sendOTP)

let generatedOTP = ""; 

function sendOTP() {
  var phone = document.getElementById("phone").value;
  var otp_section = document.getElementById("otp-section");

  // Check if phone number has exactly 10 digits
  if (phone.length === 10 && !isNaN(phone)) {
    generatedOTP = Math.floor(Math.random() * 9000) + 1000;
    alert("Your otp is " + generatedOTP);
    console.log(generatedOTP);

    var inputs = document.querySelectorAll(".otp-input");
    console.log(inputs);

    inputs.forEach(function (input) {
      input.addEventListener("input", function (e) {
        console.log("Input changed:", e.target.value);
        var target = e.target;
        var val = e.target.value;
        if (isNaN(val)) {
          target.value = "";
          return;
        }
        if (val != "") {
          var next_input = target.nextElementSibling;
          if (next_input) {
            next_input.focus();
          }
        }

        input.addEventListener("keyup", function (e) {
          var target = e.target;
          var key = e.key.toLowerCase();

          if (key === "backspace" || key === "delete") {
            target.value = "";
            var pre_input = target.previousElementSibling;
            if (pre_input) {
              pre_input.focus();
            }
            return;
          }
        });
      });
    });

    otp_section.style = "display:block";
  } else {
    alert("Invalid Phone Number! Enter Correct Number");
    otp_section.style = "display:none"; // hide OTP section if invalid
  }
}

var verify_btn = document.getElementById("verify-btn")
verify_btn.addEventListener('click',verifyOTP)

function verifyOTP() {
  var input1 = document.getElementById("otp1").value;
  var input2 = document.getElementById("otp2").value;
  var input3 = document.getElementById("otp3").value;
  var input4 = document.getElementById("otp4").value;

  var otp_check = input1 + input2 + input3 + input4;

  if (otp_check === generatedOTP.toString()) {

    alert("✅ OTP verified successfully!");
    var otp_section = document.getElementById("otp-section");
    otp_section.style = "display:none";
    // generatedOTP = ""

     box1.innerHTML += `
    
  <form id="addressForm" novalidate>
    <div class="form-row">
      <div class="form-group">
        <label>Name</label>
        <input type="text" id="name" class="form-input" required>
        <span class="error" id="nameError"></span>
      </div>

      <div class="form-group">
        <label>10-digit mobile number</label>
        <input type="text" id="mobile" maxlength="10" class="form-input" required>
        <span class="error" id="mobileError"></span>
      </div>
    </div>

    <div class="form-row">
      <div class="form-group">
        <label>Pincode</label>
        <input type="text" id="pincode" maxlength="6"class="form-input"  required>
        <span class="error" id="pincodeError"></span>
      </div>

      <div class="form-group">
        <label>Alternate Phone <span class="optional">(Optional)</span></label>
        <input type="text" id="altPhone" class="form-input" maxlength="10">
      </div>
    </div>

    <div class="form-group">
      <label>Address (Area and Street)</label>
      <input type="text" id="address" class="form-input" required >
      <span class="error" id="addressError"></span>
    </div>

    <div class="form-row">
      <div class="form-group">
        <label>City/District/Town</label>
        <input type="text" id="city" required class="form-input">
        <span class="error" id="cityError"></span>
      </div>

      <div class="form-group">
        <label>State</label>
        <select id="state" required>
          <option value="">--Select State--</option>
          <option>Tamil Nadu</option>
          <option>Kerala</option>
          <option>Karnataka</option>
          <option>Andhra Pradesh</option>
          <option>Maharashtra</option>
        </select>
        <span class="error" id="stateError"></span>
      </div>
    </div>

    <div class="address-type">
      <label><input type="radio" name="type" value="home" required> Home (All day delivery)</label>
      <label><input type="radio" name="type" value="work"> Work (Delivery between 10 AM - 5 PM)</label>
      <span class="error" id="typeError"></span>
    </div>

    <div class="buttons">
      <a href="#" type="submit" class="btn-save">DELIVER HERE</button>
      <a href="#" type="button" class="btn-cancel" onclick="resetForm()">CANCEL</button>
    </div>
  </form>
  `
   const form = document.getElementById("addressForm");

    form.addEventListener("submit", function(e) {
      e.preventDefault();
      let valid = true;

      // Clear old errors
      document.querySelectorAll(".error").forEach(el => el.textContent = "");

      const name = document.getElementById("name").value.trim();
      const mobile = document.getElementById("mobile").value.trim();
      const pincode = document.getElementById("pincode").value.trim();
      const address = document.getElementById("address").value.trim();
      const city = document.getElementById("city").value.trim();
      const state = document.getElementById("state").value;
      const type = document.querySelector('input[name="type"]:checked');

      if (name === "") {
        document.getElementById("nameError").textContent = "Please enter your name";
        valid = false;
      }

      if (!/^[0-9]{10}$/.test(mobile)) {
        document.getElementById("mobileError").textContent = "Enter valid 10-digit number";
        valid = false;
      }

      if (!/^[0-9]{6}$/.test(pincode)) {
        document.getElementById("pincodeError").textContent = "Enter valid 6-digit pincode";
        valid = false;
      }


      if (address === "") {
        document.getElementById("addressError").textContent = "Please enter full address";
        valid = false;
      }

      if (city === "") {
        document.getElementById("cityError").textContent = "Please enter city or town";
        valid = false;
      }

      if (state === "") {
        document.getElementById("stateError").textContent = "Please select your state";
        valid = false;
      }

      if (!type) {
        document.getElementById("typeError").textContent = "Please select address type";
        valid = false;
      }

      if (valid) {
        alert("✅ Address Saved Successfully!");
        form.reset();
      }
    });

    var btn_cancel = document.querySelector(".btn-cancel")
    btn_cancel.addEventListener('click', resetForm)

    function resetForm() {
      document.getElementById("addressForm").reset();
      document.querySelectorAll(".error").forEach(el => el.textContent = "");
    }

    var btn_save = document.querySelector(".btn-save")
    btn_save.addEventListener('click', delivery)

    function delivery(){
      var container = document.querySelector(".root")
      container.innerHTML = ``
      
     container.append(navbar())

     container.innerHTML += `
      <div class="order-success">
         <span class="check-circle"><i class='bx bxs-check-circle'></i></span>
         <h1>Order Successful</h1>
         <p>Thank you for your order! Your order will be prepared and shipped by courier within 1-2 days.</p>
         <a href="#" class="order-continue">Continue Shopping</a>
      </div>
     ` 
    //  container.style = "background-color:rgba(0,0,0,0.4); width:100%; height: 83vh;display: flex;"

     document.querySelector(".order-continue").addEventListener("click", () => {
     document.querySelector(".root").innerHTML = "";
    //  container.style = ""
      homePage();
     });
 }

  } else {
    alert("❌ Incorrect OTP! Try again.");
  } 
  
}
 }


  // Back button
  document.getElementById("back_btn").addEventListener("click", (e) => {
    e.preventDefault();
    mobile_collections();
  });

  // Small image click → main image change
  const main_img = document.getElementById("main_img");
  document.querySelectorAll(".small_img").forEach(img => {
    img.addEventListener("click", () => {
      main_img.src = img.src;
    });
  });

  // Add to cart
  document.getElementById("add_button").addEventListener("click", () => {
    const cartItem = {
      id: id,
      section: section,
      image: item.image,
      name: item.name,
      price: item.price,
      discount: item.discount,
      quantity: 1
    };
    addToCart(cartItem);
  });


  
  var bagBtn = document.getElementById("add_to_cart");
  console.log(bagBtn,"bag") 

// Click event
  bagBtn.addEventListener("click", function() {
  console.log("bag function")
  cardDisplay(); // Cart page function call
});
}



function cardDisplay() {
  var container = document.querySelector(".root");
  container.innerHTML = ``;

  container.appendChild(navbar());
  container.appendChild(collectionNavbar());

  cart = JSON.parse(localStorage.getItem("cart")) 

  if (cart.length === 0) {
    container.innerHTML += `
      <div class="empty-cart">
        <h3>Your Cart Is Empty</h3>
        <p>Add some products to your cart!</p>
        <a id="continue-shopping">Continue Shopping</a>
      </div>
    `;
    
   var continue_shopping =  document.getElementById("continue-shopping")
   continue_shopping.addEventListener("click", (event) => {
      event.preventDefault();
      returnFunction();
  });
    return;
  }

  // Start table
  container.innerHTML += `
    <div class="bill-table-container">
      <div class="product-details-table">
        <table id="cart-table">
          <tr>
            <th>Product Image</th>
            <th>Product name</th>
            <th>Product Price</th>
            <th>Quantity</th>
            <th>Total</th>
            <th>Remove</th>
          </tr>
        </table>
      </div>

      <div class="bill-card">
        <div class="cart-summary">
          <h4 class="summary-title">Price Details</h4>
          <div class="summary-item">
              <span>Subtotal</span>
              <span id="subtotal">₹0</span>
          </div>
          <div class="summary-item">
              <span>Shipping fee</span>
              <span id="shipping">9.99</span>
          </div>
          <div class="summary-total">
              <span>Total Amount</span> 
              <span id="grand-total">0</span>
          </div>
          <div class="order_section">
          <a href="#" class="place_order_btn">Place Order</a>
          <a id="continue-shopping">Continue Shopping</a>
          </div>
        </div>
      </div>
    </div>
  `;



  
  // Insert products inside table
  let table = document.getElementById("cart-table");

  cart.forEach((item, index) => {
    let row = document.createElement("tr");
    row.innerHTML = `
      <td><img src="${item.image}" alt="" width="50"></td>
      <td>${item.name}</td>
      <td class="price">${item.price}</td>
      <td><input type="number" value="${item.quantity}" min="1" class="quantity-input" data-index="${index}"></td>
      <td class="item-total">${item.price * item.quantity}</td>
      <td><a class="remove-button"><i class='bx bx-x'></i></a></td>
    `;
    table.appendChild(row);

  });

var remove_button = document.querySelectorAll(".remove-button");
console.log(remove_button);

remove_button.forEach(btn => {
  btn.addEventListener("click", (e) => {
    let index = Number(e.target.getAttribute("data-index")); // convert to number
    removeFromCart(index);
  });
});

function removeFromCart(index) {
  cart.splice(index, 1); 
  localStorage.setItem("cart", JSON.stringify(cart)); 
  cardDisplay(); 
}


  // Add event listeners
  document.querySelectorAll(".quantity-input").forEach(input => {
    input.addEventListener("change", updateQuantity);
  });
  calculateTotal();

  document.getElementById("continue-shopping")
    .addEventListener("click", (event) => {
      event.preventDefault();
      returnFunction();
    });
}
function updateQuantity(e) {
  let index = e.target.getAttribute("data-index");
  let qty = parseInt(e.target.value);

  if (qty < 1) qty = 1;
  cart[index].quantity = qty;
  localStorage.setItem("cart", JSON.stringify(cart));

  calculateTotal();
}

  function returnFunction() {
    console.log("Returning to product page...");
    var container = document.querySelector(".root");
    container.innerHTML = "";

    homePage();
}



//  Login Section
var profile = document.getElementById("profile");
profile.addEventListener('click', () => {
  // document.body.style.backgroundColor = "rgba(0, 0, 0, 0.5)";
  profile_section();
});

function profile_section() {
  const container = document.querySelector(".root");
  container.innerHTML = "";
  container.appendChild(navbar());

  container.innerHTML += `
  <div id="login-container">
    <!-- Left side -->
    <div class="left-panel" id="leftPanel">
      <div class="content1" id="leftContent">
        <h1>Welcome to Fashion Mart</h1>
        <p>Your style, your identity. Discover latest fashions and trends.</p>
        <a href="#" id="btnToRegister" class="btns-section">Sign Up</a>
      </div>
    </div>

    <!-- Right side -->
    <div class="right-panel" id="rightPanel">
      <div class="form-box" id="formBox">
        <!-- Login form -->
        <form id="loginForm">
          <a href="#" class="profile-back"><i class='bx bx-x'></i></a>
          <h2>Sign In</h2>
          <input type="email" id="login-email" placeholder="Email" required>
          <input type="password" id="login-password" placeholder="Password" required>
          <a type="button" class="login-btn">Login</a>
          <div class="switch-link">
            Don't have an account? <a href="#" id="toRegister">Sign Up</a>
          </div>
        </form>

        <!-- Register form -->
        <form id="registerForm" style="display: none;">
          <a href="#" class="profile-back"><i class='bx bx-x'></i></a>
          <h2>Create Account</h2>
          <input type="text" class="register-name" placeholder="Name" required>
          <input type="email" class="register-email" placeholder="Email" required>
          <input type="password" class="register-password" placeholder="Password" required>
          <input type="password" class="register-confirm-password" placeholder="Confirm Password" required>
          <a type="button" class="register-btn" >Register</a>
          <div class="switch-link">
            Already have an account? <a href="#" id="toLogin">Sign In</a>
          </div>
        </form>
      </div>
    </div>
  </div>
  `;

  // Close overlay
  const profile_backs = container.querySelectorAll(".profile-back");
  profile_backs.forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      document.body.style.backgroundColor = "#fff";
      container.innerHTML = "";
      homePage();
    });
  });

  // Switch forms
  const login_form = document.getElementById("loginForm");
  const register_form = document.getElementById("registerForm");
  console.log(register_form)
  const register = document.getElementById("toRegister");
  const login = document.getElementById("toLogin");

  function showLogin() {
    register_form.style.display = "none";
    login_form.style.display = "block";
    document.getElementById("leftContent").innerHTML = `
      <h1>Welcome to Fashion Mart</h1>
      <p>Your style, your identity. Discover latest fashions and trends.</p>
      <a href="#" id="btnToRegister" class="btns-section">Sign Up</a>
    `;
    document.getElementById("btnToRegister").addEventListener("click", showRegister);
  }

  function showRegister() {
    login_form.style.display = "none";
    register_form.style.display = "block";
    document.getElementById("leftContent").innerHTML = `
      <h1>Join Fashion Mart</h1>
      <p>Sign up now & get special offers.</p>
      <a href="#" id="btnToLoginLeft" class="btns-section">Sign In</a>
    `;
    document.getElementById("btnToLoginLeft").addEventListener("click", showLogin);
  }

  register.addEventListener("click", (e) => {
     e.preventDefault(); 
     showRegister(); 
  });

  login.addEventListener("click", (e) => {
     e.preventDefault();
     showLogin(); 
  });

  document.getElementById("btnToRegister").addEventListener("click", (e) => { 
    e.preventDefault(); 
    showRegister(); 
  });

  // Registration
  const register_btn = register_form.querySelector(".register-btn");
  register_btn.addEventListener("click", (e) => {
    e.preventDefault();
    const name = register_form.querySelector(".register-name").value.trim();
    const email = register_form.querySelector(".register-email").value.trim();
    const password = register_form.querySelector(".register-password").value.trim();
    const confirmPassword = register_form.querySelector(".register-confirm-password").value.trim();

    if (!name || !email || !password || !confirmPassword) {
      alert("Please fill all fields!");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    const user_data = {
        name, 
        email, 
        password
    }

    localStorage.setItem("user", JSON.stringify(user_data));
    console.log(user_data)
    alert("Registration successful! Please login.");
    showLogin();
  });

  // Login
  const login_btn = login_form.querySelector(".login-btn");
  login_btn.addEventListener("click", (e) => {
    e.preventDefault();
    const login_email = login_form.querySelector("#login-email").value.trim();
    const login_password = login_form.querySelector("#login-password").value.trim();
    const store_user_data = JSON.parse(localStorage.getItem("user"));

    if (!store_user_data) {
      alert("No user found! Please register first.");
      return;
    }

    if (login_email === store_user_data.email && login_password === store_user_data.password) {
      alert(`Login Successful! Welcome ${store_user_data.name}`);
      container.innerHTML = ``
      homePage();
    } 
    else {
      alert("Invalid email or password!");
    }
  });
}




document.addEventListener("click", (e) => {
  if (e.target.classList.contains("men")) {
    menCollection();
  }
  else if(e.target.classList.contains("women")){
    women_collections()
  }
  else if (e.target.classList.contains("mobile")) {
    mobile_collections();
  }
  else if(e.target.classList.contains("electronic")){
    electronic_collections()
  }
  else if(e.target.classList.contains("home")){
    home_collections()
  }
  else if(e.target.classList.contains("offer-sale")){
    offer_collections()
  }
   else if (e.target.classList.contains('profile') || e.target.id === "profile") { 
    profile_section();
  }

});

