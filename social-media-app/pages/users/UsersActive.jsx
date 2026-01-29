import React from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

function UsersActive() {
  const { t } = useTranslation();

  return (
    <div className="d-flex flex-column gap-3">
      <h3>{t("Quick Access")}</h3>

      <ul className="userActivites d-flex flex-column gap-2">
        <li>
          <Link className="d-flex align-items-center gap-2" to="/savePost">
            <i className="fa-solid fa-bookmark"></i>
            {t("Saved posts")}
          </Link>
        </li>

        <li>
          <Link className="d-flex align-items-center gap-2">
            <i className="fa-solid fa-cake-candles"></i>
            {t("Birthdays")}
          </Link>
        </li>
      </ul>
    </div>
  );
}

export default UsersActive;
