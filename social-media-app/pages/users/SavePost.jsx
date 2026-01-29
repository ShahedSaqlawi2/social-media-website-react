import React, { useContext } from "react";
import PostsCard from "../postPage/PostsCard";
import { PostContext } from "../../context/Post";
import { useTranslation } from "react-i18next";
import { Col, Container, Row } from "react-bootstrap";
import SideRight from "./SideRight";
import UserFriends from "./UserFriends";
import RightSide from "../landingPages/RightSide";
import LeftSide from "../landingPages/LeftSide";

function SavePost() {
  const { savePostItem } = useContext(PostContext);
  const { t } = useTranslation();
  return (
    <>
      <section className="sectionPadding">
        <Container>
          <Row className="rowGap justify-content-center">
            <LeftSide />
            <Col lg="6">
              {savePostItem.length === 0 ? (
                <div className="card text-center postCard">
                  <p>{t("No saved posts yet")}</p>
                </div>
              ) : (
                <>
                  <Row className="rowGap">
                    <Col lg="12">
                      <div
                        className="d-flex align-items-center gap-2"
                        to="/savePost"
                      >
                        <i className="fa-solid fa-bookmark"></i>
                        <h3>{t("Saved posts")}</h3>
                      </div>
                    </Col>
                    {savePostItem.map((post) => {
                      return <PostsCard userPost={post} key={post.id} />;
                    })}
                  </Row>
                </>
              )}
            </Col>
            <RightSide />
          </Row>
        </Container>
      </section>
    </>
  );
}

export default SavePost;
