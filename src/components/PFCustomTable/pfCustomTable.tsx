/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import React, {
  useState,
  useEffect,
  Fragment,
  ChangeEvent,
  MouseEvent,
} from "react";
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
import InviteIcon from "@/assets/svg/user-plus.svg";
import AddIcon from "@/assets/svg/plus.svg";
import EmptyState from "@/assets/svg/empty-orders-state.svg";

interface TeamMember {
  name: string;
  status: string;
  isChecked?: boolean;
  orderStatus: string;
  role: string;
}

interface Group {
  groupName: string;
  isChecked?: boolean;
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
  const [open, setOpen] = useState(false);
  const [options, setOptions] = useState<DropdownOptionProps>();
  const [activeModalId, setActiveModalId] = useState<string | null>(null);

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
          <span className="text-center text-xs font-medium text-textSecondaryGrey">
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
    Object.values(groupState?.memberChecked || {}).some((value) => value) &&
    !groupState.groupChecked;

  return (
    <Fragment>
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
    </Fragment>
  );
}

// const groups: Group[] = [
//   {
//     groupName: "Management",
//     members: [
//       {
//         name: "Olivia Rhye",
//         status: "Inactive",
//         orderStatus: "Paused",
//         role: "Product Manager",
//       },
//       {
//         name: "Phoenix Baker",
//         status: "Active",
//         orderStatus: "On",
//         role: "Frontend Developer",
//       },
//       {
//         name: "Lana Steiner",
//         status: "Active",
//         orderStatus: "On",
//         role: "Backend Developer",
//       },
//       {
//         name: "Demi Wilkinson",
//         status: "Active",
//         orderStatus: "Paused",
//         role: "Fullstack Developer",
//       },
//     ],
//   },
//   {
//     groupName: "Interns",
//     members: [
//       {
//         name: "Chris Parker",
//         status: "Active",
//         orderStatus: "On",
//         role: "Intern",
//       },
//       {
//         name: "Alex Johnson",
//         status: "Inactive",
//         orderStatus: "Paused",
//         role: "Intern",
//       },
//       {
//         name: "Sam Lee",
//         status: "Active",
//         orderStatus: "On",
//         role: "Intern",
//       },
//     ],
//   },
//   {
//     groupName: "Others",
//     members: [
//       {
//         name: "Olivia Rhye",
//         status: "Inactive",
//         orderStatus: "Paused",
//         role: "Product Manager",
//       },
//       {
//         name: "Phoenix Baker",
//         status: "Active",
//         orderStatus: "On",
//         role: "Frontend Developer",
//       },
//       {
//         name: "John Doe",
//         status: "Active",
//         orderStatus: "On",
//         role: "Consultant",
//       },
//     ],
//   },
// ];

// const groups: Group[] = [];

export default function PFCustomTable({
  toggleMainModal,
  teamGroup,
}: {
  toggleMainModal: (event: MouseEvent<HTMLSpanElement>, id: string) => void;
  teamGroup?: any;
}) {
  // const groups: Group[] =
  //   teamGroup && !!teamGroup?.length
  //     ? teamGroup.map((item: any) => ({
  //         groupName: item.name,
  //         members: item.members.map((itemVal: any) => ({
  //           name: `${itemVal.last_name} ${itemVal.first_name}`,
  //           status: itemVal.isActive ? "Active" : "Inactive",
  //           orderStatus: "On",
  //           role: "",
  //         })),
  //       }))
  //     : [];

  const [groups, setGroups] = useState<any>([]);

  const [groupCheckboxState, setGroupCheckboxState] = useState<{
    [groupIndex: number]: {
      groupChecked: boolean;
      memberChecked: { [memberIndex: number]: boolean };
    };
  }>({});

  useEffect(() => {
    if (teamGroup) {
      const updatedGroup: any = teamGroup.map((group: any) => ({
        groupName: group.name,
        isChecked: false,
        members: group.members.map((item: any) => ({
          isChecked: false,
          name: `${item.last_name} ${item.first_name}`,
          status: item.isActive ? "Active" : "Inactive",
          orderStatus: item.ordersPausedTill ? "Off" : "On",
          role: "intern",
        })),
      }));
      setGroups(updatedGroup);
    } else {
      setGroups([]);
    }
  }, [teamGroup]);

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
        isChecked: item.members
          .map((itemVal: any, itemIndex: number) => ({
            ...itemVal,
            isChecked: itemIndex === memberIndex ? checked : itemVal.isChecked,
          }))
          .every((item: any) => item.isChecked),
        members: item.members.map((itemVal: any, itemIndex: number) => ({
          ...itemVal,
          isChecked: itemIndex === memberIndex ? checked : itemVal.isChecked,
        })),
      }))
    );
    // const updatedState = { ...groupCheckboxState };
    // updatedState[groupIndex].memberChecked[memberIndex] = checked;
    // const allMembersChecked = Object.values(
    //   updatedState[groupIndex].memberChecked
    // ).every((value) => value);
    // updatedState[groupIndex].groupChecked = allMembersChecked;
    // setGroupCheckboxState(updatedState);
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
                checked={groups.every((item: any) => item.isChecked)}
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
          {!!groups?.length ? (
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
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
