import { createBrowserRouter } from "react-router-dom";
import Main from "./layout/Main";
import Home from "./page/Home";
import AddProduct from "./components/AddProduct";


export const router = createBrowserRouter([
  {
    path: "/",
    element: <Main />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "add-product",
        element: <AddProduct />,
      },
    //   {
    //     path: "resumes",
    //     element: <Resume />,
    //   },
    //   {
    //     path: "email-templates",
    //     element: <EmailTemplate />,
    //   },
    ],
  },
]);