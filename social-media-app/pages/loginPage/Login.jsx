import { useState, useContext } from "react";
import Container from "react-bootstrap/Container";
import Button from "react-bootstrap/Button";
import Col from "react-bootstrap/Col";
import Form from "react-bootstrap/Form";
import Row from "react-bootstrap/Row";
import { Link, useNavigate } from "react-router-dom";
import { UserContext } from "../../context/User";
import { useTranslation } from "react-i18next";
function Login() {
  const { setUserCheckIn, setUserLogIn, userLogIn, checkUser } =
    useContext(UserContext);
  const nav = useNavigate();
  const [validated, setValidated] = useState(false);
  const [error, setError] = useState("");
  const SignIn = (e) => {
    const form = e.currentTarget;
    e.preventDefault();
    if (form.checkValidity() === false) {
      e.stopPropagation();
      setValidated(true);
    } else {
      if (checkUser) {
        nav("/");
        setUserCheckIn({ ...checkUser, userId: checkUser.id });
      } else {
        setValidated(true);
        form.classList.remove("was-validated");
        setError("Email or password not correct");
      }
    }
  };
  const { t } = useTranslation();

  return (
    <>
      <section className="sectionPadding userRegister">
        <Container>
          <Row className="justify-content-center ">
            <Col lg={5}>
              <div className="d-flex flex-column  gap-4">
                <div className="d-flex flex-column gap-3 justify-content-center text-center">
                  <h2>{t("Log in")}</h2>
                </div>
                <Form
                  noValidate
                  validated={validated}
                  className="formDatauser"
                  onSubmit={SignIn}
                >
                  <div className="d-flex flex-column gap-3 w-100">
                    <Form.Group className="inp">
                      <Form.Control
                        required
                        type="email"
                        value={userLogIn.email}
                        className={userLogIn.email ? "filled" : ""}
                        onChange={(e) =>
                          setUserLogIn((prev) => ({
                            ...prev,
                            email: e.target.value,
                          }))
                        }
                      />
                      <Form.Label>{t("Enter your Email")}</Form.Label>
                      <Form.Control.Feedback type="invalid">
                        {t("Email is required")}
                      </Form.Control.Feedback>
                      <p className="errorMsg">{error}</p>
                    </Form.Group>

                    <Form.Group className="inp">
                      <Form.Control
                        required
                        type="password"
                        className={userLogIn.password ? "filled" : ""}
                        onChange={(e) =>
                          setUserLogIn((prev) => ({
                            ...prev,
                            password: e.target.value,
                          }))
                        }
                      />
                      <Form.Label>{t("Enter  your Password")}</Form.Label>
                      <Form.Control.Feedback type="invalid">
                        {t("password is required")}
                      </Form.Control.Feedback>

                      <p className="errorMsg">{error}</p>
                    </Form.Group>
                    <div className="justify-content-center d-flex">
                      <Button type="submit" className="btnPurble">
                        {t("Log in")}
                      </Button>
                    </div>

                    <div className="justify-content-center d-flex">
                      <div className="d-flex align-items-center gap-2">
                        <p>{t("Don't have an account?")}</p>
                        <Link to="/signUp">{t("Sign Up")} </Link>
                      </div>
                    </div>
                  </div>
                </Form>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
}

export default Login;
