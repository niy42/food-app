"use client";
import AddIcon from "@mui/icons-material/Add";
import FilterAltOutlinedIcon from "@mui/icons-material/FilterAltOutlined";
import PersonAddAltOutlinedIcon from "@mui/icons-material/PersonAddAltOutlined";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

import { PFBadge } from "@/components/PFBadge/pfBadge";
import { PFModal } from "@/components/PFModal";
import { Box, Checkbox, Typography } from "@mui/material";
import React, { useState, MouseEvent, ReactNode } from "react";
import { CreateTeamModal } from "./TeamModals/createTeamModal";
import { InviteTeamModal } from "./TeamModals/inviteTeamModal";
import { PFDropdown } from "@/components/PFDropdown";
import styles from "./dashboardGlobal.module.css";
import { PFCustomTable } from "@/components/PFCustomTable/pfCustomTable";
import dashboardUtils from "./dashboardUtils";
import PFCustom2Table from "@/components/PFCustomTable/pfCustomTable_copy";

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
  const { headers, tableGroupsRow } = dashboardUtils();
  const toggleMainPopover = (
    event: MouseEvent<HTMLSpanElement>,
    id: string
  ) => {
    setActiveModalId(activeModalId === id ? null : id);
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setActiveModalId(null);
    setAnchorEl(null);
  };

  const teamMembersFunctionOptions: TeamMemberOption[] = [
    {
      id: "1",
      actionText: "Filter By",
      badgeClass: "bg-white",
      badgeSvg: <FilterAltOutlinedIcon className="text-sm" />,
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
                <Box className="flex justify-between">
                  <Typography>Status</Typography>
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
                      <Typography>Active</Typography>
                    </Box>
                  ),
                },
                {
                  value: 2,
                  name: "Inactive",
                  component: (
                    <Box className="flex gap-2 items-center">
                      <Checkbox />
                      <Typography>Inactive</Typography>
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
                <Box className="flex justify-between">
                  <Typography>Order Status</Typography>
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
                      <Typography>On</Typography>
                    </Box>
                  ),
                },
                {
                  value: 2,
                  name: "Paused",
                  component: (
                    <Box className="flex gap-2 items-center">
                      <Checkbox />
                      <Typography>Paused</Typography>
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
                <Box className="flex justify-between">
                  <Typography>Group</Typography>
                  <ChevronRightIcon />
                </Box>
              }
              
              itemClassName={`${styles.adjustPadding}`}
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
      badgeSvg: <AddIcon className="text-base" />,
      modalClass: "p-4 rounded-lg w-[440px] ",
      modalValue: (
        <CreateTeamModal
          setActiveModalId={setActiveModalId}
          setAnchorEl={setAnchorEl}
        />
      ),
    },
    {
      id: "3",
      actionText: "Invite team members",
      badgeClass: "bg-orange text-white",
      badgeSvg: <PersonAddAltOutlinedIcon className="text-base" />,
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
      <Box className="flex flex-row gap-x-6 justify-between mb-8">
        <Typography className=" text-lg !font-cormorant font-bold">
          Team members
        </Typography>
        <Box className="flex gap-3">
          {teamMembersFunctionOptions.map((item) => (
            <React.Fragment key={item.id}>
              {item.dropDown ? (
                <>
                  <PFDropdown
                    offset={{ vertical: 8, horizontal: -40 }}
                    triggerComponent={
                      <PFBadge
                        onClick={(e) => toggleMainPopover(e, item.id)}
                        className={`${item.badgeClass}  cursor-pointer rounded-full py-[5px] px-3 flex items-center gap-x-[6px]`}
                      >
                        {item.badgeSvg}
                        <Typography className="!text-sm !font-jost !font-medium">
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
                    onClick={(e) => toggleMainPopover(e, item.id)}
                    className={`${item.badgeClass}  cursor-pointer rounded-full py-[5px] px-3 flex items-center gap-x-[6px]`}
                  >
                    {item.badgeSvg}
                    <Typography className="!text-sm !font-jost !font-medium">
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
        <PFCustomTable
          tableData={tableGroupsRow}
          headers={headers}
          isCondense
          isCollapse
          isCellCustomized
          headerRowClassName="!h-6"
          headerCellClassName="py-[6px] text-start px-4 text-xs"
        />
        {/* i'm trying out different options here  */}
        <PFCustom2Table/>
      </Box>
    </Box>
  );
};

export default DashboardTeams;
