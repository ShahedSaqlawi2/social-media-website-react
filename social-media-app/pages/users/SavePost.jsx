import React, { useContext } from "react";
import PostsCard from "../postPage/PostsCard";
import { PostContext } from "../../context/Post";
import { useTranslation } from "react-i18next";
import { Col, Container, Row } from "react-bootstrap";
import LeftSide from "../landingPages/LeftSide";
import { UserContext } from "../../context/User";

function SavePost() {
  const { savePostItem } = useContext(PostContext);
  const { userCheckIn } = useContext(UserContext);
  const { t } = useTranslation();
  const savedPostUser = savePostItem.filter((post) =>
    post.savedBy?.includes(userCheckIn?.userId)
  );

  console.log(savePostItem, "savePostItem");
  console.log(userCheckIn, "userCheckIn");
  console.log(savedPostUser, "savedPostUser");
  return (
    <>
      <section className="sectionPadding">
        <Container>
          <Row className="rowGap justify-content-center">
            <LeftSide />
            <Col lg="6">
              {savedPostUser.length === 0 ? (
                <div className="card text-center postCard">
                  <p>{t("No saved posts yet")}</p>
                </div>
              ) : (
                <Row className="rowGap">
                  <Col lg="12">
                    <div className="d-flex align-items-center gap-2">
                      <i className="fa-solid fa-bookmark"></i>
                      <h3>{t("Saved posts")}</h3>
                    </div>
                  </Col>

                  {savedPostUser.map((post) => (
                    <PostsCard userPost={post} key={post.id} />
                  ))}
                </Row>
              )}
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
}

export default SavePost;
