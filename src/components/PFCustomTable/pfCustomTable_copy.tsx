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
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import Chip from "@mui/material/Chip";
import styles from "./pfCustomTable.module.css"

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
      <TableRow>
        <TableCell className="flex gap-4">
          <Typography variant="subtitle1" component="div">
            <Checkbox />
            {group.groupName}
          </Typography>

          <IconButton
            aria-label="expand group"
            size="small"
            onClick={() => setOpen(!open)}
          >
            {open ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
          </IconButton>
        </TableCell>
        <TableCell />
        <TableCell />
        <TableCell />
        <TableCell />
      </TableRow>
      {open
        ? group.members.map((member, index) => (
            <TableRow key={index}>
              <TableCell>
                <Checkbox />
                <>{member.name}</>
              </TableCell>
              <TableCell>
                <Chip
                  label={member.status}
                  color={member.status === "Active" ? "success" : "error"}
                  size="small"
                />
              </TableCell>
              <TableCell>
                <Chip
                  label={member.orderStatus}
                  color={member.orderStatus === "On" ? "success" : "warning"}
                  size="small"
                />
              </TableCell>
              <TableCell>{member.role}</TableCell>
              <TableCell>...</TableCell>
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
    <TableContainer component={Paper}>
      <Table aria-label="team table">
        <TableHead className=" " >
          <TableRow  >
            <TableCell  sx={{ height: "10px", padding: "0px" }}>
              <Checkbox /> Group
            </TableCell>
            <TableCell sx={{ height: "10px", padding: "0px" }}>
              Status
            </TableCell>
            <TableCell sx={{ height: "10px", padding: "0px" }}>
              Order Status
            </TableCell>
            <TableCell sx={{ height: "10px", padding: "0px" }}>Role</TableCell>
            <TableCell  sx={{ height: "10px", padding: "0px" }}> </TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {groups.map((group, index) => (
            <GroupRow key={index} group={group} />
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
