import Button from "react-bootstrap/Button";
import { useState, useContext } from "react";
import Form from "react-bootstrap/Form";
import { useTranslation } from "react-i18next";
import { UserContext } from "../../context/User";
import { handleFileChange } from "../../js/fileUpload";
import { PostContext } from "../../context/Post";
function Post() {
  const { userCheckIn } = useContext(UserContext);
  const { userPost, setUserPost } = useContext(PostContext);
  const [preview, setPreview] = useState(null);
  const date = new Date().toLocaleDateString("en-GB");
  const [PostData, setPost] = useState({
    id: userPost.length + 1,
    time: date,
    text: "",
    comment: "",
    reaction: {
      like: "",
      love: "",
    },
    share: "",
    file: null,
    userId: userCheckIn.userId,
  });

  const pushPost = (e) => {
    e.preventDefault();
    if (!PostData.text || !PostData.file) return;
    setUserPost((prev) => [...prev, PostData]);
    setPost({
      id: userPost.length + 2,
      time: date,
      text: "",
      comment: "",
      reaction: { like: "", love: "" },
      share: "",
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
          className="d-flex flex-column position-relative pushPost"
          onSubmit={pushPost}
        >
          <Form.Group>
            <Form.Control
              required
              as="textarea"
              placeholder={t("Whats in your mind?")}
              value={PostData.text}
              onChange={(e) =>
                setPost((prev) => ({
                  ...prev,
                  text: e.target.value,
                }))
              }
            />
            {preview && (
              <div className="mt-2">
                <img
                  src={PostData.file}
                  alt="Preview"
                  style={{
                    maxWidth: "100%",
                    maxHeight: "300px",
                    borderRadius: "8px",
                  }}
                />
              </div>
            )}
          </Form.Group>
          <div className="justify-content-between align-items-center d-flex">
            <label
              htmlFor="file"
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
            <Button type="submit" className="btnPurble post">
              <i className="fa-solid fa-pen-to-square"></i>
            </Button>
          </div>
        </Form>
      </div>
    </>
  );
}

export default Post;
