import { ArrowLeft } from "lucide-react";
import React from "react";
import { useLoaderData, useNavigate, useParams } from "react-router";

const UserDetails = () => {
  const user = useLoaderData();
  const { name, website } = user;
  const navigate = useNavigate();
  const handleNavigate = () => {
    navigate(-1);
  };
  const params = useParams();
  console.log(params);
//   const { userId } = useParams();
//   console.log(userId);
  //   console.log(user);
  const userStyle = {
    border: "2px solid yellow",
    borderRadius: "20px",
    padding: "10px",
    margin: "10px",
  };
  return (
    <div style={userStyle}>
      <h1>User Details here</h1>
      <h3>{name}</h3>
      <p>Website: {website}</p>
      <button onClick={handleNavigate} className="btn btn-sm btn-accent">
        <ArrowLeft></ArrowLeft> Go Back
      </button>
    </div>
  );
};

export default UserDetails;
