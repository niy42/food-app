import { Box, ButtonBase } from "@mui/material";
import { FC } from "react";
import StarFilled from "@/assets/svg/star.svg";
import StarOutlined from "@/assets/svg/starFilled.svg";

interface RatingProps {
  rating?: number;
  onClick?: (value: number) => void;
}

export const Rating: FC<RatingProps> = ({ rating = 0, onClick }) => {
  return (
    <Box style={{ flexDirection: "row", justifyContent: "space-between" }}>
      {[...Array(5)].map((_, index) => {
        const value = index + 1;
        const StarIcon = value <= rating ? StarFilled : StarOutlined;

        return (
          <ButtonBase
            key={value}
            onClick={() => onClick?.(value)}
            style={{ marginRight: index !== 4 ? 20 : 0 }}
          >
            <StarIcon className="scale-150" />
          </ButtonBase>
        );
      })}
    </Box>
  );
};
