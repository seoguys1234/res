/**
 * Implement Gatsby's SSR (Server Side Rendering) APIs in this file.
 *
 * See: https://www.gatsbyjs.com/docs/reference/config-files/gatsby-ssr/
 */
const React = require("react");

/**
 * @type {import('gatsby').GatsbySSR['onRenderBody']}
 */
exports.onRenderBody = ({ setHtmlAttributes, setHeadComponents }) => {
  setHtmlAttributes({ lang: `en-ZA` });

  setHeadComponents([
    React.createElement('meta', { name: 'google-adsense-account', content: 'ca-pub-7087669298014485' }),
    React.createElement('script', {
      async: true,
      src: "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7087669298014485",
      crossOrigin: "anonymous"
    }),
  ]);
};


