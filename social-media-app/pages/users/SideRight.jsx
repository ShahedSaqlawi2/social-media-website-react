import React, { useContext } from "react";
import UserProfile from "./UserProfile";
import { Col } from "react-bootstrap";
// import Setting from "./Setting";
import UsersActive from "./UsersActive";
function SideRight() {
  return (
    <Col lg={3}>
      <div className="d-flex flex-column gap-3">
        <UserProfile />
        <UsersActive />
      </div>
    </Col>
  );
}

export default SideRight;
