export const optimizeCloudinaryImage = (url, width = 440) => {
  if (!url || !url.includes("/image/upload/")) {
    return url;
  }

  return url.replace(
    "/image/upload/",
    `/image/upload/f_auto,q_auto,w_${width},c_limit/`,
  );
};
