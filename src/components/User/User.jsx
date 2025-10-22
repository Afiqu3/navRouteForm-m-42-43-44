import React, { useState, Suspense } from "react";
import { Link, Navigate, useLocation } from "react-router";
import UserDetails2 from "../UserDetails2/UserDetails2";

const User = ({ user }) => {
  const { id, name, email, phone } = user;
  const [showInfo, setShowInfo] = useState(false);
  const [home, setHome] = useState(false);
  const location = useLocation();
  console.log(location);
  if (home) {
    return <Navigate to={"/"}></Navigate>;
  }
  const userStyle = {
    border: "2px solid yellow",
    borderRadius: "20px",
    padding: "10px",
    margin: "10px",
  };
  const userPromise = fetch(
    `https://jsonplaceholder.typicode.com/users/${id}`
  ).then((res) => res.json());
  return (
    <div style={userStyle}>
      <h3>{name}</h3>
      <p>Email: {email}</p>
      <p>Phone: {phone}</p>
      <Link to={`/users/${id}`}>Show Details</Link>
      <button
        onClick={() => setShowInfo(!showInfo)}
        className="btn btn-sm btn-primary ml-2"
      >
        {showInfo ? "Hide" : "Show"} info
      </button>
      {showInfo && (
        <Suspense fallback={<span>Loading...</span>}>
          <UserDetails2 userPromise={userPromise}></UserDetails2>
        </Suspense>
      )}
      <button
        onClick={() => setHome(true)}
        className="btn btn-sm btn-primary ml-2"
      >
        Go To Home
      </button>
    </div>
  );
};

export default User;
