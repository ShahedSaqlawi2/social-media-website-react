export const EditPost = (e, oldSet, newData, setShow) => {
  e.preventDefault();
  oldSet((prev) =>
    prev.map((post) =>
      post.id === newData.id ? { ...post, ...newData } : post
    )
  );
  if (setShow) {
    setShow(false);
  }
};
