
import Textarea, { TextareaProps } from '@mui/joy/Textarea';
import classNames from 'classnames';

interface MUITextAreaProps extends TextareaProps {
    className?: string;

  }
export function PFTextArea({className, ...props}: MUITextAreaProps) {
    return <Textarea 
    className={classNames(className)}
    {...props}/>
}