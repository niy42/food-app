/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-expressions */
"use client";
import { PFButton } from "@/components/PFButton";
import { PFTextField } from "@/components/PFTextField/pfTextField";
import { Box, Typography } from "@mui/material";
import DoneIcon from "@mui/icons-material/Done";
import React, { useEffect, useState } from "react";
import { PFDropdown } from "@/components/PFDropdown";
import styles from "@/screens/DashboardTeams/dashboardGlobal.module.css";
import countries from "@/assets/json/countryCodes.json";
import states from "@/assets/json/nigeriaState.json";
import CountryFlag from "react-country-flag";
import useUser from "@/utils/useUser";
import { deliverySettings } from "@/service/business.service";
import { useToast } from "@/utils/useToast";
import AddIcon from "@/assets/svg/Add-icon.svg";
import { DeliveryOptionCard } from "@/components/DeliveryOptionCard";
import { PFModal } from "@/components/PFModal";

interface DropdownOption {
  value: number | string;
  name: string;
  component: React.ReactNode;
  endIcon: React.ReactNode;
}

const ManageDelivery = () => {
  const { isAdmin, business, setReduxUserBusiness } = useUser();
  const [selectedValue, setSelectedValue] = useState<{ [key: number]: string }>(
    {}
  );
  const [isLoading, setIsLoading] = useState(false);
  const [address, setAddress] = useState(business?.address || "");
  const [state, setState] = useState("");
  const [country, setCountry] = useState("");
  const { errorToast, successToast } = useToast();
  const [selectedDeliveries, setSelectedDeliveries] = useState<
    { weekDay: string; deliveryTime: string }[]
  >([]);
  const [modalState, setModalState] = useState<{
    isOpen: boolean;
    dropdownIndex: number | null | undefined;
    options: DropdownOption[];
  }>({ isOpen: false, dropdownIndex: null, options: [] });

  const handleSelect = (i: number, option: any) => {
    i === 0 ? setState(option.name) : setCountry(option.name);
    setSelectedValue((prevState) => ({
      ...prevState,
      [i]: option.name,
    }));
  };

  function addNewLine() {
    const schedules = [
      ...selectedDeliveries,
      { weekDay: "", deliveryTime: "" },
    ];
    setSelectedDeliveries(schedules);
  }

  function handleRemoveRow(rowIndex: number) {
    const allSchedule = [...selectedDeliveries];
    delete allSchedule[rowIndex];
    setSelectedDeliveries(allSchedule.filter((item) => item));
  }

  const handleUpdateDelivery = async () => {
    if (state === "" || country === "") {
      return errorToast("Select a state or country");
    }
    if (address === "") {
      return errorToast("Enter your address");
    }
    const schedules = selectedDeliveries.reduce(
      (
        acc: any,
        { weekDay, deliveryTime }: { weekDay: string; deliveryTime: string }
      ) => {
        if (!acc?.[weekDay]) {
          acc[weekDay] = [];
        }
        acc[weekDay].push(deliveryTime);
        return acc;
      },
      {}
    );
    setIsLoading(true);
    try {
      const reqData = {
        address,
        state,
        country,
        delivery_schedule: schedules,
      };
      const { data } = await deliverySettings(reqData);
      setReduxUserBusiness(data);
      successToast("Delivery details changed successfully!");
    } catch (error: any) {
      console.error(error);
      errorToast(error.message);
    }
    setIsLoading(false);
  };

  useEffect(() => {
    // const deliveryScheduleRes: { weekDay: string; deliveryTime: string }[] =
    //   Object.entries(business?.delivery_schedule || {})?.flatMap(
    //     ([weekDay, deliveryTimes]) =>
    //       (deliveryTimes as string[]).map((deliveryTime) => ({
    //         weekDay,
    //         deliveryTime,
    //       }))
    //   );

    const deliveryScheduleRes: { weekDay: string; deliveryTime: string }[] =
      Array.from(
        {
          length: Object.values(business?.delivery_schedule || {}).flat()
            .length,
        },
        () => ({ weekDay: "", deliveryTime: "" })
      );

    // console.log("Delivery schedules: ", deliveryScheduleRes);
    setSelectedDeliveries(deliveryScheduleRes);
    setAddress(business?.address || "");
    setCountry(business?.country || "");
    setState(business?.state || "");
  }, [
    business?.address,
    business?.country,
    business?.delivery_schedule,
    business?.state,
  ]);

  const getOptions = (i: number): DropdownOption[] => {
    if (i === 0) {
      return states
        .filter(
          (item) =>
            item.name === "Lagos" ||
            item.name === "Abuja" ||
            item.name === "Ibadan"
        )
        .map((arrayValue, index) => ({
          value: index,
          name: arrayValue.name,
          component: (
            <div key={index}>
              <span>{arrayValue.name}</span>
            </div>
          ),
          endIcon:
            selectedValue[i] === arrayValue.name ? (
              <DoneIcon className="text-sm" />
            ) : (
              <span />
            ),
        }));
    } else {
      return countries
        .filter((item) => item.dial === "+234")
        .map((country, index) => ({
          value: Number(country?.code),
          name: country.name,
          component: (
            <Box
              key={index}
              className={`${styles.noScrollBar} flex gap-3 py-1`}
            >
              <CountryFlag
                className="rounded-full object-cover"
                countryCode={country.code}
                svg
                style={{
                  width: "1.5em",
                  height: "1.5em",
                }}
              />
              <Typography>{country.name}</Typography>
            </Box>
          ),
          endIcon:
            selectedValue[i] === country.name ? (
              <DoneIcon className="text-sm" />
            ) : (
              <span />
            ),
        }));
    }
  };

  const DoubleDropDown = () => {
    const dropdowns = [];
    for (let i = 0; i < 2; i++) {
      const horizontalNum = i === 0 ? 100 : -100;
      const options = getOptions(i);

      dropdowns.push(
        <div key={i} className="w-full">
          {/* Desktop: PFDropdown */}
          <div className="sm:hidden">
            <PFDropdown
              isForm
              textFieldProps={{
                value: i === 0 ? state : country || selectedValue[i],
                inputClasses: "text-base text-textColor",
              }}
              maxHeight={330}
              autoSearchFocus={true}
              dialogWidth={380}
              offset={{ vertical: -10, horizontal: horizontalNum }}
              itemClassName={`${styles.removePaddingSec}`}
              dialogBodyClassName={`${styles.noScrollBar}`}
              hasSearch
              options={options}
              onSelect={(value: any, option: any) => handleSelect(i, option)}
              value={i === 0 ? state : country}
              itemTextClassName="text-sm font-[400]"
            />
          </div>
          {/* Mobile: PFTextField + PFModal */}
          <div className="hidden sm:block">
            <PFTextField
              value={i === 0 ? state : country}
              readOnly
              inputClasses="!text-base !text-textColor"
              className="w-full"
              placeholder={i === 0 ? "Select State" : "Select Country"}
              onClick={() => {
                setModalState({ isOpen: true, dropdownIndex: i, options });
              }}
            />
          </div>
        </div>
      );
    }

    return (
      <div className="flex flex-row gap-x-3 sm:flex-col sm:gap-y-3">
        {dropdowns}
      </div>
    );
  };

  const renderModalContent = () => (
    <div className="flex flex-col gap-2 p-4">
      <Typography className="!text-sm !font-bold !font-cormorant mb-2">
        {(modalState.dropdownIndex === 0 && "Select State") ||
          (modalState.dropdownIndex === 1 && "Select Country")}
      </Typography>
      {modalState.options.length ? (
        modalState.options.map((item, index) => (
          <button
            key={`${String(item.value)}-${index}`}
            className="text-start text-textColorGray900 text-sm font-medium p-2 hover:bg-gray-100 flex items-center justify-between"
            onClick={() => {
              handleSelect(modalState.dropdownIndex!, item);
              setModalState({
                isOpen: false,
                dropdownIndex: null,
                options: [],
              });
            }}
            role="option"
            aria-selected={
              modalState.dropdownIndex === 0
                ? state === item.name
                : country === item.name
            }
          >
            {item.component}
            {item.endIcon}
          </button>
        ))
      ) : (
        <div />
      )}
    </div>
  );

  return (
    <div className="bg-white h-[calc(100vh-188px)] sm:h-full overflow-y-auto w-full hide-scrollbar rounded-2xl p-4">
      <div className="flex flex-col gap-y-1 sm:hidden">
        <Typography className="!font-cormorant font-semibold">
          Manage delivery
        </Typography>
        <Typography className="text-xs text-textColorGray500">
          Setup your delivery details
        </Typography>
      </div>
      <div className="mt-8 sm:mt-0">
        <form>
          {isAdmin && (
            <div className="mt-8 sm:mt-0 w-[380px] sm:w-full flex flex-col gap-y-2">
              <PFTextField
                value={address}
                label="Delivery details"
                labelOnTop
                labelClassName="!text-sm !font-medium hidden sm:block !text-textSecondaryGrey mb-1"
                inputClasses="text-base text-textColor"
                onChange={(e: any) => setAddress(e.target.value)}
              />
              <div>
                <DoubleDropDown />
              </div>
            </div>
          )}

          <div className="mt-8 border border-solid border-otpBorder rounded py-3 px-4 w-[380px] sm:w-full">
            <Typography className="font-medium !text-[15px]">
              Manage Delivery Schedule & Time Frequency
            </Typography>

            <div className="my-4 flex flex-col gap-4">
              {selectedDeliveries?.map((selectedDelivery, index) => {
                const selectedDeliveryWeekDay =
                  selectedDelivery?.weekDay.toLowerCase() === "mon"
                    ? "Monday"
                    : selectedDelivery?.weekDay?.toLowerCase() === "tue"
                    ? "Tuesday"
                    : selectedDelivery?.weekDay?.toLowerCase() === "wed"
                    ? "Wednesday"
                    : selectedDelivery?.weekDay?.toLowerCase() === "thur"
                    ? "Thursday"
                    : selectedDelivery?.weekDay?.toLowerCase() === "fri"
                    ? "Friday"
                    : selectedDelivery?.weekDay?.toLowerCase() === "sat"
                    ? "Saturday"
                    : selectedDelivery?.weekDay;
                return (
                  <DeliveryOptionCard
                    key={selectedDelivery.weekDay || index}
                    selectedDeliveries={selectedDeliveries}
                    selectedWeekDay={selectedDeliveryWeekDay}
                    deliverySchedules={selectedDelivery?.deliveryTime}
                    onSelectDay={(selected) => {
                      setSelectedDeliveries((prev) =>
                        prev.map((item, i) =>
                          i === index
                            ? { ...item, weekDay: selected, deliveryTime: "" }
                            : item
                        )
                      );
                    }}
                    onSelectDeliverySchedule={(selected) => {
                      setSelectedDeliveries((prev) =>
                        prev.map((item, i) =>
                          i === index
                            ? { ...item, deliveryTime: selected }
                            : item
                        )
                      );
                    }}
                    onRemoveRow={() => handleRemoveRow(index)}
                  />
                );
              })}
            </div>
            <div className="w-full flex text-sm text-textColorGray500 mt-4">
              <div
                onClick={addNewLine}
                className="flex flex-row gap-x-2 items-center p-2 rounded border border-solid border-textInitialGrey cursor-pointer"
              >
                <Typography className="text-xs text-textColorGray500">
                  Add delivery
                </Typography>
                <AddIcon />
              </div>
            </div>
          </div>

          <PFButton
            className="mt-8 !h-10 w-[145px]"
            loading={isLoading}
            onClick={handleUpdateDelivery}
            disabled={
              address === "" ||
              !selectedDeliveries.find((item) => !!item.weekDay) ||
              state === "" ||
              country === ""
            }
          >
            Save changes
          </PFButton>
        </form>
      </div>

      <PFModal
        isOpen={modalState.isOpen}
        onClose={() =>
          setModalState({
            isOpen: false,
            dropdownIndex: undefined,
            options: [],
          })
        }
        height="30vh"
        width="100%"
        radius="16px 16px 0 0"
        modalStyle={{ padding: 0 }}
      >
        {renderModalContent()}
      </PFModal>
    </div>
  );
};

export default ManageDelivery;
