import product1 from '../../public/product-1.jpg.webp';
import product2 from '../../public/product-2.jpg.webp';
import product3 from '../../public/product-3.jpg.webp';
import product4 from '../../public/product-4.jpg';
import product5 from '../../public/product-5.jpg';
import product6 from '../../public/product-6.jpg';
export default function Shop() {
  return (
    <div className="we">
      <p className="card-text text-center sop ">Shopping Now</p>
      <div className="card-group m-5 ">
        <div className="card lg-md-2 animate__animated animate__fadeInUp">
          <img src={product1} className="card-img-top" alt="Piqué Shoes" />
          <div className="card-body">
            <h5 className="card-title">Piqué Shoes</h5>
            <p className="card-text">₹4,999.00</p>
            <button type="button" className="btn btn-sm btn-outline-danger add-to-cart-btn" data-id="pique-shoes" data-name="Piqué Shoes" data-price={4999} data-img="img/product-1.jpg.webp">Add to cart</button>
          </div>
        </div>
        <div className="card animate__animated animate__fadeInUp animate__delay-1s">
          <img src={product2} className="card-img-top" alt="Piqué Biker Jacket" />
          <div className="card-body">
            <h5 className="card-title">Piqué Biker Jacket</h5>
            <p className="card-text">₹5,499.00</p>
            <button type="button" className="btn btn-sm btn-outline-danger add-to-cart-btn" data-id="pique-jacket" data-name="Piqué Biker Jacket" data-price={5499} data-img="img/product-2.jpg.webp">Add to cart</button>
          </div>
        </div>
        <div className="card animate__animated animate__fadeInUp animate__delay-2s">
          <img src={product3} className="card-img-top" alt="Piqué Biker shoes" />
          <div className="card-body">
            <h5 className="card-title">Piqué Biker shoes</h5>
            <p className="card-text">₹3,299.00</p>
            <button type="button" className="btn btn-sm btn-outline-danger add-to-cart-btn" data-id="pique-shoes-2" data-name="Piqué Biker shoes" data-price={3299} data-img="img/product-3.jpg.webp">Add to cart</button>
          </div>
        </div>
      </div>
      <div className="card-group m-5 col-lg-11">
        <div className="card animate__animated animate__fadeInUp animate__delay-1s">
          <img src={product4} className="card-img-top" alt="Piqué Biker Jacket" />
          <div className="card-body">
            <h5 className="card-title">Piqué Biker Jacket</h5>
            <p className="card-text">₹4,499.00</p>
            <button type="button" className="btn btn-sm btn-outline-danger add-to-cart-btn" data-id="pique-jacket-2" data-name="Piqué Biker Jacket" data-price={4499} data-img="img/product-4.jpg">Add to cart</button>
          </div>
        </div>
        <div className="card animate__animated animate__fadeInUp animate__delay-2s">
          <img src={product5} className="card-img-top" alt="Piqué t-shirt" />
          <div className="card-body">
            <h5 className="card-title">Piqué t-shirt</h5>
            <p className="card-text">₹1,299.00</p>
            <button type="button" className="btn btn-sm btn-outline-danger add-to-cart-btn" data-id="pique-tshirt" data-name="Piqué t-shirt" data-price={1299} data-img="img/product-5.jpg">Add to cart</button>
          </div>
        </div>
        <div className="card animate__animated animate__fadeInUp animate__delay-3s">
          <img src={product6} className="card-img-top" alt="Piqué" />
          <div className="card-body">
            <h5 className="card-title">Piqué</h5>
            <p className="card-text">₹7,999.00</p>
            <button type="button" className="btn btn-sm btn-outline-danger add-to-cart-btn" data-id="pique-item-6" data-name="Piqué" data-price={7999} data-img="img/product-6.jpg">Add to cart</button>
          </div>
        </div>
      </div>
    </div>
  )
}
