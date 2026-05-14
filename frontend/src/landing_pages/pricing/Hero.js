import React from "react";

function Hero() {
  return (
    <section className="container my-5">
      
      {/* Heading */}
      <div className="row text-center border-bottom pb-5 mb-5">
        <h1 className="fw-semibold">Pricing</h1>
        <h3 className="text-muted fs-5 mt-3">
          Free equity investments and flat ₹20 intraday and F&O trades
        </h3>
      </div>

      {/* Pricing Cards */}
      <div className="row text-center gy-5">
        
        <div className="col-md-4 px-4">
          <img
            src="/media/pricingEquity.svg"
            alt="Free equity delivery"
            className="img-fluid mb-4"
            style={{ maxWidth: "120px" }}
          />
          <h2 className="fs-5 fw-semibold mb-2">Free equity delivery</h2>
          <p className="text-muted small">
            All equity delivery investments (NSE, BSE) are absolutely free — ₹0
            brokerage.
          </p>
        </div>

        <div className="col-md-4 px-4">
          <img
            src="/media/intradayTrades.svg"
            alt="Intraday trades"
            className="img-fluid mb-4"
            style={{ maxWidth: "120px" }}
          />
          <h2 className="fs-5 fw-semibold mb-2">
            Intraday and F&O trades
          </h2>
          <p className="text-muted small">
            Flat ₹20 or 0.03% (whichever is lower) per executed order across
            equity, currency, and commodity trades.
          </p>
        </div>

        <div className="col-md-4 px-4">
          <img
            src="/media/pricingEquity.svg"
            alt="Free direct mutual funds"
            className="img-fluid mb-4"
            style={{ maxWidth: "120px" }}
          />
          <h2 className="fs-5 fw-semibold mb-2">Free direct MF</h2>
          <p className="text-muted small">
            All direct mutual fund investments are absolutely free — ₹0
            commissions & DP charges.
          </p>
        </div>

      </div>
    </section>
  );
}

export default Hero;
