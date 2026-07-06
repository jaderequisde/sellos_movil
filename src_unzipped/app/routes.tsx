import { createBrowserRouter } from "react-router";

// Auth
import { Login } from "./pages/login";

// Web Pages
import { Dashboard } from "./pages/dashboard";
import { Users } from "./pages/users";
import { UserForm } from "./pages/user-form";
import { UserDetail } from "./pages/user-detail";
import { Companies } from "./pages/companies";
import { CompanyForm } from "./pages/company-form";
import { CompanyDetail } from "./pages/company-detail";
import { Validation } from "./pages/validation";
import { Requests } from "./pages/requests";
import { RequestDetail } from "./pages/request-detail";
import { Seals } from "./pages/seals";
import { SealDetail } from "./pages/seal-detail";
import { Roles } from "./pages/roles";
import { RoleDetail } from "./pages/role-detail";
import { RoleForm } from "./pages/role-form";
import { Reports } from "./pages/reports";

// Mobile Pages
import { MobileLogin } from "./pages/mobile/login";
import { MobileHome } from "./pages/mobile/home";
import { MobileVerify } from "./pages/mobile/verify";
import { MobileRequests } from "./pages/mobile/requests";
import { MobileRequestDetail } from "./pages/mobile/request-detail";
import { MobileProfile } from "./pages/mobile/profile";

// 404
import { NotFound } from "./pages/not-found";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Login,
  },
  // Web Routes
  {
    path: "/dashboard",
    Component: Dashboard,
  },
  {
    path: "/users",
    Component: Users,
  },
  {
    path: "/users/new",
    Component: UserForm,
  },
  {
    path: "/users/:id/edit",
    Component: UserForm,
  },
  {
    path: "/users/:id",
    Component: UserDetail,
  },
  {
    path: "/companies",
    Component: Companies,
  },
  {
    path: "/companies/new",
    Component: CompanyForm,
  },
  {
    path: "/companies/:id/edit",
    Component: CompanyForm,
  },
  {
    path: "/companies/:id",
    Component: CompanyDetail,
  },
  {
    path: "/validation",
    Component: Validation,
  },
  {
    path: "/requests",
    Component: Requests,
  },
  {
    path: "/requests/:id",
    Component: RequestDetail,
  },
  {
    path: "/seals",
    Component: Seals,
  },
  {
    path: "/seals/:id",
    Component: SealDetail,
  },
  {
    path: "/roles",
    Component: Roles,
  },
  {
    path: "/roles/new",
    Component: RoleForm,
  },
  {
    path: "/roles/:id/edit",
    Component: RoleForm,
  },
  {
    path: "/roles/:id",
    Component: RoleDetail,
  },
  {
    path: "/reports",
    Component: Reports,
  },
  // Mobile Routes
  {
    path: "/mobile/login",
    Component: MobileLogin,
  },
  {
    path: "/mobile/home",
    Component: MobileHome,
  },
  {
    path: "/mobile/verify",
    Component: MobileVerify,
  },
  {
    path: "/mobile/requests",
    Component: MobileRequests,
  },
  {
    path: "/mobile/requests/:id",
    Component: MobileRequestDetail,
  },
  {
    path: "/mobile/profile",
    Component: MobileProfile,
  },
  // 404 Catch-all
  {
    path: "*",
    Component: NotFound,
  },
]);