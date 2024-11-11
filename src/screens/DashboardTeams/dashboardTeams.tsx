"use client";
import AddIcon from "@mui/icons-material/Add";
import FilterAltOutlinedIcon from "@mui/icons-material/FilterAltOutlined";
import PersonAddAltOutlinedIcon from "@mui/icons-material/PersonAddAltOutlined";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

import { PFBadge } from "@/components/PFBadge/pfBadge";
import { PFModal } from "@/components/PFModal";
import { Box, Popover, Typography } from "@mui/material";
import React, { useState, MouseEvent, ReactNode, useRef } from "react";
import { PFTable } from "@/components/PFTable";
import { CreateTeamModal } from "./TeamModals/createTeamModal";
import { InviteTeamModal } from "./TeamModals/inviteTeamModal";

interface TeamMemberOption {
  id: string;
  actionText: string;
  badgeClass: string;
  modalClass?: string;
  badgeSvg: React.ReactNode;
  modalValue: React.ReactNode;
  popover?: boolean;
  filterOptions?: Array<{
    id: string;
    status: string;
    rightArrow: ReactNode;
    subOptionsItem: Array<{
      id: string;
      text?: string;
    }>;
  }>;
}

const DashboardTeams: React.FC = () => {
  const [activeModalId, setActiveModalId] = useState<string | null>(null);
  const [anchorEl, setAnchorEl] = useState<HTMLSpanElement | null>(null);
  const [activeFilterId, setActiveFilterId] = useState<string | null>(null);

  const elementRef = useRef<HTMLDivElement | null>(null);

  const toggleMainPopover = (
    event: MouseEvent<HTMLSpanElement>,
    id: string
  ) => {
    setActiveModalId(activeModalId === id ? null : id);
    setAnchorEl(event.currentTarget);
  };

  const toggleFilterPopover = (
    event: MouseEvent<HTMLSpanElement>,
    id: string
  ) => {
    setActiveFilterId(activeFilterId === id ? null : id);
  };

  const handleMainPopoverClose = () => {
    setAnchorEl(null);
    setActiveModalId(null);
  };

  const handleClose = () => {
    setActiveModalId(null);
    setAnchorEl(null);
    setActiveFilterId(null);
  };

  const teamMembersFunctionOptions: TeamMemberOption[] = [
    {
      id: "1",
      actionText: "Filter By",
      badgeClass: "bg-white",
      badgeSvg: <FilterAltOutlinedIcon />,
      modalValue: <Box>filter</Box>,
      popover: true,
      filterOptions: [
        {
          id: "1",
          status: "status",
          rightArrow: <ChevronRightIcon />,
          subOptionsItem: [
            { id: "1", text: "active" },
            { id: "2", text: "inactive" },
          ],
        },
        {
          id: "2",
          status: "Order status",
          rightArrow: <ChevronRightIcon />,
          subOptionsItem: [
            { id: "1", text: "On" },
            { id: "2", text: "Pause" },
          ],
        },
        {
          id: "3",
          status: "Group",
          rightArrow: <ChevronRightIcon />,
          subOptionsItem: [
            { id: "1", text: "engineer" },
            { id: "2", text: "intern" },
            { id: "3", text: "ceo" },
          ],
        },
      ],
    },
    {
      id: "2",
      actionText: "Create team groups",
      badgeClass: "bg-pfOrange",
      badgeSvg: <AddIcon />,
      modalClass: "p-6 rounded-lg w-1/3 ",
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
      badgeSvg: <PersonAddAltOutlinedIcon />,
      modalClass: "p-6 rounded-lg w-1/3 ",
      modalValue: (
        <InviteTeamModal
          setActiveModalId={setActiveModalId}
          setAnchorEl={setAnchorEl}
        />
      ),
    },
  ];

  const headers = ["Group", "Status", "Order status", "Role", ""];

  return (
    <Box>
      <Box className="flex flex-row gap-x-6 justify-between mb-8">
        <Typography className=" text-lg !font-cormorant font-bold">
          Team members
        </Typography>
        <Box className="flex gap-3">
          {teamMembersFunctionOptions.map((item) => (
            <React.Fragment key={item.id}>
              <PFBadge
                onClick={(e) => toggleMainPopover(e, item.id)}
                className={`${item.badgeClass}  cursor-pointer rounded-full py-[7px] px-3 flex items-center gap-x-2`}
              >
                {item.badgeSvg}
                <Typography className="!text-base !font-jost !font-medium">
                  {item.actionText}
                </Typography>
              </PFBadge>
              {item.popover ? (
                <Popover
                  id={item.id}
                  open={activeModalId === item.id}
                  anchorEl={anchorEl}
                  onClose={handleMainPopoverClose}
                  anchorOrigin={{
                    vertical: "bottom",
                    horizontal: "left",
                  }}
                >
                  <Box className="bg-transparent rounded-lg" ref={elementRef}>
                    <Box className="!bg-white w-56 rounded-lg p-4">
                      {item.filterOptions?.map((filterItem) => (
                        <Box
                          key={filterItem.id}
                          className="p-1 "
                          onClick={(e) => toggleFilterPopover(e, filterItem.id)}
                        >
                          <Typography className="font-medium text-lg flex justify-between py-1">
                            <span>{filterItem.status}</span>
                            <span>{filterItem.rightArrow}</span>
                          </Typography>
                          <Popover
                            id={filterItem.id}
                            open={activeFilterId === filterItem.id}
                            anchorEl={elementRef.current}
                            anchorOrigin={{
                              vertical: "top",
                              horizontal: "right",
                            }}
                          >
                            <Box className="p-2 w-60">
                              {filterItem.subOptionsItem.map((subOption) => (
                                <Typography key={subOption.id} className="py-1">
                                  {subOption.text}
                                </Typography>
                              ))}
                            </Box>
                          </Popover>
                        </Box>
                      ))}
                    </Box>
                  </Box>
                </Popover>
              ) : (
                <PFModal
                  id={item.id}
                  isOpen={activeModalId === item.id}
                  onClose={handleClose}
                  className={item.modalClass}
                >
                  {item.modalValue}
                </PFModal>
              )}
            </React.Fragment>
          ))}
        </Box>
      </Box>
      <Box>
        <PFTable
          headers={headers}
          className=""
          headerRowClassName="!h-6 "
          headerCellClassName="py-[6px] text-start px-4 "
          bodyCellClassName="text-start h-10 border-b border-solid border-badgeBg !font-jost"
          isCondense
        />
      </Box>
    </Box>
  );
};

export default DashboardTeams;
