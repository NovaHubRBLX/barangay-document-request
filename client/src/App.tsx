import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import DocumentTypes from "./pages/DocumentTypes";
import NotFound from "./pages/NotFound";
import Residents from "./pages/Residents";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/residents" element={<Residents />} />
        <Route path="/document-types" element={<DocumentTypes />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
