import React, { useState } from "react";
import { Switch, Route, Redirect } from "react-router-dom";
import Sidebar from "./Sidebar";
import Header from "./Header";
import Dashboard from "../../pages/Dashboard";
import Closet from "../../pages/Closet";
import OutfitCreator from "../../pages/OutfitCreator";
import MyOutfits from "../../pages/MyOutfits";
import SmartStylist from "../../pages/SmartStylist";
import Calendar from "../../pages/Calendar";
import Collections from "../../pages/Collections";
import About from "../../pages/About";
import "./MainLayout.css";

function MainLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  function openSidebar() {
    setIsSidebarOpen(true);
  }

  function closeSidebar() {
    setIsSidebarOpen(false);
  }

  return (
    <div className="main-layout">
      <Sidebar isOpen={isSidebarOpen} onClose={closeSidebar} />

      <div className="main-layout-content">
        <Header onMenuClick={openSidebar} />

        <main className="main-layout-page">
          <Switch>
            <Route path="/dashboard" component={Dashboard} />
            <Route path="/closet" component={Closet} />
            <Route path="/outfit-creator" component={OutfitCreator} />
            <Route path="/my-outfits" component={MyOutfits} />
            <Route path="/smart-stylist" component={SmartStylist} />
            <Route path="/calendar" component={Calendar} />
            <Route path="/collections" component={Collections} />
            <Route path="/about" component={About} />
            <Redirect to="/dashboard" />
          </Switch>
        </main>
      </div>
    </div>
  );
}

export default MainLayout;