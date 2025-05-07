const { loadData } = require('./loadData');
const { calcStats } = require('./stats');

async function calcStatsFromAPI() {
  const catsInfo = await loadData();
  return calcStats(catsInfo);
}

module.exports = { calcStatsFromAPI };
