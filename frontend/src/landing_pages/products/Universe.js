import React from "react";

function Universe() {
  return (
    <div className="container mt-5">
      <div className="row text-center justify-content-center">
        <h1 className="fw-semibold">The Zerodha Universe</h1>
        <p className="text-muted mb-4">
          Extend your trading and investment experience even further with our
          partner platforms
        </p>

        <div className="col-12 col-sm-6 col-lg-4 p-4">
          <img
            src="media/zerodhaFundhouse.png"
            alt="Zerodha Fundhouse"
            className="img-fluid mb-3"
            style={{ maxWidth: "140px" }}
          />
          <p className="small text-muted mb-0">
            Our asset management venture that is creating simple and transparent
            index funds to help you save for your goals.
          </p>
        </div>
        <div className="col-12 col-sm-6 col-lg-4 p-4">
          <img
            src="media/sensibullLogo.svg"
            alt="Sensibull"
            className="img-fluid mb-3"
            style={{ maxWidth: "140px" }}
          />
          <p className="small text-muted mb-0">
            Options trading platform that lets you create strategies, analyze
            positions, and examine data points like open interest, FII/DII, and
            more.
          </p>
        </div>
        <div className="col-12 col-sm-6 col-lg-4 p-4">
          <img
            src="media/tijori.svg"
            alt="Tijori"
            className="img-fluid mb-3"
            style={{ maxWidth: "140px" }}
          />
          <p className="small text-muted mb-0">
            Investment research platform that offers detailed insights on
            stocks, sectors, supply chains, and more. Investment research
            platform that offers detailed insights on stocks, sectors, supply
            chains, and more.
          </p>
        </div>
        <div className="col-12 col-sm-6 col-lg-4 p-4">
          <img
            src="media/streakLogo.png"
            alt="Streak"
            className="img-fluid mb-3"
            style={{ maxWidth: "140px" }}
          />
          <p className="small text-muted mb-0">
            Systematic trading platform that allows you to create and backtest
            strategies without coding.
          </p>
        </div>
        <div className="col-12 col-sm-6 col-lg-4 p-4">
          <img
            src="media/smallcaseLogo.png"
            alt="Smallcase"
            className="img-fluid mb-3"
            style={{ maxWidth: "140px" }}
          />
          <p className="small text-muted mb-0">
            Thematic investing platform that helps you invest in diversified
            baskets of stocks on ETFs.
          </p>
        </div>
        <div className="col-12 col-sm-6 col-lg-4 p-4">
          <img
            src="media/dittoLogo.png"
            alt="Ditto"
            className="img-fluid mb-3"
            style={{ maxWidth: "140px" }}
          />
          <p className="small text-muted mb-0">
            Personalized advice on life and health insurance. No spam and no
            mis-selling. Sign up for free
          </p>
        </div>
        <div className="col-12">
          <button className="btn btn-primary px-4 py-2 fs-5 mb-5 mx-auto d-inline-flex align-items-center justify-content-center">
          Signup Now
        </button>
        </div>
      </div>
    </div>
  );
}

export default Universe;
