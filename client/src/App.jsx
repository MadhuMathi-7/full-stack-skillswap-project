import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Skills from "./pages/Skills";
import CreateSkill from "./pages/CreateSkill";
import EditSkill from "./pages/EditSkill";
import MySkills from "./pages/MySkills";
import SendRequest from "./pages/SendRequest";
import SentRequests from "./pages/SentRequests";
import ReceivedRequests from "./pages/ReceivedRequests";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/my-skills" element={<MySkills />} />
        <Route path="/create-skill" element={<CreateSkill />} />
        <Route path="/edit-skill/:id" element={<EditSkill />} />
        <Route path="/send-request" element={<SendRequest />} />
        <Route path="/send-request/:offerId" element={<SendRequest />} />
        <Route path="/sent-requests" element={<SentRequests />} />
        <Route path="/received-requests" element={<ReceivedRequests />}/>
      </Routes>
    </BrowserRouter>
  );
}
export default App;
