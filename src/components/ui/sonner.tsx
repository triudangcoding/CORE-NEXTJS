"use client"

import {
  CircleCheckIcon,
  InfoIcon,
  Loader2Icon,
  OctagonXIcon,
  TriangleAlertIcon,
} from "lucide-react"
import { useTheme } from "next-themes"
import { Toaster as Sonner, type ToasterProps } from "sonner"

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = "system" } = useTheme()

  return (
    <Sonner
      theme={theme as ToasterProps["theme"]}
      position="top-right"
      richColors
      duration={3500}
      toastOptions={{
        classNames: {
          toast: "text-[15px] font-medium",
          title: "text-[15px] font-semibold",
          description: "text-[14px]",
          cancelButton: "hidden",
        },
      }}
      icons={{
        success: <CircleCheckIcon className="size-6" strokeWidth={2.25} />,
        info: <InfoIcon className="size-6" strokeWidth={2.25} />,
        warning: <TriangleAlertIcon className="size-6" strokeWidth={2.25} />,
        error: <OctagonXIcon className="size-6" strokeWidth={2.25} />,
        loading: <Loader2Icon className="size-6 animate-spin" strokeWidth={2.25} />,
      }}
      style={
        {
          // nền mặc định
          "--normal-bg": "#111827", // gray-900
          "--normal-text": "#FFFFFF",
          "--normal-border": "transparent",
          // solid theo biến thể
          "--success-bg": "#22c55e", // green-500
          "--success-text": "#FFFFFF",
          "--success-border": "transparent",
          "--warning-bg": "#f59e0b", // amber-500
          "--warning-text": "#111827",
          "--warning-border": "transparent",
          "--error-bg": "#ef4444", // red-500
          "--error-text": "#FFFFFF",
          "--error-border": "transparent",
          "--info-bg": "#3b82f6", // blue-500
          "--info-text": "#FFFFFF",
          "--info-border": "transparent",
          // bo góc theo theme shadcn
          "--border-radius": "var(--radius)",
        } as React.CSSProperties
      }
      {...props}
    />
  )
}

export { Toaster }
