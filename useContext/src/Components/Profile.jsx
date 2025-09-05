import React, { useContext } from "react";
import AuthContext from "./AuthContext";

const Profile = () => {
  const { user, login, logout } = useContext(AuthContext);

  return (
    <div>
      {user ? (
        <>
          <p>Hello {user}</p>
          <button onClick={logout}>Logout</button>
        </>
      ) : (
        <>
          <p>Please login</p>
          <button onClick={login}>Login</button>
        </>
      )}
    </div>
  );
};

export default Profile;


