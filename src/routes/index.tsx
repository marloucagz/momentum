// src/routes/index.tsx
import { createBrowserRouter } from "react-router-dom";
import Layout from "@/layout/main-layout/index";
import Login from "@/pages/auth/login/index";
// import Tasks from "@/pages/Tasks";
import AuthGuard from "@/components/auth/AuthGuard";
import PersonalTasks from "@/pages/PersonalTasks/index";
import Signup from "@/pages/auth/signup/index";
import ForgotPassword from "@/pages/auth/forgot-password/index";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Login />,
  },
  {
    path: "/signup",
    element: <Signup />,
  },
  {
    path: "/forgot-password",
    element: <ForgotPassword />,
  },
  {
    element: <Layout />,
    children: [
      {
        path: "/personal-tasks",
        element: (
          <AuthGuard>
            <PersonalTasks />
          </AuthGuard>
        ),
      },
    ],
  },
]);
