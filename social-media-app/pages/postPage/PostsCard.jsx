import { Col } from "react-bootstrap";
import profileImage from "../../src/assets/noProfileImage.png";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import Modal from "react-bootstrap/Modal";
import Dropdown from "react-bootstrap/Dropdown";
import React, { useContext, useState, useEffect } from "react";
import { UserContext } from "../../context/User";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { PostContext } from "../../context/Post";

function PostsCard({ userPost }) {
  const { userCheckIn } = useContext(UserContext);
  const IsUserLog = userPost.userId === userCheckIn.userId;
  const { deletePost, SavePost, setUserPost, savePostItem } =
    useContext(PostContext);
  const { t } = useTranslation();
  const isSaved = savePostItem.some((post) => post.id === userPost.id);
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const [postUpdate, setPostUpdate] = useState({
    text: "",
    file: null,
  });
  useEffect(() => {
    setPostUpdate(userPost);
  }, [userPost]);

  const EditPost = (e) => {
    e.preventDefault();
    setUserPost((prev) =>
      prev.map((post) =>
        post.id === postUpdate.id ? { ...post, ...postUpdate } : post
      )
    );
    setPostUpdate(userPost);
    console.log(postUpdate, "postUpdate");
    setShow(false);
  };

  return (
    <>
      <Modal show={show} onHide={handleClose} centered>
        <Modal.Header closeButton>
          <Modal.Title>{t("Edit Post")}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form className="d-flex flex-column gap-3" onSubmit={EditPost}>
            <Form.Group className="inp">
              <Form.Control
                type="text"
                value={postUpdate.text}
                className={postUpdate.text ? "filled" : ""}
                onChange={(e) =>
                  setPostUpdate((prev) => ({
                    ...prev,
                    text: e.target.value,
                  }))
                }
              />
              <Form.Label>{t("Post Text")}</Form.Label>
            </Form.Group>

            <div className="justify-content-between align-items-start d-flex flex-column gap-2 ">
              <span>{t("you can't change the image")}</span>
              <img src={userPost.file} className="img-fluid" />
            </div>
            <Button type="submit" className="btnPurble">
              {t("Save")}
            </Button>
          </Form>
        </Modal.Body>
      </Modal>

      <Col md={6}>
        {userPost != "" ? (
          <div className="card postCard d-flex flex-column gap-3">
            <div className="d-flex justify-content-between">
              <div className="d-flex align-items-start gap-3">
                <div className="profileImage">
                  <img
                    src={userPost.user.file ? userPost.user.file : profileImage}
                    alt=""
                    className="img-fluid"
                  />
                </div>
                <div className="d-flex flex-column gap-1 userData">
                  <Link to={`/profile/${userPost.userId}`}>
                    <p>
                      {userPost.user
                        ? `${userPost.user.firstName} ${userPost.user.lastName}`
                        : "Unknown User"}
                    </p>
                  </Link>
                  <span>{userPost?.time}</span>
                </div>
              </div>
              <Dropdown className="postEvent">
                <Dropdown.Toggle id="dropdown-basic">
                  <i className="fa-solid fa-ellipsis"></i>
                </Dropdown.Toggle>

                <Dropdown.Menu>
                  {IsUserLog && (
                    <>
                      <Dropdown.Item
                        onClick={() =>
                          deletePost(
                            userPost.id,
                            setUserPost,
                            t("your post deleted successfully")
                          )
                        }
                        className="d-flex align-items-center gap-2"
                      >
                        <i className="fa-solid fa-trash"></i>
                        {t("Delete")}
                      </Dropdown.Item>
                      <Dropdown.Item
                        onClick={handleShow}
                        className="d-flex align-items-center gap-2"
                      >
                        <i className="fa-solid fa-pen"></i>
                        {t("Edit")}
                      </Dropdown.Item>
                    </>
                  )}
                  <Dropdown.Item
                    onClick={() => SavePost(userPost)}
                    className="d-flex align-items-center gap-2"
                  >
                    <i className="fa-solid fa-bookmark"></i>
                    {isSaved ? t("Unsave") : t("Save")}
                  </Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            </div>

            <div className="d-flex flex-column gap-3">
              <p>{userPost.text}</p>

              <div
                className={`postImage ${
                  userPost.file === null ? "d-none" : ""
                }`}
              >
                <img src={userPost.file} alt="" className="img-fluid" />
              </div>
            </div>
            <div className="reaction d-flex align-items-center justify-content-between">
              <div className="d-flex align-items-center gap-3">
                <i className="fa-regular fa-thumbs-up"></i>
                <i className="fa-regular fa-heart"></i>
                <i className="fa-regular fa-comment"></i>
              </div>
              <i className="fa-solid fa-share"></i>
            </div>
          </div>
        ) : (
          <p>{t("No posts Yet ,Share your first moment")}</p>
        )}
      </Col>
    </>
  );
}

export default PostsCard;
