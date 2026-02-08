import React, { Suspense } from "react";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import App from "../App";
import LoadingPage from "../components/Loading/LoadingPage";

const Home = React.lazy(() => import("../pages/Home/Home"));
const Blog = React.lazy(() => import("../pages/Blog/Blog"));
const BlogDetails = React.lazy(
  () => import("../pages/BlogDetails/BlogDetails"),
);

const AboutUS = React.lazy(() => import("../pages/AboutUS/AboutUS"));
const Privacy = React.lazy(() => import("../pages/Privacy/Privacy"));
const Terms = React.lazy(() => import("../pages/Terms/Terms"));
const UserAgreement = React.lazy(
  () => import("../pages/UserAgreement/UserAgreement"),
);

const ErrorPage = React.lazy(() => import("../pages/ErrorPage/ErrorPage"));
const NotFound = React.lazy(() => import("../pages/NotFound/NotFound"));

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <ErrorPage />,

    children: [
      { index: true, element: <Home /> },
      { path: "blog", element: <Blog /> },
      { path: "blog/:id", element: <BlogDetails /> },

      { path: "about-us", element: <AboutUS /> },
      { path: "privacy", element: <Privacy /> },
      { path: "terms", element: <Terms /> },
      { path: "user-agreement", element: <UserAgreement /> },

      {
        path: "*",
        element: <NotFound />,
      },
    ],
  },
]);

const AppRouter = () => {
  return (
    <Suspense fallback={<LoadingPage />}>
      <RouterProvider router={router} />
    </Suspense>
  );
};

export default AppRouter;
