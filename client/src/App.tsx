import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import DocumentTypes from "./pages/DocumentTypes";
import NotFound from "./pages/NotFound";
import RequestDetail from "./pages/RequestDetail";
import RequestForm from "./pages/RequestForm";
import Requests from "./pages/Requests";
import Residents from "./pages/Residents";
import Track from "./pages/Track";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/requests" element={<Requests />} />
        <Route path="/requests/new" element={<RequestForm />} />
        <Route path="/requests/:id" element={<RequestDetail />} />
        <Route path="/requests/:id/edit" element={<RequestForm />} />
        <Route path="/residents" element={<Residents />} />
        <Route path="/document-types" element={<DocumentTypes />} />
        <Route path="/track" element={<Track />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
