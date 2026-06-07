import React from 'react';
import { useMutation } from '@tanstack/react-query';
import { api } from '@/lib/api-client';
import { useAuthStore } from '@/store/useAuthStore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { AuthResponse } from '@shared/types';
import { Loader2 } from 'lucide-react';
export function LoginForm({ onSuccess }: { onSuccess: () => void }) {
  const loginAction = useAuthStore(s => s.login);
  const mutation = useMutation<AuthResponse, Error, { username: string }>({
    mutationFn: (data) => api<AuthResponse>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
    onSuccess: (res) => {
      loginAction(res.user);
      onSuccess();
      toast.success(`Welcome back, ${res.user.username}!`);
    },
    onError: (err) => toast.error(err.message),
  });
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    mutation.mutate({ username: formData.get('username') as string });
  };
  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="username">Username</Label>
        <Input id="username" name="username" placeholder="aura_creator" required className="h-12 rounded-xl" />
      </div>
      <Button type="submit" disabled={mutation.isPending} className="w-full h-12 btn-brand-primary rounded-xl text-lg">
        {mutation.isPending ? <Loader2 className="animate-spin" /> : "Log In"}
      </Button>
    </form>
  );
}
export function SignupForm({ onSuccess }: { onSuccess: () => void }) {
  const loginAction = useAuthStore(s => s.login);
  const mutation = useMutation<AuthResponse, Error, { username: string; email: string }>({
    mutationFn: (data) => api<AuthResponse>('/api/auth/signup', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
    onSuccess: (res) => {
      loginAction(res.user);
      onSuccess();
      toast.success('Account created successfully!');
    },
    onError: (err) => toast.error(err.message),
  });
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    mutation.mutate({ 
      username: formData.get('username') as string,
      email: formData.get('email') as string
    });
  };
  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="username">Username</Label>
        <Input id="username" name="username" placeholder="curator_aura" required className="h-12 rounded-xl" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" name="email" type="email" placeholder="hello@aurafeed.com" required className="h-12 rounded-xl" />
      </div>
      <Button type="submit" disabled={mutation.isPending} className="w-full h-12 btn-brand-primary rounded-xl text-lg">
        {mutation.isPending ? <Loader2 className="animate-spin" /> : "Create Account"}
      </Button>
    </form>
  );
}