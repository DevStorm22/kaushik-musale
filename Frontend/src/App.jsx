import { createBrowserRouter, RouterProvider } from "react-router";
import Home from "./pages/Home";
import Header from "./components/Header";
import "./index.css";
import About from './pages/About';
import Contact from './pages/Contact';
import Achievements from './pages/Achievements';
import Work from './pages/Work';
import Devstorm from './pages/Devstorm';

const router = createBrowserRouter([{ path: "/", element: <Home /> }, { path: "/about", element: <About /> }, { path: "/contact", element: <Contact />}, { path: "/achievements", element: <Achievements />}, { path: "/work", element: <Work />}, { path: "/devstorm", element: <Devstorm />}]);

function App() {
  return (
    <div className="p-1.5 flex flex-col scroll-smooth scrollbar-hide overflow-x-hidden">
      <Header />
      <RouterProvider router={router} />
    </div>
  );
}

export default App;
