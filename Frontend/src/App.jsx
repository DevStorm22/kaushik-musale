import { createBrowserRouter, RouterProvider, useLocation, Outlet } from "react-router";
import Home from "./pages/Home";
import Header from "./components/Header";
import "./index.css";
import About from './pages/About';
import Contact from './pages/Contact';
import Achievements from './pages/Achievements';
import Work from './pages/Work';
import Devstorm from './pages/Devstorm';
import Footer from "./components/Footer";
import TestimonialsForm from './pages/TestimonialsForm';
import AdminDashboard from "./pages/AdminDashboard";
import VisitorTracker from './components/Admin Page/Dashboard/VisitorTracker';

function Layout() {
  const location = useLocation();

  return (
    <div className="p-1.5 flex flex-col scroll-smooth scrollbar-hide gap-2 overflow-x-hidden">
      <VisitorTracker />
      {location.pathname !== "/kaushik-musale" ? <Header /> : ""}
      <Outlet />
      {location.pathname !== "/kaushik-musale" ? <Footer /> : ""}
    </div>
  );
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "about", element: <About /> },
      { path: "contact", element: <Contact /> },
      { path: "achievements", element: <Achievements /> },
      { path: "work", element: <Work /> },
      { path: "devstorm", element: <Devstorm /> },
      { path: "testimonials", element: <TestimonialsForm /> },
      { path: "kaushik-musale", element: <AdminDashboard /> },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
