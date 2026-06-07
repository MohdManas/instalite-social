import React from 'react';
import { useAuthStore } from '@/store/useAuthStore';
import { AppLayout } from '@/components/layout/AppLayout';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { LogOut, Bell, Shield, User, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
export function SettingsPage() {
  const logout = useAuthStore(s => s.logout);
  const user = useAuthStore(s => s.user);
  const navigate = useNavigate();
  const handleLogout = () => {
    logout();
    navigate('/');
  };
  return (
    <AppLayout container>
      <div className="max-w-3xl mx-auto space-y-12">
        <div className="space-y-2">
          <h1 className="text-3xl font-display font-bold tracking-tight">Settings</h1>
          <p className="text-muted-foreground">Manage your AuraFeed experience and privacy.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-4 space-y-2">
            {[
              { icon: User, label: 'Profile' },
              { icon: Bell, label: 'Notifications' },
              { icon: Shield, label: 'Security' },
              { icon: Sparkles, label: 'Appearance' },
            ].map((item) => (
              <button 
                key={item.label}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-accent text-sm font-medium transition-colors"
              >
                <item.icon className="size-4" />
                {item.label}
              </button>
            ))}
          </div>
          <div className="md:col-span-8 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Account Details</CardTitle>
                <CardDescription>Update your personal information.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Username</Label>
                  <Input defaultValue={user?.username} />
                </div>
                <div className="space-y-2">
                  <Label>Email Address</Label>
                  <Input defaultValue="hello@aurafeed.com" />
                </div>
                <Button className="btn-brand-primary">Save Changes</Button>
              </CardContent>
            </Card>
            <Card className="border-red-100 dark:border-red-900/30">
              <CardHeader>
                <CardTitle className="text-red-500">Danger Zone</CardTitle>
                <CardDescription>Actions here cannot be undone.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button variant="outline" className="w-full border-red-200 text-red-500 hover:bg-red-50" onClick={handleLogout}>
                  <LogOut className="mr-2 size-4" /> Sign Out
                </Button>
                <Button variant="ghost" className="w-full text-muted-foreground text-xs">
                  Delete Account Forever
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}