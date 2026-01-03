import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

type Health = { ok: boolean };

export const api = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({ baseUrl: "http://localhost:3001" }),
  tagTypes: ["Goals", "Goal", "CheckIns"],
  endpoints: (builder) => ({
    getHealth: builder.query<Health, void>({
      query: () => "/health",
    }),
  }),
});

export const { useGetHealthQuery } = api;
