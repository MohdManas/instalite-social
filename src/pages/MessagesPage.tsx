import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Search, MoreVertical, PlusCircle } from 'lucide-react';
import { AppLayout } from '@/components/layout/AppLayout';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';
const MOCK_CHATS = [
  { id: '1', user: { id: 'u1', username: 'aura_creator', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100' }, lastMsg: 'That mountain shot was incredible!', time: '2m', active: true },
  { id: '2', user: { id: 'u2', username: 'zen_vibe', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100' }, lastMsg: 'Heading to the coast this weekend.', time: '1h', active: false },
  { id: '3', user: { id: 'u3', username: 'nature_seeker', avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100' }, lastMsg: 'Check out this new filter!', time: '3h', active: false },
];
export function MessagesPage() {
  const [selectedChat, setSelectedChat] = useState(MOCK_CHATS[0]);
  const [msg, setMsg] = useState('');
  return (
    <AppLayout container>
      <div className="max-w-6xl mx-auto h-[70vh] flex flex-col md:flex-row border border-border/50 rounded-3xl overflow-hidden bg-card shadow-soft">
        {/* Chats Sidebar */}
        <div className="w-full md:w-84 border-r border-border/50 flex flex-col bg-muted/20">
          <div className="p-6 border-b border-border/50 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold">Messages</h2>
              <PlusCircle className="size-5 text-brand-primary cursor-pointer" />
            </div>
            <div className="relative">
              <Search className="absolute left-3 top-2.5 size-4 text-muted-foreground" />
              <Input placeholder="Search messages" className="pl-9 bg-background/50 h-10 rounded-xl" />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-2 space-y-1">
            {MOCK_CHATS.map((chat) => (
              <button
                key={chat.id}
                onClick={() => setSelectedChat(chat)}
                className={cn(
                  "w-full flex items-center gap-4 p-4 rounded-2xl transition-all duration-200",
                  selectedChat.id === chat.id ? "bg-accent shadow-sm" : "hover:bg-accent/50"
                )}
              >
                <div className="relative">
                  <Avatar className="size-12">
                    <AvatarImage src={chat.user.avatar} />
                    <AvatarFallback>{chat.user.username[0]}</AvatarFallback>
                  </Avatar>
                  {chat.active && (
                    <div className="absolute bottom-0 right-0 size-3 bg-green-500 border-2 border-background rounded-full" />
                  )}
                </div>
                <div className="flex-1 text-left">
                  <div className="flex justify-between items-baseline">
                    <span className="font-bold text-sm">{chat.user.username}</span>
                    <span className="text-[10px] text-muted-foreground">{chat.time}</span>
                  </div>
                  <p className="text-xs text-muted-foreground line-clamp-1">{chat.lastMsg}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
        {/* Chat Content */}
        <div className="flex-1 flex flex-col bg-background relative">
          <div className="p-4 border-b border-border/50 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Avatar className="size-10">
                <AvatarImage src={selectedChat.user.avatar} />
                <AvatarFallback>{selectedChat.user.username[0]}</AvatarFallback>
              </Avatar>
              <div className="flex flex-col">
                <span className="font-bold text-sm">{selectedChat.user.username}</span>
                <span className="text-xs text-green-500">Online</span>
              </div>
            </div>
            <MoreVertical className="size-5 text-muted-foreground cursor-pointer" />
          </div>
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            <div className="flex justify-center mb-8">
              <span className="text-[10px] uppercase tracking-widest text-muted-foreground bg-muted px-3 py-1 rounded-full">Today</span>
            </div>
            <div className="flex justify-start">
              <div className="bg-muted p-4 rounded-2xl rounded-tl-none max-w-[80%] text-sm shadow-sm">
                {selectedChat.lastMsg}
              </div>
            </div>
            <div className="flex justify-end">
              <div className="bg-brand-primary text-white p-4 rounded-2xl rounded-tr-none max-w-[80%] text-sm shadow-glow">
                I agree! The aura was perfectly captured.
              </div>
            </div>
          </div>
          <div className="p-4 border-t border-border/50">
            <div className="flex items-center gap-3 bg-muted/50 rounded-2xl px-4 py-2">
              <Input
                placeholder="Type your message..."
                className="bg-transparent border-none shadow-none focus-visible:ring-0 text-sm h-10"
                value={msg}
                onChange={(e) => setMsg(e.target.value)}
              />
              <Button size="icon" variant="ghost" className="rounded-full text-brand-primary hover:bg-brand-primary/10">
                <Send className="size-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}