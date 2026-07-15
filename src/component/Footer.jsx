import bit from '../../public/bitcoin.png'
import amex from '../../public/amex.png'
import paypal from '../../public/paypal.png'
import mastercard from '../../public/mastercard.png'
import visa from '../../public/visa.png'
import footerlogo from '../../public/footer-logo.png.webp'
export default function Footer() {
  return (
    <>
      {/*footer start*/}
      <div className="f1 container-fluid we">
        <footer className="footer">
          <div className="footer-container-fluid">
            {/* About Section */}
            <div className="footer-col">
              <h2 className="logo"><a href="index.html"><img src={footerlogo} alt="Footer Logo" /></a></h2>
              <div className="payment-methods">
                <img src={bit} alt="Bitcoin" />
                <img src={amex} alt="Amex" />
                <img src={paypal} alt="Paypal" />
                <img src={mastercard} alt="Mastercard" />
                <img src={visa} alt="Visa" />
              </div>
            </div>
            {/* Shopping Links */}
            <div className="footer-col">
              <h4>SHOPPING</h4>
              <ul>
                <li><a href="#">Clothing Store</a></li>
                <li><a href="#">Trending Shoes</a></li>
                <li><a href="#">Accessories</a></li>
                <li><a href="#">Sale</a></li>
              </ul>
            </div>
            {/* Help Links */}
            <div className="footer-col">
              <h4>SHOPPING</h4>
              <ul>
                <li><a href="#">Contact Us</a></li>
                <li><a href="#">Payment Methods</a></li>
                <li><a href="#">Delivery</a></li>
                <li><a href="#">Return &amp; Exchanges</a></li>
              </ul>
            </div>
          </div>
          {/* Bottom Footer */}
          <div className="footer-bottom">
            <p>Copyright © 20252020 All rights reserved | This template is made with <span className="heart">❤</span> by <a href="https://colorlib.com">Colorlib</a></p>
          </div>
        </footer>
      </div>
    </>
  )
}
