import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Image as ImageIcon, X, MapPin, Hash, Loader2 } from 'lucide-react';
import { api } from '@/lib/api-client';
import { AppLayout } from '@/components/layout/AppLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card } from '@/components/ui/card';
import { toast } from 'sonner';
import { useAuthStore } from '@/store/useAuthStore';
export function CreatePostPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const user = useAuthStore(s => s.user);
  const [caption, setCaption] = useState('');
  const [imgUrl, setImgUrl] = useState('https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800');
  const mutation = useMutation({
    mutationFn: (data: any) => api('/api/posts', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['posts'] });
      queryClient.invalidateQueries({ queryKey: ['user-posts', user?.id] });
      toast.success('Aura shared with the world!');
      navigate('/home');
    },
    onError: (err: any) => toast.error(err.message),
  });
  const handlePublish = () => {
    if (!user) return toast.error('Please log in first');
    mutation.mutate({
      userId: user.id,
      imageUrl: imgUrl,
      caption: caption
    });
  };
  return (
    <AppLayout container>
      <div className="max-w-2xl mx-auto space-y-8">
        <div className="flex items-center justify-between">
          <Button variant="ghost" onClick={() => navigate(-1)}>
            <X className="mr-2 size-5" /> Cancel
          </Button>
          <h1 className="text-xl font-bold">New Post</h1>
          <Button 
            className="btn-brand-primary" 
            onClick={handlePublish}
            disabled={mutation.isPending}
          >
            {mutation.isPending ? <Loader2 className="animate-spin" /> : "Publish"}
          </Button>
        </div>
        <Card className="overflow-hidden border-dashed border-2 bg-muted/30">
          <div className="aspect-video flex flex-col items-center justify-center p-12 text-center space-y-4">
            <img src={imgUrl} className="max-h-40 rounded-lg shadow-soft mb-4" alt="Preview" />
            <Button variant="outline" size="sm" onClick={() => setImgUrl(`https://images.unsplash.com/photo-${Math.floor(Math.random() * 100000000)}?w=800`)}>
              Random Aura Image
            </Button>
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
        </div>
      </div>
    </AppLayout>
  );
}