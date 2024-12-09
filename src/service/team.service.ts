import { request } from "./api";
import { API_URL } from "../env";
import { apiMethod } from "@/constants";

const enum url {
  root = `${API_URL}/team`,
  inviteMembers = `${url.root}/invite`,
  verifyInvite = `${url.inviteMembers}/verify`,
}

export interface InviteeProps {
  id: number;
  first_name: string;
  last_name: string;
  address: string;
  email: string;
  phone_no: string;
  avatarUrl: string;
}

export interface TeamMemberProps {
  id: number;
  email: string;
  token: string;
  accepted: true,
  invitee: InviteeProps
}

interface MemberInviteProps {
  email: string;
  role?: string;
}

interface InviteMemberRequestBody {
  invitees: MemberInviteProps[];
}

export const FetchTeamMembers = () => {
  return request(url.root, {}, apiMethod.GET);
};

export const inviteMembers = (data: InviteMemberRequestBody) => {
  return request(url.inviteMembers, data, apiMethod.POST);
};

export const verifyInvite = (token:string) => {
    return request(url.verifyInvite, {token}, apiMethod.POST);

}
