import about from '../../public/about-us.jpg.webp'
import client1 from '../../public/client-1.png.webp'
import client2 from '../../public/client-2.png.webp'
import client3 from '../../public/client-3.png.webp'
import client4 from '../../public/client-4.png.webp'
import client5 from '../../public/client-5.png.webp'
import client6 from '../../public/client-6.png.webp'
import client7 from '../../public/client-7.png.webp'
import client8 from '../../public/client-8.png.webp'
export default function About() {
  return (
    <>
      <div>
        <div className="container-fluid we">
          <div className="row mt-4 mg">
            <p className="text link-light col-12 col-lg-9">About Us</p>
            <h5 className="blog-text col-12 col-lg-4 link-light"><a href="/">Home &gt;</a> About Us</h5>
          </div>
        </div>
        <div className="text-center py-3 py-md-4 we">
          <img src={about} alt="Clothing Display" className="main-image img-fluid w-90" style={{ maxWidth: '100%', height: 'auto' }} />
        </div>
      </div>
      {/* Info Section */}
      <div className="info-section  we" style={{ width: '90%' }}>
        <div className="container-fluid">
          <div className="row bg-light g-3 g-md-0">
            {/* Column 1 */}
            <div className="col-12 col-sm-6 col-lg-4 mb-4 mb-lg-0">
              <div className="info-title">Who We Are ?</div>
              <div className="info-text">
                Contextual advertising programs sometimes have strict policies regarding certain content.
              </div>
            </div>
            {/* Column 2 */}
            <div className="col-12 col-sm-6 col-lg-4 mb-4 mb-lg-0">
              <div className="info-title">Who We Do ?</div>
              <div className="info-text">
                In this digital generation where information can be accessed instantly, our services connect fashion with
                purpose.
              </div>
            </div>
            {/* Column 3 */}
            <div className="col-12 col-sm-12 col-lg-4 mb-4 mb-lg-0">
              <div className="info-title">Why Choose Us</div>
              <div className="info-text">
                We offer curated collections, quality service, and a passion for sustainable, stylish clothing.
              </div>
            </div>
          </div>
        </div>
      </div>
      {/*client section start*/}
      <div className="container we">
        <div className="clients-section">
          <p className="subheading text-center">PARTNER</p>
          <h2 className="heading text-center mb-4 mb-md-5">Happy Clients</h2>
          <div className="clients-logos row g-3 g-md-4 justify-content-center">
            {/* Repeat logos - use placeholder or real images */}
            <div className="col-6 col-sm-4 col-md-3 text-center">
              <img src={client1} alt="Client Logo" className="img-fluid" />
            </div>
            <div className="col-6 col-sm-4 col-md-3 text-center">
              <img src={client2} alt="Client Logo" className="img-fluid" />
            </div>
            <div className="col-6 col-sm-4 col-md-3 text-center">
              <img src={client3} alt="Client Logo" className="img-fluid" />
            </div>
            <div className="col-6 col-sm-4 col-md-3 text-center">
              <img src={client4} alt="Client Logo" className="img-fluid" />
            </div>
            <div className="col-6 col-sm-4 col-md-3 text-center">
              <img src={client5} alt="Client Logo" className="img-fluid" />
            </div>
            <div className="col-6 col-sm-4 col-md-3 text-center">
              <img src={client6} alt="Client Logo" className="img-fluid" />
            </div>
            <div className="col-6 col-sm-4 col-md-3 text-center">
              <img src={client7} alt="Client Logo" className="img-fluid" />
            </div>
            <div className="col-6 col-sm-4 col-md-3 text-center">
              <img src={client8} alt="Client Logo" className="img-fluid" />
            </div>
          </div>
        </div>
      </div>
      {/*client section End*/}

    </>
  )
}
