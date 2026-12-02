
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section className="container text-center py-5">
      <h1 className="display-1 fw-bold">404</h1>
      <p className="lead">Sorry, that page doesn't exist.</p>

      <Link to="/" className="btn btn-primary">
        Back to Home
      </Link>
    </section>
  );
}

export default NotFound;
