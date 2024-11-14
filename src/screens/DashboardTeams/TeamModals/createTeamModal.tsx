/* eslint-disable @typescript-eslint/no-explicit-any */
import { PFTextField } from "@/components/PFTextField/pfTextField";
import { Box, MenuItem, Radio, RadioGroup, Typography } from "@mui/material";
import React, { useState } from "react";
import { menuItemSubData } from "../../PaymentType";
import { PFMenuItem } from "@/components/PFMenuItem/pfMenuItem";
import CloseIcon from "@mui/icons-material/Close";
import { Dispatch, SetStateAction } from "react";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { PFDropdown } from "@/components/PFDropdown";
import styles from "./teamModal.module.css";
import TableAvatar from "@/assets/image/tableAvatar.jpg";
import { PFAvatarVisual } from "@/components/PFAvatarVisual";

interface CreateTeamModalProps {
  setActiveModalId: Dispatch<SetStateAction<any | null>>;
  setAnchorEl: Dispatch<SetStateAction<HTMLElement | null>>;
}
export const CreateTeamModal: React.FC<CreateTeamModalProps> = ({
  setActiveModalId,
  setAnchorEl,
}) => {
  const [selectedSubValue, setSelectedSubValue] = useState(0);
  const [selectedMenuItemSubDataId, setSelectedMenuItemSubDataId] = useState<
    number | null
  >(0);
  const [selectedValues, setSelectedValues] = useState<{
    [key: string]: string;
  }>({});
  const [inputValues, setInputValues] = useState<string>("Select");
  const selectedItem = menuItemSubData.find(
    (item) => item.id === selectedMenuItemSubDataId
  );
  const [percentValue, setPercentValue] = useState("");

  const handleClose = () => {
    setActiveModalId(null);
    setAnchorEl(null);
  };
  const value = "John wick";
  const selectedDefaultValueArray = [
    "Product Manager",
    "Frontend Engineer",
    "Backend Engineer",
    "DevOps Engineer",
    "Desk Operator",
    "Marketing Operations",
    "Others",
  ];
  return (
    <Box className="">
      <Box className="flex justify-between items-center">
        <Typography className="text-xl font-cormorant font-bold text-textColor mb-2">
          Create group
        </Typography>
        <CloseIcon onClick={handleClose} />
      </Box>
      <Typography className="text-sm text-textColorGray500 mb-3">
        Group your team members for easy control
      </Typography>
      <form
        onSubmit={(e) => {
          e.preventDefault();
        }}
        action="submit"
      >
        <PFTextField placeholder="Group name" className="" />
        <Typography className=" text-sm text-textSecondaryGrey mt-3 mb-1">
          Add Team members
        </Typography>
        <PFDropdown
          alignDialog={{ vertical: "center" }}
          triggerComponent={
            <div
              className={`${styles.noScrollBar} border border-solid border-slate-400 p-2 h-20 w-full rounded-lg flex flex-wrap gap-x-2 gap-y-2 overflow-y-scroll`}
            >
              <div className="flex gap-2 items-center py-1 px-2 bg-badgeBg rounded-full w-fit h-fit">
                <PFAvatarVisual
                  className="rounded-full border border-solid border-textColor"
                  size={20}
                  imageLink={TableAvatar}
                />
                <label htmlFor={value} className="text-sm font-light font-jost">
                  {value}
                </label>
                <input type="text" value={value} className="hidden" />
              </div>
            </div>
          }
          maxHeight={330}
          dialogWidth={402}
          itemClassName={`${styles.removePaddingSec}`}
          dialogBodyClassName={`${styles.noScrollBar}`}
          options={[
            {
              value: 1,
              name: "",
              component: (
                <Box className="my-2">
                  <PFTextField placeholder="Search by team member name" />
                </Box>
              ),
            },
            ...selectedDefaultValueArray.map((arrayValue) => ({
              value: 2,
              name: "",
              component: (
                // <button
                //   key={arrayValue}
                //   className="text-start text-textColorGray900 my-2"
                //   onClick={() => {
                //     setSelectedValues((prevState) => ({
                //       ...prevState,
                //       [1]: arrayValue,
                //     }));
                //   }}
                // >
                //   {arrayValue}
                // </button>
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    {" "}
                    <PFAvatarVisual
                      className="rounded-full border border-solid border-textColor"
                      size={20}
                      imageLink={TableAvatar}
                    />{" "}
                    <span>name</span>
                  </div>
                  <input type="checkbox" />
                </div>
              ),
            })),
          ]}
        />
        <Typography className=" text-sm text-textSecondaryGrey mt-3 mb-1">
          Payment Type
        </Typography>
        <PFDropdown
          alignDialog={{ vertical: "top" }}
          triggerComponent={
            <PFTextField
              value={inputValues}
              readOnly
              endIcon={<KeyboardArrowDownIcon />}
              inputClasses="text-textColor text-base font-medium"
              className="mb-6"
            />
          }
          dialogWidth={404}
          itemClassName={`${styles.removePaddingSec}`}
          options={[
            ...menuItemSubData.map((createGroupItem) => ({
              value: 1,
              name: "Active",
              component: (
                <MenuItem
                  className="text-textColor text-base font-medium"
                  key={createGroupItem.id}
                  value={createGroupItem.firstText}
                  onClick={() => {
                    setSelectedMenuItemSubDataId(createGroupItem.id);
                    setInputValues(createGroupItem.firstText);
                  }}
                >
                  {createGroupItem.firstText}
                </MenuItem>
              ),
            })),
          ]}
        />

        {selectedItem &&
          selectedItem.splitMethodQAOptions.map((createGroupSubItem) => (
            <RadioGroup value={selectedSubValue} key={createGroupSubItem.id}>
              <Box className="mb-3">
                <Box className="flex gap-4 items-center w-full">
                  <Box className="w-full">
                    {createGroupSubItem.input.radio ? (
                      <PFMenuItem
                        onClick={() =>
                          setSelectedSubValue(createGroupSubItem.id)
                        }
                        className="p-0"
                        menuItemClassName="rounded-lg border-solid border border-textColorGray500 h-8"
                        startItem={
                          <Box className="flex justify-between items-center">
                            <Typography className="text-sm font-normal text-textColor font-jost">
                              {createGroupSubItem.text}
                            </Typography>
                            <Radio
                              size="small"
                              checked={
                                selectedSubValue === createGroupSubItem.id
                              }
                              onChange={() =>
                                setSelectedSubValue(createGroupSubItem.id)
                              }
                            />
                          </Box>
                        }
                        startClassName="w-full"
                      />
                    ) : (
                      <PFTextField
                        defaultValue={createGroupSubItem.text}
                        readOnly
                        inputClasses="text-lg font-normal text-textColor font-jost"
                        className="rounded-xl text-lg border-textColorGray500"
                      />
                    )}
                  </Box>
                  {createGroupSubItem.input.input ? (
                    <Box className="w-72">
                      <PFTextField
                        endIcon={<Box className="text-xl">%</Box>}
                        type="number"
                        value={percentValue}
                        onChange={(e) => {
                          let inputValue = e.target.value;

                          inputValue === "" ||
                          (Number(inputValue) >= 1 && Number(inputValue) <= 100)
                            ? setPercentValue(inputValue)
                            : null;
                        }}
                        className="rounded-xl border-textColorGray500"
                      />
                    </Box>
                  ) : null}
                </Box>
              </Box>
            </RadioGroup>
          ))}
        <Typography className="text-base text-textSecondaryGrey font-semibold font-jost mt-3 mb-7 ">
          No member added
        </Typography>
        <Box className="w-full flex justify-between ">
          <button
            onClick={handleClose}
            className="bg-transparent py-2 px-3 text-base font-semibold w-48 text-black rounded-full  border-solid border border-textColorGray500"
          >
            Cancel
          </button>{" "}
          <button className=" py-2 px-3 text-base text-white w-48 font-semibold rounded-full bg-orange">
            Create group
          </button>
        </Box>
      </form>
    </Box>
  );
};
