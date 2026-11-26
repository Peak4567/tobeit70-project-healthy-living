import type { Metadata } from "next";
import { Kanit } from "next/font/google";
import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";
import { AppProvider } from "@/context/AppContext";
import { Navbar } from "@/components/Navbar";
import { BottomNav } from "@/components/BottomNav";
import "./globals.css";

config.autoAddCss = false;

const kanit = Kanit({
  subsets: ["thai", "latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-kanit",
  display: "swap",
});

export const metadata: Metadata = {
  title: "PromptFun - Dental Pre-Screening & Digital Dental Passport",
  description: "ระบบคัดกรองทันตกรรมเบื้องต้นและพาสปอร์ตฟันดิจิทัล พร้อมระบบแจ้งเตือนตรวจสุขภาพฟันทุก 6 เดือน และปรึกษาทันตแพทย์ออนไลน์",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th" className={kanit.variable}>
      <body className="antialiased min-h-screen bg-background text-slate-900 font-sans">
        <AppProvider>
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-1 w-full">{children}</main>
            <BottomNav />
          </div>
        </AppProvider>
      </body>
    </html>
  );
}
