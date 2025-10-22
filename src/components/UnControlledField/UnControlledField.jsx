import React, { useRef } from 'react';

const UnControlledField = () => {
    const emailRef = useRef('');
    const passwordRef = useRef('');
    const nameRef = useRef('');

    const handleSubmit = e =>{
        e.preventDefault();
        // console.log(emailRef.current.value);
        const email = emailRef.current.value;
        const password = passwordRef.current.value;
        const name = nameRef.current.value;
        console.log(email, password, name)

    }

    return (
        <div className="text-center">
            <h1 className="text-3xl font-black py-7">Explore React Form-4</h1>
            <form onSubmit={handleSubmit}>
                <input ref={nameRef} type="text" className="input" name="" placeholder='name' />
                <br />
                <br />
                <input ref={emailRef} type="email" className="input" name="" placeholder='email' />
                <br />
                <br />
                <input ref={passwordRef} type="password" className="input" name="" placeholder='password' />
                <br />
                <br />
                <input type="submit" value="Submit" className="btn btn-neutral" />
            </form>
        </div>
    );
};

export default UnControlledField;