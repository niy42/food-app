/* eslint-disable @typescript-eslint/no-explicit-any */
import { Box, Typography } from "@mui/material";
import { PFModal } from "../PFModal";
import { FC, useState } from "react";
import { Rating } from "../Rating";
import { PFTextField } from "../PFTextField/pfTextField";
import { PFButton } from "../PFButton";
import Image from "next/image";
import { Controller } from "react-hook-form";
import { useFormValidator } from "@/utils/useFormValidator";
import * as Yup from "yup";
import { rateMeal } from "@/service/order.service";
import { useToast } from "@/utils/useToast";

export const validationSchema = Yup.object().shape({
  comment: Yup.string().required("Comment is required"),
});

interface ReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  mealName: string;
  imageUrl: string;
  pantryItemId: number;
}

export const ReviewModal: FC<ReviewModalProps> = ({
  isOpen,
  onClose,
  mealName,
  imageUrl,
  pantryItemId,
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const { errorToast, successToast } = useToast();
  const { control, handleSubmit } = useFormValidator({
    validationSchema,
    defaultValues: { comment: "", rating: 0 },
    reValidateMode: "onChange",
  });

  async function onSubmit(values: { comment: string; rating: number }) {
    setIsLoading(true);
    try {
      await rateMeal({
        value: values.rating,
        comment: values.comment,
        pantryItemId: pantryItemId,
      });
      successToast("Rated successfully");
      onClose();
    } catch (error: any) {
      errorToast(error.message);
    }
    setIsLoading(false);
  }

  return (
    <PFModal isOpen={isOpen} onClose={onClose} className="rounded-lg w-[550px]">
      <div className="flex flex-col gap-y-3 px-5 py-3 w-full">
        <Box className="flex gap-5 items-center">
          <Image
            src={imageUrl}
            alt=""
            height={400}
            width={400}
            className="h-[100px] w-[120px] rounded-md"
          />

          <Typography className="!text-2xl !font-medium">
            {mealName}
          </Typography>
        </Box>
        <Typography>How was your meal?</Typography>
        <Box>
          <Controller
            name="rating"
            control={control}
            render={({ field: { onChange, value } }) => (
              <Rating rating={value} onClick={onChange} />
            )}
          />
        </Box>
        <Box className="w-full flex flex-col gap-1 mb-6 mt-4">
          <Typography>Leave a Comment</Typography>
          <Controller
            name="comment"
            control={control}
            render={({ field: { onChange, value }, fieldState: { error } }) => (
              <PFTextField
                inputClasses="!h-full"
                placeholder="Share your thoughts about the meal..."
                value={value}
                onChange={onChange}
                multiline
                rows={7}
                errorText={error?.message}
              />
            )}
          />
        </Box>

        <PFButton
          onClick={handleSubmit(onSubmit)}
          loading={isLoading}
          className="w-full"
        >
          Submit Review
        </PFButton>
      </div>
    </PFModal>
  );
};
