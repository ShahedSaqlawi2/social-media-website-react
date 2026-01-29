export const handleFileChange = (e, setPost, setPreviewPhoto) => {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onloadend = () => {
    setPost((prev) => ({ ...prev, file: reader.result }));
    if (setPreviewPhoto) setPreviewPhoto(reader.result);
  };
  reader.readAsDataURL(file);
};
