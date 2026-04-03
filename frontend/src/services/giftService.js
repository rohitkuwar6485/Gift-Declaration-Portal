import api from "./api";

export const getPendingDeclarations = async (role) => {
  switch (role) {
    case "HR":
      return api.get("/gifts/hr/pending");
    case "HOD":
      return api.get("/gifts/hod/pending");
    case "Compliance Officer":
      return api.get("/gifts/compliance/pending");
    default:
      throw new Error("Invalid role");
  }
};

export const approveOrRejectDeclaration = async (
  role,
  declarationId,
  decision,
  comment
) => {
  let url;

  switch (role) {
    case "HR":
      url = `/gifts/hr-approval/${declarationId}`;
      break;
    case "HOD":
      url = `/gifts/hod-approval/${declarationId}`;
      break;
    case "Compliance Officer":
      url = `/gifts/compliance-approval/${declarationId}`;
      break;
    default:
      throw new Error("Invalid role");
  }

  return api.put(url, { decision, comment });
};

//show All Gift
export const getAllGifts = async () => {
  const res = await api.get("/gifts");
  return res.data;
};