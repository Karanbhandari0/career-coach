import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ui/theme-provider";
import Header from "@/components/ui/header";
import { ClerkProvider } from "@clerk/nextjs";
import { dark } from "@clerk/themes";
import { checkUser } from "@/lib/checkUser"; // ✅ IMPORT
import { Toaster } from "sonner";

const inter = Inter({ subsets: ["latin"] }); // ✅ FIXED

export const metadata = {
  title: "AI Career Coach",
  description:
    "AI Career Coach helps users make better career decisions using AI.",
};

export default async function RootLayout({ children }) { // ✅ async added

  await checkUser(); // ✅ CORRECT PLACE

  return (
    <ClerkProvider appearance={{ baseTheme: dark }}>
      <html lang="en" suppressHydrationWarning>
        <body className={inter.className} suppressHydrationWarning>

          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange
          >
            {/* Header */}
            <Header />

            {/* Main */}
            <main className="min-h-screen">{children}</main>

              <Toaster richColors />

            {/* Footer */}
            <footer className="bg-muted/50 py-12">
              <div className="container mx-auto px-4 text-center text-gray-200">
                <p>Made By Karan Bhandari</p>
              </div>
            </footer>

          </ThemeProvider>

        </body>
      </html>
    </ClerkProvider>
  );
}