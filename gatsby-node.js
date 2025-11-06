/**
 * Implement Gatsby's Node APIs in this file.
 *
 * See: https://www.gatsbyjs.com/docs/reference/config-files/gatsby-node/
 */

const axios = require('axios');

/**
 * @type {import('gatsby').GatsbyNode['createPages']}
 */
exports.createPages = async ({ actions }) => {
  const { createPage } = actions;
  
  createPage({
    path: "/using-dsg",
    component: require.resolve("./src/templates/using-dsg.js"),
    context: {},
    defer: true,
  });
};

/**
 * Helper function to generate the last `n` days in YYYY-MM-DD format.
 */
const getLastNDates = (n) => {
  const dates = [];
  const today = new Date();

  for (let i = 0; i < n; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() - i);
    const formattedDate = date.toISOString().split('T')[0]; // Format as YYYY-MM-DD
    dates.push(formattedDate);
  }

  return dates;
};

/**
 * Fetch results for a specific date using the API.
 */
const fetchResultsForDate = async (date) => {
  const apiKey = '5dd280dd8c7ec9db08ddade41dbe026a';
  const apiUrl = `https://resultsZA.co.za/api/get_latest_results?api_key=${apiKey}&date=${date}`;

  try {
    const response = await axios.get(apiUrl);
    return response.data.results;
  } catch (error) {
    console.error(`Error fetching results for ${date}:`, error);
    return null;
  }
};

/**
 * @type {import('gatsby').GatsbyNode['sourceNodes']}
 */
exports.sourceNodes = async ({ actions, createNodeId, createContentDigest }) => {
  const { createNode } = actions;

  // Generate last 10 days dynamically
  const dates = getLastNDates(10); 

  for (const date of dates) {
    const results = await fetchResultsForDate(date);

    if (results) {
      // Create nodes for Daily Lotto Results
      const dailyLottoNode = {
        id: createNodeId(`daily-lotto-results-${date}`),
        parent: null,
        children: [],
        internal: {
          type: 'DailyLottoResults',
          contentDigest: createContentDigest(results.daily_lotto_results),
        },
        results: results.daily_lotto_results,
      };

      createNode(dailyLottoNode);

      // Create nodes for Lotto Results
      if (results.lotto_results) {
        const lottoNode = {
          id: createNodeId(`lotto-results-${date}`),
          parent: null,
          children: [],
          internal: {
            type: 'LottoResults',
            contentDigest: createContentDigest(results.lotto_results),
          },
          results: results.lotto_results,
        };
        createNode(lottoNode);
      }

      // Create nodes for Lotto Plus 1 Results
      if (results.lotto_plus1_results) {
        const lottoPlus1Node = {
          id: createNodeId(`lotto-plus1-results-${date}`),
          parent: null,
          children: [],
          internal: {
            type: 'LottoPlus1Results',
            contentDigest: createContentDigest(results.lotto_plus1_results),
          },
          results: results.lotto_plus1_results,
        };
        createNode(lottoPlus1Node);
      }

      // Create nodes for Lotto Plus 2 Results
      if (results.lotto_plus2_results) {
        const lottoPlus2Node = {
          id: createNodeId(`lotto-plus2-results-${date}`),
          parent: null,
          children: [],
          internal: {
            type: 'LottoPlus2Results',
            contentDigest: createContentDigest(results.lotto_plus2_results),
          },
          results: results.lotto_plus2_results,
        };
        createNode(lottoPlus2Node);
      }

      // Create nodes for Powerball Results
      if (results.powerball_results) {
        const powerballNode = {
          id: createNodeId(`powerball-results-${date}`),
          parent: null,
          children: [],
          internal: {
            type: 'PowerballResults',
            contentDigest: createContentDigest(results.powerball_results),
          },
          results: results.powerball_results,
        };
        createNode(powerballNode);
      }

      // Create nodes for Powerball Plus Results
      if (results.powerball_plus_results) {
        const powerballPlusNode = {
          id: createNodeId(`powerball-plus-results-${date}`),
          parent: null,
          children: [],
          internal: {
            type: 'PowerballPlusResults',
            contentDigest: createContentDigest(results.powerball_plus_results),
          },
          results: results.powerball_plus_results,
        };
        createNode(powerballPlusNode);
      }
    }
  }
};
