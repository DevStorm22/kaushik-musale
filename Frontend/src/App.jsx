import { createBrowserRouter, RouterProvider } from "react-router";
import Home from "./pages/Home";
import Header from "./components/Header";
import "./index.css";

const router = createBrowserRouter([{ path: "/", element: <Home /> }]);

function App() {
  return (
    <div className="p-1.5 flex flex-col scroll-smooth scrollbar-hide overflow-x-hidden">
      <Header />
      <RouterProvider router={router} />
    </div>
  );
}

export default App;
