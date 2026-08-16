import type React from "react"
import "./globals.css"

import { SpeedInsights } from "@vercel/speed-insights/next"
import type { Metadata, Viewport } from "next"
import { Inter } from "next/font/google"
import { draftMode } from "next/headers"
import { VisualEditing, toPlainText } from "next-sanity"

import ChatWidget from "@/app/components/Chatbot/ChatWidget"
import DraftModeToast from "@/app/components/DraftModeToast"
import NavigationProgress from "@/app/components/NavigationProgress"
import Preloader from "@/app/components/shared/Preloader"
import ScrollToTop from "@/app/components/shared/ScrollToTop"
import * as demo from "@/sanity/lib/demo"
import { sanityFetch, SanityLive } from "@/sanity/lib/live"
import { chatExperienceListQuery, chatProjectListQuery, settingsQuery } from "@/sanity/lib/queries"
import { resolveOpenGraphImage } from "@/sanity/lib/utils"

/**
 * Generate metadata for the page.
 * Learn more: https://nextjs.org/docs/app/api-reference/functions/generate-metadata#generatemetadata-function
 */
export async function generateMetadata(): Promise<Metadata> {
  const { data: settings } = await sanityFetch({
    query: settingsQuery,
    // Metadata should never contain stega
    stega: false,
  })
  const title = settings?.title || demo.title
  const description = settings?.description || demo.description

  const ogImage = resolveOpenGraphImage(settings?.ogImage)
  let metadataBase: URL | undefined = undefined
  try {
    metadataBase = settings?.ogImage?.metadataBase ? new URL(settings.ogImage.metadataBase) : undefined
  } catch {
    // ignore
  }
  return {
    metadataBase,
    title: {
      template: `%s | ${title}`,
      default: title,
    },
    description: toPlainText(description),
    keywords: ["Genrey", "Portfolio", "Web Developer", "Software Engineer", "Developer"],
    authors: [{ name: "Genrey Cristobal" }],
    openGraph: {
      images: ogImage ? [ogImage] : [],
    },
    icons: {
      icon: "/favicon.ico",
    },
    other: {
      "description": "Genrey's Portfolio Website, Genrey's Showcase",
    }
  }
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1b263b",
}

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
})

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const { isEnabled: isDraftMode } = await draftMode()
  const { data: chatProjects } = await sanityFetch({ query: chatProjectListQuery, stega: false })
  const { data: chatExperience } = await sanityFetch({ query: chatExperienceListQuery, stega: false })

  return (
    <html lang="en" className={`${inter.variable}`}>
      
      <body className="bg-[#1b263b] text-gray-100">
        <Preloader />
        <NavigationProgress />
        <ScrollToTop />
        <section className="h-96">
          {/* The <Toaster> component is responsible for rendering toast notifications used in /app/client-utils.ts and /app/components/DraftModeToast.tsx */}
          {isDraftMode && (
            <>
              <DraftModeToast />
              {/*  Enable Visual Editing, only to be rendered when Draft Mode is enabled */}
              <VisualEditing />
            </>
          )}
          {/* The <SanityLive> component is responsible for making all sanityFetch calls in your application live, so should always be rendered. */}
          <SanityLive />
          <main className="min-h-screen">{children}</main>
        </section>
        <ChatWidget projects={chatProjects ?? []} experience={chatExperience ?? []} />
        <SpeedInsights />
      </body>
    </html>
  )
}