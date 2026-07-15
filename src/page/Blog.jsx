import blog1 from '../../public/blog-1.jpg.webp';
import blog2 from '../../public/blog-2.jpg.webp';
import blog3 from '../../public/blog-3.jpg';
import blog4 from '../../public/blog-4.jpg.webp';
import blog5 from '../../public/blog-5.jpg.webp';
import blog6 from '../../public/blog-6.jpg.webp';
import blog7 from '../../public/blog-7.jpg.webp';
import blog8 from '../../public/blog-8.jpg.webp';
import blog9 from '../../public/blog-9.jpg.webp';


export default function Blog() {
  return (
    <>
      <div className="blog-bg bg-text mt-2 we">
        <h1>Our Blog</h1>
      </div>
      {/*Blog section start*/}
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
          {/*card 4*/}
          <div className="col-lg-4">
            <div className="blog-card">
              <img src={blog4} alt="Coffee Cups" className="img-fluid rounded" />
              <div className="blog-content">
                <div className="blog-date">16 February 2020</div>
                <div className="blog-title">Aiming For Higher The Mastopexy</div>
                <a href="#" className="read-more">Read More</a>
              </div>
            </div>
          </div>
          {/*card 5*/}
          <div className="col-lg-4">
            <div className="blog-card">
              <img src={blog5} alt="Coffee Cups" className="img-fluid rounded" />
              <div className="blog-content">
                <div className="blog-date"> 21 February 2020</div>
                <div className="blog-title">Wedding Rings A Gift</div>
                <a href="#" className="read-more">Read More</a>
              </div>
            </div>
          </div>
          {/*card 6*/}
          <div className="col-lg-4">
            <div className="blog-card">
              <img src={blog6} alt="Coffee Cups" className="img-fluid rounded" />
              <div className="blog-content">
                <div className="blog-date">28 February 2020</div>
                <div className="blog-title">The Different Methods</div>
                <a href="#" className="read-more">Read More</a>
              </div>
            </div>
          </div>
          {/*card 7*/}
          <div className="col-lg-4">
            <div className="blog-card">
              <img src={blog7} alt="Coffee Cups" className="img-fluid rounded" />
              <div className="blog-content">
                <div className="blog-date">16 February 2020</div>
                <div className="blog-title">Hoop Earrings A Style History</div>
                <a href="#" className="read-more">Read More</a>
              </div>
            </div>
          </div>
          {/*card 8*/}
          <div className="col-lg-4">
            <div className="blog-card">
              <img src={blog8} alt="Coffee Cups" className="img-fluid rounded" />
              <div className="blog-content">
                <div className="blog-date">21 February 2020</div>
                <div className="blog-title">Lasik Eye Surgery Are You Ready</div>
                <a href="#" className="read-more">Read More</a>
              </div>
            </div>
          </div>
          {/*card 9*/}
          <div className="col-lg-4">
            <div className="blog-card">
              <img src={blog9} alt="Coffee Cups" className="img-fluid rounded" />
              <div className="blog-content">
                <div className="blog-date">28 February 2020</div>
                <div className="blog-title">Lasik Eye Surgery Are You Ready</div>
                <a href="#" className="read-more">Read More</a>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/*Blog section end*/}
    </>
  )
}
