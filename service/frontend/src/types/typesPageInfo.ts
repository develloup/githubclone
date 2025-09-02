
type PageInfoNext = {
  hasNextPage: boolean;
  hasPreviousPage: boolean;
};


type PageInfo = {
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  startCursor: string;
  endCursor: string;
}



export type { PageInfo, PageInfoNext };