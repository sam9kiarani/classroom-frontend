import { DataProvider, GetListParams, BaseRecord, GetListResponse } from "@refinedev/core";
import { MOCK_SUBJECTS } from "@/constants/mock-data.ts";

export const dataProvider: DataProvider = {
  getList: async <TData extends BaseRecord = BaseRecord>({ resource, pagination, filters }:
  GetListParams) : Promise<GetListResponse<TData>> => {
    if(resource !== 'subjects') return { data: [] as TData[], total: 0 };

    return {
      data: MOCK_SUBJECTS as unknown as TData[],
      total: MOCK_SUBJECTS.length,
    }
  },

  getOne: async () => {throw new Error("This function is not implemented yet.")},
  create: async () => {throw new Error("This function is not implemented yet.")},
  update: async () => {throw new Error("This function is not implemented yet.")},
  deleteOne: async () => {throw new Error("This function is not implemented yet.")},

  getApiUrl: () => '',
};
