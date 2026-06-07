import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
export function LoginForm({ onSuccess }: { onSuccess: () => void }) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSuccess();
  };
  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="email">Email or Username</Label>
        <Input id="email" placeholder="aura@example.com" required className="h-12 rounded-xl" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="password">Password</Label>
        <Input id="password" type="password" required className="h-12 rounded-xl" />
      </div>
      <Button type="submit" className="w-full h-12 btn-brand-primary rounded-xl text-lg">
        Log In
      </Button>
    </form>
  );
}
export function SignupForm({ onSuccess }: { onSuccess: () => void }) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSuccess();
  };
  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="username">Username</Label>
        <Input id="username" placeholder="curator_aura" required className="h-12 rounded-xl" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" type="email" placeholder="hello@aurafeed.com" required className="h-12 rounded-xl" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="password">Password</Label>
        <Input id="password" type="password" required className="h-12 rounded-xl" />
      </div>
      <Button type="submit" className="w-full h-12 btn-brand-primary rounded-xl text-lg">
        Create Account
      </Button>
    </form>
  );
}