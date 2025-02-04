import { request } from "./api";
import { API_URL } from "../env";
import { apiMethod } from "@/constants";

const enum url {
  root = `${API_URL}/team`,
  inviteMembers = `${url.root}/invite`,
  verifyInvite = `${url.inviteMembers}/verify`,
  teamGroup = `${url.root}/group`,
  teamGroups = `${url.root}/groups`,
  teamMember = `${url.root}/member`,
  addMembers = `${url.teamGroup}/add-members`,
  removeMembers = `${url.teamGroup}/remove-members`,
  removeMemberFromBusiness = `${url.root}/remove-member`,
  pauseOrder = `${url.root}/pause-member`,
  unPauseOrder = `${url.root}/unpause-member`,
  toggleActive = `${url.teamMember}/toggle-active`,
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
  accepted: true;
  invitee: InviteeProps;
}

interface MemberInviteProps {
  email: string;
  role?: string;
}

interface InviteMemberRequestBody {
  invitees: MemberInviteProps[];
}

export interface TeamGroup {
  name: string;
  teamMemberIds: number[];
  management_percentage: number;
  member_percentage: number;
  groupId?: number;
}

export interface UpdateTeamGroup {
  name: string;
  member_percentage: number;
  management_percentage: number;
  groupId: number;
}

export interface RemoveMembers {
  groupId: number;
  teamMemberIds: number[];
}

export interface RemoveMemberFromBusiness {
  teamMemberId: number;
}

export interface PauseOrderProps {
  teamMemberId: number;
  pauseOrderTill?: string;
}

export interface FetchTeamProps {
  groupId?: number | string;
  status?: "ACTIVE" | "INACTIVE";
  orderStatus?: "ACTIVE" | "PAUSED";
  page?: number;
  limit?: number;
}

export const FetchTeamMembers = (data: FetchTeamProps) => {
  return request(url.root, data, apiMethod.GET);
};

export const inviteMembers = (data: InviteMemberRequestBody) => {
  return request(url.inviteMembers, data, apiMethod.POST);
};

export const verifyInvite = (token: string) => {
  return request(url.verifyInvite, { token }, apiMethod.POST);
};

export const createTeamGroup = (data: TeamGroup) => {
  return request(url.teamGroup, data, apiMethod.POST);
};

export const updateTeamGroup = (data: UpdateTeamGroup) => {
  return request(url.teamGroup, data, apiMethod.PATCH);
};

export const getTeamGroups = () => {
  return request(url.teamGroups, {}, apiMethod.GET);
};

export const removeMemberFromGroup = (data: RemoveMembers) => {
  return request(url.removeMembers, data, apiMethod.POST);
};

export const addMemberToGroup = (data: RemoveMembers) => {
  return request(url.addMembers, data, apiMethod.POST);
};

export const removeMemberFromBusiness = (data: RemoveMemberFromBusiness) => {
  return request(url.removeMemberFromBusiness, data, apiMethod.DELETE);
};

export const FetchTeamMembersById = (data: { teamMemberId: number }) => {
  return request(url.teamMember, data, apiMethod.GET);
};

export const pauseMemberOrders = (data: PauseOrderProps) => {
  return request(url.pauseOrder, data, apiMethod.POST);
};

export const unPauseMemberOrders = (data: PauseOrderProps) => {
  return request(url.unPauseOrder, data, apiMethod.POST);
};

export const toggleMemberActive = (data: PauseOrderProps) => {
  return request(url.toggleActive, data, apiMethod.POST);
};

export const deleteGroup = (data: {groupId: number}) => {
  return request(url.teamGroup, data, apiMethod.DELETE);
}