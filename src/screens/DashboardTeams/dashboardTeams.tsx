/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import ChevronRightIcon from "@/assets/svg/chevron-right.svg";
import { PFBadge } from "@/components/PFBadge/pfBadge";
import { PFModal } from "@/components/PFModal";
import {
  Box,
  CardActionArea,
  Checkbox,
  styled,
  Typography,
} from "@mui/material";
import React, { Dispatch, useState } from "react";
import { CreateTeamModal } from "./TeamModals/createTeamModal";
import { InviteTeamModal } from "./TeamModals/inviteTeamModal";
import { PFDropdown } from "@/components/PFDropdown";
import styles from "./dashboardGlobal.module.css";
import PFCustomTable from "@/components/PFCustomTable/pfCustomTable";
import FilterIcon from "@/assets/svg/filter-empty.svg";
import InviteIcon from "@/assets/svg/user-plus.svg";
import AddIcon from "@/assets/svg/plus.svg";
import XIcon from "@/assets/svg/x.svg";
import EmptyState from "@/assets/svg/empty-orders-state.svg";
import { PFTextField } from "@/components/PFTextField/pfTextField";
import { ButtonShapes, PFIconButton } from "@/components/PFIconButton";
import Filter from "@/assets/svg/filter-empty.svg";
import useDashboardTeam from "./hooks/useDashboardTeam";
import KeyboardArrowUpIcon from "@/assets/svg/chevron-up.svg";
import KeyboardArrowDownIcon from "@/assets/svg/dropdown-chevron-down.svg";
import OptionsIcon from "@/assets/svg/optionsIcon.svg";
import Image from "next/image";
import DP from "@/assets/image/user-default.png";
import useCustomTableActions from "@/components/PFCustomTable/useCustomTableActions";
//import BizLogo from "@/assets/svg/companyLogo.svg";
import BizLogo from "@/assets/svg/companyBuilding.svg";
import Settings from "@/assets/svg/settings.svg";
import { PauseOrderModal } from "./TeamModals/PauseOrderModal";
import { ActivateOrderModal } from "./TeamModals/ActivateOrderModal";
import { ToggleActiveModal } from "./TeamModals/ToggleActiveModal";
import { RemoveFromGroupModal } from "./TeamModals/RemoveFromGroupModal";
import { RemoveMemberModal } from "./TeamModals/RemoveMemberModal";
import { MoveToGroupModal } from "./TeamModals/MoveToGroupModal";
import { useRouter } from "next/navigation";
import { ReInviteMemberModal } from "./TeamModals/ReInviteMemberModal";
import { inviteMembers } from "@/service/team.service";
import { useToast } from "@/utils/useToast";
import { Group } from "./hooks/useDashboardTeam";
import DeleteGroupModal from "./TeamModals/DeleteGroupModal/deleteGroupModal";
import { Users_Logout_Options } from "@/components/DashboardLayout/dashboard.layout.constant";

type GroupType = {
  orderStatus?: string;
  status?: string;
  teamMemberId?: number;
  groupMemberId?: number;
  groupId?: number;
  unverified?: boolean;
  email?: string;
  name?: string;
  role?: string;
};

interface MemberInviteProps {
  email: string;
  role?: string;
}

interface InviteMemberRequestBody {
  invitees: MemberInviteProps[];
}

const DashboardTeams = ({
  setTeamTabGroup,
}: {
  setTeamTabGroup: Dispatch<number>;
}) => {
  const {
    business,
    teamGroups,
    teamMembers,
    openTeamModal,
    closeTeamModal,
    isCreateTeamModalOpen,
    openInviteTeamModal,
    closeInviteTeamModal,
    isInviteTeamModalOpen,
    mobileOpenValue,
    toggleOpenValue,
    isGroupLoading,
    handleFetchTeamGroup,
    navigateToSettings,
    logoutUser,
  } = useDashboardTeam({
    setTeamTabGroup,
  });

  const {
    selectedGroup,
    isDeleteTeamModal,
    setIsDeleteTeamModal,
    groupOptionsArray,
    isEditTeamModal,
    setIsEditTeamModal,
  } = useCustomTableActions();
  const router = useRouter();
  const { successToast, errorToast } = useToast();
  const [isOptionsModalOpen, setIsOptionsModalOpen] = React.useState(false);
  const [isGroupOptionsModalOpen, setIsGroupOptionsModalOpen] =
    React.useState(false);
  const [loadingMemberId, setLoadingMemberId] = useState<number | null>(null);
  const [group, setGroup] = React.useState<GroupType | null>(null);
  const [isPauseModalOpen, setIsPauseModalOpen] = React.useState(false);
  const [isActivateModalOpen, setIsActivateModalOpen] = React.useState(false);
  const [isToggleActiveModalOpen, setIsToggleActiveModalOpen] =
    React.useState(false);
  const [isRemoveGroupModalOpen, setIsRemoveGroupModalOpen] =
    React.useState(false);
  const [isRemoveMemberModalOpen, setIsRemoveMemberModalOpen] =
    React.useState(false);
  const [isMoveGroupModalOpen, setIsMoveGroupModalOpen] = React.useState(false);
  const [isActive, setIsActive] = React.useState(false);
  const [isReInviteModalOpen, setIsReInviteModalOpen] = React.useState(false);

  const openGroupOptionsModal = (item: Group) => {
    setGroup({ ...item, groupId: item?.id });
    setIsGroupOptionsModalOpen(true);
  };

  const openEditTeamModal = () => setIsEditTeamModal(true);
  const openDeleteTeamModal = () => setIsDeleteTeamModal(true);

  const closeGroupOptionsModal = () => {
    setGroup(null);
    setIsGroupOptionsModalOpen(false);
  };

  const openOptionsModal = () => {
    setIsOptionsModalOpen(true);
  };

  const closeOptionsModal = () => {
    setIsOptionsModalOpen(false);
  };

  const [isActionButtonsVisible, setIsActionButtonsVisible] =
    React.useState(false);

  const toggleActionButtons = () => {
    setIsActionButtonsVisible((prev) => !prev);
  };

  const onReInviteMember = async (member: GroupType) => {
    setLoadingMemberId(member.teamMemberId ?? null);
    try {
      const reqData: InviteMemberRequestBody = {
        invitees: [
          {
            email: member.email ?? "",
            role: member.role || undefined,
          },
        ],
      };
      await inviteMembers(reqData);
      successToast(`Re-invitation sent to ${member.name || "member"}`);
      await handleFetchTeamGroup();
    } catch (error: unknown) {
      const errorMsg =
        error instanceof Error
          ? error.message
          : typeof error === "string"
          ? error
          : "Failed to send re-invitation";
      console.error("onReInviteMember error:", errorMsg);
      errorToast(errorMsg);
    } finally {
      setLoadingMemberId(null);
    }
  };

  const AnimatedIconWrapper = styled("div")(({ theme }) => ({
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    transformOrigin: "center",
    "& svg": {
      transformBox: "fill-box",
      transformOrigin: "center",
    },
    "&.rotate-enter": {
      animation: `${styles.rotateIn} 0.3s ease forwards`,
    },
    "&.rotate-exit": {
      animation: `${styles.rotateOut} 0.3s ease forwards`,
    },
  }));

  const AnimatedActionButton = styled("button")(({ theme }) => ({
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    "&.slide-enter": {
      animation: `${styles.slideIn} 0.3s ease forwards`,
    },
    "&.slide-exit": {
      animation: `${styles.slideOut} 0.3s ease forwards`,
    },
  }));

  const OptionsModalContent = ({ onClose }: { onClose: () => void }) => {
    const options = group?.unverified
      ? ["View details", "Re-invite member"]
      : [
          "View details",
          group?.orderStatus === "On" ? "Pause order" : "Activate Orders",
          "Move to another group",
          "Remove from group",
          group?.status === "Active" ? "Make inactive" : "Make active",
          "Remove team member",
        ];

    return (
      <Box className="flex flex-col justify-end items-start rounded-t-lg w-full px-4 py-2 m-0">
        {options.map((option, index) => (
          <Typography
            key={index}
            className="py-2 px-4 hover:bg-gray-100 cursor-pointer text-sm font-medium text-textSecondaryGrey"
            sx={{ textAlign: "left" }}
            onClick={() => {
              if (option === "View details" && group?.teamMemberId) {
                router.push(`/dashboard/teams/${group.teamMemberId}`);
              } else if (option === "Re-invite member" && group?.teamMemberId) {
                setIsReInviteModalOpen(true);
              } else if (option === "Pause order" && group?.groupMemberId) {
                setIsPauseModalOpen(true);
              } else if (option === "Activate Orders" && group?.groupMemberId) {
                setIsActivateModalOpen(true);
              } else if (
                option === "Move to another group" &&
                group?.teamMemberId
              ) {
                setIsMoveGroupModalOpen(true);
              } else if (
                option === "Remove from group" &&
                group?.teamMemberId &&
                group?.groupId
              ) {
                setIsRemoveGroupModalOpen(true);
              } else if (option === "Make inactive" && group?.groupMemberId) {
                setIsActive(false);
                setIsToggleActiveModalOpen(true);
              } else if (option === "Make active" && group?.groupMemberId) {
                setIsActive(true);
                setIsToggleActiveModalOpen(true);
              } else if (
                option === "Remove team member" &&
                group?.teamMemberId
              ) {
                setIsRemoveMemberModalOpen(true);
              }
              onClose();
            }}
          >
            {option}
          </Typography>
        ))}
      </Box>
    );
  };

  const GroupOptionsModalContent = ({ onClose }: { onClose: () => void }) => {
    const options = groupOptionsArray || ["Edit group", "Delete group"];

    return (
      <Box className="flex flex-col justify-end items-start rounded-t-lg w-full px-4 py-2 m-0">
        {options.map((option, index) => (
          <Typography
            key={index}
            className="py-2 px-4 hover:bg-gray-100 cursor-pointer text-sm font-medium text-textSecondaryGrey"
            sx={{ textAlign: "left" }}
            onClick={() => {
              if (option.name === "Edit group" && group?.groupId) {
                openEditTeamModal();
              } else if (option.name === "Delete group" && group?.groupId) {
                openDeleteTeamModal();
              }
              onClose();
            }}
          >
            {option?.name}
          </Typography>
        ))}
      </Box>
    );
  };

  // const tableEmptyState = (
  //   <div className="h-full w-full flex flex-col items-center justify-center text-center gap-y-2">
  //     <EmptyState className="h-[100px] w-[100px]" />
  //     <div className="w-[40%]">
  //       <Typography className="text-lg font-bold text-textColor !font-cormorant mt-1">
  //         No team member or team group
  //       </Typography>
  //       <Typography className=" text-center text-xs font-medium text-textColor">
  //         You don’t have any team member or team group available yet. Click
  //         either buttons to create one
  //       </Typography>
  //       <div className="flex flex-row gap-x-3 mt-2">
  //         <button className="flex-1 flex flex-row gap-x-1 items-center text-center py-[6px] px-3 bg-pfOrange rounded-2xl text-xs text-textColor font-medium">
  //           <AddIcon />
  //           Create team group
  //         </button>
  //         <button className="flex-1 flex flex-row gap-x-1 items-center text-center py-[6px] px-3 bg-warning600 rounded-2xl text-xs text-white font-medium">
  //           <InviteIcon />
  //           Invite team member
  //         </button>
  //       </div>
  //     </div>
  //   </div>
  // );

  const dropdownFilterOptions = [
    {
      value: 1,
      name: "Option 1",
      component: (
        <PFDropdown
          itemClassName={`${styles.removePaddingSec}`}
          alignDialog={{ vertical: "top", horizontal: "right" }}
          offset={{ vertical: -98, horizontal: 18 }}
          triggerComponent={
            <Box className="flex justify-between text-textSecondaryGrey">
              <Typography className="text-xs text-textSecondaryGrey">
                Status
              </Typography>
              <ChevronRightIcon />
            </Box>
          }
          options={[
            {
              value: 1,
              name: "Active",
              component: (
                <Box className="flex gap-2 items-center">
                  <Checkbox />
                  <Typography className="text-xs text-textSecondaryGrey">
                    Active
                  </Typography>
                </Box>
              ),
            },
            {
              value: 2,
              name: "Inactive",
              component: (
                <Box className="flex gap-2 items-center">
                  <Checkbox />
                  <Typography className="text-xs text-textSecondaryGrey">
                    Inactive
                  </Typography>
                </Box>
              ),
            },
          ]}
        />
      ),
    },
    {
      value: 2,
      name: "Option 2",
      component: (
        <PFDropdown
          itemClassName={`${styles.removePaddingSec}`}
          alignDialog={{ vertical: "top", horizontal: "right" }}
          offset={{ vertical: -60, horizontal: 18 }}
          triggerComponent={
            <Box className="flex justify-between text-textSecondaryGrey">
              <Typography className="text-xs text-textSecondaryGrey">
                Order Status
              </Typography>
              <ChevronRightIcon />
            </Box>
          }
          options={[
            {
              value: 1,
              name: "On",
              component: (
                <Box className="flex gap-2 items-center">
                  <Checkbox />
                  <Typography className="text-xs text-textSecondaryGrey">
                    On
                  </Typography>
                </Box>
              ),
            },
            {
              value: 2,
              name: "Paused",
              component: (
                <Box className="flex gap-2 items-center">
                  <Checkbox />
                  <Typography className="text-xs text-textSecondaryGrey">
                    Paused
                  </Typography>
                </Box>
              ),
            },
          ]}
        />
      ),
    },
    {
      value: 3,
      name: "Option 3",
      component: (
        <PFDropdown
          alignDialog={{ vertical: "top", horizontal: "right" }}
          offset={{ vertical: -195, horizontal: 18 }}
          triggerComponent={
            <Box className="flex justify-between text-textSecondaryGrey">
              <Typography className="text-xs text-textSecondaryGrey">
                Group
              </Typography>
              <ChevronRightIcon />
            </Box>
          }
          itemClassName={`${styles.adjustPadding} text-xs text-textSecondaryGrey font-medium`}
          dialogWidth={214}
          options={[
            { value: 1, name: "Engineers" },
            { value: 2, name: "Interns" },
            { value: 3, name: "Operations" },
            { value: 4, name: "Clearing and Forwarding" },
            { value: 5, name: "Logistics" },
            { value: 6, name: "Students" },
            { value: 7, name: "Others" },
          ]}
        />
      ),
    },
  ];

  const onSelect = (value: string) => {
    if (value === "logout") {
      logoutUser();
    }
  };

  return (
    <>
      <Box>
        <Box className="flex flex-row sm:flex-col sm:gap-y-3 gap-x-6 justify-between mb-8">
          <div className="flex flex-col sm:w-full sm:mb-4">
            <Typography className="sm:hidden text-lg !font-cormorant font-bold">
              Team members
            </Typography>
            <div className="hidden sm:flex items-center justify-between mb-2">
              <div>
                <Typography className="text-lg !font-cormorant font-bold">
                  Team
                </Typography>
              </div>
              <div className="sm:flex flex-row items-center justify-center">
                <div className="flex flex-row gap-x-2">
                  <Settings
                    className="w-10 h-10 p-2 rounded-full border border-white border-solid cursor-pointer"
                    onClick={navigateToSettings}
                  />
                  <PFDropdown
                    triggerComponent={
                      business?.logoUrl ? (
                        <Image
                          src={business?.logoUrl || ""}
                          className="h-full w-full rounded-full block object-cover"
                          height={40}
                          width={40}
                          alt="business-logo"
                        />
                      ) : (
                        <BizLogo className="h-10 w-10" />
                      )
                    }
                    options={Users_Logout_Options()}
                    itemClassName="!p-1 !py-2"
                    dialogBodyClassName="!p-2 !overflow-y-hidden"
                  />
                </div>
              </div>
            </div>
            <Typography className="hidden sm:block font-bold text-xs text-textColorGray500">
              Manage team members
            </Typography>
          </div>
          <div className="hidden sm:flex flex-row gap-x-3 items-center sm:w-full">
            <PFTextField
              isSearch
              className="rounded-full"
              placeholder="Search team members"
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "80px !important",
                },
              }}
            />{" "}
            <PFIconButton shape={ButtonShapes.rounded} className="bg-pfOrange">
              <Filter className="text-textColor text-sm" />
            </PFIconButton>
          </div>
          <Box className="flex gap-3 sm:hidden">
            <PFDropdown
              offset={{ vertical: 8, horizontal: -40 }}
              triggerComponent={
                <PFBadge
                  className={`bg-white  cursor-pointer rounded-full py-[5px] px-3 h-full flex items-center gap-x-[6px]`}
                >
                  <FilterIcon className="text-xs" />
                  <Typography className="text-xs font-medium">
                    Filter By
                  </Typography>
                </PFBadge>
              }
              options={dropdownFilterOptions}
              dialogWidth={180}
              itemClassName={`${styles.removePadding}`}
            />
            <button
              onClick={openTeamModal}
              className={`bg-pfOrange cursor-pointer rounded-full py-[5px] px-3 flex items-center gap-x-[6px]`}
            >
              <AddIcon className="text-xs" />
              <Typography className="text-xs !font-medium">
                Create team groups
              </Typography>
            </button>
            <button
              onClick={openInviteTeamModal}
              className={`bg-orange text-white  cursor-pointer rounded-full py-[5px] px-3 flex items-center gap-x-[6px]`}
            >
              <InviteIcon className="text-xs" />
              <Typography className="text-xs !font-medium">
                Invite team members
              </Typography>
            </button>
          </Box>
        </Box>
        {/* Mobile view */}
        <Box>
          <div className="hidden sm:block border-0 border-none sm:bg-transparent sm:h-[calc(100vh-260px)] sm:overflow-y-auto">
            {teamGroups && !!teamGroups?.length ? (
              <div className="flex flex-col gap-y-3">
                {teamGroups.map((item, index: number) => (
                  <div key={index}>
                    <div className="flex flex-col">
                      <div className="rounded-lg flex flex-row items-center justify-between px-4 py-3 bg-white">
                        <div className="flex flex-row items-center gap-x-4">
                          <Typography className="font-medium">
                            {item?.groupName || ""}
                          </Typography>
                          <Typography className="rounded-2xl bg-tabBadge px-2 py-1 text-textSecondaryGrey font-medium text-xs">
                            {item?.members && !!item?.members?.length
                              ? item?.members?.length
                              : 0}
                          </Typography>
                          <button onClick={() => toggleOpenValue(index)}>
                            {mobileOpenValue === index ? (
                              <KeyboardArrowUpIcon />
                            ) : (
                              <KeyboardArrowDownIcon />
                            )}
                          </button>
                        </div>
                        <div>
                          <OptionsIcon
                            className="cursor-pointer"
                            onClick={() => openGroupOptionsModal(item)}
                          />
                        </div>
                      </div>
                    </div>
                    {mobileOpenValue === index &&
                      item?.members &&
                      item?.members?.length &&
                      item?.members.map((itemMembers, itemIndex: number) => (
                        <div
                          key={itemIndex}
                          className="p-4 flex flex-col gap-y-7 bg-white border-t border- border-solid"
                        >
                          <div className="flex flex-row items-center justify-between">
                            <div className="flex flex-row gap-x-2">
                              <Image
                                src={itemMembers?.image || DP}
                                alt="member-pic"
                                className={`w-10 h-10 rounded-full ${
                                  itemMembers?.unverified && "blur-[6px]"
                                }`}
                                width={30}
                                height={30}
                              />
                              <div className="flex flex-col w-full">
                                <Typography className="font-medium sm:text-nowrap sm:w-[100px]">
                                  {itemMembers?.name || ""}
                                </Typography>
                                <Typography className="text-xs text-textColorGray500 sm:text-nowrap sm:w-[150px]">
                                  {itemMembers?.email || ""}
                                </Typography>
                              </div>
                            </div>
                            <OptionsIcon
                              onClick={() => {
                                setGroup({
                                  ...itemMembers,
                                  groupId: item.id,
                                });
                                openOptionsModal();
                              }}
                              className="cursor-pointer"
                            />
                          </div>
                          <div className="flex flex-row items-center justify-between">
                            <Typography
                              className={`rounded-2xl px-3 py-1 bg-tabBadge font-medium text-sm ${
                                itemMembers?.unverified && "blur-[6px]"
                              }`}
                            >
                              {itemMembers?.role || ""}
                            </Typography>
                            <Typography
                              className={`rounded-2xl px-3 py-1 ${
                                itemMembers.status === "Active"
                                  ? "bg-success50"
                                  : "bg-error50"
                              } text-sm flex flex-row gap-x-2 items-center justify-start ${
                                itemMembers?.unverified && "blur-[6px]"
                              }`}
                            >
                              <div
                                className={`${
                                  itemMembers.status === "Active"
                                    ? "bg-success500"
                                    : "bg-error500"
                                } rounded-full w-2 h-2`}
                              />
                              <span
                                className={`${
                                  itemMembers.status === "Active"
                                    ? "!text-success700"
                                    : "!text-error700"
                                }`}
                              >
                                {itemMembers.status}
                              </span>
                            </Typography>
                          </div>
                        </div>
                      ))}
                  </div>
                ))}
                <Box className="absolute right-5 bottom-20 flex items-center gap-x-2">
                  {isActionButtonsVisible && (
                    <Box
                      className="absolute bottom-16 right-10 w-full flex justify-center"
                      sx={{
                        "& > div": {
                          transition: "opacity 0.3s ease",
                        },
                      }}
                    >
                      <div className="relative flex flex-col w-auto max-w-[600px] gap-y-2">
                        <AnimatedActionButton
                          className="absolute -right-6 bottom-8 flex flex-row w-[200px] gap-x-1 items-center justify-center py-[2px] px-3 bg-warning600 rounded-2xl text-xs text-white font-medium slide-enter"
                          onClick={() => {
                            openInviteTeamModal();
                            toggleActionButtons();
                          }}
                        >
                          <InviteIcon className="h-4 w-4" />
                          Invite team member
                        </AnimatedActionButton>
                        <AnimatedActionButton
                          className="absolute -right-10 bottom-0 flex flex-row w-[200px] gap-x-1 items-center justify-center py-[2px] px-3 bg-pfOrange rounded-2xl text-xs text-textColor font-medium slide-enter"
                          onClick={() => {
                            openTeamModal();
                            toggleActionButtons();
                          }}
                          sx={{ animationDelay: "0.1s" }}
                        >
                          <AddIcon className="h-4 w-4" />
                          Create team group
                        </AnimatedActionButton>
                      </div>
                    </Box>
                  )}
                  <CardActionArea
                    onClick={toggleActionButtons}
                    className="bg-orange rounded-full h-14 w-14 flex items-center justify-center"
                    sx={{
                      transition: "transform 0.2s ease",
                      "&:hover": {
                        transform: "scale(1.1)",
                      },
                      "&:active": {
                        transform: "scale(0.95)",
                      },
                    }}
                    aria-label={
                      isActionButtonsVisible
                        ? "Hide action buttons"
                        : "Show action buttons"
                    }
                  >
                    <AnimatedIconWrapper
                      className={
                        isActionButtonsVisible ? "rotate-enter" : "rotate-exit"
                      }
                    >
                      <Box
                        sx={{
                          display: isActionButtonsVisible ? "block" : "none",
                        }}
                      >
                        <XIcon className="text-white h-6 w-6" />
                      </Box>
                      <Box
                        sx={{
                          display: isActionButtonsVisible ? "none" : "block",
                        }}
                      >
                        <AddIcon className="text-white h-6 w-6" />
                      </Box>
                    </AnimatedIconWrapper>
                  </CardActionArea>
                </Box>
              </div>
            ) : (
              <div className="h-full w-full flex flex-col items-center justify-center text-center gap-y-2 bg-white py-11">
                <EmptyState className="h-[100px] w-[100px]" />
                <div className="w-[40%] sm:w-[90%]">
                  <Typography className="text-lg font-bold text-textColor !font-cormorant mt-1">
                    No team member or team group
                  </Typography>
                  <Typography className="text-center text-xs font-medium text-textColor">
                    You don’t have any team member or team group available yet.
                    Click either buttons to create one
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
            )}
          </div>
        </Box>
        {/* Desktop view */}
        <Box className="block sm:hidden">
          <PFCustomTable
            openTeamModal={openTeamModal}
            closeTeamModal={closeTeamModal}
            teamGroup={teamGroups}
            openInviteTeamModal={openInviteTeamModal}
            closeInviteTeamModal={closeInviteTeamModal}
            isCreateTeamModalOpen={isCreateTeamModalOpen}
            isInviteTeamModalOpen={isInviteTeamModalOpen}
            isGroupLoading={isGroupLoading}
            handleFetchTeamGroup={handleFetchTeamGroup}
            teamMembers={teamMembers}
          />
        </Box>
        {/* Mobile Modals */}
        <PFModal
          isOpen={isOptionsModalOpen}
          onClose={closeOptionsModal}
          className="p-0 rounded-t-xl w-full max-w-none m-0"
          modalStyle={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
            alignItems: "flex-start",
          }}
          defaultTop={false}
        >
          <OptionsModalContent onClose={closeOptionsModal} />
        </PFModal>
        <PFModal
          isOpen={isGroupOptionsModalOpen}
          onClose={closeGroupOptionsModal}
          className="p-0 rounded-t-xl w-full max-w-none m-0"
          modalStyle={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
            alignItems: "flex-start",
          }}
          defaultTop={false}
        >
          <GroupOptionsModalContent onClose={closeGroupOptionsModal} />
        </PFModal>
        <PFModal
          isOpen={isCreateTeamModalOpen}
          onClose={closeTeamModal}
          className="p-4 rounded-lg w-[440px]"
        >
          <CreateTeamModal
            headerText="Create group"
            buttonActionText="Create group"
            teamMembers={teamMembers}
            handleClose={closeTeamModal}
            handleFetchTeamGroup={handleFetchTeamGroup}
          />
        </PFModal>
        <PFModal
          isOpen={isEditTeamModal}
          onClose={() => setIsEditTeamModal(false)}
          className="p-4 rounded-lg w-[440px] "
        >
          <CreateTeamModal
            headerText="Edit group"
            buttonActionText="Save changes"
            handleClose={() => setIsEditTeamModal(false)}
            handleFetchTeamGroup={handleFetchTeamGroup}
            selectedGroup={selectedGroup}
            teamMembers={teamMembers}
          />
        </PFModal>
        <PFModal
          isOpen={isInviteTeamModalOpen}
          onClose={closeInviteTeamModal}
          className="p-4 rounded-lg w-[440px]"
        >
          <InviteTeamModal
            teamMembers={teamMembers}
            handleClose={closeInviteTeamModal}
            handleFetchTeamGroup={handleFetchTeamGroup}
          />
        </PFModal>
        <PFModal
          isOpen={isPauseModalOpen}
          onClose={() => setIsPauseModalOpen(false)}
          className="p-4 rounded-lg w-[440px]"
        >
          <PauseOrderModal
            isOpen={isPauseModalOpen}
            handleClose={() => setIsPauseModalOpen(false)}
            member={group}
            handleFetchTeamGroup={handleFetchTeamGroup}
          />
        </PFModal>
        <PFModal
          isOpen={isActivateModalOpen}
          onClose={() => setIsActivateModalOpen(false)}
          className="p-4 rounded-lg w-[440px]"
        >
          <ActivateOrderModal
            isOpen={isActivateModalOpen}
            handleClose={() => setIsActivateModalOpen(false)}
            member={group}
            handleFetchTeamGroup={handleFetchTeamGroup}
          />
        </PFModal>
        <DeleteGroupModal
          isOpen={isDeleteTeamModal}
          handleClose={() => setIsDeleteTeamModal(false)}
          group={selectedGroup}
          handleFetchTeamGroup={handleFetchTeamGroup}
        />
        <PFModal
          isOpen={isToggleActiveModalOpen}
          onClose={() => setIsToggleActiveModalOpen(false)}
          className="p-4 rounded-lg w-[440px]"
        >
          <ToggleActiveModal
            isOpen={isToggleActiveModalOpen}
            handleClose={() => setIsToggleActiveModalOpen(false)}
            member={group}
            handleFetchTeamGroup={handleFetchTeamGroup}
            isActive={isActive}
          />
        </PFModal>
        <PFModal
          isOpen={isRemoveGroupModalOpen}
          onClose={() => setIsRemoveGroupModalOpen(false)}
          className="p-4 rounded-lg w-[440px]"
        >
          <RemoveFromGroupModal
            isOpen={isRemoveGroupModalOpen}
            handleClose={() => setIsRemoveGroupModalOpen(false)}
            member={group}
            groupId={group?.groupId || 0}
            handleFetchTeamGroup={handleFetchTeamGroup}
          />
        </PFModal>
        <PFModal
          isOpen={isRemoveMemberModalOpen}
          onClose={() => setIsRemoveMemberModalOpen(false)}
          className="p-4 rounded-lg w-[440px]"
        >
          <RemoveMemberModal
            isOpen={isRemoveMemberModalOpen}
            handleClose={() => setIsRemoveMemberModalOpen(false)}
            member={group}
            handleFetchTeamGroup={handleFetchTeamGroup}
          />
        </PFModal>
        <PFModal
          isOpen={isMoveGroupModalOpen}
          onClose={() => setIsMoveGroupModalOpen(false)}
          className="p-4 rounded-lg w-[440px]"
        >
          <MoveToGroupModal
            isOpen={isMoveGroupModalOpen}
            handleClose={() => setIsMoveGroupModalOpen(false)}
            member={group}
            currentGroupId={group?.groupId || 0}
            handleFetchTeamGroup={handleFetchTeamGroup}
          />
        </PFModal>
        <PFModal
          isOpen={isReInviteModalOpen}
          onClose={() => setIsReInviteModalOpen(false)}
          className="p-4 rounded-lg w-full max-w-[440px]"
        >
          <ReInviteMemberModal
            isOpen={isReInviteModalOpen}
            handleClose={() => setIsReInviteModalOpen(false)}
            member={group}
            handleReInvite={async () => {
              if (group) {
                await onReInviteMember(group);
              }
            }}
            handleFetchTeamGroup={handleFetchTeamGroup}
            loading={loadingMemberId === group?.teamMemberId}
          />
        </PFModal>
      </Box>
    </>
  );
};

export default DashboardTeams;
