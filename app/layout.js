
// import 'bootstrap/dist/css/bootstrap.min.css';
// import "./globals.css";
// import Header from "./components/Header";
// import Footer from "./components/Footer";
// import { usePathname } from "next/navigation";



// export const metadata = {

//   title: "Parana Tools",
//   description:
//     "Premier mobile industry wholesale supplier for all your mobile business needs. Quality tools, machines, and accessories.",
// }

// export default function RootLayout({ children }) {
//   const pathname = usePathname()
//   const isAuthRoute = pathname.startsWith("/login") || pathname.startsWith("/signup") || pathname.startsWith("/otp")
//   return (
//     <html lang="en">
//       <body >
//         {!isAuthRoute && <Header />}
//         <main>{children}</main>
//         {!isAuthRoute && <Footer />}
//       </body>
//     </html>
//   );
// }
import 'bootstrap/dist/css/bootstrap.min.css'
import './globals.css'
import './page.css'
export const metadata = {
  title: "Parana Tools",
  description:
    "Premier mobile industry wholesale supplier for all your mobile business needs. Quality tools, machines, and accessories.",
}

import RootLayoutContent from './components/RootLayoutContent' // client wrapper
import ClientLayout from './ClientLayout'

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  )
}
