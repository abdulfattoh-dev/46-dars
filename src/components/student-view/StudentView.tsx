import { memo, type FC } from "react";
import { SquarePen, Trash } from "lucide-react";
import type { IData } from "@/types";
import { useNavigate } from "react-router-dom";
import { useStateValue } from "@/store";

interface IProps {
  data: IData[]
}

const StudentView: FC<IProps> = ({ data }) => {
  const { dispatch } = useStateValue()
  const navigate = useNavigate()

  const handleUpdate = (student: IData) => {
    dispatch({ type: 'EDIT', payload: student })
    navigate('/create-student')
  }

  return (
    <div className="grid lg:grid-cols-5 md:grid-cols-3 grid-cols-1 gap-3">
      {
        data?.map((student: IData, index: number) => (
          <div key={index} className="border border-slate-200 p-4 rounded-xl text-center">
            <div className="relative">
              <div className="size-20 rounded-full grid place-items-center bg-slate-200 mx-auto">
                <span className="text-4xl font-bold text-slate-400">{student.first_name[0]}</span>
              </div>
              <div className="absolute top-0 right-0 flex flex-col gap-3">
                <button onClick={() => dispatch({ type: 'DELETE', payload: student.id })} className="cursor-pointer">
                  <Trash className="size-5 text-red-500" />
                </button>
                <button onClick={() => handleUpdate(student)} className="cursor-pointer">
                  <SquarePen className="size-5 text-green-600" />
                </button>
              </div>
            </div>
            <div className="mt-4">
              <h3 className="font-bold">{student.first_name} {student.last_name}</h3>
              <p>{student.region}</p>
            </div>
          </div>
        ))
      }
    </div>
  );
};

export default memo(StudentView);
