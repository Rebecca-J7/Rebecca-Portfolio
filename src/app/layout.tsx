import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MusicButton from "@/components/MusicButton";
import ThemeProvider from "@/components/ThemeProvider";
import BackgroundGlow from "../components/BackgroundGlow";
import ScrollProgress from "@/components/ScrollProgress";

export const metadata = {
  title: "rebecca-portfolio",
  description:
    "A personal website that highlights my perspectives, goals, experience, projects, and more!",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="relative overflow-x-hidden bg-bg font-sans text-text">
        <ThemeProvider>
          <BackgroundGlow />
          <ScrollProgress />
          <Header />
          <MusicButton />
          <main className="relative flex-1 pb-24 pt-20">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
