function footer(){
    var footer = document.createElement("footer")
    footer.innerHTML = `
      <footer>

  <div class="footer-nav">
     <h5>CONTACT</h5>
     <ul>
      <li><i class='bx bxs-circle'></i><a href="#">About Us</a></li>
      <li><i class='bx bxs-circle'></i><a href="#">Contact Us</a></li>
      <li><i class='bx bxs-circle'></i><a href="#">Careers</a></li>
      <li><i class='bx bxs-circle'></i><a href="#">Fashion Stories</a></li>
      <li><i class='bx bxs-circle'></i><a href="#">Press</a></li>
      <li><i class='bx bxs-circle'></i><a href="#">Corporate Information</a></li>
     </ul>
  </div>

  <div class="help-section">
    <h5>HELP</h5>
     <ul>
      <li><i class='bx bxs-circle'></i><a href="#">Payments</a></li>
      <li><i class='bx bxs-circle'></i><a href="#">Shoppping</a></li>
      <li><i class='bx bxs-circle'></i><a href="#">Cancellation & Returns</a></li>
      <li><i class='bx bxs-circle'></i><a href="#">FAQ</a></li>
     </ul>
  </div>

  <div class="address">
    <h5>Registered Office Address :</h5>
    <p>Fashion Internet Private Limited, <br> 123 Market Street,<br>
      Downtown Business Park,<br>
      New Delhi - 110001, India </p>

    <p>Email: support@easyshopper.com</p>
    <p>Phone: +91 98765 43210</p>
  </div>

  <div class="social">
    <h5>Social :</h5>
    <div class="icons">
      <a href="#"><i class='bx bxl-facebook'></i></a>
      <a href="#"><i class='bx bxl-twitter'></i></a>
      <a href="#"><i class='bx bxl-instagram' ></i></a>
      <a href="#"><i class='bx bxl-youtube' ></i></a>
    </div>
  </div>

</footer>
    `
    return footer
}
export {footer}