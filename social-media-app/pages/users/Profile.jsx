import { useContext } from "react";
import AllUserPost from "./AllUserPost";
import { Container, Row } from "react-bootstrap";
import UserFriends from "./UserFriends";
import SideRight from "./SideRight";
import { PostContext } from "../../context/Post";

function Profile() {
  const { userPost } = useContext(PostContext);

  return (
    <section className="sectionPadding">
      <Container>
        <Row className="rowGap">
          <SideRight />
          <AllUserPost userPost={userPost} />
          <UserFriends />
        </Row>
      </Container>
    </section>
  );
}

export default Profile;
