function calcStats(catsInfo) {
    const countryStats = {};
  
    catsInfo.forEach(cat => {
      const country = cat.country;
  
      if (countryStats[country]) {
        countryStats[country]++;
      } else {
        countryStats[country] = 1;
      }
    });
  
    return countryStats;
  }
  
  module.exports = { calcStats };
  