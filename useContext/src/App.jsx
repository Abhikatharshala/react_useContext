import React from "react";
import  AuthContext  from "./Components/AuthContext";
import Profile from "./Components/Profile";
import { useState } from "react";

const App = () => {

    const [user, setUser] = useState(null);
  
    const login = () => setUser("Abhilash");
    const logout = () => setUser(null);
  
    return (
      <AuthContext.Provider value={{ user, login, logout }}>
        <Profile/>
      </AuthContext.Provider>
    );
  };
  


export default App;


