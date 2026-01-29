import React, { useContext } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { UserContext } from "../../context/User";

function UsersActive() {
  const { t } = useTranslation();
  const { Allusers } = useContext(UserContext);

  const today = new Date();

  const isSameDayMonth = (date1, date2) => {
    const d1 = new Date(date1);
    const d2 = new Date(date2);

    return d1.getDate() === d2.getDate() && d1.getMonth() === d2.getMonth();
  };

  const userBirthday = Allusers.filter((user) =>
    isSameDayMonth(user.birthday, today)
  );

  return (
    <>
      <div className="d-flex flex-column gap-3">
        <h3>{t("Quick Access")}</h3>

        <ul className="userActivites d-flex flex-column gap-2">
          <li>
            <Link className="d-flex align-items-center gap-2" to="/savePost">
              <i className="fa-solid fa-bookmark"></i>
              {t("Saved posts")}
            </Link>
          </li>
        </ul>
      </div>

      <div className="d-flex flex-column gap-3">
        <h3>{t("Birthdays")}</h3>

        {userBirthday.length === 0 && <span>{t("No birthdays today")}</span>}

        {userBirthday.map((user) => (
          <div key={user.id}>🎂 {user.firstName}</div>
        ))}
      </div>
    </>
  );
}

export default UsersActive;
