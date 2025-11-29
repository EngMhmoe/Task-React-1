import { FaCartPlus } from "react-icons/fa";
import { IoIosHeart, IoIosHeartEmpty } from "react-icons/io";

export function Product() {
  return (
    <>
      <div
        className="card p-1 col-12 col-md-6 col-sm-3 col-lg-4"
        style={{ width: "20rem", height: "fit-content" }}
      >
        <img src="/src/Rectangle 2 (1).svg" className="card-img-top" />

        <div className="card-body">
          <h5 className="card-title fw-bold">iPhone 9</h5>

          <p className="card-text fw-bold text-secondary mb-0">
            An apple mobile which is nothing like apple
          </p>

          <div className="d-flex align-items-center my-3">
            <h2 className="me-3 text-success fw-bold">477.85$</h2>

            <h4 className="text-danger text-decoration-line-through">459$</h4>
          </div>

          <div className="d-flex justify-content-between align-items-center">
            <a
              href="#"
              className="btn btn-primary d-flex justify-content-center align-items-center w-100 fw-bold fs-5"
            >
              <FaCartPlus style={{ marginRight: "15px" }} /> Add to cart
            </a>

            <IoIosHeartEmpty
              style={{
                fontSize: "40px",
                border: "2px solid rgba(0, 123, 255, 1)",
                marginLeft: "5px",
                padding: "4px",
                color: "rgba(0, 123, 255, 1)",
                fontWeight: "bold",
              }}
            />
          </div>
        </div>
      </div>
    </>
  );
}
