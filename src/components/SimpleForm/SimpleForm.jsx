import React from "react";

const SimpleForm = () => {
  const handleOnSubmit = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    console.log(name, email);
  };
  return (
    <div className="text-center">
      <h1 className="text-3xl font-black py-7">Explore React Form</h1>
      <form onSubmit={handleOnSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          className="input"
        />
        <br />
        <br />
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          className="input"
        />
        <br />
        <br />
        <input type="submit" value="Submit" className="btn btn-neutral" />
      </form>
    </div>
  );
};

export default SimpleForm;
