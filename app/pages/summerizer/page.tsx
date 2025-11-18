import SideBar from "@/app/components/SideBar";
import { SidebarProvider } from "@/components/ui/sidebar";
import React from "react";

const SummerizerPage = () => {
    return (
        <SidebarProvider>
            <main className="w-screen h-screen flex items-center justify-center">
                <SideBar />
                <div className="flex items-center justify-center w-full h-full">
                    <div style={{ textAlign: 'center', fontSize: '2rem' }}>
                        coming soon!
                    </div>
                </div>
            </main>
        </SidebarProvider>
    );
};

export default SummerizerPage;