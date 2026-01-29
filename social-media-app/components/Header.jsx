import { useContext, useState, useEffect } from "react";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
import { useLocation, useNavigate } from "react-router-dom";
import profileImage from "../src/assets/noProfileImage.png";
import { UserContext } from "../context/User";
import { useTranslation } from "react-i18next";
import { useLanguage } from "../js/changeLang";

function Header() {
  const location = useLocation();
  const nav = useNavigate();
  const { userCheckIn, setUserCheckIn, Allusers } = useContext(UserContext);
  const currentPath = location.pathname;
  const logout = () => {
    localStorage.removeItem("userCheckIn");
    nav("/logIn");
    setUserCheckIn([]);
  };

  const [mood, setMood] = useState(
    () => localStorage.getItem("mood") || "light"
  );

  const changeMood = () => {
    setMood((prev) => (prev === "dark" ? "light" : "dark"));
  };

  useEffect(() => {
    if (mood === "dark") {
      document.body.classList.add("dark");
    } else {
      document.body.classList.remove("dark");
    }

    localStorage.setItem("mood", mood);
  }, [mood]);

  const { lang, changeLang } = useLanguage();
  const { t } = useTranslation();
  const userText = Allusers.find((user) => user.id === userCheckIn.id);

  return (
    <>
      <Navbar expand="md" className="mainHeader flex-nowrap">
        <Container>
          {userCheckIn.length === 0 ? (
            <Navbar.Brand>
              <div className="Logo">T</div>
            </Navbar.Brand>
          ) : (
            <Navbar.Brand href="/">
              <div className="Logo">T</div>
            </Navbar.Brand>
          )}

          <ul className="justify-content-end w-100 gap-3 d-flex mb-0">
            <Nav.Link className="LinkHeader" onClick={changeLang}>
              <i className="fa-solid fa-earth-americas"></i>
            </Nav.Link>

            <Nav.Link className="LinkHeader" onClick={changeMood}>
              {mood === "light" ? (
                <>
                  <i className="fa-solid fa-moon"></i>
                </>
              ) : (
                <>
                  <i className="fa-solid fa-sun"></i>
                </>
              )}
            </Nav.Link>
            {userCheckIn.length === 0 ? (
              <>
                {currentPath !== "/logIn" && currentPath !== "/" ? (
                  <Nav.Link href="/logIn" className="btn-white">
                    {t("Log in")}
                  </Nav.Link>
                ) : (
                  ""
                )}
                {currentPath !== "/signUp" ? (
                  <Nav.Link href="/signUp" className="btn-white">
                    {t("Sign Up")}
                  </Nav.Link>
                ) : (
                  ""
                )}
              </>
            ) : (
              <>
                <Nav.Link href="/" className="LinkHeader">
                  <i className="fa-solid fa-house"></i>
                </Nav.Link>
                <NavDropdown
                  title={
                    <img
                      src={userText.file ? userText.file : profileImage}
                      alt="profile"
                      width="35"
                      height="35"
                      className="rounded-circle"
                    />
                  }
                  // userCheckIn.firstName ||
                  id="basic-nav-dropdown"
                  className="LinkHeader"
                >
                  <NavDropdown.Item
                    href={`/profile/${userCheckIn.id}`}
                    className="d-flex align-items-start gap-2"
                  >
                    <img
                      src={userText.file ? userText.file : profileImage}
                      alt="profile"
                      width="20"
                      height="20"
                      className="rounded-circle"
                    />
                    <h5>{userCheckIn.firstName}</h5>
                  </NavDropdown.Item>
                  <NavDropdown.Item
                    onClick={logout}
                    className="d-flex align-items-start gap-2"
                  >
                    <i className="fa-solid fa-arrow-right-from-bracket"></i>
                    <h5> {t("Log Out")}</h5>
                  </NavDropdown.Item>
                </NavDropdown>
              </>
            )}
          </ul>
        </Container>
      </Navbar>
    </>
  );
}

export default Header;
