import type { Game, PlayerSummary } from "@/types/game";

function makeIsoOffset(dayOffset: number, hour: number, minute: number): string {
  const d = new Date();
  d.setHours(hour, minute, 0, 0);
  d.setDate(d.getDate() + dayOffset);
  return d.toISOString();
}

function makePlayers(names: string[]): PlayerSummary[] {
  return names.map((name, idx) => ({
    id: `p-${idx + 1}-${name.toLowerCase().replace(/\s+/g, "-")}`,
    name,
    initials: name
      .split(" ")
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase(),
    isHost: idx === 0,
  }));
}

export const KOTA_AREAS = [
  "Talwandi",
  "Vigyan Nagar",
  "Dadabari",
  "Kunhari",
  "Jawahar Nagar",
  "Rajeev Gandhi Nagar",
  "Borkhera",
  "Mahaveer Nagar",
] as const;

export const SEED_GAMES: Game[] = [
  {
    id: "kota-fb-talwandi-am",
    sport: "football",
    turfName: "Chambal Kickoff Arena",
    area: "Talwandi",
    addressNote: "Near Sector 2 Park, Talwandi, Kota",
    startsAt: makeIsoOffset(0, 7, 0),
    durationMin: 60,
    totalCost: 2400,
    playersNeeded: 10,
    hostName: "Aarav Rathore",
    players: makePlayers([
      "Aarav Rathore",
      "Kabir Meena",
      "Rohan Gupta",
      "Devansh Jain",
      "Yashvardhan",
      "Nikhil Sharma",
      "Harsh Soni",
      "Pranav Joshi",
    ]),
  },
  {
    id: "kota-cr-vigyan-eve",
    sport: "cricket",
    turfName: "Vigyan Nagar Pavilion",
    area: "Vigyan Nagar",
    addressNote: "Opposite Allen Samyak Road, Vigyan Nagar",
    startsAt: makeIsoOffset(0, 18, 30),
    durationMin: 90,
    totalCost: 3000,
    playersNeeded: 12,
    hostName: "Siddharth Verma",
    players: makePlayers([
      "Siddharth Verma",
      "Kunal Tiwari",
      "Ankit Choudhary",
      "Mayank Garg",
      "Rishabh Saxena",
      "Tarun Vijay",
      "Vivek Paliwal",
    ]),
  },
  {
    id: "kota-fb-kunhari-night",
    sport: "football",
    turfName: "Kunhari Riverside Pitch",
    area: "Kunhari",
    addressNote: "Landmark City Road, Kunhari, Kota",
    startsAt: makeIsoOffset(0, 20, 0),
    durationMin: 60,
    totalCost: 2200,
    playersNeeded: 10,
    hostName: "Ishaan Pareek",
    players: makePlayers([
      "Ishaan Pareek",
      "Aditya Khandelwal",
      "Mohit Jain",
      "Saurabh Singh",
      "Naman Agrawal",
      "kartikeya",
      "Deepak Goyal",
      "Arjun Chauhan",
      "Lakshya Tailor",
      "Ritik Bansal",
    ]),
  },
  {
    id: "kota-cr-dadabari-am",
    sport: "cricket",
    turfName: "Dadabari Smashers Box",
    area: "Dadabari",
    addressNote: "Chota Chauraha Link Road, Dadabari",
    startsAt: makeIsoOffset(1, 6, 30),
    durationMin: 60,
    totalCost: 1800,
    playersNeeded: 10,
    hostName: "Rajat Mathur",
    players: makePlayers([
      "Rajat Mathur",
      "Gaurav Bhardwaj",
      "chirag Jain",
      "Piyush Malav",
      "Tushar Nagar",
      "Shubham Patidar",
      "Aman Kothari",
      "Vikas Dhakar",
      "Himanshu",
    ]),
  },
  {
    id: "kota-fb-rgn-eve",
    sport: "football",
    turfName: "Kota Strikers Turf",
    area: "Rajeev Gandhi Nagar",
    addressNote: "Behind City Mall, Rajeev Gandhi Nagar",
    startsAt: makeIsoOffset(1, 17, 30),
    durationMin: 60,
    totalCost: 2600,
    playersNeeded: 12,
    hostName: "Tanishq Bhatia",
    players: makePlayers([
      "Tanishq Bhatia",
      "Parth Kulkarni",
      "Sankalp Mishra",
      "Dhruv Gautam",
      "Ayush Sen",
    ]),
  },
  {
    id: "kota-cr-borkhera-am",
    sport: "cricket",
    turfName: "Borkhera Floodlight Turf",
    area: "Borkhera",
    addressNote: "Baran Road, Near Canal Bridge, Borkhera",
    startsAt: makeIsoOffset(2, 7, 30),
    durationMin: 90,
    totalCost: 2800,
    playersNeeded: 12,
    hostName: "Harshit Rathore",
    players: makePlayers([
      "Harshit Rathore",
      "Prateek Jain",
      "Nitin Yadav",
      "Sagar Meena",
    ]),
  },
  {
    id: "kota-fb-jawahar-cancelled",
    sport: "football",
    turfName: "Jawahar Night Turf",
    area: "Jawahar Nagar",
    addressNote: "Near Instrumentation Circle, Jawahar Nagar",
    startsAt: makeIsoOffset(3, 19, 0),
    durationMin: 60,
    totalCost: 2000,
    playersNeeded: 10,
    hostName: "Akash Sharma",
    players: makePlayers(["Akash Sharma", "Varun Verma", "Karan Saini"]),
    cancelled: true,
  },
  {
    id: "kota-cr-mahaveer-past",
    sport: "cricket",
    turfName: "Mahaveer Nagar Arena",
    area: "Mahaveer Nagar",
    addressNote: "Sector 3 Main Road, Mahaveer Nagar, Kota",
    startsAt: makeIsoOffset(-1, 18, 0),
    durationMin: 60,
    totalCost: 2000,
    playersNeeded: 10,
    hostName: "Aarav Rathore",
    players: makePlayers([
      "Aarav Rathore",
      "You",
      "Rohan Gupta",
      "Mayank Garg",
      "Harsh Soni",
      "Kunal Tiwari",
      "Ankit Choudhary",
      "Devansh Jain",
      "Nikhil Sharma",
      "Pranav Joshi",
    ]),
  },
];

export const INITIAL_MY_GAME_IDS = [
  "kota-fb-talwandi-am",
  "kota-cr-mahaveer-past",
];
