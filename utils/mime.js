export const isImage = (mimetype) => {
  return /^image\/.+/.test(mimetype);
};

export const isVideo = (mimetype) => {
  return /^video\/.+/.test(mimetype);
};
