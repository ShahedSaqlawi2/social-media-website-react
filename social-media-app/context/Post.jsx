import { createContext, useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";

export const PostContext = createContext();

export const PostProvider = ({ children }) => {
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
    setSavePostItem((prev) => {
      const isSaved = prev.some((p) => p.id === post.id);
      if (!isSaved) {
        toast.success(t("your post saved successfully"), {
          position: "top-center",
        });
        return [...prev, post];
      }

      toast.success(t("post removed from saved"), {
        position: "top-center",
      });

      return prev.filter((p) => p.id !== post.id);
    });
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
