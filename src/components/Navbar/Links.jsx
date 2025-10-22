import React from "react";
import { Link, NavLink } from "react-router";
import "./link.css";

const Links = ({ nav }) => {
  return (
    <li className="hover:text-blue-500">
      <NavLink
        to={nav.path}
        className={`p-2 rounded-2xl`}
        style={({ isPending }) => ({
          color: isPending ? "gray" : "black",
        })}
      >
        {nav.name}
      </NavLink>
    </li>
  );
};

export default Links;
