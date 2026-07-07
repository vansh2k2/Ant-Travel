import React from "react";
import { Outlet } from "react-router-dom";
import Topbar from "./Topbar";
import Navbar from "./Navbar";
import Footer from "./Footer";
import SocialSidebar from "../SocialSidebar";
import CallFloat from "../CallFloat";
import WhatsAppFloat from "../WhatsAppFloat";

const Layout = () => {
  return (
    <div className="flex min-h-screen flex-col">
      <Topbar />
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <SocialSidebar />
      <div className="fixed left-4 bottom-20 sm:bottom-6 z-[100] flex flex-col items-center gap-4">
        <CallFloat />
        <WhatsAppFloat />
      </div>
    </div>
  );
};

export default Layout;
