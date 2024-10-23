import FilledInput from '@mui/material/FilledInput';
import OutlinedInput, { OutlinedInputProps } from '@mui/material/OutlinedInput';
import Input from '@mui/material/Input';

interface PFDynamicInputProps extends OutlinedInputProps {
    variant?: 'outlined' | 'standard' | 'filled';
}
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