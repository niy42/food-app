import { request } from "./api";
import { apiMethod } from "@/constants";

const apiUrl = process.env.NEXT_PUBLIC_API_URL || "";

const root = `${apiUrl}/team`;
const inviteMembersUrl = `${root}/invite`;
const teamGroup = `${root}/group`;
const teamGroups = `${root}/groups`;
const url = {
  verifyInvite: `${inviteMembersUrl}/verify`,
  teamMember: `${root}/member`,
  addMembers: `${teamGroup}/add-members`,
  removeMembers: `${teamGroup}/remove-members`,
  removeMemberFromBusiness: `${root}/remove-member`,
  pauseOrder: `${root}/pause-member`,
  unPauseOrder: `${root}/unpause-member`,
  toggleActive: `${root}/member/toggle-active`,
};

export interface InviteeProps {
  id: number;
  first_name: string;
  last_name: string;
  address: string;
  email: string;
  phone_no: string;
  avatarUrl: string;
  isActive?: boolean;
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
  pauseOrderTill?: string | null;
}

export interface FetchTeamProps {
  groupId?: number | string;
  status?: "ACTIVE" | "INACTIVE";
  orderStatus?: "ACTIVE" | "PAUSED";
  page?: number;
  limit?: number;
}

export const FetchTeamMembers = (data: FetchTeamProps) => {
  return request(root, data, apiMethod.GET);
};

export const inviteMembers = (data: InviteMemberRequestBody) => {
  return request(inviteMembersUrl, data, apiMethod.POST);
};

export const verifyInvite = (token: string) => {
  return request(url.verifyInvite, { token }, apiMethod.POST);
};

export const createTeamGroup = (data: TeamGroup) => {
  return request(teamGroup, data, apiMethod.POST);
};

export const updateTeamGroup = (data: UpdateTeamGroup) => {
  return request(teamGroup, data, apiMethod.PATCH);
};

export const getTeamGroups = () => {
  return request(teamGroups, {}, apiMethod.GET);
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

export const FetchTeamMembersById = (data: { teamMemberId: number|string }) => {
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

export const deleteGroup = (data: { groupId: number }) => {
  return request(teamGroup, data, apiMethod.DELETE);
};

export const inviteBulkTeamMembers = (data: File | FormData) => {
  return request(`${inviteMembersUrl}/bulk`, data, apiMethod.POST, {
    isFormData: true,
  });
};
