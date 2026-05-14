import react from "react";

function RightSection({
  imageURL,
  productName,
  productDescription,
  learnMore,
}) {
  return (
    <div className="container ">
      <div className="row p-5">
        <div className="col-6 p-5 mt-5">
          <h1>{productName}</h1>
          <p className="text-muted mt-3">{productDescription}</p>
          <a
            href={learnMore}
            className="text-decoration-none"
          >
            Learn More{" "}
            <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
          </a>
        </div>
        <div className="col-6">
          <img src={imageURL} className="img-fluid w-100" />
        </div>
      </div>
    </div>
  );
}

export default RightSection;
