import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const raveo = localFont({
  src: "./RaveoVF.woff2",
  variable: "--font-raveo",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  title: "BYQ – Pricing | Copy everything. Build anything.",
  description:
    "Choose the right BYQ plan for your team. Free, Pro, and Ultra pricing options with Webflow, Figma, Framer sections libraries and templates.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${raveo.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('byq-theme');
                  if (theme === 'dark') {
                    document.documentElement.classList.add('dark');
                  } else if (theme === 'light') {
                    document.documentElement.classList.remove('dark');
                  } else {
                    if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
                      document.documentElement.classList.add('dark');
                    }
                  }
                } catch(e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
