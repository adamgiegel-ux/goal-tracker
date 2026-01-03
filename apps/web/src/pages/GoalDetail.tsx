import { useParams } from "react-router-dom";

export default function GoalDetail() {
  const { goalId } = useParams();
  return <div>Goal Detail: {goalId}</div>;
}
