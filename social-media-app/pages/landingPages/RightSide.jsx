import { Col } from "react-bootstrap";
import React, { useContext } from "react";
import { UserContext } from "../../context/User";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
function RightSide() {
  const { Allusers, userCheckIn } = useContext(UserContext);
  const userText = Allusers.find((user) => user.id === userCheckIn.id);

  const { t } = useTranslation();

  return (
    <>
      <Col lg={3} className="order-md-2 order-1">
        <div className="fixedCard">
          <div className="card postCard d-flex flex-column gap-2 align-items-start">
            <h3>{t("Intro")}</h3>
            <div className="d-flex flex-column gap-2 profileData align-items-start">
              <div className="d-flex align-items-center gap-1">
                <i className="fa-solid fa-at"></i>
                <p>
                  {userText?.firstName}
                  {userText?.lastName}
                </p>
              </div>
              <div className="d-flex align-items-center gap-1">
                <i className="fa-solid fa-envelope"></i>
                <p>{userText?.email}</p>
              </div>
              <div className="d-flex align-items-center gap-1 phoneuser">
                <i className="fa-solid fa-phone"></i>
                <p>{userText?.phoneNumber}</p>
              </div>
              <div className="VisitProfile">
                <Link to={`/profile/${userText?.id}`}>{t("My Profile")}</Link>
              </div>
            </div>
          </div>
        </div>
      </Col>
    </>
  );
}
export default RightSide;
