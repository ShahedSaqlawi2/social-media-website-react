import React from "react";
import { Col } from "react-bootstrap";
import UsersActive from "../users/UsersActive";
function LeftSide() {
  return (
    <>
      <Col lg={3} className="order-md-0 order-1">
        <div className="d-flex flex-column gap-3">
          <div className="d-lg-flex  flex-column d-none gap-3">
            <UsersActive />
          </div>
        </div>
      </Col>
    </>
  );
}

export default LeftSide;
