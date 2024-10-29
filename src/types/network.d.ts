// import {
//   InfiniteData,
//   QueryKey,
//   UndefinedInitialDataInfiniteOptions,
//   UseMutationOptions,
//   UseQueryOptions,
// } from '@tanstack/react-query';

declare global {
  interface PaginationData {
    count?: number;
    delta?: number;
    pos?: number;
  }

  type PageParams = Omit<PaginationData, 'count'>;

}