import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Abita Connect",
  description: "מערכת הביצוע והשיבוץ של אביטא"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="he" dir="rtl"><body>{children}</body></html>;
}
