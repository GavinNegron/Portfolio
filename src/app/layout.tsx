import React, { Suspense } from 'react'
import type { Metadata } from "next"

import {
  Geist,
  Geist_Mono,
  Montserrat,
  Inter,
  Poppins,
  Open_Sans,
  Roboto,
  Cookie,
} from "next/font/google"
import "./globals.sass"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
})
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
})
const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
})
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
})
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
})
const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
})
const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700", "900"],
  display: "swap",
})
const cookie = Cookie({
  variable: "--font-cookie",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
})

export const metadata: Metadata = {
  title: "Gavin Negron - Developer Portfolio",
  description:
    "I'm a full-stack developer from Cleveland, Ohio who enjoys crafting stunning, high-performance websites and apps.",
}

const blockingSetThemeScript = `
(function() {
  try {
    var theme = localStorage.getItem("theme") || "dark";
    document.documentElement.classList.remove("light", "dark");
    document.documentElement.classList.add(theme);
  } catch(e) {
    document.documentElement.classList.add("light");
  }
})();
`

const redditPixelCode = `
!function(w,d){
  if(!w.rdt){
    var p=w.rdt=function(){
      p.sendEvent?p.sendEvent.apply(p,arguments):p.callQueue.push(arguments)
    };
    p.callQueue=[];
    var t=d.createElement("script");
    t.src="https://www.redditstatic.com/ads/pixel.js",t.async=!0;
    var s=d.getElementsByTagName("script")[0];
    s.parentNode.insertBefore(t,s)
  }
}(window,document);

window.addEventListener('DOMContentLoaded', function() {
  var urlParams = new URLSearchParams(window.location.search)
  var rdt_cid = urlParams.get('rdt_cid')
  
  rdt('init', 'a2_hbb1xly1q83v')

  // Validate click ID is numeric only (Reddit requirement)
  if (rdt_cid && /^\\d+$/.test(rdt_cid)) {
    rdt('track', 'PageVisit', { click_id: rdt_cid })
  } else {
    rdt('track', 'PageVisit')
  }
})
`

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: blockingSetThemeScript }} />
        <script dangerouslySetInnerHTML={{ __html: redditPixelCode }} />
        <link
          rel="stylesheet"
          href="https://site-assets.fontawesome.com/releases/v6.7.2/css/all.css"
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link rel="icon" type="image/svg+xml" href="/assets/favicon.svg" />
      </head>
      <body
        className={[
          geistSans.variable,
          geistMono.variable,
          montserrat.variable,
          inter.variable,
          poppins.variable,
          openSans.variable,
          roboto.variable,
          cookie.variable,
          "noto-sans-jp",
        ].join(" ")}
      >
        <Suspense fallback={null}>
        </Suspense>
        {children}
      </body>
    </html>
  )
}