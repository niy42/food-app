// eslint-disable-next-line simple-import-sort/imports
import classNames from 'classnames';
import React from 'react';

import { ListItem, ListItemButton, ListItemProps } from '@mui/material';

interface MenuItemProps extends ListItemProps {
  startItem?: React.ReactNode;
  endItem?: React.ReactNode;
  centerItem?: React.ReactNode;
  centerClassName?: string;
  startClassName?: string;
  endClassName?: string;
  menuItemClassName?: string;
}

export const PFMenuItem: React.FC<MenuItemProps> = ({
  centerItem,
  startItem,
  endItem,
  centerClassName,
  startClassName,
  endClassName,
  menuItemClassName,
  ...props
}) => (
  <ListItem {...props}>
    <ListItemButton className={classNames(menuItemClassName)}>
      {startItem && (
        <div className={classNames(startClassName)}>{startItem}</div>
      )}
      <div className={classNames(centerClassName)}>{centerItem}</div>
      {endItem && <div className={classNames(endClassName)}>{endItem}</div>}
    </ListItemButton>
  </ListItem>
);
