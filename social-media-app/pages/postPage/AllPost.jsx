import PostsCard from "./PostsCard";
import { useContext } from "react";
import { UserContext } from "../../context/User";
import { Row } from "react-bootstrap";
import { useTranslation } from "react-i18next";
function PostPage({ userPost }) {
  const { Allusers } = useContext(UserContext);
  const postsWithUsers = userPost.map((post) => ({
    ...post,
    user: Allusers.find((user) => user.id === post.userId),
  }));
  const { t } = useTranslation();
  return (
    <div className="d-flex flex-column gap-3">
      <Row className="rowGap">
        {postsWithUsers.length === 0 ? (
          <div className="text-center">
            <p>{t("No posts yet")}</p>
          </div>
        ) : (
          [...postsWithUsers]
            .reverse()
            .map((post) => <PostsCard key={post.id} userPost={post} />)
        )}
      </Row>
    </div>
  );
}

export default PostPage;
