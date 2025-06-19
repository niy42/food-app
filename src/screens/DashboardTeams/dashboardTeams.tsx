/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import ChevronRightIcon from "@/assets/svg/chevron-right.svg";
import { PFBadge } from "@/components/PFBadge/pfBadge";
import { PFModal } from "@/components/PFModal";
import { Box, CardActionArea, Checkbox, Typography } from "@mui/material";
import React, { ReactNode, Dispatch } from "react";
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
import BizLogo from "@/assets/svg/companyLogo.svg";
import Settings from "@/assets/svg/settings.svg";
import useUser from "@/utils/useUser";

interface TeamMemberOption {
  id: string;
  actionText: string;
  badgeClass: string;
  modalClass?: string;
  badgeSvg: React.ReactNode;
  modalValue: React.ReactNode;
  dropDown?: boolean;
  filterOptions?: Array<{
    value: number;
    name: string;
    component?: ReactNode;
    endIcon?: ReactNode;
  }>;
}

const DashboardTeams = ({
  setTeamTabGroup,
}: {
  setTeamTabGroup: Dispatch<any>;
}) => {
  const {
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

  const { handleClickGroup, alignDialog, offset, groupOptionsArray } =
    useCustomTableActions();
  const { business } = useUser();

  const [isOptionsModalOpen, setIsOptionsModalOpen] = React.useState(false);
  const [group, setGroup] = React.useState<any>(null);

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

  const OptionsModalContent = ({ onClose }: { onClose: () => void }) => {
    const options = [
      "View details",
      "Pause order",
      "Move to another group",
      "Remove from group",
      "Make inactive",
      "Remove team member",
    ];

    return (
      <Box className="flex flex-col justify-end items-start rounded-t-lg w-full px-0 py-2 m-0">
        {options.map((option, index) => (
          <Typography
            key={index}
            className="py-2 px-4 hover:bg-gray-100 cursor-pointer text-sm font-medium text-textSecondaryGrey"
            sx={{ textAlign: "left" }}
            onClick={() => {
              console.log(`${option} clicked`);
              onClose();
            }}
          >
            {option}
          </Typography>
        ))}
      </Box>
    );
  };

  const tableEmptyState = (
    <div className="h-full w-full flex flex-col items-center justify-center text-center gap-y-2">
      <EmptyState className="h-[100px] w-[100px]" />
      <div className="w-[40%]">
        <Typography className="text-lg font-bold text-textColor !font-cormorant mt-1">
          No team member or team group
        </Typography>
        <Typography className=" text-center text-xs font-medium text-textColor">
          You don’t have any team member or team group available yet. Click
          either buttons to create one
        </Typography>
        <div className="flex flex-row gap-x-3 mt-2">
          <button className="flex-1 flex flex-row gap-x-1 items-center text-center py-[6px] px-3 bg-pfOrange rounded-2xl text-xs text-textColor font-medium">
            <AddIcon />
            Create team group
          </button>
          <button className="flex-1 flex flex-row gap-x-1 items-center text-center py-[6px] px-3 bg-warning600 rounded-2xl text-xs text-white font-medium">
            <InviteIcon />
            Invite team member
          </button>
        </div>
      </div>
    </div>
  );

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

  return (
    <>
      <Box>
        <Box className="flex flex-row sm:flex-col sm:gap-y-3 gap-x-6 justify-between mb-8">
          <div className="flex flex-col sm:w-full sm:mb-4">
            <Typography className="sm:hidden text-lg !font-cormorant font-bold">
              Team members
            </Typography>
            <div className="flex items-center justify-between mb-2">
              <div>
                <Typography className="hidden sm:flex text-lg !font-cormorant font-bold">
                  Team
                </Typography>
              </div>
              <div className="sm:flex sm:flex-row sm:gap-x-2 hidden">
                <Settings
                  className="w-10 h-10 p-2 rounded-full border border-white border-solid cursor-pointer"
                  onClick={navigateToSettings}
                />
                <button onClick={() => logoutUser()}>
                  {business?.logoUrl ? (
                    <Image
                      src={business?.logoUrl || ""}
                      className="h-10 w-10 rounded-full"
                      height={44}
                      width={44}
                      alt="business-logo"
                    />
                  ) : (
                    <BizLogo className="h-10 w-10" />
                  )}
                </button>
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
              className={`bg-pfOrange  cursor-pointer rounded-full py-[5px] px-3 flex items-center gap-x-[6px]`}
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
        {/* MOBILE VIEW BLOCK */}
        <Box>
          <div className="hidden sm:block border-0 border-none sm:bg-transparent sm:h-[calc(100vh-260px)] sm:overflow-y-auto">
            {teamGroups && !!teamGroups?.length ? (
              <div className="flex flex-col gap-y-3">
                {teamGroups.map((item: any, index: number) => (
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
                          <PFDropdown
                            options={groupOptionsArray}
                            triggerComponent={
                              <button onClick={() => handleClickGroup(group)}>
                                <OptionsIcon className="cursor-pointer" />
                              </button>
                            }
                            itemClassName="!px-0 !py-0"
                            itemTextClassName="!px-3 !py-[5px] w-full !justify-start"
                            alignDialog={alignDialog}
                            offset={offset}
                          />
                        </div>
                      </div>
                    </div>
                    {mobileOpenValue === index &&
                      item?.members &&
                      !!item?.members?.length &&
                      item?.members.map(
                        (itemMembers: any, itemIndex: number) => (
                          <div
                            key={itemIndex}
                            className="p-4 flex flex-col gap-y-7 bg-white border-t border- border-solid"
                          >
                            <div className="flex flex-row items-center justify-between">
                              <div className="flex flex-row gap-x-2">
                                <Image
                                  src={itemMembers?.image || DP}
                                  alt="member-pic"
                                  className="w-10 h-10 rounded-full"
                                  width={100}
                                  height={100}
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
                              {isOptionsModalOpen ? (
                                <OptionsIcon
                                  onClick={closeOptionsModal}
                                  className="cursor-pointer"
                                />
                              ) : (
                                <OptionsIcon
                                  onClick={openOptionsModal}
                                  className="cursor-pointer"
                                />
                              )}
                            </div>
                            <div className="flex flex-row items-center justify-between">
                              <Typography className="rounded-2xl px-3 py-1 bg-tabBadge font-medium text-sm">
                                {itemMembers?.role || ""}
                              </Typography>
                              <Typography
                                className={`rounded-2xl px-3 py-1 ${
                                  itemMembers.status === "Active"
                                    ? "bg-success50"
                                    : "bg-error50"
                                } text-sm flex flex-row gap-x-2 items-center justify-start`}
                              >
                                {" "}
                                <div
                                  className={`${
                                    itemMembers.status === "Active"
                                      ? "bg-success500"
                                      : "bg-error500"
                                  } rounded-full w-2 h-2`}
                                />{" "}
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
                        )
                      )}
                  </div>
                ))}
                <Box className="absolute right-5 bottom-20 flex items-center gap-x-2">
                  {isActionButtonsVisible && (
                    <Box className="absolute bottom-16 right-10 w-full flex justify-center">
                      <div className="relative flex flex-col w-auto max-w-[600px] gap-y-2">
                        <button
                          className="absolute -right-6 bottom-8 flex flex-row w-[200px] gap-x-1 items-center justify-center py-[2px] px-3 bg-warning600 rounded-2xl text-xs text-white font-medium"
                          onClick={() => {
                            openInviteTeamModal();
                            toggleActionButtons();
                          }}
                        >
                          <InviteIcon className="h-4 w-4" />
                          Invite team member
                        </button>
                        <button
                          className="absolute -right-10 bottom-0 flex flex-row w-[200px] gap-x-1 items-center justify-center py-[2px] px-3 bg-pfOrange rounded-2xl text-xs text-textColor font-medium"
                          onClick={() => {
                            openTeamModal();
                            toggleActionButtons();
                          }}
                        >
                          <AddIcon className="h-4 w-4" />
                          Create team group
                        </button>
                      </div>
                    </Box>
                  )}
                  <CardActionArea
                    onClick={toggleActionButtons}
                    className="bg-orange rounded-full h-14 w-14 flex items-center justify-center"
                    aria-label={
                      isActionButtonsVisible
                        ? "Hide action buttons"
                        : "Show action buttons"
                    }
                  >
                    {isActionButtonsVisible ? (
                      <XIcon className="text-white h-6 w-6" />
                    ) : (
                      <AddIcon className="text-white h-6 w-6" />
                    )}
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
      </Box>
    </>
  );
};

export default DashboardTeams;
