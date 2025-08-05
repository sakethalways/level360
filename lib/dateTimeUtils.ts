/**
 * Utility functions for real-time date and time information
 */

export interface DateTimeInfo {
  currentDate: string;
  currentTime: string;
  currentDay: string;
  nextWorkshopDate: string;
  isTodayWorkshop: boolean;
}

export const getCurrentDateTime = (): DateTimeInfo => {
  const now = new Date();
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  
  const currentDay = days[now.getDay()];
  const currentDate = `${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()}`;
  const currentTime = now.toLocaleTimeString('en-US', { 
    hour: '2-digit', 
    minute: '2-digit',
    hour12: true 
  });

  // Calculate next workshop date (every Sunday at 10:30 AM)
  const today = now.getDay();
  const daysUntilSunday = today === 0 ? 0 : 7 - today;
  const nextWorkshop = new Date(now);
  nextWorkshop.setDate(now.getDate() + daysUntilSunday);
  nextWorkshop.setHours(10, 30, 0, 0);
  
  const nextWorkshopDate = `${nextWorkshop.getDate()} ${months[nextWorkshop.getMonth()]} ${nextWorkshop.getFullYear()}`;
  const isTodayWorkshop = today === 0;

  return {
    currentDate,
    currentTime,
    currentDay,
    nextWorkshopDate,
    isTodayWorkshop
  };
};

export const getRelativeTimeDescription = (): string => {
  const { currentDay, nextWorkshopDate, isTodayWorkshop } = getCurrentDateTime();
  
  if (isTodayWorkshop) {
    return "Today (Sunday) at 10:30 AM";
  } else {
    return `Next Sunday (${nextWorkshopDate}) at 10:30 AM`;
  }
};

export const getTimeBasedGreeting = (): string => {
  const now = new Date();
  const hour = now.getHours();
  
  if (hour < 12) {
    return "Good morning!";
  } else if (hour < 17) {
    return "Good afternoon!";
  } else {
    return "Good evening!";
  }
};
