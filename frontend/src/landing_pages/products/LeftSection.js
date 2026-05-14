import React from "react";

function LeftSection({
  imageURL,
  productName,
  productDescription,
  tryDemo,
  learnMore,
  googlePlay,
  appStore,
}) {
  return (
    <div className="container mt-5">
      <div className="row p-5">
        <div className="col-6 p-5">
          <img src={imageURL} className="img-fluid w-100" />
        </div>
        <div className="col-6 p-5 mt-5">
          <h1>{productName}</h1>
          <p className="text-muted mt-3">{productDescription}</p>
          <a
            href={tryDemo}
            className="text-decoration-none me-4"
          >
            Try Demo
             <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
          </a>
          <a href={learnMore} className="text-decoration-none">
            Learn More <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
          </a>
          <div className="mt-4">
            <a href={googlePlay} className="me-2">
              <img
                src="media/googlePlayBadge.svg"
                alt="Google Play Store"
                style={{ width: "120px" }}
              />
            </a>
            <a href={appStore}>
              <img
                src="media/appStoreBadge.svg"
                alt="Apple App Store"
                style={{ width: "120px" }}
              />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
export default LeftSection;
