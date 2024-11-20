import { request } from "./api";
import { API_URL } from "../env";
import { apiMethod } from "@/constants";

const enum url {
  root = `${API_URL}/team`,
  inviteMembers = `${url.root}/invite`,
}

interface InviteMemberRequestBody {
  emails: string[];
}

export const FetchTeamMembers = () => {
  return request(url.root, {}, apiMethod.GET);
};

export const inviteMembers = (data: InviteMemberRequestBody) => {
  return request(url.inviteMembers, data, apiMethod.POST);
};
