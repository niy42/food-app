/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState, useEffect, ChangeEvent } from "react";
import IconButton from "@mui/material/IconButton";
import Checkbox from "@mui/material/Checkbox";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Typography from "@mui/material/Typography";
import Paper from "@mui/material/Paper";
import KeyboardArrowUpIcon from "@/assets/svg/chevron-up.svg";
import KeyboardArrowDownIcon from "@/assets/svg/dropdown-chevron-down.svg";
import { PFBadge } from "../PFBadge/pfBadge";
import { PFAvatarVisual } from "../PFAvatarVisual";
import { PFDropdown } from "../PFDropdown";
//import { DropdownOptionProps } from "@/utils/interfaces";
import { PFModal } from "../PFModal";
import { CreateTeamModal } from "@/screens/DashboardTeams/TeamModals/createTeamModal";
import InviteIcon from "@/assets/svg/user-plus.svg";
import AddIcon from "@/assets/svg/plus.svg";
import EmptyState from "@/assets/svg/empty-orders-state.svg";
import { CircularProgress, Skeleton } from "@mui/material";
import useCustomTableActions from "./useCustomTableActions";
import PauseOrderModal from "./Modals/PauseOrderModal/pauseOrderModal";
import MoveTeamMember from "./Modals/MoveTeamMember/moveTeamMember";
import RemoveTeamMember from "./Modals/RemoveTeamMember/removeTeamMember";
import MakeMembersInactive from "./Modals/MakeMembersInactive/makeMembersInactive";
import RemoveFromTeam from "./Modals/RemoveFromTeam/removeFromTeam";
import MakeMembersActive from "./Modals/MakeMembersActive/makeMembersActive";
import ActivateOrderModal from "./Modals/ActivateOrderModal/activateOrderModal";
import DP from "@/assets/image/user-default.png";
import DeleteGroupModal from "./Modals/DeleteGroupModal/deleteGroupModal";
import { useRouter } from "next/navigation";

interface Invitee {
  id: number;
  first_name: string;
  last_name: string;
  address: string;
  email: string;
  phone_no: string;
  avatarUrl: string;
}

interface TeamMember {
  teamMemberId: number;
  groupMemberId: number;
  name: string;
  email?: string;
  status: string;
  isChecked?: boolean;
  orderStatus: string;
  role: string;
  image?: string;
  unverified?: boolean;
  accepted?: boolean;
  token?: string;
  invitee?: Invitee;
}

export interface Group {
  groupId: number;
  groupName: string;
  isChecked?: boolean;
  members: TeamMember[];
}

function GroupRow({
  group,
  groupIndex,
  // groupState,
  onGroupCheckboxChange,
  onMemberCheckboxChange,
  // openTeamModal,
  // openInviteTeamModal,
  // closeTeamModal,
  // closeInviteTeamModal,
  // isCreateTeamModalOpen,
  // isInviteTeamModalOpen,
  isOpen,
  onToggle,
  handleFetchTeamGroup,
  allGroup,
  teamMembers,
}: {
  group: Group;
  allGroup?: Group[];
  groupIndex: number;
  groupState: {
    groupChecked: boolean;
    memberChecked: { [memberIndex: number]: boolean };
  };
  onGroupCheckboxChange: (groupIndex: number, checked: boolean) => void;
  onMemberCheckboxChange: (
    groupIndex: number,
    memberIndex: number,
    checked: boolean
  ) => void;
  openTeamModal: () => void;
  openInviteTeamModal: () => void;
  closeTeamModal: () => void;
  closeInviteTeamModal: () => void;
  isCreateTeamModalOpen?: boolean | undefined;
  isInviteTeamModalOpen: boolean;
  isOpen: boolean;
  onToggle: () => void;
  handleFetchTeamGroup: () => void;
  teamMembers?: any;
}) {
  const {
    groupMembersOptionsArray,
    isPauseOrderOpen,
    closePauseOrderModal,
    selectedMember,
    selectedGroup,
    isMoveMemberOpen,
    closeMoveMemberModal,
    isRemoveMemberOpen,
    closeRemoveMemberModal,
    isMakeMemberInactiveOpen,
    closeMakeMemberInactiveModal,
    isRemoveFromTeamOpen,
    closeRemoveFromTeamModal,
    isMakeMemberActiveOpen,
    closeMakeMemberActiveModal,
    isActivateOrderOpen,
    closeActivateOrderModal,
    alignDialog,
    offset,
    groupOptionsArray,
    isEditTeamModal,
    setIsEditTeamModal,
    handleClickGroup,
    isDeleteTeamModal,
    loadingMemberId,
    setIsDeleteTeamModal,
  } = useCustomTableActions();
  const router = useRouter();
  return (
    <>
      <TableRow
        className="bg-white border-0 border-none !rounded-full"
        sx={{ borderRadius: "20% !important" }}
      >
        <TableCell
          sx={{ borderBottom: "0px" }}
          className="flex gap-4 border-0 border-none !rounded-full p-1 pl-4"
        >
          <Typography
            component="div"
            className="text-xs flex flex-row items-center text-textColor font-medium"
          >
            <Checkbox
              checked={!!group?.isChecked}
              // indeterminate={isIndeterminate}
              onChange={(e) => {
                onGroupCheckboxChange(groupIndex, e.target.checked);
              }}
              sx={{
                padding: 0,
                marginRight: "8px",
                "& .MuiSvgIcon-root": {
                  fontSize: 16,
                },
              }}
            />
            {group.groupName}
          </Typography>

          <IconButton
            aria-label="expand group"
            size="small"
            onClick={onToggle}
            className="text-textColor"
          >
            {isOpen ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
          </IconButton>
        </TableCell>
        <TableCell sx={{ borderBottom: "0px" }} />
        <TableCell sx={{ borderBottom: "0px" }} />
        <TableCell sx={{ borderBottom: "0px" }} />
        <TableCell
          sx={{ borderBottom: "0px" }}
          className="flex gap-4 border-0 border-none !rounded-full p-1 pl-4"
        >
          <div>
            <PFDropdown
              options={groupOptionsArray}
              triggerComponent={
                <button onClick={() => handleClickGroup(group)}>
                  <span className="font-extrabold"> ...</span>
                </button>
              }
              itemClassName="!px-0 !py-0"
              itemTextClassName="!px-3 !py-[5px] w-full !justify-start"
              alignDialog={alignDialog}
              offset={offset}
            />
          </div>
        </TableCell>
      </TableRow>
      {isOpen
        ? group.members.map((member, memberIndex) => {
            const memberDropdownOptions = groupMembersOptionsArray(
              member,
              group
            );
            return (
              <TableRow
                key={memberIndex}
                className={`bg-white ${
                  memberIndex === 0 && "border-t border-solid border-otpBorder"
                }`}
              >
                <TableCell className="p-1 pl-8 ">
                  <Typography
                    component="div"
                    className="text-xs flex flex-row items-center text-textColor font-medium"
                  >
                    {!member?.unverified && (
                      <Checkbox
                        checked={!!member.isChecked}
                        onChange={(e) => {
                          onMemberCheckboxChange(
                            groupIndex,
                            memberIndex,
                            e.target.checked
                          );
                        }}
                        sx={{
                          padding: 0,
                          marginRight: "8px",
                          "& .MuiSvgIcon-root": {
                            fontSize: 16,
                          },
                        }}
                      />
                    )}
                    <div
                      className="flex gap-2 items-center cursor-pointer"
                      onClick={() => {
                        router.push(`/dashboard/teams/${member.teamMemberId}`);
                      }}
                    >
                      <PFAvatarVisual
                        className={`rounded-full border border-solid border-textColor ${
                          member?.unverified && "blur-[6px]"
                        }`}
                        size={30}
                        imageLink={member?.image || DP}
                      />
                      <div className="flex flex-col">
                        <Typography className="!text-sm">
                          {member.name}
                        </Typography>
                        <Typography className="!text-[10px] !text-textColorGray500">
                          {member?.email}
                        </Typography>
                      </div>
                    </div>
                  </Typography>
                </TableCell>
                <TableCell
                  className={`text-center ${
                    member?.unverified && "blur-[6px]"
                  }`}
                >
                  <PFBadge
                    className={`${
                      member.status === "Inactive"
                        ? "bg-warning50 text-warning700"
                        : "bg-success50 text-success700"
                    }   rounded-full font-medium`}
                  >
                    <div className="flex items-center px-2 gap-x-2">
                      <span
                        className={`${
                          member.status === "Inactive"
                            ? "bg-warning500"
                            : "bg-success500"
                        } h-[6px] w-[6px] rounded-full`}
                      />
                      <span>{member.status}</span>
                    </div>
                  </PFBadge>
                </TableCell>
                <TableCell
                  className={`text-center ${
                    member?.unverified && "blur-[6px]"
                  }`}
                >
                  <PFBadge
                    className={`${
                      member.orderStatus === "Off"
                        ? "bg-warning50 text-warning700"
                        : "bg-success50 text-success700"
                    } rounded-full font-medium`}
                  >
                    <div className="flex items-center px-2 gap-x-2">
                      <span
                        className={`${
                          member.orderStatus === "Off"
                            ? "bg-warning500"
                            : "bg-success500"
                        } h-[6px] w-[6px] rounded-full`}
                      />
                      <span>
                        {member.orderStatus === "Off" ? "Paused" : "On"}
                      </span>
                    </div>
                  </PFBadge>
                </TableCell>
                <TableCell
                  className={`text-textColor text-center ${
                    member?.unverified && "blur-[6px]"
                  }`}
                >
                  {member.role}
                </TableCell>
                <TableCell className="font-extrabold">
                  {" "}
                  <div className="!h-5 !w-5">
                    <PFDropdown
                      options={memberDropdownOptions}
                      triggerComponent={
                        loadingMemberId === member?.groupMemberId ? (
                          <CircularProgress
                            className="text-[#F18313]"
                            size={24}
                          />
                        ) : (
                          <button className="font-extrabold">...</button>
                        )
                      }
                      itemClassName="!px-0 !py-0"
                      itemTextClassName="!px-3 !py-[5px] w-full !justify-start"
                      alignDialog={alignDialog}
                      offset={offset}
                    />
                  </div>
                </TableCell>
              </TableRow>
            );
          })
        : null}
      <PFModal
        isOpen={isEditTeamModal}
        onClose={() => setIsEditTeamModal(false)}
        className="p-4 rounded-lg w-[440px]"
        maxHeight={"150vh"}
      >
        <CreateTeamModal
          headerText="Edit groupx"
          buttonActionText="Save changes"
          handleClose={() => setIsEditTeamModal(false)}
          handleFetchTeamGroup={handleFetchTeamGroup}
          selectedGroup={selectedGroup}
          teamMembers={teamMembers}
        />
      </PFModal>
      <PauseOrderModal
        isOpen={isPauseOrderOpen}
        handleClose={closePauseOrderModal}
        member={selectedMember}
        handleFetchTeamGroup={handleFetchTeamGroup}
      />
      <DeleteGroupModal
        isOpen={isDeleteTeamModal}
        handleClose={() => setIsDeleteTeamModal(false)}
        group={selectedGroup}
        handleFetchTeamGroup={handleFetchTeamGroup}
      />
      <ActivateOrderModal
        isOpen={isActivateOrderOpen}
        handleClose={closeActivateOrderModal}
        member={selectedMember}
        handleFetchTeamGroup={handleFetchTeamGroup}
      />
      <MoveTeamMember
        isOpen={isMoveMemberOpen}
        handleClose={closeMoveMemberModal}
        member={selectedMember}
        groups={allGroup}
        handleFetchTeamGroup={handleFetchTeamGroup}
      />
      <RemoveTeamMember
        isOpen={isRemoveMemberOpen}
        handleClose={closeRemoveMemberModal}
        member={selectedMember}
        group={selectedGroup}
        handleFetchTeamGroup={handleFetchTeamGroup}
      />
      <MakeMembersInactive
        isOpen={isMakeMemberInactiveOpen}
        handleClose={closeMakeMemberInactiveModal}
        member={selectedMember}
        handleFetchTeamGroup={handleFetchTeamGroup}
      />
      <MakeMembersActive
        isOpen={isMakeMemberActiveOpen}
        handleClose={closeMakeMemberActiveModal}
        member={selectedMember}
        handleFetchTeamGroup={handleFetchTeamGroup}
      />
      <RemoveFromTeam
        isOpen={isRemoveFromTeamOpen}
        handleClose={closeRemoveFromTeamModal}
        member={selectedMember}
        handleFetchTeamGroup={handleFetchTeamGroup}
      />
    </>
  );
}

export default function PFCustomTable({
  teamGroup,
  openTeamModal,
  openInviteTeamModal,
  closeTeamModal,
  closeInviteTeamModal,
  //isCreateTeamModalOpen,
  isInviteTeamModalOpen,
  isGroupLoading,
  handleFetchTeamGroup,
  teamMembers,
}: {
  teamGroup?: any;
  teamMembers?: any;
  openTeamModal: () => void;
  openInviteTeamModal: () => void;
  closeTeamModal: () => void;
  closeInviteTeamModal: () => void;
  isCreateTeamModalOpen?: boolean;
  isInviteTeamModalOpen: boolean;
  isGroupLoading: boolean;
  handleFetchTeamGroup: () => void;
}) {
  const [groups, setGroups] = useState<any>(null);

  const [openGroupIndex, setOpenGroupIndex] = useState<number | null>(0);
  const handleGroupToggle = (groupIndex: number) => {
    setOpenGroupIndex((prevIndex) =>
      prevIndex === groupIndex ? null : groupIndex
    );
  };

  const [groupCheckboxState, setGroupCheckboxState] = useState<{
    [groupIndex: number]: {
      groupChecked: boolean;
      memberChecked: { [memberIndex: number]: boolean };
    };
  }>({});

  const areAllGroupsChecked = Object.values(groupCheckboxState || {}).every(
    (group) => group.groupChecked
  );

  const isIndeterminate =
    Object.values(groupCheckboxState || {}).some(
      (group) => group.groupChecked
    ) && !areAllGroupsChecked;

  const handleMainHeaderCheckBox = (e: ChangeEvent<HTMLInputElement>) => {
    const checked = e.target.checked;
    setGroups(
      groups.map((item: any, index: number) => ({
        ...item,
        isChecked: checked,
        members: item.members.map((itemVal: any) => ({
          ...itemVal,
          isChecked: checked,
        })),
      }))
    );
  };

  const handleGroupCheckboxChange = (groupIndex: number, checked: boolean) => {
    setGroups(
      groups.map((item: any, index: number) => ({
        ...item,
        isChecked: index === groupIndex ? checked : item.isChecked,
        members: item.members.map((itemVal: any) => ({
          ...itemVal,
          isChecked: index === groupIndex ? checked : itemVal.isChecked,
        })),
      }))
    );
  };

  const handleMemberCheckboxChange = (
    groupIndex: number,
    memberIndex: number,
    checked: boolean
  ) => {
    setGroups(
      groups.map((item: any, index: number) => ({
        ...item,
        isChecked:
          item && !!item?.members?.length
            ? item.members
                .map((itemVal: any, itemIndex: number) => ({
                  ...itemVal,
                  isChecked:
                    itemIndex === memberIndex ? checked : itemVal.isChecked,
                }))
                .every((item: any) => item.isChecked)
            : false,
        members: item.members.map((itemVal: any, itemIndex: number) => ({
          ...itemVal,
          isChecked: itemIndex === memberIndex ? checked : itemVal.isChecked,
        })),
      }))
    );
  };

  useEffect(() => {
    setGroups(teamGroup);
  }, [teamGroup]);

  return (
    <TableContainer
      component={Paper}
      sx={{ backgroundColor: "transparent" }}
      className="shadow-none h-[calc(100vh-226px)] overflow-y-auto"
    >
      <Table aria-label="team table">
        <TableHead className="bg-tableGrey h-8">
          <TableRow className="border-0 border-none">
            <TableCell
              sx={{ height: "10px", padding: "0px", borderBottom: "0px" }}
              className="text-textColorGray500 text-xs pl-4"
            >
              <Checkbox
                checked={groups && groups.every((item: any) => item.isChecked)}
                // indeterminate={isIndeterminate}
                onChange={handleMainHeaderCheckBox}
                sx={{
                  padding: 0,
                  marginRight: "8px",
                  "& .MuiSvgIcon-root": {
                    fontSize: 16,
                  },
                }}
              />
              Group
            </TableCell>
            <TableCell
              sx={{ height: "10px", padding: "0px", borderBottom: "0px" }}
              className="text-textColorGray500 text-xs text-center"
            >
              Status
            </TableCell>
            <TableCell
              sx={{ height: "10px", padding: "0px", borderBottom: "0px" }}
              className="text-textColorGray500 text-xs text-center"
            >
              Order status
            </TableCell>
            <TableCell
              sx={{ height: "10px", padding: "0px", borderBottom: "0px" }}
              className="text-textColorGray500 text-xs text-center"
            >
              Role
            </TableCell>
            <TableCell
              sx={{ height: "10px", padding: "0px", borderBottom: "0px" }}
            >
              {" "}
            </TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {isGroupLoading ? (
            <>
              {[...Array(3)].map((_, i) => (
                <TableRow
                  key={i}
                  className="border-0 border-none rounded-full bg-white"
                >
                  {[...Array(5)].map((_, j) => (
                    <TableCell key={j}>
                      <Skeleton variant="rounded" height={40} width="100%" />
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </>
          ) : groups && !!groups?.length ? (
            groups.map((group: any, groupIndex: number) => (
              <>
                <TableRow className="border-0 border-none rounded-full">
                  <TableCell
                    className="p-0 pt-[6px]"
                    sx={{ borderBottom: "0px" }}
                  />
                </TableRow>
                <GroupRow
                  key={groupIndex}
                  group={group}
                  groupIndex={groupIndex}
                  groupState={groupCheckboxState[groupIndex] || {}}
                  onGroupCheckboxChange={handleGroupCheckboxChange}
                  onMemberCheckboxChange={handleMemberCheckboxChange}
                  openTeamModal={openTeamModal}
                  closeTeamModal={closeTeamModal}
                  openInviteTeamModal={openInviteTeamModal}
                  closeInviteTeamModal={closeInviteTeamModal}
                  isInviteTeamModalOpen={isInviteTeamModalOpen}
                  isOpen={openGroupIndex === groupIndex}
                  onToggle={() => handleGroupToggle(groupIndex)}
                  handleFetchTeamGroup={handleFetchTeamGroup}
                  allGroup={groups}
                  teamMembers={teamMembers}
                />
              </>
            ))
          ) : (
            <TableRow
              key={-1}
              className="border-0 border-none rounded-full bg-white"
            >
              <TableCell colSpan={5}>
                <div className="h-full w-full flex flex-col items-center justify-center text-center gap-y-2 bg-white py-11">
                  <EmptyState className="h-[100px] w-[100px]" />
                  <div className="w-[40%] sm:w-[90%]">
                    <Typography className="text-lg font-bold text-textColor !font-cormorant mt-1">
                      No team member or team group
                    </Typography>
                    <Typography className=" text-center text-xs font-medium text-textColor">
                      You don’t have any team member or team group available
                      yet. Click either buttons to create one
                    </Typography>
                    <div className="flex flex-row gap-x-3 mt-2">
                      <button
                        className="flex-1 flex flex-row gap-x-1 items-center py-[6px] px-3 bg-pfOrange rounded-2xl text-xs text-textColor font-medium"
                        onClick={openTeamModal}
                      >
                        <AddIcon />
                        Create team group
                      </button>
                      <button
                        className="flex-1 flex flex-row gap-x-1 items-center py-[6px] px-3 bg-warning600 rounded-2xl text-xs text-white font-medium"
                        onClick={openInviteTeamModal}
                      >
                        <InviteIcon />
                        Invite team member
                      </button>
                    </div>
                  </div>
                </div>
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
