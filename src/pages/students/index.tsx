import { memo } from "react";
import Box from "@/components/ui/Box";
import Title from "@/components/ui/Title";
import { NavLink, Outlet } from "react-router-dom";

const Student = () => {
  return (
    <div>
      <Box>
        <Title>Student</Title>
      </Box>
      <Box>
        <div className="flex gap-4 mb-4 border-b border-slate-200">
          <NavLink to={''} end={true} className={({ isActive }) => `${isActive ? "text-blue-500 border-b" : ''}`}>Barchasi</NavLink>
          <NavLink to={'female'} className={({ isActive }) => `${isActive ? "text-blue-500 border-b" : ''}`}>Qizlar</NavLink>
          <NavLink to={'male'} className={({ isActive }) => `${isActive ? "text-blue-500 border-b" : ''}`}>Bollar</NavLink>
        </div>
        <Outlet />
      </Box>
    </div>
  );
};

export default memo(Student);
