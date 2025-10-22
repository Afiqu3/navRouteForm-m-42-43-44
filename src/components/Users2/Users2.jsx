import React, { use } from "react";

const Users2 = ({ usersPromise }) => {
  const users = use(usersPromise);
  console.log(users);
  return (
    <div>
      <h1 className="my-30 text-center">This is {users.length} users 2</h1>
    </div>
  );
};

export default Users2;
