import { useState, useEffect } from "react";

export const [Allusers, SetAllusers] = useState(() => {
  return JSON.parse(localStorage.getItem("Allusers")) || [];
});
export const [userCheckIn, SetuserCheckIn] = useState(() => {
  return JSON.parse(localStorage.getItem("userCheckIn")) || [];
});
useEffect(() => {
  if (Allusers.length === 0) {
    localStorage.removeItem("Allusers");
  } else {
    localStorage.setItem("Allusers", JSON.stringify(Allusers));
  }
}, [Allusers]);

useEffect(() => {
  if (userCheckIn.length === 0) {
    localStorage.removeItem("userCheckIn");
  } else {
    localStorage.setItem("userCheckIn", JSON.stringify(userCheckIn));
  }
}, [userCheckIn]);

export const [userLogIn, setUserLogIn] = useState({
  email: "",
  password: "",
});
export const checkUser = Allusers.find((users) => {
  return (
    users.email === userLogIn.email && users.password === userLogIn.password
  );
});
