import { useGetHealthQuery } from "../app/services/api";

export default function Today() {
  const { data, isLoading, error } = useGetHealthQuery();

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>API error</div>;

  return <div>Today (API ok: {String(data?.ok)})</div>;
}
