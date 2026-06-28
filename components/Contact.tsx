import Reveal from "./Reveal";
import EnquiryForm from "./EnquiryForm";

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="container">
        <Reveal>
          <div className="section-label">Get in Touch</div>
          <h2 className="section-title">
            Contact <em>Us</em>
          </h2>
        </Reveal>
        <div className="contact-grid">
          <Reveal className="contact-boxes">
            <div className="c-box">
              <div className="c-box-title">Registered Office</div>
              <div className="c-box-body">
                <strong>Flexsys Gummi Hoses Pvt. Ltd.</strong>
                3, Park Plaza, Near Ellisbridge Post Office,
                <br />
                B/h. V.S. Hospital, Ahmedabad – 380 006.
              </div>
            </div>
            <div className="c-box">
              <div className="c-box-title">Office &amp; Manufacturing Works</div>
              <div className="c-box-body">
                <strong>Manufacturing Plant</strong>
                National Highway No. 8,
                <br />
                Village – Oran, Taluka Prantij,
                <br />
                Dist. Sabarkantha (North Gujarat)
                <br />
                <br />
                📍{" "}
                <a
                  href="https://maps.app.goo.gl/bmM3QcCtWiyCDyMK6?g_st=aw"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View on Google Maps
                </a>
              </div>
            </div>
            <div className="c-box">
              <div className="c-box-title">Phone</div>
              <div className="c-box-body">
                📞 <a href="tel:+919727909601">+91 97279 09601</a>
                <br />
                📞 <a href="tel:+918128394524">+91 81283 94524</a>
              </div>
            </div>
            <div className="c-box">
              <div className="c-box-title">Email &amp; Web</div>
              <div className="c-box-body">
                📧 <a href="mailto:mbtflexsys@yahoo.com">mbtflexsys@yahoo.com</a>
                <br />
                🌐 <a href="http://www.flexsyshoses.com">www.flexsyshoses.com</a>
              </div>
            </div>
            <div className="c-box">
              <div className="c-box-title">Working Hours</div>
              <div className="c-box-body">
                <strong>Mon – Sat: 9:00 AM – 6:00 PM</strong>
                For urgent enquiries, email mbtflexsys@yahoo.com and our team will respond at the
                earliest.
              </div>
            </div>
          </Reveal>
          <Reveal delay="rd1">
            <EnquiryForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
