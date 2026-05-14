import React from "react";

const accountLinks = [
  "Open demat account",
  "Minor demat account",
  "NRI demat account",
  "Commodity",
  "Dematerialisation",
  "Fund transfer",
  "MTF",
  "Referral program",
];

const supportLinks = [
  "Contact us",
  "Support portal",
  "How to file a complaint?",
  "Status of your complaints",
  "Bulletin",
  "Circular",
  "Z-Connect blog",
  "Downloads",
];

const companyLinks = [
  "About",
  "Philosophy",
  "Press & media",
  "Careers",
  "Zerodha Cares (CSR)",
  "Zerodha.tech",
  "Open source",
];

const quickLinks = [
  "Upcoming IPOs",
  "Brokerage charges",
  "Market holidays",
  "Economic calendar",
  "Calculators",
  "Markets",
  "Sectors",
];

const socialLinksTop = [
  { icon: "fa fa-twitter", label: "Twitter" },
  { icon: "fa fa-facebook", label: "Facebook" },
  { icon: "fa fa-instagram", label: "Instagram" },
  { icon: "fa fa-linkedin", label: "LinkedIn" },
];

const socialLinksBottom = [
  { icon: "fa fa-youtube-play", label: "YouTube" },
  { icon: "fa fa-github", label: "GitHub" },
  { icon: "fa fa-rss", label: "Blog" },
  { icon: "fa fa-telegram", label: "Telegram" },
  { icon: "fa fa-whatsapp", label: "WhatsApp" },
];



const legalParagraphs = [
    "Zerodha Broking Ltd. (Zerodha) is a registered Stock Broker and Depository Participant with Securities and Exchange Board of India (SEBI) and is a member of NSE, BSE, MCX and CDSL.",
];
const footerNav = [
  "NSE",
  "BSE",
  "MCX",
  "Terms & conditions",
  "Policies & procedures",
  "Privacy policy",
  "Disclosure",
  "For investor's attention",
  "Investor charter",
];

function Footer() {
  return (
    <footer className="bg-light mt-5 pt-5 border-top">
      <div className="container">
        <div className="row">
          <div className="col-lg-3 mb-5">
            <img
              src="/media/logo.svg"
              alt="Zerodha logo"
              className="mb-3 img-fluid"
              style={{ width: "60%", maxWidth: "180px" }}
            />
            <p className="text-muted small mb-4">
              © 2010 - 2025, Zerodha Broking Ltd.
              <br />
              All rights reserved.
            </p>

            <div className="d-flex flex-wrap gap-3 fs-5 mb-3">
              {socialLinksTop.map(({ icon, label }) => (
                <span key={label} className="text-secondary" aria-label={label}>
                  <i className={icon}></i>
                </span>
              ))}
            </div>
            <div className="d-flex flex-wrap gap-3 fs-5">
              {socialLinksBottom.map(({ icon, label }) => (
                <span key={label} className="text-secondary" aria-label={label}>
                  <i className={icon}></i>
                </span>
              ))}
            </div>
          </div>

          <div className="col-lg-3 col-md-6 col-sm-6 mb-4">
            <h6 className="fw-bold mb-3">Account</h6>
            <ul className="list-unstyled small">
              {accountLinks.map((item) => (
                <li key={item} className="mb-2">
                  <a href="#" className="text-decoration-none text-dark">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-lg-2 col-md-6 col-sm-6 mb-4">
            <h6 className="fw-bold mb-3">Support</h6>
            <ul className="list-unstyled small">
              {supportLinks.map((item) => (
                <li key={item} className="mb-2">
                  <a href="#" className="text-decoration-none text-dark">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-lg-2 col-md-6 col-sm-6 mb-4">
            <h6 className="fw-bold mb-3">Company</h6>
            <ul className="list-unstyled small">
              {companyLinks.map((item) => (
                <li key={item} className="mb-2">
                  <a href="#" className="text-decoration-none text-dark">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-lg-2 col-md-6 col-sm-6 mb-4">
            <h6 className="fw-bold mb-3">Quick links</h6>
            <ul className="list-unstyled small">
              {quickLinks.map((item) => (
                <li key={item} className="mb-2">
                  <a href="#" className="text-decoration-none text-dark">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-4 pt-3 small text-muted">
          {legalParagraphs.map((text, idx) => (
            <p key={idx} className="mb-3">
              {text}
            </p>
          ))}
        </div>

        <div className="border-top mt-4 pt-4">
          <div className="d-flex flex-wrap gap-5 small text-uppercase fw-semibold text-secondary">
            {footerNav.map((item) => (
              <a key={item} href="#" className="text-decoration-none text-secondary">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
