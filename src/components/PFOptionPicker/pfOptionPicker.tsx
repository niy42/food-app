"use client"

import { FC, useState } from 'react';

import { RadioButtonCheckedRounded as RadioIcon } from '@mui/icons-material';
import { Box, Button, ListItem } from '@mui/material';

import classNames from 'classnames';

import { PFModal } from '../PFModal';

export interface PFOptionPickerProps {
  hasRadio?: boolean;
  className?: string;
  buttonClassName?: string;
  orientation?: 'horizontal' | 'vertical';
  anchorPosition?: 'top' | 'bottom';
  buttonIcon?: React.ReactNode;
  onSelect?: (args: string | number) => void;
  options?: Array<{
    renderOption: React.ReactNode;
    value: string | number;
    onClick?: (args?: string | number) => void;
  }>;
  modalProps?: {
    optionWrapperClassName?: string;
    itemClassName?: string;
    modalHeight?: string;
    headerClassName?: string;
    headerContent?: React.ReactNode;
    headerContainerClass?: string;
    headerContentClass?: string;
  };
}

export const PFOptionPicker: FC<PFOptionPickerProps> = ({
  className,
  onSelect,
  orientation,
  buttonIcon,
  hasRadio = true,
  buttonClassName,
  options = [],
  anchorPosition = 'top',
  modalProps: {
    itemClassName,
    optionWrapperClassName,
    headerContainerClass,
    headerContentClass,
    headerContent,
  } = {},
}) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [current, setCurrent] = useState<number>(0);

  const getModalStyle = () => {
    return {
      position: 'relative',
      top: anchorPosition === 'top' ? '10%' : 'auto',
      bottom: anchorPosition === 'bottom' ? '10%' : 'auto',
      left: '50%',
      transform: 'translateX(-50%)',
    };
  };

  return (
    <>
      <Button
        onClick={() => setIsOpen(true)}
        className={classNames(
          'p-2 text-2xl font-extrabold text-white',
          {
            'rotate-90': orientation === 'vertical',
          },
          buttonClassName,
        )}
      >
        {buttonIcon || '...'}
      </Button>
      <PFModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
      >
        <Box
          className={classNames('')}
          sx={getModalStyle()}
        >
          <div className={classNames(className, '')}>
            <div className={classNames(headerContainerClass, '')}>
              {headerContent && (
                <div className={classNames(headerContentClass)}>
                  {headerContent}
                </div>
              )}
            </div>

            <div
              className={classNames(
                optionWrapperClassName,
                'flex flex-col cursor-pointer',
              )}
            >
              {options.map(({ renderOption, value, onClick }, i) => (
                <ListItem
                  key={value}
                  className={classNames(
                    itemClassName,
                    'flex justify-between gap-8',
                  )}
                  onClick={() => {
                    setCurrent(i);
                    onClick?.(value);
                    onSelect?.(value);
                    setIsOpen(false);
                  }}
                >
                  {renderOption}
                  {hasRadio && (
                    <RadioIcon
                      fontSize="small"
                      className={classNames(
                        'text-primary-main min-w-[20px] ml-[36px]',
                        {
                          'opacity-20': current !== i,
                          'opacity-100': current === i,
                        },
                      )}
                    />
                  )}
                </ListItem>
              ))}
            </div>
          </div>
        </Box>
      </PFModal>
    </>
  );
};
