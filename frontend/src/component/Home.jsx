// src/Pages/Home.jsx
import React, { useContext } from "react";
import { ListingContext } from "../context/ListingContext";
import { Link } from "react-router-dom";

function Home() {
  const { listings } = useContext(ListingContext);

  return (
    <div className="container mt-4">
      <div className="row">
        {listings.length === 0 ? (
          <p className="text-center">No listings yet. Add one!</p>
        ) : (
          listings.map((item) => (
            <div key={item.id} className="col-md-4 mb-4">
              <Link
                to={`/listing/${item.id}`}
                className="text-decoration-none text-dark"
              >
                <div className="card shadow h-100">
                  <img
                    src={item.image}
                    className="card-img-top"
                    alt={item.title}
                    style={{ height: "200px", objectFit: "cover" }}
                  />
                  <div className="card-body">
                    <h5 className="card-title">{item.title}</h5>
                    <p className="card-text text-success">₹ {item.price}</p>
                    <p className="card-text text-muted">{item.location}</p>
                  </div>
                </div>
              </Link>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Home;
