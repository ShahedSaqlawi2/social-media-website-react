import React from "react";
import { Col, Row } from "react-bootstrap";
import Container from "react-bootstrap/Container";
import { useTranslation } from "react-i18next";
// import IMG from "../../assets/DIV-77.svg";
import { Link } from "react-router-dom";

function Error() {
  const { t } = useTranslation();
  return (
    <section className="Error sectionPadding">
      <Container>
        <Row className="justify-content-center">
          <Col md={6}>
            <div className="d-flex flex-column gap-3 align-items-center justify-content-center card postCard">
              <div className="errorTitle">
                <h1>{t("404")}</h1>
              </div>
              <h1>{t("Sorry, page not found")}</h1>
              <div className="erroText text-center">
                <p>
                  {t(
                    "It appears that the page you are looking for is not found or has been moved. Please check the link and try again."
                  )}
                </p>
              </div>
              <div className="VisitProfile">
                <Link to="/">{t("Homepage")}</Link>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default Error;
