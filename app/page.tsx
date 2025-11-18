"use client";

import Image from "next/image";

import Chat from "./components/Chat";
import SideBar from "./components/SideBar";
import { SidebarProvider } from "../components/ui/sidebar";


export default function Home() {
  return (
    <SidebarProvider>
      <main className="w-screen h-screen flex items-center justify-center">
        <SideBar />
        <div className="flex items-center justify-center w-full h-full">
          <Chat />
        </div>
      </main>
    </SidebarProvider>
  );
}
