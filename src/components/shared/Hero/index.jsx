import { Link } from "react-router";
export default function Hero() {
  return (
    <>
      <div className="container my-5">
        {" "}
        <div className="row p-4 pb-0 pe-lg-0 pt-lg-5 align-items-center rounded-3 border shadow-lg">
          {" "}
          <div className="col-lg-7 p-3 p-lg-5 pt-lg-3">
            {" "}
            <h1 className="display-4 fw-bold lh-1 text-body-emphasis">
              Trading Alchemist: A Smart & Proven Way to Master the Market
            </h1>{" "}
            <p className="lead">
             An insightful and practical guide to mastering the art of trading.
             Trading Alchemist reveals powerful strategies and a disciplined mindset to help you navigate the financial markets with confidence.
             Through this book, you will learn how to analyze trends, manage risks, and turn uncertainty into opportunity. Discover the secrets behind consistent
             trading success and transform your approach into one that delivers real, measurable results.
            </p>{" "}
            <div className="d-grid gap-2 d-md-flex justify-content-md-start mb-4 mb-lg-3">
              {" "}
              <button
                type="button"
                className="btn btn-primary btn-lg px-4 me-md-2 fw-bold"
              >
                Buy Now
              </button>{" "}
              <button
                type="button"
                className="btn btn-outline-secondary btn-lg px-4"
              >
                Detail
              </button>{" "}
            </div>{" "}
          </div>{" "}
          <div className="col-lg-4 offset-lg-1 p-0 overflow-hidden shadow-lg">
            {" "}
            <img
              className="rounded-lg-3"
              src="./src/assets/Screenshot 2026-04-22 085842.png"
              alt=""
              width="410"
            />{" "}
          </div>{" "}
        </div>{" "}
      </div>
    </>
  );
}
