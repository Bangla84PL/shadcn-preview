import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { CustomizationProvider } from "@/components/customization-provider";

export const metadata: Metadata = {
  title: "SmartCamp.AI - Component Showcase",
  description: "Explore the powerful design capabilities of shadcn/ui components",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <CustomizationProvider>
            {children}
          </CustomizationProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
