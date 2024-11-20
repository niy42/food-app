/* eslint-disable @typescript-eslint/no-explicit-any */
import * as React from "react";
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
import TableAvatar from "@/assets/image/tableAvatar.jpg";
import { PFBadge } from "../PFBadge/pfBadge";
import { PFAvatarVisual } from "../PFAvatarVisual";
import { PFDropdown } from "../PFDropdown";
import { DropdownOptionProps } from "@/utils/interfaces";
import { PFModal } from "../PFModal";
import { CreateTeamModal } from "@/screens/DashboardTeams/TeamModals/createTeamModal";

interface TeamMember {
  name: string;
  status: string;
  orderStatus: string;
  role: string;
}

interface Group {
  groupName: string;
  members: TeamMember[];
}

function GroupRow({
  group,
  groupIndex,
  groupState,
  onGroupCheckboxChange,
  onMemberCheckboxChange,
}: {
  group: Group;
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
}) {
  const [open, setOpen] = React.useState(false);
  const [options, setOptions] = React.useState<DropdownOptionProps>();
  const [activeModalId, setActiveModalId] = React.useState<string | null>(null);
<<<<<<< HEAD
 
=======
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [anchorEl, setAnchorEl] = React.useState<HTMLSpanElement | null>(null);

  const toggleMainModal = (
    event: React.MouseEvent<HTMLSpanElement, MouseEvent>,
    id: string
  ) => {
    setActiveModalId(activeModalId === id ? null : id);
    setAnchorEl(event.currentTarget);
  };

>>>>>>> dev
  const optionsArrayOne = [
    "View details",
    "Pause order",
    "Move to another group",
    "Remove from group",
    "Make inactive",
    "Remove team member",
  ];
  const optionsArrayTwo = ["Edit group", "Delete group"];
  const alignDialog: {
    vertical?: "top" | "bottom" | "center" | "screen";
    horizontal?: "left" | "right" | "center" | "screen";
  } = {
    vertical: "bottom",
    horizontal: "right",
  };
  const offset: {
    vertical?: number;
    horizontal?: number;
  } = {
    horizontal: 100,
  };
  const handleClose = () => {
    setActiveModalId(null);
  };

  const dropdownOptions = (status: string): DropdownOptionProps => {
    const optionsArray = [
      ...optionsArrayOne.map((arrayValue, index) => ({
        name: "subGroup",
        value: `${index} + subGroup`,
        component: (
          <button className="text-center text-xs font-medium text-textSecondaryGrey">
            {arrayValue}
          </button>
        ),
      })),
      ...optionsArrayTwo.map((arrayValue, index) => ({
        name: "group",
        value: `${index} + group`,
        component: (
          <span
            className="text-center text-xs font-medium text-textSecondaryGrey"
          >
            {arrayValue}
            <PFModal
              id={String(index)}
              isOpen={activeModalId === `${index} + group`}
              onClose={() => setActiveModalId(null)}
              className="p-4 rounded-lg w-[440px] "
            >
              <CreateTeamModal
                setActiveModalId={setActiveModalId}
                headerText="Edit group"
                buttonActionText="Save changes"
              />
            </PFModal>
          </span>
        ),
      })),
    ];
    return optionsArray.filter((options) => options.name === status);
  };

  const isIndeterminate =
    Object.values(groupState.memberChecked).some((value) => value) &&
    !groupState.groupChecked;

  return (
    <React.Fragment>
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
              checked={groupState.groupChecked}
              indeterminate={isIndeterminate}
              onChange={(e) =>
                onGroupCheckboxChange(groupIndex, e.target.checked)
              }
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
            onClick={() => setOpen(!open)}
            className="text-textColor"
          >
            {open ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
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
              options={options as DropdownOptionProps<string>}
              triggerComponent={
                <div
                  onClick={() => {
                    setOptions(dropdownOptions("group"));
                  }}
                >
                  <span className="font-extrabold"> ...</span>
                </div>
              }
              itemClassName="!px-0 !py-0"
              itemTextClassName="!px-3 !py-[5px] w-full !justify-start"
              alignDialog={alignDialog}
              offset={offset}
              onSelect={(e) => setActiveModalId(e)}
            />
          </div>
        </TableCell>
      </TableRow>
      {open
        ? group.members.map((member, memberIndex) => (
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
                  <Checkbox
                    checked={groupState.memberChecked[memberIndex]}
                    onChange={(e) =>
                      onMemberCheckboxChange(
                        groupIndex,
                        memberIndex,
                        e.target.checked
                      )
                    }
                    sx={{
                      padding: 0,
                      marginRight: "8px",
                      "& .MuiSvgIcon-root": {
                        fontSize: 16,
                      },
                    }}
                  />
                  <div className="flex gap-2 items-center">
                    <PFAvatarVisual
                      className="rounded-full border border-solid border-textColor"
                      size={30}
                      imageLink={TableAvatar}
                    />
                    <Typography className="text-sm font-jost !text-textColor">
                      <>{member.name}</>
                    </Typography>
                  </div>
                </Typography>
              </TableCell>
              <TableCell className="text-center">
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
                    <span>
                      {member.status === "Inactive" ? "Inactive" : "Active"}
                    </span>
                  </div>
                </PFBadge>
              </TableCell>
              <TableCell className="text-center">
                <PFBadge
                  className={`${
                    member.orderStatus === "Paused"
                      ? "bg-warning50 text-warning700"
                      : "bg-success50 text-success700"
                  } rounded-full font-medium`}
                >
                  <div className="flex items-center px-2 gap-x-2">
                    <span
                      className={`${
                        member.orderStatus === "Paused"
                          ? "bg-warning500"
                          : "bg-success500"
                      } h-[6px] w-[6px] rounded-full`}
                    />
                    <span>
                      {member.orderStatus === "Paused" ? "Paused" : "On"}
                    </span>
                  </div>
                </PFBadge>
              </TableCell>
              <TableCell className="text-textColor text-center">
                {member.role}
              </TableCell>
              <TableCell className="font-extrabold">
                {" "}
                <div className="!h-5 !w-5">
                  <PFDropdown
                    options={options as DropdownOptionProps<string>}
                    triggerComponent={
                      <button
                        onClick={() => {
                          setOptions(dropdownOptions("subGroup"));
                        }}
                        className="font-extrabold"
                      >
                        ...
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
          ))
        : null}
    </React.Fragment>
  );
}

const groups: Group[] = [
  {
    groupName: "Management",
    members: [
      {
        name: "Olivia Rhye",
        status: "Inactive",
        orderStatus: "Paused",
        role: "Product Manager",
      },
      {
        name: "Phoenix Baker",
        status: "Active",
        orderStatus: "On",
        role: "Frontend Developer",
      },
      {
        name: "Lana Steiner",
        status: "Active",
        orderStatus: "On",
        role: "Backend Developer",
      },
      {
        name: "Demi Wilkinson",
        status: "Active",
        orderStatus: "Paused",
        role: "Fullstack Developer",
      },
    ],
  },
  {
    groupName: "Interns",
    members: [
      {
        name: "Chris Parker",
        status: "Active",
        orderStatus: "On",
        role: "Intern",
      },
      {
        name: "Alex Johnson",
        status: "Inactive",
        orderStatus: "Paused",
        role: "Intern",
      },
      {
        name: "Sam Lee",
        status: "Active",
        orderStatus: "On",
        role: "Intern",
      },
    ],
  },
  {
    groupName: "Others",
    members: [
      {
        name: "Olivia Rhye",
        status: "Inactive",
        orderStatus: "Paused",
        role: "Product Manager",
      },
      {
        name: "Phoenix Baker",
        status: "Active",
        orderStatus: "On",
        role: "Frontend Developer",
      },
      {
        name: "John Doe",
        status: "Active",
        orderStatus: "On",
        role: "Consultant",
      },
    ],
  },
];

export default function PFCustomTable() {
  const [groupCheckboxState, setGroupCheckboxState] = React.useState<{
    [groupIndex: number]: {
      groupChecked: boolean; // Represents if the group checkbox is checked
      memberChecked: { [memberIndex: number]: boolean }; // Represents member checkboxes within the group
    };
  }>(() => {
    const initialState: { [groupIndex: number]: any } = {};
    groups.forEach((group, groupIndex) => {
      initialState[groupIndex] = {
        groupChecked: false,
        memberChecked: group.members.reduce(
          (acc, _, memberIndex) => ({
            ...acc,
            [memberIndex]: false,
          }),
          {}
        ),
      };
    });
    return initialState;
  });

  // Check if all groups are checked
  const areAllGroupsChecked = Object.values(groupCheckboxState).every(
    (group) => group.groupChecked
  );

  const isIndeterminate =
    Object.values(groupCheckboxState).some((group) => group.groupChecked) &&
    !areAllGroupsChecked;

  // Handle the main header checkbox
  const handleMainHeaderCheckBox = (e: React.ChangeEvent<HTMLInputElement>) => {
    const checked = e.target.checked;
    const updatedState = { ...groupCheckboxState };

    Object.keys(updatedState).forEach((groupIndex) => {
      updatedState[+groupIndex].groupChecked = checked;
      Object.keys(updatedState[+groupIndex].memberChecked).forEach(
        (memberIndex) => {
          updatedState[+groupIndex].memberChecked[+memberIndex] = checked;
        }
      );
    });

    setGroupCheckboxState(updatedState);
  };

  // Handle group checkbox change
  const handleGroupCheckboxChange = (groupIndex: number, checked: boolean) => {
    const updatedState = { ...groupCheckboxState };
    updatedState[groupIndex].groupChecked = checked;

    // Update all member checkboxes in the group
    Object.keys(updatedState[groupIndex].memberChecked).forEach(
      (memberIndex) => {
        updatedState[groupIndex].memberChecked[+memberIndex] = checked;
      }
    );

    setGroupCheckboxState(updatedState);
  };

  // Handle member checkbox change
  const handleMemberCheckboxChange = (
    groupIndex: number,
    memberIndex: number,
    checked: boolean
  ) => {
    const updatedState = { ...groupCheckboxState };
    updatedState[groupIndex].memberChecked[memberIndex] = checked;

    // Update group checkbox state based on members
    const allMembersChecked = Object.values(
      updatedState[groupIndex].memberChecked
    ).every((value) => value);
    updatedState[groupIndex].groupChecked = allMembersChecked;

    setGroupCheckboxState(updatedState);
  };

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
                checked={areAllGroupsChecked}
                indeterminate={isIndeterminate}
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
              Order Status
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
          {groups.map((group, groupIndex) => (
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
                groupState={groupCheckboxState[groupIndex]}
                onGroupCheckboxChange={handleGroupCheckboxChange}
                onMemberCheckboxChange={handleMemberCheckboxChange}
              />
            </>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
