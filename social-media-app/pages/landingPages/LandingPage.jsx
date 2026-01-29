import React from "react";
import Container from "react-bootstrap/Container";
import LeftSide from "./LeftSide";
import CenterSide from "./CenterSide";
import RightSide from "./RightSide";

function LandingPage() {
  return (
    <>
      <div className="sectionPadding">
        <Container>
          <div className="row rowGap justify-content-center">
            <LeftSide />
            <CenterSide />
            <RightSide />
          </div>
        </Container>
      </div>
    </>
  );
}

export default LandingPage;
