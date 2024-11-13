/* eslint-disable @typescript-eslint/no-explicit-any */
import { PFTextField } from "@/components/PFTextField/pfTextField";
import { Box, MenuItem, Radio, RadioGroup, Typography } from "@mui/material";
import React, { useState } from "react";
import { menuItemSubData } from "../../PaymentType";
import { PFMenuItem } from "@/components/PFMenuItem/pfMenuItem";
import CloseIcon from "@mui/icons-material/Close";
import { Dispatch, SetStateAction } from "react";
import { PFButton } from "@/components/PFButton";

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
  const selectedItem = menuItemSubData.find(
    (item) => item.id === selectedMenuItemSubDataId
  );
  const [percentValue, setPercentValue] = useState("");

  const handleClose = () => {
    setActiveModalId(null);
    setAnchorEl(null);
  };

  return (
    <Box className="">
      <Box className="flex justify-between items-center">
        <Typography className="text-2xl font-semibold text-textColor">
          Create group
        </Typography>
        <CloseIcon onClick={handleClose} />
      </Box>
      <Typography className="text-textColorGray500 mb-2">
        Group your team members for easy control
      </Typography>
      <form action="submit">
        <PFTextField placeholder="Group name" />
        <Typography className=" text-lg my-3">Add Team members</Typography>
        <PFTextField placeholder="Click to add members"></PFTextField>
        <Typography className="text-lg my-3">Payment Type</Typography>

        <PFTextField
          select
          inputClasses="text-textColor text-base font-medium"
          className="mb-6"
        >
          {menuItemSubData.map((createGroupItem) => (
            <MenuItem
              className="text-textColor text-base font-medium"
              key={createGroupItem.id}
              value={createGroupItem.firstText}
              onClick={() => setSelectedMenuItemSubDataId(createGroupItem.id)}
            >
              {createGroupItem.firstText}
            </MenuItem>
          ))}
        </PFTextField>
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
                            <Typography className="text-base font-normal text-textColor font-jost">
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
        <Typography className="text-lg my-3">No member added</Typography>
        <Box className="w-full flex justify-between px-4">
          <PFButton
            onClick={handleClose}
            className="bg-transparent text-base font-semibold px-20 text-black  border-solid border border-textColorGray500"
          >
            Cancel
          </PFButton>{" "}
          <PFButton className=" text-base font-semibold px-14">
            Create group
          </PFButton>
        </Box>
      </form>
    </Box>
  );
};
