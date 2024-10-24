import FilledInput from '@mui/material/FilledInput';
import OutlinedInput, { OutlinedInputProps } from '@mui/material/OutlinedInput';
import Input from '@mui/material/Input';
import { TextFieldProps } from '@mui/material';
import { Variant } from '@mui/material/styles/createTypography';

export interface PFDynamicInputProps extends OutlinedInputProps {
    variant?: 'outlined' | 'standard' | 'filled';
}
export type PFDynamicTextFieldProps = TextFieldProps & PFDynamicInputProps;

export function PFDynamicInput ({variant, ...props}: PFDynamicInputProps ) {

switch (variant) {
    case 'outlined':
         return <OutlinedInput {...props} />
    case 'standard':
            return <Input {...props}/>
    case 'filled':
         return <FilledInput {...props}/>

    default:
        break;
}
}