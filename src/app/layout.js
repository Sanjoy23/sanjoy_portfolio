import "./globals.css";

export const metadata = {
  title: "Sanjoy Kumar Mahato | Software Engineer",
  description: "Portfolio of Sanjoy Kumar Mahato, a Software Engineer specializing in .NET, backend architecture, and modern web development.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="data:," />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800&family=Inter:wght@300;400;500&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
