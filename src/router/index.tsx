import { createBrowserRouter } from "react-router";
import { RootLayout } from "@/layouts/RootLayout";
import { HomePage } from "@/features/home/HomePage";
import { AuthPage } from "@/features/auth/AuthPage";
import { JobDetailPage } from "@/features/jobs/JobDetailPage";
import { SavedPage } from "@/features/saved/SavedPage";
import { MessagesPage } from "@/features/messages/MessagesPage";
import { NotificationsPage } from "@/features/notifications/NotificationsPage";
import { NotFoundPage } from "@/features/not-found/NotFoundPage";

export const router = createBrowserRouter(
  [
    {
      element: <RootLayout />,
      children: [
        { path: "/", element: <HomePage /> },
        { path: "/auth", element: <AuthPage /> },
        { path: "/jobs/:id", element: <JobDetailPage /> },
        { path: "/saved", element: <SavedPage /> },
        { path: "/messages", element: <MessagesPage /> },
        { path: "/notifications", element: <NotificationsPage /> },
        { path: "*", element: <NotFoundPage /> },
      ],
    },
  ],
  { basename: "/jobly" },
);
