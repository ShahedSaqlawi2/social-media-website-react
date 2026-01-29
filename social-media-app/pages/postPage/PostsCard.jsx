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
  const [show, setShow] = useState(false);
  const isSaved = savePostItem.some(
    (post) =>
      post.id === userPost.id && post.savedBy?.includes(userCheckIn?.userId)
  );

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
  const postReaction = (postId, type) => {
    setUserPost((prev) =>
      prev.map((post) => {
        if (post.id !== postId) return post;
        const users = post.reaction?.[type] || [];
        const hasReacted = users.includes(userCheckIn.userId);

        return {
          ...post,
          reaction: {
            ...post.reaction,
            [type]: hasReacted
              ? users.filter((id) => id !== userCheckIn.userId)
              : [...users, userCheckIn.userId],
          },
        };
      })
    );
  };

  const allReaction =
    userPost.reaction.love.length + userPost.reaction.like.length;
  return (
    <>
      <Modal show={show} onHide={handleClose} centered>
        <Modal.Header closeButton>
          <Modal.Title>{t("Edit Post")}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form
            className="d-flex flex-column gap-3 align-items-start"
            onSubmit={EditPost}
          >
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
            <Button
              type="submit"
              className={`btnPurble  ${postUpdate.text ? "" : "dispeled"}`}
            >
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
                <Link
                  to={`/profile/${userPost.userId}`}
                  className="profileImage"
                >
                  <img
                    src={userPost.user.file ? userPost.user.file : profileImage}
                    alt=""
                    className="img-fluid"
                  />
                </Link>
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
                <i
                  className={`${
                    userPost.reaction.like.includes(userCheckIn.userId)
                      ? "fa-solid fa-thumbs-up reacted "
                      : "fa-regular fa-thumbs-up "
                  }`}
                  onClick={() => postReaction(userPost.id, "like")}
                ></i>

                <div className="d-flex gap-1 align-items-center">
                  <i
                    className={` ${
                      userPost.reaction.love.includes(userCheckIn.userId)
                        ? "fa-solid fa-heart reacted "
                        : "fa-regular fa-heart "
                    }`}
                    onClick={() => postReaction(userPost.id, "love")}
                  ></i>
                </div>
              </div>

              <span>
                {" "}
                {allReaction} {t("reactions")}
              </span>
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
