import "./globals.css";
import Sidebar from "./components/Sidebar";
import GoldCursor from "./components/GoldCursor";
import RaymarchedLoading from "./components/RaymarchedLoading";

export const metadata = {
  title: "Énouement Advisory Partners",
  description:
    "Énouement Advisory Partners — precision, discretion, and quiet authority.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=EB+Garamond:ital,wght@0,400;0,500;1,400&family=DM+Mono:wght@300;400&display=swap"
          rel="stylesheet"
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body style={{ cursor: "none" }}>
        <RaymarchedLoading />
        <GoldCursor />
        <Sidebar />
        <main
          style={{
            marginLeft: 220,
            minHeight: "100vh",
            position: "relative",
          }}
        >
          {children}
        </main>
      </body>
    </html>
  );
}
