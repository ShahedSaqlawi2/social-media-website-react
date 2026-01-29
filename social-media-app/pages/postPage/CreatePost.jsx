import Button from "react-bootstrap/Button";
import { useState, useContext } from "react";
import Form from "react-bootstrap/Form";
import { useTranslation } from "react-i18next";
import profileImage from "../../src/assets/noProfileImage.png";

import { UserContext } from "../../context/User";
import { handleFileChange } from "../../js/fileUpload";
import { PostContext } from "../../context/Post";
import { Link } from "react-router-dom";
function Post() {
  const { Allusers, userCheckIn } = useContext(UserContext);
  const userText = Allusers.find((user) => user.id === userCheckIn.userId);
  const [error, setError] = useState("");
  const { userPost, setUserPost } = useContext(PostContext);
  const [preview, setPreview] = useState(null);
  const date = new Date().toLocaleDateString("en-GB");
  const [PostData, setPost] = useState({
    id: userPost.length + 1,
    time: date,
    text: "",
    file: null,
    reaction: { like: [], love: [] },
    userId: userCheckIn.userId,
  });
  const postText = !PostData.text || !PostData.file;

  const pushPost = (e) => {
    e.preventDefault();
    if (postText) {
      setError("the image and the text are required");
      return;
    }
    setUserPost((prev) => [...prev, PostData]);
    setPost({
      id: userPost.length,
      time: date,
      text: "",
      reaction: { like: [], love: [] },
      file: null,
      userId: userCheckIn.userId,
    });
    setPreview(null);
  };
  const { t } = useTranslation();

  return (
    <>
      <div className="card postCard d-flex flex-column gap-3">
        <h3>{t("Create Post")}</h3>
        <Form
          className="d-flex flex-column position-relative pushPost gap-3"
          onSubmit={pushPost}
        >
          <div className="d-flex align-items-center gap-2 w-100">
            <label className="d-flex align-items-center">
              <Link className="profileImage" to={`/profile/${userText?.id}`}>
                <img
                  src={userText.file ? userText.file : profileImage}
                  alt=""
                  className="img-fluid"
                />
              </Link>
            </label>

            <Form.Control
              required
              as="textarea"
              style={{
                overflow: "hidden",
                resize: "none",
              }}
              placeholder={`${t("Whats in your mind")}${
                userText?.firstName ? ` ${userText?.firstName}` : ""
              }?`}
              value={PostData.text}
              onChange={(e) =>
                setPost((prev) => ({
                  ...prev,
                  text: e.target.value,
                }))
              }
            />
          </div>
          {preview && (
            <div className="mt-2">
              <img
                src={PostData?.file}
                alt="Preview"
                style={{
                  maxWidth: "100%",
                  maxHeight: "300px",
                  borderRadius: "8px",
                }}
              />
            </div>
          )}
          <p>{error}</p>
          <div className="justify-content-between align-items-center d-flex">
            <label
              htmlFor="file"
              required
              className="uploadImage  d-flex align-items-center gap-2"
            >
              <i className="fa-regular fa-image"></i>
              <span>{t("Gallary")}</span>
              <input
                type="file"
                id="file"
                onChange={(e) => handleFileChange(e, setPost, setPreview)}
              />
            </label>
            <Button
              type="submit"
              className={`btnPurble post ${postText ? "dispeled" : ""}`}
            >
              <i className="fa-solid fa-pen-to-square"></i>
            </Button>
          </div>
        </Form>
      </div>
    </>
  );
}

export default Post;
