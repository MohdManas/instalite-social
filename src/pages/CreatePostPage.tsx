import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Image as ImageIcon, X, MapPin, Hash } from 'lucide-react';
import { AppLayout } from '@/components/layout/AppLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card } from '@/components/ui/card';
import { toast } from 'sonner';
export function CreatePostPage() {
  const navigate = useNavigate();
  const [caption, setCaption] = useState('');
  const handlePublish = () => {
    toast.success('Post shared successfully!');
    navigate('/home');
  };
  return (
    <AppLayout container>
      <div className="max-w-2xl mx-auto space-y-8">
        <div className="flex items-center justify-between">
          <Button variant="ghost" onClick={() => navigate(-1)}>
            <X className="mr-2 size-5" /> Cancel
          </Button>
          <h1 className="text-xl font-bold">New Post</h1>
          <Button className="btn-brand-primary" onClick={handlePublish}>Publish</Button>
        </div>
        <Card className="overflow-hidden border-dashed border-2 bg-muted/30">
          <div className="aspect-video flex flex-col items-center justify-center p-12 text-center space-y-4">
            <div className="p-4 rounded-full bg-brand-primary/10">
              <ImageIcon className="size-10 text-brand-primary" />
            </div>
            <div>
              <p className="font-semibold">Upload a beautiful moment</p>
              <p className="text-sm text-muted-foreground">Drag and drop or click to browse</p>
            </div>
            <Button variant="outline" size="sm">Choose Image</Button>
          </div>
        </Card>
        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium">Caption</label>
            <Textarea 
              placeholder="Tell the story behind this aura..." 
              className="min-h-[120px] rounded-2xl resize-none"
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative">
              <MapPin className="absolute left-3 top-3 size-4 text-muted-foreground" />
              <Input placeholder="Add location" className="pl-10 rounded-xl" />
            </div>
            <div className="relative">
              <Hash className="absolute left-3 top-3 size-4 text-muted-foreground" />
              <Input placeholder="Add tags" className="pl-10 rounded-xl" />
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}