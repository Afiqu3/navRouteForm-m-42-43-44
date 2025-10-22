import React from "react";

const FormAction = () => {
  const handleFormAction = (formData) => {
    const name = formData.get("name");
    const email = formData.get("email");
    console.log(name, email);
  };
  return (
    <div className="text-center">
      <h1 className="text-3xl font-black py-7">Explore React Form-2</h1>
      <form action={handleFormAction}>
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

export default FormAction;
