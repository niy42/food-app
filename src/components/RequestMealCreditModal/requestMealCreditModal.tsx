/* eslint-disable @typescript-eslint/no-explicit-any */
import { FC, useState } from "react";
import { PFModal } from "../PFModal";
import { PFButton } from "../PFButton";
import { PFTextField } from "../PFTextField/pfTextField";
import { Box, Checkbox, Typography } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { PFTextArea } from "../PFTextArea/pfTextArea";
import { requestStoreCredit } from "@/service/user.profile.service";
import { useToast } from "@/utils/useToast";
import { useFormValidator } from "@/utils/useFormValidator";
import { Controller } from "react-hook-form";
import * as yup from "yup";
import classNames from "classnames";

const validationSchema = yup.object().shape({
  senderEmail: yup
    .string()
    .email("Invalid email")
    .required("Sender email is required"),
  amount: yup
    .number()
    .typeError("Amount must be a number")
    .positive("Amount must be greater than zero")
    .required("Amount is required"),
  isConfirmInformation: yup
    .boolean()
    .oneOf([true], "You must confirm the information"),
  isProceed: yup.boolean().oneOf([true], "You must agree to proceed"),
});

interface RequestMealCreditModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

export const RequestMealCreditModal: FC<RequestMealCreditModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const { errorToast } = useToast();

  const { control, reset, handleSubmit } = useFormValidator({
    defaultValues: {
      senderEmail: "",
      amount: "",
      reason: "",
      isConfirmInformation: false,
      isProceed: false,
    },
    reValidateMode: "onChange",
    validationSchema,
  });

  async function onRequestStoreCredit(value: {
    senderEmail: string;
    amount: string;
    reason: string;
  }) {
    setIsLoading(true);
    try {
      await requestStoreCredit({
        reason: value?.reason,
        senderEmail: value?.senderEmail,
        amount: +value?.amount,
      });
      onSuccess?.();
      reset();
    } catch (error: any) {
      errorToast(error.message);
    }
    setIsLoading(false);
  }

  function handleClose() {
    onClose?.();
    reset();
  }

  return (
    <PFModal
      isOpen={isOpen}
      onClose={handleClose}
      className="p-4 rounded-lg w-full max-w-[440px]"
    >
      <Box>
        <Box className="flex justify-between items-center">
          <Typography className="text-xl font-cormorant font-bold text-textColor mb-2">
            Meal Credit Request
          </Typography>
          <CloseIcon onClick={handleClose} />
        </Box>

        <form
          onSubmit={(e) => {
            e.preventDefault();
          }}
          action="submit"
          className="overflow-y-auto hide-scrollbar"
        >
          <Box className="flex flex-col gap-4 mb-6">
            <Controller
              control={control}
              name="senderEmail"
              render={({
                field: { onChange, value },
                fieldState: { error },
              }) => (
                <PFTextField
                  placeholder="Email Address"
                  label="Email Address"
                  labelOnTop
                  className="z-0"
                  labelClassName="text-sm"
                  value={value}
                  onChange={onChange}
                  errorText={error?.message}
                />
              )}
            />

            <Controller
              control={control}
              name="amount"
              render={({
                field: { onChange, value },
                fieldState: { error },
              }) => (
                <PFTextField
                  placeholder="Amount Requested"
                  label="Amount Requested"
                  labelClassName="text-sm"
                  labelOnTop
                  className=""
                  value={value}
                  onChange={onChange}
                  errorText={error?.message}
                />
              )}
            />

            <Controller
              control={control}
              name="reason"
              render={({ field: { onChange, value } }) => (
                <Box className="">
                  <label className="bd-text-field-label !font-[350] text-sm">
                    Reason for request
                  </label>
                  <PFTextArea
                    className="w-full text-xs"
                    placeholder="Please explain why you’re requesting for this credit"
                    minRows={4}
                    value={value}
                    onChange={onChange}
                  />
                </Box>
              )}
            />
          </Box>

          <Box className="mb-5 flex flex-col gap-1">
            <Typography className="!text-base !font[350] mb-2">
              Acknowledgment
            </Typography>
            <Controller
              control={control}
              name="isConfirmInformation"
              render={({
                field: { onChange, value },
                fieldState: { error },
              }) => (
                <Box className="flex items-center">
                  <Checkbox
                    checked={value}
                    onChange={() => onChange(!value)}
                    className="text-[#F18313] h-6"
                    size="small"
                  />
                  <Typography
                    className={classNames(
                      "!text-sm !font-[350]",
                      error?.message ? "!text-[#D42620]" : ""
                    )}
                  >
                    I confirm that the information provided is accurate.
                  </Typography>
                </Box>
              )}
            />
            <Controller
              control={control}
              name="isProceed"
              render={({
                field: { onChange, value },
                fieldState: { error },
              }) => (
                <Box className="flex items-center">
                  <Checkbox
                    checked={value}
                    onChange={() => onChange(!value)}
                    className="text-[#F18313] h-6"
                    size="small"
                  />
                  <Typography
                    className={classNames(
                      "!text-sm !font-[350]",
                      error?.message ? "!text-[#D42620]" : ""
                    )}
                  >
                    I understand this request is subject to approval.
                  </Typography>
                </Box>
              )}
            />
          </Box>

          <PFButton
            className="py-2 px-3 text-base text-white w-full font-semibold rounded-full bg-orange"
            onClick={handleSubmit(onRequestStoreCredit)}
            loading={isLoading}
          >
            Submit Request
          </PFButton>
        </form>
      </Box>
    </PFModal>
  );
};
