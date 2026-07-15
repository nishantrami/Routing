export default function Contact() {
  return (
    <>
      <div className="container-fluid we">
        <div className="row mg">
          <p className="text link-light col-lg-9">Contact Us</p>
          <h5 className="blog-text col-lg-4 link-light"><a href="/">Home &gt;</a> Contact Us</h5>
        </div>
      </div>

      <div className="container we">
        <div className="row mt-5">
          {/* Left Column */}
          <div className="col-md-6">
            <p className="section-title">Information</p>
            <h1 className="contact-title">Contact Us</h1>
            <p>As you might expect of a company that began as a high-end interiors contractor, we pay strict
              attention.</p>
            <h5><strong>America</strong></h5>
            <p>195 E Parker Square Dr, Parker, CO 801<br />+43 982-314-0958</p>
            <h5><strong>France</strong></h5>
            <p>109 Avenue Léon, 63 Clermont-Ferrand<br />+12 345-423-9893</p>
          </div>
          {/* Right Column */}
          <div className="col-md-6">
            <form>
              <div className="row mb-3">
                <div className="col">
                  <input type="text" className="form-control" placeholder="Name" />
                </div>
                <div className="col">
                  <input type="email" className="form-control" placeholder="Email" />
                </div>
              </div>
              <div className="mb-3">
                <textarea className="form-control" rows={6} placeholder="Message" defaultValue={""} />
              </div>
              <button type="submit" className="send-btn">SEND MESSAGE</button>
            </form>
          </div>
        </div>
      </div>
    </>
  )
}
