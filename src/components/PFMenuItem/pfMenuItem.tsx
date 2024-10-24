import { Box, Typography } from "@mui/material"
import Image from "next/image"
import imagePng from "@/assets/image/image.png"
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import Radio from '@mui/material/Radio';


export const PFMenuItem = () => {
    return (<Box className="p-4 w-[520px] rounded-lg border-slate-500 border">
        <Box className="flex gap-2 justify-between items-center text-textColor">
        <Box><Image src={imagePng} width={60} height={60} alt="menu image"/></Box>
        <Box className="flex flex-col gap-1 w-[372px] ">
        <Box className="text-lg font-normal">Party Jollof Rice with Chicken</Box>
        <Box className="text-textColorGray500 font-medium">₦4,000</Box>
        </Box>
        <Box className="text-trashRed"><DeleteOutlineIcon/></Box>
        </Box>
    </Box>)
}

export const PFMenuItemTwo = () => {
    return (<Box className="p-4 w-[520px]  rounded-lg border-slate-500 border">
        <Box className="flex gap-2 justify-between items-center text-textColor">
            <Box className="flex flex-col gap-1 w-[372px] ">
            <Typography className="text-lg font-normal">Pay Now</Typography>
            <Typography className="text-textColorGray500 text-sm font-medium">With Pay now, this means that for every meal ordered, the party paying (company or team members) would pay as they order on-the-go.</Typography>    
            </Box>
            <Box className="text-trashRed self-start "><Radio  /></Box>
        </Box>
    </Box>)
}