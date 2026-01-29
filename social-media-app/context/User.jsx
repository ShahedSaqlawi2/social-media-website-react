import { createContext, useEffect, useState } from "react";

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [Allusers, setAllusers] = useState(() => {
    return JSON.parse(localStorage.getItem("Allusers")) || [];
  });

  const [userCheckIn, setUserCheckIn] = useState(() => {
    return JSON.parse(localStorage.getItem("userCheckIn")) || [];
  });
  const [userLogIn, setUserLogIn] = useState({
    email: "",
    password: "",
  });

  useEffect(() => {
    Allusers.length === 0
      ? localStorage.removeItem("Allusers")
      : localStorage.setItem("Allusers", JSON.stringify(Allusers));
  }, [Allusers]);

  useEffect(() => {
    userCheckIn.length === 0
      ? localStorage.removeItem("userCheckIn")
      : localStorage.setItem("userCheckIn", JSON.stringify(userCheckIn));
  }, [userCheckIn]);

  const checkUser = Allusers.find(
    (user) =>
      user.email === userLogIn.email && user.password === userLogIn.password
  );

  return (
    <UserContext.Provider
      value={{
        Allusers,
        setAllusers,
        userCheckIn,
        setUserCheckIn,
        userLogIn,
        setUserLogIn,
        checkUser,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};
