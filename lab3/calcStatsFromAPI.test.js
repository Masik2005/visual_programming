const { calcStatsFromAPI } = require('./calcStatsFromAPI');

jest.mock('./loadData', () => ({
  loadData: jest.fn()
}));

describe('calcStatsFromAPI', () => {
  it('should correctly calculate stats for country', async () => {
    const mockData = [
      {
        breed: 'Turkish Van',
        country: 'developed in the United Kingdom (founding stock from Turkey)',
        origin: 'Natural',
        coat: 'Semi-long',
        pattern: 'Van'
      },
      {
        breed: 'York Chocolate',
        country: 'United States (New York)',
        origin: 'Natural',
        coat: 'Long',
        pattern: 'Solid'
      }
    ];

    require('./loadData').loadData.mockResolvedValue(mockData);

    const result = await calcStatsFromAPI();

    expect(result).toEqual({
      'developed in the United Kingdom (founding stock from Turkey)': 1,
      'United States (New York)': 1
    });

    expect(require('./loadData').loadData).toHaveBeenCalledTimes(1);
  });
});
