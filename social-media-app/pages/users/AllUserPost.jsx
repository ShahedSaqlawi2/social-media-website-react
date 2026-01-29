import React, { useContext } from "react";
import { useParams } from "react-router-dom";
import { Col } from "react-bootstrap";
import PostPage from "../postPage/AllPost";
import Post from "../postPage/CreatePost";
import { UserContext } from "../../context/User";
import { useTranslation } from "react-i18next";
import { PostContext } from "../../context/Post";

function AllUserPost() {
  const params = useParams();
  const userId = Number(params.id);
  const { userCheckIn } = useContext(UserContext);
  const { userPost } = useContext(PostContext);

  const IsUserLog = userId === userCheckIn.userId;
  const upostData = userPost.filter((post) => post.userId === userId);
  const { t } = useTranslation();
  // console.log(upostData, "upostData");

  return (
    <Col lg={6}>
      <div className="d-flex flex-column gap-3">
        {IsUserLog && <Post />}

        {upostData.length === 0 ? (
          <div className="card text-center postCard">
            <p>
              {IsUserLog
                ? t("No posts Yet, Share your first moment")
                : t("This user has not shared any posts yet")}
            </p>
          </div>
        ) : (
          <PostPage userPost={upostData} />
        )}
      </div>
    </Col>
  );
}

export default AllUserPost;
