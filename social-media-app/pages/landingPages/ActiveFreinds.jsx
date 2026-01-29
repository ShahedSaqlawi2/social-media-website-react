import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { UserContext } from "../../context/User";
import profileImage from "../../src/assets/noProfileImage.png";
import { Link } from "react-router-dom";

function ActiveFreinds() {
  const { Allusers, userCheckIn } = useContext(UserContext);
  const { t } = useTranslation();

  const friendUser = Allusers.filter((user) => user.id !== userCheckIn.userId);

  console.log(friendUser, "friendUser");

  return (
    <div className="d-flex flex-column gap-3 activeFreiends">
      <h3>{t("Active Friends")}</h3>

      {friendUser.length > 0 ? (
        <>
          <p>{t("Your friends are active , say hi")}</p>
          <div className="d-flex align-items-center gap-3">
            {friendUser.map((friend) => (
              <Link
                to={`/profile/${friend.id}`}
                className="d-flex flex-column align-items-center gap-2"
                key={friend.id}
              >
                <div className="profileImage">
                  <img
                    src={friend.file ? friend.file : profileImage}
                    className="img-fluid"
                  />
                  <div className="active"></div>
                </div>
                <span>{friend.firstName}</span>
              </Link>
            ))}
          </div>
        </>
      ) : (
        <p>{t("You dont have any friends")}</p>
      )}
    </div>
  );
}

export default ActiveFreinds;
