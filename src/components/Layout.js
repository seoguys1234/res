import * as React from "react"
import { useStaticQuery, graphql } from "gatsby"
import { Link } from "gatsby"
import { Helmet } from 'react-helmet';

import Header from "./header"
import "./layout.css"
import AdSenseAd from "./AdSenseAd"

const Layout = ({ children }) => {
  const data = useStaticQuery(graphql`
    query SiteTitleQuery {
      site {
        siteMetadata {
          title
        }
      }
    }
  `)

  return (
    <>
      <Helmet >
        <meta property="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0" />
        <meta charSet="utf-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
      </Helmet>
      <Header />


      <main>{children}</main>

      <footer
        style={{
          marginTop: `var(--space-5)`,
          fontSize: `var(--font-sm)`,
        }}
      >
        <p>
          © {new Date().getFullYear()} &middot; Lotto Results Today

          <ul>
            <li><Link to="/about-us/">About Us</Link></li>
            <li><Link to="/terms-and-conditions/">Terms and Conditions</Link></li>
            <li><Link to="/privacy-policy/">Privacy Policy</Link></li>
            <li><Link to="/contact-us/">Contact Us</Link></li>
          </ul>
        </p>

      </footer>

    </>
  )
}

export default Layout
