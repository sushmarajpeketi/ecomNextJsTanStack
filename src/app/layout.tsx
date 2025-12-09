import type { Metadata } from "next";
import "./globals.css";
import Navbar from "./_components/Navbar";
import Sidebar from "./_components/Sidebar";
import { ToastContainer, toast } from "react-toastify";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";
import { Box } from "@mui/material";
import { UserProvider } from "./_context/UserProvider";
import { CssBaseline } from "@mui/material";
import ThemeWrapper from "./_components/ThemeWrapper";
import { Roboto } from "next/font/google";

const roboto = Roboto({
  weight: ["300", "400", "500"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ecommerce",
  description: "admin portal",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={roboto.className}>
      <body>
        <AppRouterCacheProvider>
          <UserProvider>
            <ThemeWrapper>
              <CssBaseline />
              <Box
                sx={{
                  width: "100dvw",
                  height: "100dvh",
                  position: "relative",
                  margin: 0,
                  padding: 0,
                  backgroundColor: "background.default",
                  overflowX: "hidden",
                  overflowY: "hidden",
                  color: "text.primary",
                }}
              >
                <Box sx={{ width: "100%", height: "80px" }}>
                  <Navbar />
                </Box>
                <Box
                  height="calc(100dvh - 80px)"
                  width="100%"
                  sx={{ display: "flex" }}
                >
                  <Sidebar />

                  <Box
                    sx={{
                      width: "100%",
                      overflowY:"auto",
                      backgroundColor:"background.paper",
                      color:"primary.contrastText"
                    }}
                  >
                    {children}
                    <ToastContainer
                      className="custom-toast-container"
                      autoClose={1000}
                      hideProgressBar={true}
                      newestOnTop={false}
                      closeOnClick={true}
                      rtl={false}
                      draggable
                      pauseOnHover={true}
                    />
                  </Box>
                </Box>
              </Box>
            </ThemeWrapper>
          </UserProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
