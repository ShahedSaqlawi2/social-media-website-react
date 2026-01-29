import React, { useContext } from "react";
import { Col } from "react-bootstrap";

import Post from "../postPage/CreatePost";
import PostPage from "../postPage/AllPost";
import { PostContext } from "../../context/Post";
function CenterSide() {
  const { userPost } = useContext(PostContext);

  return (
    <>
      <Col lg={6} className="order-md-1 order-2">
        <div className="d-flex flex-column gap-3">
          <Post />
          <PostPage userPost={userPost} />
        </div>
      </Col>
    </>
  );
}

export default CenterSide;
