// Legacy constants - use FILTER_TYPES from constants/index.js for new code
export const FilterType = {
    POPULAR: 'popular',
    TRENDING: 'popular',
    EDITERS_CHOICE: 'ed-choise',
    RECENT_HITS: 'recent-hit',
};

// Re-export new constants for backward compatibility
export * from '../constants/index.js';
export * from '../constants/routes.js';
