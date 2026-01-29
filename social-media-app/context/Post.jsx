import { createContext, useState, useEffect, useContext } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";
import { UserContext } from "./User";
export const PostContext = createContext();

export const PostProvider = ({ children }) => {
  const { userCheckIn } = useContext(UserContext);
  const { t } = useTranslation();

  const [userPost, setUserPost] = useState(() => {
    return JSON.parse(localStorage.getItem("userPost")) || [];
  });

  useEffect(() => {
    if (userPost.length === 0) {
      localStorage.removeItem("userPost");
    } else {
      localStorage.setItem("userPost", JSON.stringify(userPost));
    }
  }, [userPost]);

  const deletePost = (id, setUserPost, message) => {
    setUserPost((prev) => prev.filter((item) => item.id !== id));
    toast.success(message, {
      position: "top-center",
    });
  };

  const [savePostItem, setSavePostItem] = useState(() => {
    return JSON.parse(localStorage.getItem("savePostItem")) || [];
  });
  useEffect(() => {
    if (savePostItem.length === 0) {
      localStorage.removeItem("savePostItem");
    } else {
      localStorage.setItem("savePostItem", JSON.stringify(savePostItem));
    }
  }, [savePostItem]);

  const SavePost = (post) => {
    const savedPost = savePostItem.find((p) => p.id === post.id);

    if (savedPost) {
      const userHasSaved = savedPost.savedBy?.includes(userCheckIn.userId);

      if (userHasSaved) {
        toast.success(t("post removed from saved"), { position: "top-center" });
        setSavePostItem((prev) =>
          prev.map((p) =>
            p.id === post.id
              ? {
                  ...p,
                  savedBy: p.savedBy.filter((id) => id !== userCheckIn.userId),
                }
              : p
          )
        );
      } else {
        toast.success(t("your post saved successfully"), {
          position: "top-center",
        });
        setSavePostItem((prev) =>
          prev.map((p) =>
            p.id === post.id
              ? {
                  ...p,
                  savedBy: [...(p.savedBy || []), userCheckIn.userId],
                }
              : p
          )
        );
      }
    } else {
      toast.success(t("your post saved successfully"), {
        position: "top-center",
      });
      setSavePostItem((prev) => [
        ...prev,
        {
          ...post,
          savedBy: [userCheckIn.userId],
        },
      ]);
    }
  };

  return (
    <PostContext.Provider
      value={{
        userPost,
        setUserPost,
        deletePost,
        savePostItem,
        SavePost,
        setSavePostItem,
      }}
    >
      {children}
    </PostContext.Provider>
  );
};
