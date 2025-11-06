/**
 * Configure your Gatsby site with this file.
 *
 * See: https://www.gatsbyjs.com/docs/reference/config-files/gatsby-config/
 */

/**
 * @type {import('gatsby').GatsbyConfig}
 */
module.exports = {
  siteMetadata: {
    title: ``,
    description: `Discover the latest lottery results and Powerball numbers on our site. Stay informed, check your lucky numbers, and dream big with our up-to-date lotto results and jackpot information.`,
    author: `Lotto Results Today`,
    siteUrl: `https://www.lottoresultstoday.co.za/`,
  },
  plugins: [
    `gatsby-plugin-image`,
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `images`,
        path: `${__dirname}/src/images`,
      },
    },
    `gatsby-transformer-sharp`,

    {
      resolve: `gatsby-plugin-sitemap`,
      options: {
        output: '/sitemap.xml',
        createLinkInHead: true, // Automatically adds <link rel="sitemap" /> to your <head>
      },
    },
    {
      resolve: `gatsby-plugin-robots-txt`,
      options: {
        policy: [
          {
            userAgent: '*',
            allow: '/',
          },
        ],
        sitemap: `https://www.lottoresultstoday.co.za/sitemap.xml`, // This should match the output path of the sitemap plugin
      },
    },

    {
      resolve: `gatsby-plugin-google-tagmanager`,
      options: {
        id: `GTM-5DKN2BW8`,  
        // Include GTM in development
        includeInDevelopment: false,
       
      },
    },

    `gatsby-plugin-sharp`,
    {
      resolve: `gatsby-plugin-manifest`,
      options: {
        name: `Lotto Results Today`,
        short_name: `Lotto Results Today`,
        start_url: `/`,
        background_color: `#663399`,
        // This will impact how browsers show your PWA/website
        // https://css-tricks.com/meta-theme-color-and-trickery/
        // theme_color: `#663399`,
        display: `minimal-ui`,
        icon: `src/images/logo.webp`, // This path is relative to the root of the site.
      },
    },
  ],
}
