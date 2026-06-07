import '@/lib/errorReporter';
import { enableMapSet } from "immer";
enableMapSet();
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { RouteErrorBoundary } from '@/components/RouteErrorBoundary';
import '@/index.css'
import App from '@/App'
import { HomePage } from '@/pages/HomePage'
import { HomePageContent } from '@/pages/HomePageContent'
import { ProfilePage } from '@/pages/ProfilePage'
import { CreatePostPage } from '@/pages/CreatePostPage'
import { ExplorePage } from '@/pages/ExplorePage'
const queryClient = new QueryClient();
const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <RouteErrorBoundary />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "home",
        element: <HomePageContent />,
      },
      {
        path: "profile/:userId",
        element: <ProfilePage />,
      },
      {
        path: "create",
        element: <CreatePostPage />,
      },
      {
        path: "explore",
        element: <ExplorePage />,
      },
      {
        path: "notifications",
        element: <div className="p-8 text-center">Notifications View (Mock)</div>,
      },
      {
        path: "messages",
        element: <div className="p-8 text-center">Messages View (Mock)</div>,
      },
      {
        path: "stories",
        element: <div className="p-8 text-center">Stories View (Mock)</div>,
      },
    ]
  },
]);
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <ErrorBoundary>
        <RouterProvider router={router} />
      </ErrorBoundary>
    </QueryClientProvider>
  </StrictMode>,
)