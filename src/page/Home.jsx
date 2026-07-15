import slide1 from '../../public/hero-1.jpg.webp';
import banner1 from '../../public/banner-1.jpg.webp';
import banner2 from '../../public/banner-2.jpg.webp';
import banner3 from '../../public/banner-3.jpg.webp';
import product1 from '../../public/product-1.jpg.webp';
import product2 from '../../public/product-2.jpg.webp';
import product3 from '../../public/product-3.jpg.webp';
import product4 from '../../public/product-4.jpg';
import product5 from '../../public/product-5.jpg';
import product6 from '../../public/product-6.jpg';
import blog1 from '../../public/blog-1.jpg.webp';
import blog2 from '../../public/blog-2.jpg.webp';
import blog3 from '../../public/blog-3.jpg';
export default function Home({img}) {
  return (
    <>
      <div id="carouselExampleSlidesOnly" className="carousel slide we" data-bs-ride="carousel">
        <div className="carousel-inner ">
          <div className="carousel-item active">
            <img src={slide1} className="d-block w-100" alt="..." />
            <div className="text-start position-absolute fs-5 ps-5 d-none d-md-block">
              <p>Summer Collection</p>
              <h2>Fall- Winter <br />Collection 2026</h2>
              <h4>A specialist label creating luxury essentials. Ethically
                crafted
                <br /> with an unwavering commitment to exceptional quality.
              </h4>
              <div><a href="#">Shop Now</a></div>
            </div>
          </div>
        </div>
      </div>
      <div className="hero-section d-flex align-items-center justify-content-center we">
        <div className="container">
          <div className="row align-items-center mb-3">
            <div className="col-md-6 text-center text-md-start">
              <h1 className="display-3 fw-bold mb-3">Clothing<br />Collections 2026</h1>
              <a href="#" className="btn btn-outline-dark shop-now-btn">SHOP NOW</a>
            </div>
            <div className="col-md-6 text-center">
              <img src={banner1} alt="Fashion Model" className="img-fluid hero-image" />
            </div>
          </div>
          <div className="row align-items-center">
            <div className="col-md-6 text-center">
              <img src={banner2} alt="Fashion Model" className="img-fluid hero-image" />
            </div>
            <div className="col-md-6 text-center text-md-start">
              <h1 className="display-3 fw-bold mb-3">Accessories</h1>
              <a href="#" className="btn btn-outline-dark shop-now-btn">SHOP NOW</a>
            </div>
          </div>
          <div className="row align-items-center mb-3">
            <div className="col-md-6 text-center text-md-start">
              <h1 className="display-3 fw-bold mb-3">Shoes Spring<br />2026</h1>
              <a href="#" className="btn btn-outline-dark shop-now-btn">SHOP NOW</a>
            </div>
            <div className="col-md-6 text-center">
              <img src={banner3} alt="Fashion Model" className="img-fluid hero-image" />
            </div>
          </div>
        </div>
      </div>
      <div className="we">
        <p className="card-text text-center sop ">Shopping Now</p>
        <div className="card-group m-5 ">
          <div className="card lg-md-2">
            <img src={product1} className="card-img-top" alt="Piqué Shoes" />
            <div className="card-body">
              <h5 className="card-title">Piqué Shoes</h5>
              <p className="card-text">₹4,999.00</p>
              <button type="button" className="btn btn-sm btn-outline-danger add-to-cart-btn" data-id="pique-shoes" data-name="Piqué Shoes" data-price={4999} data-img="img/product-1.jpg.webp">Add to cart</button>
            </div>
          </div>
          <div className="card">
            <img src={product2} className="card-img-top" alt="Piqué Biker Jacket" />
            <div className="card-body">
              <h5 className="card-title">Piqué Biker Jacket</h5>
              <p className="card-text">₹5,499.00</p>
              <button type="button" className="btn btn-sm btn-outline-danger add-to-cart-btn" data-id="pique-jacket" data-name="Piqué Biker Jacket" data-price={5499} data-img="img/product-2.jpg.webp">Add to cart</button>
            </div>
          </div>
          <div className="card">
            <img src={product3} className="card-img-top" alt="Piqué Biker shoes" />
            <div className="card-body">
              <h5 className="card-title">Piqué Biker shoes</h5>
              <p className="card-text">₹3,299.00</p>
              <button type="button" className="btn btn-sm btn-outline-danger add-to-cart-btn" data-id="pique-shoes-2" data-name="Piqué Biker shoes" data-price={3299} data-img="img/product-3.jpg.webp">Add to cart</button>
            </div>
          </div>
        </div>
        <div className="card-group m-5 col-lg-11">
          <div className="card">
            <img src={product4} className="card-img-top" alt="Piqué Biker Jacket" />
            <div className="card-body">
              <h5 className="card-title">Piqué Biker Jacket</h5>
              <p className="card-text">₹4,499.00</p>
              <button type="button" className="btn btn-sm btn-outline-danger add-to-cart-btn" data-id="pique-jacket-2" data-name="Piqué Biker Jacket" data-price={4499} data-img="img/product-4.jpg">Add to cart</button>
            </div>
          </div>
          <div className="card">
            <img src={product5} className="card-img-top" alt="Piqué t-shirt" />
            <div className="card-body">
              <h5 className="card-title">Piqué t-shirt</h5>
              <p className="card-text">₹1,299.00</p>
              <button type="button" className="btn btn-sm btn-outline-danger add-to-cart-btn" data-id="pique-tshirt" data-name="Piqué t-shirt" data-price={1299} data-img="img/product-5.jpg">Add to cart</button>
            </div>
          </div>
          <div className="card">
            <img src={product6} className="card-img-top" alt="Piqué" />
            <div className="card-body">
              <h5 className="card-title">Piqué</h5>
              <p className="card-text">₹7,999.00</p>
              <button type="button" className="btn btn-sm btn-outline-danger add-to-cart-btn" data-id="pique-item-6" data-name="Piqué" data-price={7999} data-img="img/product-6.jpg">Add to cart</button>
            </div>
          </div>
        </div>
      </div>

      <div className="container py-5 we">
        <div className="row gy-5">
          {/* Card 1 */}
          <div className="col-lg-4">
            <div className="blog-card">
              <img src={blog1} alt="Coffee Cups" className="img-fluid rounded" />
              <div className="blog-content">
                <div className="blog-date">16 February 2020</div>
                <div className="blog-title">What Curling Irons Are</div>
                <a href="#" className="read-more">Read More</a>
              </div>
            </div>
          </div>
          {/* Card 2 */}
          <div className="col-lg-4">
            <div className="blog-card">
              <img src={blog2} alt="Coffee Cups" className="img-fluid rounded" />
              <div className="blog-content">
                <div className="blog-date">10 March 2021</div>
                <div className="blog-title">Top Hair Products in 2021</div>
                <a href="#" className="read-more">Read More</a>
              </div>
            </div>
          </div>
          {/* Card 3 */}
          <div className="col-lg-4">
            <div className="blog-card">
              <img src={blog3} alt="Coffee Cups" className="img-fluid rounded" />
              <div className="blog-content">
                <div className="blog-date">5 May 2022</div>
                <div className="blog-title">5 Trending Styles</div>
                <a href="#" className="read-more">Read More</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
