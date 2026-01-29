import React from "react";
import { useState, useContext } from "react";
import Container from "react-bootstrap/Container";
import Button from "react-bootstrap/Button";
import Col from "react-bootstrap/Col";
import Form from "react-bootstrap/Form";
import Row from "react-bootstrap/Row";
import { useTranslation } from "react-i18next";
import { Link, useNavigate } from "react-router-dom";
import { UserContext } from "../../context/User";
import { toast } from "react-toastify";
function SignUp() {
  const { setAllusers, Allusers } = useContext(UserContext);
  const { t } = useTranslation();
  const [error, setError] = useState("");
  const [user, setUser] = useState({
    id: Allusers.length + 1,
    firstName: "",
    lastName: "",
    password: "",
    email: "",
    phoneNumber: "",
  });
  const checkUserEmail = Allusers.find(
    (userEmail) => userEmail.email === user.email
  );
  const nav = useNavigate();
  const [validated, setValidated] = useState(false);
  const Signup = (e) => {
    const form = e.currentTarget;
    if (checkUserEmail) {
      e.preventDefault();
      e.stopPropagation();
      form.classList.remove("was-validated");
      setError("Email alreay exisit");
      form.re;
    } else if (form.checkValidity() === false) {
      e.preventDefault();
      e.stopPropagation();
    } else {
      setAllusers((prev) => [...prev, user]);
      toast.success(t("your Account added successfully"), {
        position: "top-center",
      });

      nav("/login");
      form.classList.add("was-validated");
    }
    setValidated(true);
  };
  return (
    <>
      <section className="sectionPadding userRegister">
        <Container>
          <Row className="justify-content-center ">
            <Col lg={6}>
              <div className="d-flex flex-column  gap-4">
                <div className="d-flex flex-column gap-3 justify-content-center text-center">
                  <h2>{t("Please fill in the following information")}</h2>
                  <p>
                    {t("Please enter the required information accurately")}.
                  </p>
                </div>
                <Form
                  noValidate
                  validated={validated}
                  className="formDatauser"
                  onSubmit={Signup}
                >
                  <div className="d-flex flex-column gap-3 w-100">
                    <Form.Group className="inp">
                      <Form.Control
                        required
                        type="text"
                        value={user.firstName}
                        className={user.firstName ? "filled" : ""}
                        onChange={(e) =>
                          setUser((prev) => ({
                            ...prev,
                            firstName: e.target.value,
                          }))
                        }
                      />
                      <Form.Label>{t("Enter your first name")}*</Form.Label>
                      <Form.Control.Feedback type="invalid">
                        {t("First name is required")}
                      </Form.Control.Feedback>
                    </Form.Group>
                    <Form.Group className="inp">
                      <Form.Control
                        required
                        type="text"
                        value={user.lastName}
                        onChange={(e) =>
                          setUser((prev) => ({
                            ...prev,
                            lastName: e.target.value,
                          }))
                        }
                        className={user.lastName ? "filled" : ""}
                      />
                      <Form.Label>{t("Enter your Last name")}*</Form.Label>
                      <Form.Control.Feedback type="invalid">
                        {t("Last name is required")}
                      </Form.Control.Feedback>
                    </Form.Group>
                    <Form.Group className="inp">
                      <Form.Control
                        required
                        type="email"
                        value={user.email}
                        onChange={(e) =>
                          setUser((prev) => ({
                            ...prev,
                            email: e.target.value,
                          }))
                        }
                        className={user.email ? "filled" : ""}
                      />
                      <Form.Label>{t("Enter your Email")}*</Form.Label>
                      <Form.Control.Feedback type="invalid">
                        {t("Email is required")}
                      </Form.Control.Feedback>
                      <p className="errorMsg">{error}</p>
                    </Form.Group>
                    <Form.Group className="inp">
                      <Form.Control
                        required
                        type="tel"
                        pattern="^(?:\+962|0)7[789]\d{7}$"
                        value={user.phoneNumber}
                        className={user.phoneNumber ? "filled" : ""}
                        onChange={(e) =>
                          setUser((prev) => ({
                            ...prev,
                            phoneNumber: e.target.value,
                          }))
                        }
                      />
                      <Form.Label>{t("Enter your Phone Number")}*</Form.Label>
                      <Form.Control.Feedback type="invalid">
                        {t("Mobile Number is required")}
                      </Form.Control.Feedback>
                    </Form.Group>
                    <Form.Group className="inp">
                      <Form.Control
                        required
                        type="password"
                        value={user.password}
                        className={user.password ? "filled" : ""}
                        onChange={(e) =>
                          setUser((prev) => ({
                            ...prev,
                            password: e.target.value,
                          }))
                        }
                      />
                      <Form.Label>{t("Enter  your Password")}*</Form.Label>
                      <Form.Control.Feedback type="invalid">
                        {t("password is required")}
                      </Form.Control.Feedback>
                    </Form.Group>
                    <div className="justify-content-center d-flex">
                      <Button type="submit" className="btnPurble">
                        {t("Sign Up")}
                      </Button>
                    </div>
                    <div className="justify-content-center d-flex">
                      <div className="d-flex align-items-center gap-2">
                        <p>{t("Already have an account?")}</p>
                        <Link to="/logIn">{t("Log in")}</Link>
                      </div>
                    </div>
                  </div>
                </Form>
              </div>
            </Col>
          </Row>

          {/* {Allusers.map((user) => {
            <p>{user.firstName}</p>;
          })} */}
        </Container>
      </section>
    </>
  );
}

export default SignUp;
