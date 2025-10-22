import React, { useState } from "react";

const ControlledForm = () => {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  // console.log(password);
  const handleOnSubmit = (e) => {
    e.preventDefault();
    // const name = e.target.name.value;
    // const email = e.target.email.value;
    console.log("Form Submitted");
  };
  const handlePasswordChange = (e) => {
    // console.log(e.target.value);
    const val = e.target.value;
    setPassword(val);
    // console.log(password);
    if (val.length < 6) {
      setError(`Password must be at least 6 characters long ${val}`);
    } else {
      setError("");
    }
  };
  return (
    <div className="text-center">
      <h1 className="text-3xl font-black py-7">Explore React Form-3</h1>
      <form onSubmit={handleOnSubmit}>
        <input type="text" name="" placeholder="name" className="input" />
        <br />
        <br />
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          className="input"
          required
        />
        <br />
        <br />
        <input
          type="password"
          name="password"
          className="input"
          placeholder="Your Password"
          onChange={handlePasswordChange}
          value={password}
          required
        />
        <br />
        <br />
        <input type="submit" value="Submit" className="btn btn-neutral" />
      </form>
      <p style={{ color: "red" }}>{error}</p>
    </div>
  );
};

export default ControlledForm;
