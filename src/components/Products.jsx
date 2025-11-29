import { Product } from "./product.jsx";

function Products() {
  return (
    <div className="text-light bg-dark ">
      <h1 className="container text-uppercase fw-bold text-warning py-4 d-flex gap-3">
        <h1
          className=""
          style={{
            textDecoration: "underline",
            textDecorationStyle: "dashed",
            textDecorationColor: "rgba(0, 123, 255, 1)",
          }}
        >
          our
        </h1>
        product
      </h1>

      <div className="m-auto row justify-content-center gap-3 pb-5">
        <Product />
        <Product />
        <Product />
        <Product />
        <Product />
        <Product />
        <Product />
        <Product />
      </div>
    </div>
  );
}

export default Products;
