"use client";

import React from 'react';
import Link from 'next/link';
import {
    Sidebar,
    SidebarContent,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '../../components/ui/sidebar';
import { Bot, Inbox, ReceiptText } from "lucide-react";


const items = [
    {
        title: "Chat",
        url: "/",
        icon: Bot,
    },
    {
        title: "Email Templates",
        url: "/../pages/emailTemp",
        icon: Inbox,
    },
    {
        title: "Summerizer",
        url: "/../pages/summerizer",
        icon: ReceiptText,
    }
];

const SideBar: React.FC = () => {
    return (
        <Sidebar className="bg-[hsl(var(--sidebar-background))] text-[hsl(var(--sidebar-foreground))] border-r border-[hsl(var(--sidebar-border))] w-64">
            <SidebarContent>
                <SidebarGroup>
                    <SidebarGroupLabel className='text-lg font-bold'>Applications</SidebarGroupLabel>
                    <SidebarGroupContent>
                        <SidebarMenu>
                            {items.map((item) => (
                                <SidebarMenuItem className='hover:bg-gray-200' key={item.title}>
                                    <SidebarMenuButton asChild>
                                        <Link href={item.url} aria-label={item.title} className="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-[hsl(var(--sidebar-accent))] hover:text-[hsl(var(--sidebar-accent-foreground))] transition-colors">
                                            <item.icon className="w-5 h-5" />
                                            <span>{item.title}</span>
                                        </Link>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            ))}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>
        </Sidebar>
    );
};

export default SideBar;