import React from 'react'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import UserRegister from "../components/pages/auth/UserRegister";
import UserLogin from "../components/pages/auth/UserLogin";
import PartnerRegister from "../components/pages/auth/PartnerRegister";
import PartnerLogin from "../components/pages/auth/PartnerLogin";
import ChooseRegister from "../components/pages/auth/ChooseRegister";
import Home from '../components/pages/general/Home';
import Saved from '../components/pages/general/Saved';
import BottomNav from '../components/BottomNav';
import CreateFoodPArtner from '../components/pages/food-partner/CreateFoodPArtner';
import Profile from '../components/pages/food-partner/Profile';

const AppRoutes = () => {
    return (
        <Router>
            <Routes>
              <Route path="/" element={<Home />} />
                <Route path="/register" element={<ChooseRegister />} />
                <Route path="/user/register" element={<UserRegister />} />
                <Route path="/user/login" element={<UserLogin />} />
                <Route path="/food-partner/register" element={<PartnerRegister />} />
                <Route path="/food-partner/login" element={<PartnerLogin />} />
                 <Route path="/" element={<><Home /><BottomNav /></>} />
                <Route path="/saved" element={<><Saved /><BottomNav /></>} /> 
                <Route path="/create-food" element={<CreateFoodPArtner />} />
                <Route path="/food-partner/:id" element={<Profile />} />
            </Routes>
        </Router>
    )
}

export default AppRoutes