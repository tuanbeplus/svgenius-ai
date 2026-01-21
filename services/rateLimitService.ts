interface RateLimitData {
  count: number;
  date: string;
}

const STORAGE_KEY = 'svgenius_rate_limit';
// Read limit from env (user typo supported: REQUEST), default to 10
export const DAILY_LIMIT = Number(import.meta.env.VITE_REQUEST_DAILY_LIMIT) || 10;

/**
 * Get the current date in YYYY-MM-DD format
 */
const getCurrentDate = (): string => {
  const now = new Date();
  return now.toISOString().split('T')[0];
};

/**
 * Get rate limit data from localStorage
 */
const getRateLimitData = (): RateLimitData => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error('Error reading rate limit data:', error);
  }
  
  // Default data for new users or errors
  return {
    count: 0,
    date: getCurrentDate(),
  };
};

/**
 * Save rate limit data to localStorage
 */
const saveRateLimitData = (data: RateLimitData): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error('Error saving rate limit data:', error);
  }
};

/**
 * Check if user can make a request
 * Returns { allowed: boolean, remaining: number }
 */
export const checkRateLimit = (): { allowed: boolean; remaining: number } => {
  const data = getRateLimitData();
  const currentDate = getCurrentDate();

  // If it's a new day, reset the counter
  if (data.date !== currentDate) {
    const newData: RateLimitData = {
      count: 0,
      date: currentDate,
    };
    saveRateLimitData(newData);
    return { allowed: true, remaining: DAILY_LIMIT };
  }

  // Check if limit is reached
  const remaining = DAILY_LIMIT - data.count;
  const allowed = data.count < DAILY_LIMIT;

  return { allowed, remaining };
};

/**
 * Increment the usage counter after a successful request
 */
export const incrementUsage = (): void => {
  const data = getRateLimitData();
  const currentDate = getCurrentDate();

  // Reset if new day
  if (data.date !== currentDate) {
    saveRateLimitData({
      count: 1,
      date: currentDate,
    });
  } else {
    // Increment counter
    saveRateLimitData({
      count: data.count + 1,
      date: currentDate,
    });
  }
};

/**
 * Get remaining requests for today
 */
export const getRemainingRequests = (): number => {
  const data = getRateLimitData();
  const currentDate = getCurrentDate();

  // If new day, return full limit
  if (data.date !== currentDate) {
    return DAILY_LIMIT;
  }

  return Math.max(0, DAILY_LIMIT - data.count);
};

/**
 * Get time until midnight (reset time)
 */
export const getTimeUntilReset = (): string => {
  const now = new Date();
  const midnight = new Date(now);
  midnight.setHours(24, 0, 0, 0);
  
  const diff = midnight.getTime() - now.getTime();
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  
  if (hours > 0) {
    return `${hours}h ${minutes}m`;
  }
  return `${minutes}m`;
};
