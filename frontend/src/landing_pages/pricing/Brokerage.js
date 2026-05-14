import React from "react";

function Brokerage() {
  return (
    <section className="container-fluid border-top mt-5">
      
      <div className="container py-5">
        
        {/* Heading */}
        <h3 className="fs-5 fw-semibold text-primary mb-4">
          Brokerage calculator
        </h3>

        {/* Content */}
        <ul className="text-muted lh-lg ps-3" style={{ maxWidth: "900px" }}>
          <li>
            Call & Trade and RMS auto-squareoff: Additional charges of ₹50 + GST
            per order.
          </li>
          <li>Digital contract notes will be sent via e-mail.</li>
          <li>
            Physical copies of contract notes, if required, shall be charged ₹20
            per contract note. Courier charges apply.
          </li>
          <li>
            For NRI account (non-PIS), 0.5% or ₹100 per executed order for equity
            (whichever is lower).
          </li>
          <li>
            For NRI account (PIS), 0.5% or ₹200 per executed order for equity
            (whichever is lower).
          </li>
          <li>
            If the account is in debit balance, any order placed will be charged
            ₹40 per executed order instead of ₹20.
          </li>
        </ul>

      </div>
    </section>
  );
}

export default Brokerage;
