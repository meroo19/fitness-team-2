import axiosInstance from "@/lib/Axios/axiosInstance";

export const getProfile = async () => {
  const res = await axiosInstance.get("/Api/profile");
  return res.data;
};

export const getProfileHeader = async () => {
  const res = await axiosInstance.get("/Api/profile");
  return res.data;
};

export const getProfileOverview = async () => {
  const upload = await axiosInstance.get("/Api/profile/upload-image");
  const remove = await axiosInstance.get("/Api/profile/removeImage");

  return {
    uploadimage: upload.data,
    removeimage: remove.data,
  };
};

export const getPersonalInfor = async () => {
  const res = await axiosInstance.get("/Api/profile/fitness-profile");
  return res.data;
};

export const getUpcomingSessions = async () => {
  const res = await axiosInstance.get("/Api/profile/sessions");
  return res.data;
};

export const getMyPackage = async () => {
  const res = await axiosInstance.get("/Api/profile/packages");
  return res.data;
};

export const getProgressActivity = async () => {
  const res = await axiosInstance.get("/Api/profile/progress-activity");
  return res.data;
};

export const getBillingPage = async () => {
  const res = await axiosInstance.get("/Api/profile/payment-methods");
  return res.data;
};

export const getChangePassword = async () => {
  const res = await axiosInstance.get("/Api/profile/change-password");
  return res.data;
};