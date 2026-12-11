import { createBrowserRouter } from "react-router";
import { Login } from "./pages/Login";
import { Register } from "./pages/Register";
import { Dashboard } from "./pages/Dashboard";
import { Screening } from "./pages/Screening";
import { ScreeningResult } from "./pages/ScreeningResult";
import { Management } from "./pages/Management";
import { History } from "./pages/History";
import { Profile } from "./pages/Profile";
import { ContactDoctor } from "./pages/ContactDoctor";
import { Privacy } from "./pages/Privacy";
import { Feedback } from "./pages/Feedback";
import { Logout } from "./pages/Logout";
import { ChangePassword } from "./pages/ChangePassword";
import { About } from "./pages/About";
import { Layout } from "./components/Layout";
import Root from "./components/Root";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      {
        path: "login",
        Component: Login,
      },
      {
        path: "register",
        Component: Register,
      },
      {
        path: "logout",
        Component: Logout,
      },
      {
        path: "/",
        Component: Layout,
        children: [
          { index: true, Component: Dashboard },
          { path: "screening", Component: Screening },
          { path: "screening/result", Component: ScreeningResult },
          { path: "management", Component: Management },
          { path: "history", Component: History },
          { path: "profile", Component: Profile },
          { path: "contact-doctor", Component: ContactDoctor },
          { path: "privacy", Component: Privacy },
          { path: "feedback", Component: Feedback },
          { path: "change-password", Component: ChangePassword },
          { path: "about", Component: About },
        ],
      },
    ],
  },
]);