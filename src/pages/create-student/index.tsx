import Box from "@/components/ui/Box";
import Title from "@/components/ui/Title";
import { REGIONS } from "@/static";
import { useStateValue } from "@/store";
import { memo, useEffect, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";

const CreateStudent = () => {
  const { state, dispatch } = useStateValue()
  const navigate = useNavigate()

  useEffect(() => {
    if (state.editingStudent) {
      dispatch({ type: 'FORM', payload: state.editingStudent })
    }
  }, [state.editingStudent])

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (state.editingStudent) {
      dispatch({ type: 'UPDATE', payload: state.student })

      dispatch({ type: 'EDIT', payload: null });
    } else {
      dispatch({ type: 'CREATE', payload: state.student })
    }

    dispatch({ type: 'FORM', payload: null })
    navigate('/students')
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { value, name } = e.target;
    dispatch({ type: 'FORM', payload: { ...state.student ?? {}, [name]: value } });
  }

  return (
    <div>
      <Box>
        <Title>Manage Student</Title>
      </Box>
      <Box>
        <div className="max-w-[600px] w-full">
          <Title className="mb-3">Create</Title>
          <form onSubmit={handleSubmit} action="">
            <input
              required
              name="first_name"
              value={state.student?.first_name ?? ''}
              onChange={handleChange}
              type="text"
              className="w-full border rounded-xl h-10 indent-3 border-slate-200 mb-3"
              placeholder="first name"
            />
            <input
              required
              name="last_name"
              value={state.student?.last_name ?? ''}
              onChange={handleChange}
              type="text"
              className="w-full border rounded-xl h-10 indent-3 border-slate-200 mb-3"
              placeholder="last name"
            />
            <select
              required
              name="gender"
              value={state.student?.gender ?? ''}
              onChange={handleChange}
              className="w-full border rounded-xl h-10 indent-2 border-slate-200 mb-3"
            >
              <option value="" hidden>
                Gender
              </option>
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
            <select
              required
              name="region"
              value={state.student?.region ?? ''}
              onChange={handleChange}
              className="w-full border rounded-xl h-10 indent-2 border-slate-200 mb-3"
            >
              <option value="" hidden>
                Region
              </option>
              {
                REGIONS?.map((region: string, index: number | string) => (
                  <option key={index} value={region}>
                    {region}
                  </option>
                ))
              }
            </select>
            <button className="w-full rounded-xl h-10 mb-3 bg-blue-500 text-white">
              {state.editingStudent ? 'Update' : 'Submit'}
            </button>
          </form>
        </div>
      </Box>
    </div>
  );
};

export default memo(CreateStudent);
