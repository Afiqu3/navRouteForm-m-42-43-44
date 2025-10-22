import { StrictMode, Suspense } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router";
import MarksChart from "./components/MarksChart/MarksChart.jsx";
import Navbar from "./components/Navbar/Navbar.jsx";
import Banner from "./components/Banner/Banner.jsx";
import Root from "./components/Root/Root.jsx";
import About from "./components/About/About.jsx";
import Contract from "./components/Contract/Contract.jsx";
import Users from "./components/Users/Users.jsx";
import Users2 from "./components/Users2/Users2.jsx";
import UserDetails from "./components/UserDetails/UserDetails.jsx";
import SimpleForm from "./components/SimpleForm/SimpleForm.jsx";
import FormAction from "./components/FormAction/FormAction.jsx";
import ControlledForm from "./components/ControlledForm/ControlledForm.jsx";
import UnControlledField from "./components/UnControlledField/UnControlledField.jsx";
import HookForm from "./components/HookForm/HookForm.jsx";
import ProductForm from "./components/ProductManagement/ProductForm.jsx";
import ProductManagement from "./components/ProductManagement/ProductManagement.jsx";

const usersPromise = fetch("https://jsonplaceholder.typicode.com/users").then(
  (res) => res.json()
);

const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children: [
      { index: true, Component: Root },
      { path: "about", Component: About },
      { path: "contract", Component: Contract },
      {
        path: "users",
        loader: () => fetch("https://jsonplaceholder.typicode.com/users"),
        Component: Users,
      },
      {
        path: "users2",
        element: (
          <Suspense
            fallback={
              <span className="loading loading-spinner loading-lg"></span>
            }
          >
            <Users2 usersPromise={usersPromise}></Users2>
          </Suspense>
        ),
      },
      {
        path: "users/:userId",
        loader: ({ params }) =>
          fetch(`https://jsonplaceholder.typicode.com/users/${params.userId}`),
        Component: UserDetails,
      },
    ],
  },
  {
    path: "form",
    Component: SimpleForm,
  },
  {
    path: "form-action",
    Component: FormAction,
  },
  {
    path: "form-control",
    Component: ControlledForm,
  },
  {
    path: "UnControlledField",
    Component: UnControlledField,
  },
  {
    path: "hook-form",
    Component: HookForm,
  },
  {
    path: "product-management",
    Component: ProductManagement,
  },
  // {
  //   path: "app",
  //   Component: App
  // }
  {
    path: "*",
    element: <h3>Not Found: 404 Status</h3>,
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>
);
