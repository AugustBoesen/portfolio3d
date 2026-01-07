export function getTimeGreeting(date: Date = new Date()): string {
  const hour = date.getHours();

  // 22:00 - 05:59 -> Good evening, night owl
  if (hour >= 22 || hour < 6) return "Good evening, night owl.";

  // 18:00 - 21:59 -> Good evening
  if (hour >= 18) return "Good evening.";

  // 12:00 - 17:59 -> Hello there
  if (hour >= 12) return "Hello there.";

  // 09:00 - 11:59 -> Good morning (regular)
  if (hour >= 9) return "Good morning.";

  // 06:00 - 08:59 -> Good morning, early bird
  if (hour >= 6) return "Good morning, early bird.";

  // Fallback
  return "Hello.";
}

export default getTimeGreeting;
