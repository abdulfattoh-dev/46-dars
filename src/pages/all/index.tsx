import { memo } from "react";
import StudentView from "@/components/student-view/StudentView";
import { useStateValue } from "@/store";

const All = () => {
  const { state } = useStateValue()

  return (
    <div>
      <StudentView data={state.students} />
    </div>
  );
};

export default memo(All);
