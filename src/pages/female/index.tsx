import { memo } from "react";
import StudentView from "@/components/student-view/StudentView";
import type { IData } from "@/types";
import { useStateValue } from "@/store";

const Female = () => {
  const { state } = useStateValue()

  return (
    <div>
      <StudentView data={state.students?.filter((student: IData) => student.gender === 'female')} />
    </div>
  );
};

export default memo(Female);
