async function loadData() {
    const allData = [];
    let currentPageUrl = "https://catfact.ninja/breeds";
  
    while (currentPageUrl) {
      const response = await fetch(currentPageUrl);
      const data = await response.json();
      allData.push(...data.data);
      currentPageUrl = data.next_page_url;  
    }
  
    return allData;
  }
  
  module.exports = { loadData };
  