import { Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "./components/auth/loginPage";
import AdminLayout from "./layouts/adminLayout";
import AllBookings from "./components/superAdmin/allBookings";
import SubscriberPage from "./pages/UserPage";
import AllCarsPage from "./pages/AllCars";
import AdminDashboardPage from "./pages/dashboard";
import ProfilePage from "./pages/profilePage";

export default function App() {
  return (
    <Routes>
      {/* Login */}
      <Route path="/" element={<LoginPage />} />

      {/* Admin Routes */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route path="profile" element = {<ProfilePage/>}/>
        <Route path="dashboard" element = {<AdminDashboardPage/>}/>
        <Route path="subscriber" element={<SubscriberPage />} />
        <Route path="all-booking" element={<AllBookings />} />
        <Route path="all-cars" element = {<AllCarsPage/>} />
        {/* <Route path="all-cars" element={<AllCars />} /> */}
      </Route>
      {/* fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
