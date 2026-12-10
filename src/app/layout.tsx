import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Inter } from "next/font/google";
import { GamesProvider } from "@/components/games-provider";
import { AppShell } from "@/components/app-shell";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Turf Split — Kota",
  description:
    "Join football and cricket turf games in Kota, Rajasthan and split the cost per player.",
  applicationName: "Turf Split",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Turf Split",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F6F8F1" },
    { media: "(prefers-color-scheme: dark)", color: "#0B140E" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${inter.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <meta name="color-scheme" content="light dark" />
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var s=localStorage.getItem("color-scheme");if(s==="light"||s==="dark"){document.querySelector('meta[name="color-scheme"]').content=s;}}catch(e){}`,
          }}
        />
      </head>
      <body className="min-h-full bg-base text-ink selection:bg-football/30">
        <GamesProvider>
          <AppShell>{children}</AppShell>
        </GamesProvider>
      </body>
    </html>
  );
}
