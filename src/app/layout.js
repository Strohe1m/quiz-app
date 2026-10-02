import "./globals.css";

export const metadata = {
  title: "quiz",
  description: "pass quizess for free",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
