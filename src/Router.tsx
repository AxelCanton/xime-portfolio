import { Route, Routes } from "react-router";
import HomePage from "./pages/HomePage";
import Layout from "./components/Layout";
import MePage from "@pages/MePage";
import ContactPage from "@pages/ContactPage";
import ProjectsPage from "@pages/ProjectsPage";

const Router = () => {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="home" element={<HomePage />} />
        <Route path="projects" element={<ProjectsPage />} />
        <Route path="me" element={<MePage />} />
        <Route path="contact" element={<ContactPage />} />
      </Route>
    </Routes>
  );
};

export default Router;
