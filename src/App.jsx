import { Route, Routes } from "react-router";
import Home from "./pages/Home";
import React from "react";
import Notification from "./pages/Notifications";
import Posts from "./pages/Posts";
import Profile from "./pages/Profile";
import Create from "./pages/Create";
import Dashboard from "./pages/Dashboard";
import Search from "./pages/Search";
import Explore from "./pages/Explore";
import Admin from "./admin/Admin";
import More from "./pages/More";
import News from "./admin/News";
import Users from "./admin/Users";
import Login from "./auth/Login";
import Register from "./auth/Register";
import AdminRoute from "./protectedPages/AdminRoute";
import Diagram from "./admin/Diagram";
import Settings from "./admin/Settings";
import ProfileAdmin from "./admin/AdminProfile";
const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />}>
          <Route path="/notifications" element={<Notification />} />
          <Route path="/posts" element={<Posts />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/create" element={<Create />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/search" element={<Search />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/more" element={<More />} />
        </Route>
        {/* login */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* admin */}
        <Route
          path="/admin"
          element={
            <AdminRoute>
              <Admin />
            </AdminRoute>
          }
        >
          <Route path="/admin/users" element={<Users />} />
          <Route path="/admin/news" element={<News />} />
          <Route path="/admin/diagram" element={<Diagram />} />
          <Route path="/admin/settings" element={<Settings />} />
          <Route path="/admin/profile" element={<ProfileAdmin />} />
        </Route>
      </Routes>
    </div>
  );
};

export default App;
