import React from "react";
import useInputField from "../../Hooks/useInputField";

const HookForm = () => {
  const [name, nameOnChange] = useInputField("");
  const [email, emailOnChange] = useInputField("");
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitted");
    console.log(name, email);
  };
  return (
    <div className="text-center">
      <h1 className="text-3xl font-black py-7">Explore React Form - 5</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          className="input"
          onChange={nameOnChange}
        />
        <br />
        <br />
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          className="input"
          onChange={emailOnChange}
        />
        <br />
        <br />
        <input type="submit" value="Submit" className="btn btn-neutral" />
      </form>
    </div>
  );
};

export default HookForm;
