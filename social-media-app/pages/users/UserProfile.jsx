import React, { useContext } from "react";
import { UserContext } from "../../context/User";
import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import profileImage from "../../src/assets/noProfileImage.png";
import { PostContext } from "../../context/Post";

function UserProfile() {
  const { t } = useTranslation();
  const { Allusers, userCheckIn } = useContext(UserContext);
  const { userPost } = useContext(PostContext);

  const params = useParams();
  const userId = Number(params.id);
  const userText = Allusers.find((user) => user.id === userId);
  const upostData = userPost.filter((post) => post.userId === userId);
  const IsUserLog = userId === userCheckIn.userId;
  const UserFriends = Allusers.filter((user) => user.id != userId);

  return (
    <>
      <div className="profileCard d-flex flex-column gap-3 position-relative align-items-start">
        <div className="d-flex justify-content-between align-items-center  flex-row w-100">
          <div className="userProfileImage">
            <img
              src={userText.file ? userText.file : profileImage}
              alt="profile"
              className="img-fluid"
            />
          </div>
          <div className="d-flex flex-column gap-1 text-center">
            <h4>{UserFriends.length}</h4>
            <h5>{t("Friends")}</h5>
          </div>

          <div className="d-flex">
            <p>
              {userText.firstName} {userText.lastName}
            </p>
          </div>
          <div className="d-flex flex-column gap-1 text-center">
            <h4>{upostData.length}</h4>
            <h5>{t("Posts")}</h5>
          </div>
        </div>
        <div className="userBio">
          <p>{userText.bio}</p>
        </div>
        {IsUserLog && (
          <div className="VisitProfile">
            <Link to={`/Edit/${userText.id}`}>{t("Edit Profile")}</Link>
          </div>
        )}
      </div>
    </>
  );
}

export default UserProfile;
