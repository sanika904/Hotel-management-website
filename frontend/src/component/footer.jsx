import React from "react";

function footer() {
  return (
    <footer className="bg-light border-top mt-auto pt-5 pb-3">
      <div className="container">
        <div className="row">

          {/* Column 1 */}
          <div className="col-md-4 mb-4">
            <h6 className="fw-bold">Support</h6>
            <ul className="list-unstyled">
              <li>Help Center</li>
              <li>Safety information</li>
              <li>Cancellation options</li>
              <li>Contact us</li>
            </ul>
          </div>

          {/* Column 2 */}
          <div className="col-md-4 mb-4">
            <h6 className="fw-bold">Hosting</h6>
            <ul className="list-unstyled">
              <li>Become a Host</li>
              <li>Hosting Resources</li>
              <li>Community Forum</li>
              <li>Hosting responsibly</li>
            </ul>
          </div>

          {/* Column 3 */}
          <div className="col-md-4 mb-4">
            <h6 className="fw-bold">StayFinder</h6>
            <ul className="list-unstyled">
              <li>About</li>
              <li>Careers</li>
              <li>Investors</li>
              <li>Newsroom</li>
            </ul>
          </div>

        </div>

        <hr />

        {/* Bottom Bar */}
        <div className="d-flex justify-content-between flex-wrap small text-muted">
          <div>
            © 2025 StayFinder · Privacy · Terms · Sitemap
          </div>

          <div>
            🌍 English (IN) · ₹ INR
          </div>
        </div>

      </div>
    </footer>
  );
}

export default footer;                            