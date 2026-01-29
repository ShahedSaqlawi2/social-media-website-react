import React, { useState, useContext, useEffect } from "react";
import { UserContext } from "../../context/User";
import profileImage from "../../src/assets/noProfileImage.png";
import { Col } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

function UserFriends() {
  const { Allusers, userCheckIn } = useContext(UserContext);
  const friendUser = Allusers.filter((user) => user.id !== userCheckIn.userId);

  const [search, setSearch] = useState("");
  const [searchData, setSearchData] = useState(friendUser);
  const navigate = useNavigate();
  useEffect(() => {
    setSearchData(friendUser);
  }, [friendUser]);

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearch(value);
    if (value.trim().length >= 3) {
      const filteredFriends = friendUser.filter((user) =>
        user.firstName.includes(value.trim())
      );
      setSearchData(filteredFriends);
    } else {
      setSearchData(friendUser);
    }
  };

  const showProfile = (id) => {
    navigate(`/profile/${id}`);
  };
  const { t } = useTranslation();
  return (
    <Col lg={3}>
      <div className="d-flex flex-column gap-3 card postCard">
        <div className="d-flex align-items-center gap-3">
          <div className="purbleBox">
            <i className="fa-solid fa-users"></i>
          </div>
          <h3>
            {t("Your friends")}- ({searchData.length})
          </h3>
        </div>
        <form className="d-flex align-items-center position-relative searchFreinds">
          <input
            type="search"
            value={search}
            onChange={handleSearch}
            className="form-control"
            placeholder={`${t("Search")}`}
          />
          <div className="searchIcon">
            <i className="fa-solid fa-magnifying-glass"></i>
          </div>
        </form>
        <div className="d-flex flex-lg-column flex-row gap-3 friendsList">
          {searchData.length > 0 ? (
            <>
              {searchData.map((user) => (
                <div
                  className="d-flex align-items-center flex-row  justify-content-lg-between gap-3"
                  key={user.id}
                  onClick={() => showProfile(user.id)}
                >
                  <div className="d-flex align-items-center gap-2">
                    <div className="profileImage">
                      <img
                        src={user.file ? user.file : profileImage}
                        alt="profile"
                        className="img-fluid"
                      />
                    </div>
                    <p>{user.firstName}</p>
                  </div>

                  <div className="chatFriend">
                    <i className="fa-solid fa-message"></i>
                  </div>
                </div>
              ))}
            </>
          ) : (
            <div className="text-center">
              <p>{t("You dont have friends")}</p>
            </div>
          )}
        </div>
      </div>
    </Col>
  );
}

export default UserFriends;
