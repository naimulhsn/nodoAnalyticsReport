/**
 * STATIC ANALYTICS DATA
 */
const trendingCategoryAnalytics = [
    { category: "vehicles", searchCount: 170, percentageIncrease: 22 },
    { category: "real_estate", searchCount: 100, percentageIncrease: -44 },
    { category: "services", searchCount: 60, percentageIncrease: -33 },
    { category: "food", searchCount: 40, percentageIncrease: 50 },
    { category: "health", searchCount: 14, percentageIncrease: 38 },
    { category: "products", searchCount: 13, percentageIncrease: -32 },
    { category: "fashion", searchCount: 4, percentageIncrease: -50 },
    { category: "tools", searchCount: 3 },
];

const topSearchesAnalytics = [
    { searchTerm: "Car", searchCount: 35 },
    { searchTerm: "apartamentos en Santo Domingo", searchCount: 24, percentageIncrease: -69 },
    { searchTerm: "Black Mercedes", searchCount: 14, percentageIncrease: 300 },
    { searchTerm: "herramientas", searchCount: 13 },
    { searchTerm: "zapatos", searchCount: 12 },
    { searchTerm: "Blue Mercedes", searchCount: 11, percentageIncrease: -78 },
    { searchTerm: "Red Mercedes", searchCount: 11, percentageIncrease: -50 },
    { searchTerm: "casa", searchCount: 9 },
    { searchTerm: "plomero", searchCount: 8 },
    { searchTerm: "black merchandise", searchCount: 7, percentageIncrease: 12 },
    { searchTerm: "Mercedes", searchCount: 7, percentageIncrease: 10 },
    { searchTerm: "Lexus", searchCount: 5, percentageIncrease: 20 },
    { searchTerm: "new car", searchCount: 4 },
    { searchTerm: "mercedes blanco", searchCount: 4 },
    { searchTerm: "arquitecto", searchCount: 2 },
    { searchTerm: "mercedes", searchCount: 2 },
    { searchTerm: "toyota", searchCount: 2 },
    { searchTerm: "Green Mercedes", searchCount: 2, percentageIncrease: -20 },
    { searchTerm: "servicios", searchCount: 1, percentageIncrease: 30 },
    { searchTerm: "Vehículos de lujo", searchCount: 1, percentageIncrease: -93 },
    { searchTerm: "Lexus 600", searchCount: 1 },
    { searchTerm: "servicio técnico", searchCount: 1 },
    { searchTerm: "White Mercedes", searchCount: 1, percentageIncrease: -67 },
    { searchTerm: "vehículos de lujo", searchCount: 1 },
    { searchTerm: "Honda", searchCount: 1 },
    { searchTerm: "casas en Santo Domingo", searchCount: 1 },
    { searchTerm: "white Mercedes", searchCount: 1, percentageIncrease: -20 },
    { searchTerm: "Casa moderna", searchCount: 1 },
    { searchTerm: "Ferraris", searchCount: 1 },
    { searchTerm: "casita", searchCount: 1 },
    { searchTerm: "services", searchCount: 1, percentageIncrease: -50 },
    { searchTerm: "luxury vehicles", searchCount: 1, percentageIncrease: -94 },
    { searchTerm: "red mercedes", searchCount: 1 },
    { searchTerm: "apartamentos", searchCount: 1 },
    { searchTerm: "Mercedes negro", searchCount: 1, percentageIncrease: 7 }
];

const categoryClickAnalytics = [
    {
        category: "products",
        clickCount: 169,
        searchCount: 13,
        percentageIncrease: 445
    },
    {
        category: "vehicles",
        clickCount: 53,
        searchCount: 71,
        percentageIncrease: 36
    },
    {
        category: "foods",
        clickCount: 33,
        searchCount: 0,
        percentageIncrease: 560
    },
    {
        category: "services",
        clickCount: 19,
        searchCount: 6,
        percentageIncrease: -75
    },
    {
        category: "electronics",
        clickCount: 18,
        searchCount: 0,
        percentageIncrease: -49
    },
    {
        category: "health",
        clickCount: 17,
        searchCount: 0,
        percentageIncrease: 467
    },
    {
        category: "furniture",
        clickCount: 12,
        searchCount: 0,
        percentageIncrease: -68
    },
    {
        category: "fashion",
        clickCount: 3,
        searchCount: 4
    },
    {
        category: "real_estate",
        clickCount: 2,
        searchCount: 10,
        percentageIncrease: -87
    }
];

const reportPeriod = "30 days";

module.exports = {
    trendingCategoryAnalytics,
    topSearchesAnalytics,
    categoryClickAnalytics,
    reportPeriod
};
