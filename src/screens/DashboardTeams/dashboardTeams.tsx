/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";
import ChevronRightIcon from "@/assets/svg/chevron-right.svg";
import { PFBadge } from "@/components/PFBadge/pfBadge";
import { PFModal } from "@/components/PFModal";
import { Box, Checkbox, Typography } from "@mui/material";
import React, { useState, MouseEvent, ReactNode } from "react";
import { CreateTeamModal } from "./TeamModals/createTeamModal";
import { InviteTeamModal } from "./TeamModals/inviteTeamModal";
import { PFDropdown } from "@/components/PFDropdown";
import styles from "./dashboardGlobal.module.css";
import PFCustomTable from "@/components/PFCustomTable/pfCustomTable";
import FilterIcon from "@/assets/svg/filter-empty.svg";
import InviteIcon from "@/assets/svg/user-plus.svg";
import AddIcon from "@/assets/svg/plus.svg";
import EmptyState from "@/assets/svg/empty-orders-state.svg";
import { PFTextField } from "@/components/PFTextField/pfTextField";
import { ButtonShapes, PFIconButton } from "@/components/PFIconButton";
import Filter from "@/assets/svg/filter-empty.svg";
import useDashboardTeam from "./hooks/useDashboardTeam";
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

const DashboardTeams: React.FC = () => {
  const [activeModalId, setActiveModalId] = useState<string | null>(null);
  const [anchorEl, setAnchorEl] = useState<HTMLSpanElement | null>(null);
  const { teamGroups } = useDashboardTeam();
  const toggleMainModal = (event: MouseEvent<HTMLSpanElement>, id: string) => {
    setActiveModalId(activeModalId === id ? null : id);
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setActiveModalId(null);
    setAnchorEl(null);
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
          <button className="flex-1 flex flex-row gap-x-1 items-center py-[6px] px-3 bg-pfOrange rounded-2xl text-xs text-textColor font-medium">
            <AddIcon />
            Create team group
          </button>
          <button className="flex-1 flex flex-row gap-x-1 items-center py-[6px] px-3 bg-warning600 rounded-2xl text-xs text-white font-medium">
            <InviteIcon />
            Invite team member
          </button>
        </div>
      </div>
    </div>
  );

  const teamMembersFunctionOptions: TeamMemberOption[] = [
    {
      id: "1",
      actionText: "Filter By",
      badgeClass: "bg-white",
      badgeSvg: <FilterIcon className="text-xs" />,
      modalValue: <Box>filter</Box>,
      dropDown: true,
      filterOptions: [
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
      ],
    },
    {
      id: "2",
      actionText: "Create team groups",
      badgeClass: "bg-pfOrange",
      badgeSvg: <AddIcon className="text-xs" />,
      modalClass: "p-4 rounded-lg w-[440px] ",
      modalValue: (
        <CreateTeamModal
          setActiveModalId={setActiveModalId}
          setAnchorEl={setAnchorEl}
          headerText="Create group"
          buttonActionText=" Create group"
        />
      ),
    },
    {
      id: "3",
      actionText: "Invite team members",
      badgeClass: "bg-orange text-white",
      badgeSvg: <InviteIcon className="text-xs" />,
      modalClass: "p-4 rounded-lg w-[440px] ",
      modalValue: (
        <InviteTeamModal
          setActiveModalId={setActiveModalId}
          setAnchorEl={setAnchorEl}
        />
      ),
    },
  ];

  return (
    <Box>
      <Box className="flex flex-row sm:flex-col sm:gap-y-3 gap-x-6 justify-between mb-8">
        <div className="flex flex-col sm:w-full">
          <Typography className=" text-lg !font-cormorant font-bold">
            Team members
          </Typography>
          <Typography className="hidden sm:block font-bold text-xs text-textColorGray500">
            Manage all your orders
          </Typography>
        </div>
        <div className="hidden sm:flex flex-row gap-x-3 items-center sm:w-full">
          <PFTextField
            isSearch
            className="rounded-full"
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: "80px !important",
              },
            }}
          />{" "}
          <PFIconButton shape={ButtonShapes.rounded}>
            <Filter className="text-textColor text-sm" />
          </PFIconButton>
        </div>
        <Box className="flex gap-3 sm:hidden">
          {teamMembersFunctionOptions.map((item) => (
            <React.Fragment key={item.id}>
              {item.dropDown ? (
                <>
                  <PFDropdown
                    offset={{ vertical: 8, horizontal: -40 }}
                    triggerComponent={
                      <PFBadge
                        onClick={(e) => toggleMainModal(e, item.id)}
                        className={`${item.badgeClass}  cursor-pointer rounded-full py-[5px] px-3 h-full flex items-center gap-x-[6px]`}
                      >
                        {item.badgeSvg}
                        <Typography className="text-xs font-medium">
                          {item.actionText}
                        </Typography>
                      </PFBadge>
                    }
                    options={item.filterOptions}
                    dialogWidth={180}
                    itemClassName={`${styles.removePadding}`}
                  />
                </>
              ) : (
                <>
                  {" "}
                  <PFBadge
                    onClick={(e) => toggleMainModal(e, item.id)}
                    className={`${item.badgeClass}  cursor-pointer rounded-full py-[5px] px-3 flex items-center gap-x-[6px]`}
                  >
                    {item.badgeSvg}
                    <Typography className="text-xs !font-medium">
                      {item.actionText}
                    </Typography>
                  </PFBadge>
                  <PFModal
                    id={item.id}
                    isOpen={activeModalId === item.id}
                    onClose={handleClose}
                    className={item.modalClass}
                  >
                    {item.modalValue}
                  </PFModal>
                </>
              )}
            </React.Fragment>
          ))}
        </Box>
      </Box>
      <Box>
        <div className="hidden sm:block border-0 border-none rounded-full bg-white sm:h-[calc(100vh-220px)]">
          <div className="h-full w-full flex flex-col items-center justify-center text-center gap-y-2 bg-white py-11">
            <EmptyState className="h-[100px] w-[100px]" />
            <div className="w-[40%] sm:w-[90%]">
              <Typography className="text-lg font-bold text-textColor !font-cormorant mt-1">
                No team member or team group
              </Typography>
              <Typography className=" text-center text-xs font-medium text-textColor">
                You don’t have any team member or team group available yet.
                Click either buttons to create one
              </Typography>
              <div className="flex flex-row gap-x-3 mt-2">
                <button
                  className="flex-1 flex flex-row gap-x-1 items-center py-[6px] px-3 bg-pfOrange rounded-2xl text-xs text-textColor font-medium"
                  onClick={(e) => toggleMainModal(e, "2")}
                >
                  <AddIcon />
                  Create team group
                </button>
                <button
                  className="flex-1 flex flex-row gap-x-1 items-center py-[6px] px-3 bg-warning600 rounded-2xl text-xs text-white font-medium"
                  onClick={(e) => toggleMainModal(e, "3")}
                >
                  <InviteIcon />
                  Invite team member
                </button>
              </div>
            </div>
          </div>
        </div>
      </Box>
      <Box className="block sm:hidden">
        <PFCustomTable toggleMainModal={toggleMainModal} teamGroup={teamGroups} />
      </Box>
    </Box>
  );
};

export default DashboardTeams;
