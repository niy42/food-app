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
import Chip from "@mui/material/Chip";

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

function GroupRow(props: { group: Group }) {
  const { group } = props;
  const [open, setOpen] = React.useState(false);

  return (
    <React.Fragment>
      <TableRow
        className="bg-white border-0 border-none rounded-full"
        sx={{ borderRadius: "20%" }}
      >
        <TableCell
          sx={{ borderBottom: "0px" }}
          className="flex gap-4 border-0 border-none rounded-full p-1 pl-4"
        >
          <Typography
            component="div"
            className="text-xs flex flex-row items-center text-textColor font-medium"
          >
            <Checkbox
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
        <TableCell sx={{ borderBottom: "0px" }} />
      </TableRow>
      {open
        ? group.members.map((member, index) => (
            <TableRow
              key={index}
              className={`bg-white ${
                index === 0 && "border-t border-solid border-otpBorder"
              }`}
            >
              <TableCell className="p-1 pl-8 ">
                <Typography
                  component="div"
                  className="text-xs flex flex-row items-center text-textColor font-medium"
                >
                  <Checkbox
                    sx={{
                      padding: 0,
                      marginRight: "8px",
                      "& .MuiSvgIcon-root": {
                        fontSize: 16,
                      },
                    }}
                  />
                  <>{member.name}</>
                </Typography>
              </TableCell>
              <TableCell className="">
                <Chip
                  label={member.status}
                  color={member.status === "Active" ? "success" : "error"}
                  size="small"
                />
              </TableCell>
              <TableCell className="">
                <Chip
                  label={member.orderStatus}
                  color={member.orderStatus === "On" ? "success" : "warning"}
                  size="small"
                />
              </TableCell>
              <TableCell className="">{member.role}</TableCell>
              <TableCell className="">...</TableCell>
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

export default function PFCustom2Table() {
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
              className="text-textColorGray500 text-xs"
            >
              Status
            </TableCell>
            <TableCell
              sx={{ height: "10px", padding: "0px", borderBottom: "0px" }}
              className="text-textColorGray500 text-xs"
            >
              Order Status
            </TableCell>
            <TableCell
              sx={{ height: "10px", padding: "0px", borderBottom: "0px" }}
              className="text-textColorGray500 text-xs"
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
          {groups.map((group, index) => (
            <>
              <TableRow className="border-0 border-none rounded-full">
                <TableCell className="p-0 pt-1" sx={{ borderBottom: "0px" }} />
              </TableRow>
              <GroupRow key={index} group={group} />
            </>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
