import { useContext, useEffect, useState } from "react";
import Container from "react-bootstrap/Container";
import Button from "react-bootstrap/Button";
import Col from "react-bootstrap/Col";
import Form from "react-bootstrap/Form";
import Row from "react-bootstrap/Row";
import { useTranslation } from "react-i18next";
import { useNavigate, useParams } from "react-router-dom";
import { UserContext } from "../../context/User";
import { handleFileChange } from "../../js/fileUpload";
import profileImage from "../../src/assets/noProfileImage.png";
import { toast } from "react-toastify";
function EditProfile() {
  const [preview1, setPreview1] = useState(null);
  const { setAllusers, Allusers } = useContext(UserContext);
  const { t } = useTranslation();
  const params = useParams();
  const userId = Number(params.id);
  const userText = Allusers.find((user) => user.id === userId);

  const nav = useNavigate();
  const [userUpdate, SetUserUpdate] = useState({
    firstName: "",
    lastName: "",
    password: "",
    email: "",
    phoneNumber: "",
    bio: "",
    file: null,
    birthday: "",
  });
  const EditProfile = (e) => {
    e.preventDefault();
    setAllusers((prev) =>
      prev.map((user) =>
        user.id === userId ? { ...user, ...userUpdate } : user
      )
    );
    toast.success(t("your Account was updated successfully"), {
      position: "top-center",
    });
    nav(`/profile/${userUpdate.id}`);
  };

  useEffect(() => {
    if (userText) {
      SetUserUpdate(userText);
      setPreview1(userText.file);
    }
  }, []);

  return (
    <section className="sectionPadding userRegister">
      <Container>
        <Row className="justify-content-center ">
          <Col lg={6}>
            <div className="d-flex flex-column  gap-4">
              <div className="d-flex flex-column gap-3 justify-content-center text-center">
                <h2>{t("Edit Profile")}</h2>
              </div>
              <Form noValidate className="formDatauser" onSubmit={EditProfile}>
                <div className="d-flex flex-column gap-3 w-100">
                  <Form.Group className="inp">
                    <Form.Control
                      required
                      type="text"
                      value={userUpdate.firstName}
                      className={userUpdate.firstName ? "filled" : ""}
                      onChange={(e) =>
                        SetUserUpdate((prev) => ({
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
                      value={userUpdate.lastName}
                      className={userUpdate.lastName ? "filled" : ""}
                      onChange={(e) =>
                        SetUserUpdate((prev) => ({
                          ...prev,
                          lastName: e.target.value,
                        }))
                      }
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
                      value={userUpdate.email}
                      className={userUpdate.email ? "filled" : ""}
                      onChange={(e) =>
                        SetUserUpdate((prev) => ({
                          ...prev,
                          email: e.target.value,
                        }))
                      }
                    />
                    <Form.Label>{t("Enter your Email")}*</Form.Label>
                    <Form.Control.Feedback type="invalid">
                      {t("Email is required")}
                    </Form.Control.Feedback>
                  </Form.Group>
                  <Form.Group className="inp">
                    <Form.Control
                      type="date"
                      value={userUpdate.birthday}
                      className={userUpdate.birthday ? "filled" : ""}
                      onChange={(e) =>
                        SetUserUpdate((prev) => ({
                          ...prev,
                          birthday: e.target.value,
                        }))
                      }
                    />
                  </Form.Group>

                  <Form.Group className="inp">
                    <Form.Control
                      required
                      type="tel"
                      pattern="^(?:\+962|0)7[789]\d{7}$"
                      value={userUpdate.phoneNumber}
                      className={userUpdate.phoneNumber ? "filled" : ""}
                      onChange={(e) =>
                        SetUserUpdate((prev) => ({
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
                      value={userUpdate.password}
                      className={userUpdate.password ? "filled" : ""}
                      onChange={(e) =>
                        SetUserUpdate((prev) => ({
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
                  <Form.Group className="inp">
                    <Form.Control
                      as="textarea"
                      value={userUpdate.bio}
                      className={userUpdate.bio ? "filled" : ""}
                      onChange={(e) =>
                        SetUserUpdate((prev) => ({
                          ...prev,
                          bio: e.target.value,
                        }))
                      }
                    />
                    <Form.Label>{t("Profile Bio")}*</Form.Label>
                  </Form.Group>
                  <div className="d-flex align-items-center gap-3">
                    <div className="d-flex flex-column gap-3">
                      <label htmlFor="">{t("profile Image")}</label>
                      <label
                        htmlFor="file"
                        className="uploadImage  d-flex align-items-center gap-2"
                      >
                        <i className="fa-regular fa-image"></i>
                        <span>{t("Gallary")}</span>
                        <input
                          type="file"
                          id="file"
                          onChange={(e) =>
                            handleFileChange(e, SetUserUpdate, setPreview1)
                          }
                        />
                      </label>
                    </div>
                    <div className="profileImageUpdate">
                      <img
                        src={userUpdate.file ? userUpdate.file : profileImage}
                        alt=""
                        className="img-fluid"
                      />
                    </div>
                  </div>
                  <div className="justify-content-center d-flex">
                    <Button type="submit" className="btnPurble">
                      {t("Save")}
                    </Button>
                  </div>
                </div>
              </Form>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
export default EditProfile;
