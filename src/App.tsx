import { memo } from "react";
import { useRoutes } from "react-router-dom";
import Dashboard from "./pages/dashboard";
import Statistic from "./pages/statistic";
import Students from "./pages/students";
import CreateStudent from "./pages/create-student";
import All from "./pages/all";
import Female from "./pages/female";
import Male from "./pages/male";

const App = () => {
  return useRoutes([
    {
      path: "/",
      element: <Dashboard />,
      children: [
        { index: true, element: <Statistic /> },
        {
          path: "students", element: <Students />, children: [
            { index: true, element: <All /> },
            { path: 'female', element: <Female /> },
            { path: 'male', element: <Male /> },
          ]
        },
        { path: "create-student", element: <CreateStudent /> },
      ],
    },
  ]);
};

export default memo(App);
