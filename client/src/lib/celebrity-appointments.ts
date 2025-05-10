const celebrityAppointments = [
  "Breakfast with Jeff Bezos",
  "Workout with Dwayne 'The Rock' Johnson",
  "Boat trip with Bill Gates", 
  "Coffee with Elon Musk",
  "Secret meeting with Obama",
  "Meditation with the Dalai Lama",
  "Tennis match with Serena Williams",
  "Guitar lesson with Ed Sheeran",
  "Cooking class with Gordon Ramsay",
  "Movie screening with Steven Spielberg",
  "Space planning with NASA",
  "Fashion consultation with Anna Wintour",
  "Book club with Oprah Winfrey",
  "Coding session with Mark Zuckerberg",
  "Chess game with Magnus Carlsen"
];

export function getCelebrityAppointment(): string {
  const randomIndex = Math.floor(Math.random() * celebrityAppointments.length);
  return celebrityAppointments[randomIndex];
}
