import React, { ReactNode } from 'react';

import type { Meta, StoryFn, StoryObj } from '@storybook/react';

import { Badge } from '../Badge';
import { DataRenderer } from './dataRenderer';

type DataRendererChildrenProps = {
  data: ReactNode;
};

const meta = {
  title: 'atoms/DataRenderer',
  component: DataRenderer,
  parameters: {
    layout: 'centered',
  },
  argTypes: {},
  args: {},
  decorators: [
    (Story: StoryFn) => {
      return (
        <div className="flex h-full w-full items-center justify-center">
          {Story()}
        </div>
      );
    },
  ],
} satisfies Meta<typeof DataRenderer>;

export default meta;

export const RenderData: StoryObj<typeof meta> = {
  args: {
    children: ({ data }: DataRendererChildrenProps) => <Badge>{data}</Badge>,
    data: '23',
  },
};

export const RenderDefaultLoading: StoryObj<typeof meta> = {
  args: {
    children: ({ data }: DataRendererChildrenProps) => <Badge>{data}</Badge>,
    data: 'Badge',
    isLoading: true,
  },
};

export const RenderDefaultError: StoryObj<typeof meta> = {
  args: {
    children: ({ data }: DataRendererChildrenProps) => <Badge>{data}</Badge>,
    data: 'Badge',
    isError: true,
  },
};

export const RenderDefaultErrorWithRetry: StoryObj<typeof meta> = {
  args: {
    children: ({ data }: DataRendererChildrenProps) => <Badge>{data}</Badge>,
    data: 'Badge',
    isError: true,
    showRetry: true,
  },
};

export const RenderDefaultEmpty: StoryObj<typeof meta> = {
  args: {
    children: ({ data }: DataRendererChildrenProps) => <Badge>{data}</Badge>,
    data: 'Badge',
    isEmpty: true,
  },
};
