import "bootstrap/dist/css/bootstrap.min.css";
import { Routes, Route } from "react-router-dom";
import Header from "../components/Header";
import LandingPage from "../pages/landingPages/LandingPage";
import Error from "../pages/errorPage/Error";
import Login from "../pages/loginPage/Login";
import SignUp from "../pages/signUpPage/SignUp";
import Profile from "../pages/users/Profile";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "../style/App.css";
import "../style/index.css";
import EditProfile from "../pages/users/EditProfile";
import SavePost from "../pages/users/SavePost";
import { useContext } from "react";
import { UserContext } from "../context/User";

function App() {
  const { Allusers } = useContext(UserContext);
  return (
    <>
      <Header />

      <Routes>
        <Route
          path="/"
          element={Allusers.length === 0 ? <Login /> : <LandingPage />}
        />
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signUp" element={<SignUp />} />
        <Route path="/profile/:id" element={<Profile />} />
        <Route path="/Edit/:id" element={<EditProfile />} />
        <Route path="/savePost" element={<SavePost />} />
        <Route path="*" element={<Error />} />
      </Routes>

      <ToastContainer position="top-center" />
    </>
  );
}

export default App;
