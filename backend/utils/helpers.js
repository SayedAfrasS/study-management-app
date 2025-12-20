/**
 * Calculate the next occurrence of a specific day of the week
 * @param {string} dayName - Name of the day (e.g., 'Monday', 'Tuesday')
 * @param {Date} fromDate - Starting date (defaults to today)
 * @returns {Date} - Next occurrence of the specified day
 */
export const getNextLabDay = (dayName, fromDate = new Date()) => {
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const targetDay = days.indexOf(dayName);
  
  if (targetDay === -1) {
    throw new Error('Invalid day name');
  }
  
  const currentDay = fromDate.getDay();
  let daysToAdd = targetDay - currentDay;
  
  // If the target day is today or in the past this week, get next week's occurrence
  if (daysToAdd <= 0) {
    daysToAdd += 7;
  }
  
  const nextLabDay = new Date(fromDate);
  nextLabDay.setDate(nextLabDay.getDate() + daysToAdd);
  nextLabDay.setHours(0, 0, 0, 0);
  
  return nextLabDay;
};

/**
 * Calculate assignment due date (next lab day + 7 days)
 * @param {Array<string>} labDays - Array of lab days for the subject
 * @returns {Date} - Calculated due date
 */
export const calculateDueDate = (labDays) => {
  if (!labDays || labDays.length === 0) {
    // If no lab days specified, default to 7 days from now
    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + 7);
    return dueDate;
  }
  
  // Find the closest lab day
  const now = new Date();
  const nextLabDays = labDays.map(day => getNextLabDay(day, now));
  const closestLabDay = nextLabDays.reduce((closest, current) => {
    return current < closest ? current : closest;
  });
  
  // Add 7 days to the next lab day
  const dueDate = new Date(closestLabDay);
  dueDate.setDate(dueDate.getDate() + 7);
  
  return dueDate;
};

/**
 * Calculate required GPA to achieve target CGPA
 * @param {number} previousCGPA - Previous CGPA
 * @param {number} completedCredits - Total completed credits
 * @param {number} currentCredits - Current semester credits
 * @param {number} targetCGPA - Target CGPA to achieve
 * @returns {number} - Required current GPA
 */
export const calculateRequiredGPA = (previousCGPA, completedCredits, currentCredits, targetCGPA) => {
  if (currentCredits === 0) return 0;
  
  const totalCredits = completedCredits + currentCredits;
  const requiredGPA = (targetCGPA * totalCredits - previousCGPA * completedCredits) / currentCredits;
  
  return Math.max(0, Math.min(10, requiredGPA)); // Clamp between 0 and 10
};
