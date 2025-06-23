// eslint-disable-next-line simple-import-sort/imports
import {
  ListItemIcon,
  ListItemText,
  MenuItem,
  Box,
  Typography,
} from '@mui/material';
import { useState, useEffect } from 'react';

import type { Meta, StoryObj, StoryFn } from '@storybook/react';

import { InfiniteScroll, InfiniteScrollProps } from '.';

const InfiniteList = (props: InfiniteScrollProps) => {
  const [items, setItems] = useState<string[]>([]);

  const generateItems = async (delay?: number) => {
    return new Promise<void>((resolve) => {
      const newItems = [] as string[];

      for (let i = 0; i < 10; i++) {
        newItems.push(`Item ${1 + items.length + i}`);
      }

      setTimeout(() => {
        setItems([...items, ...newItems]);
        resolve();
      }, delay || 0);
    });
  };

  useEffect(() => {
    generateItems(400);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <InfiniteScroll
      onLoadMore={generateItems}
      {...props}
    >
      {items.map((item, index) => (
        <MenuItem
          key={index}
          className={'!p-3 !bg-mistGray !mb-3'}
        >
          <ListItemIcon>
            <img
              src={`https://picsum.photos/80/80?random=${index}`}
              className="h-8 rounded-full"
              alt="avatar"
            />
          </ListItemIcon>
          <ListItemText>{item}</ListItemText>
        </MenuItem>
      ))}
    </InfiniteScroll>
  );
};

const meta = {
  title: 'layout/InfiniteScroll',
  component: InfiniteList,
  parameters: {
    layout: 'centered',
  },
  args: {},
  decorators: [
    (Story: StoryFn) => {
      return <Box className="h-80 w-60">{Story()}</Box>;
    },
  ],
} satisfies Meta<typeof InfiniteScroll>;

export default meta;

export const Default: StoryObj<typeof meta> = {
  args: {
    hasMore: true,
  },
};

export const HideLoading: StoryObj<typeof meta> = {
  args: {
    hideLoading: true,
    hasMore: true,
  },
};

export const NoMoreData: StoryObj<typeof meta> = {
  args: {
    hasMore: false,
  },
};

export const CustomLoaderIcon: StoryObj<typeof meta> = {
  args: {
    hasMore: true,
    loadingIcon: <Typography>Loading more...</Typography>,
  },
};
