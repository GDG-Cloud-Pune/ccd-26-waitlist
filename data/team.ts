export type Person = {
  id: string;
  name: string;
  /** Their team on the day. Left out where it isn't set yet; the card then shows the name alone. */
  role?: string;
  /** public/team/<id>.jpg, a 600×630 portrait. Left out until we have one; the card shows a silhouette. */
  photo?: string;
};

type Entry = { name: string; role?: string; photo?: false };

const id = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** Alphabetical, each with their photo from public/team/ unless marked `photo: false`. */
const people = (entries: Entry[]): Person[] =>
  entries
    .map(({ name, role, photo }) => ({
      id: id(name),
      name,
      ...(role && { role }),
      ...(photo !== false && { photo: `/team/${id(name)}.jpg` }),
    }))
    .sort((a, b) => a.name.localeCompare(b.name));

const ORGANISERS: Entry[] = [
  { name: "Ayushi Atlasiya" },
  { name: "Ishan Deshpande" },
  { name: "Kunal Jadhav" },
  { name: "Mayur Patil" },
  { name: "Randrita Sarkar" },
  { name: "Rohan Borse" },
  { name: "Rupanshu Tarade" },
  { name: "Shreyas Golegaonkar" },
  { name: "Shreyash Bhagat" },
];

const REGISTRATION = "Registration";
const SCREEN = "Screen & console";
const SOCIAL = "Social media";
const SPEAKERS = "Speaker coordination";
const WORKSHOPS = "Workshops";

const VOLUNTEERS: Entry[] = [
  { name: "Aarya Anekar", role: `${SPEAKERS} & registration` },
  { name: "Abhisar Choubey", role: SCREEN },
  { name: "Aman Kumar", role: REGISTRATION },
  { name: "Amaan Shikalgar" },
  { name: "Ankit Kumar", role: REGISTRATION },
  { name: "Arth Dhavale", role: REGISTRATION },
  { name: "Avishkar Karche" },
  { name: "Darp Lalani", role: SPEAKERS },
  { name: "Darshan Chavan", role: SOCIAL },
  { name: "Disha Gole", role: `${REGISTRATION} lead` },
  { name: "Gayatri Kad", role: SOCIAL },
  { name: "Gitesh Mahadik", role: SCREEN },
  { name: "Ishika Mishra", role: SPEAKERS },
  { name: "Jyotiraditya Pise", role: `${SOCIAL} lead` },
  { name: "Kalpesh More" },
  { name: "Kshitij Varma", role: REGISTRATION },
  { name: "Mohit Jangid", role: SCREEN },
  { name: "Raj Rasane", role: WORKSHOPS },
  { name: "Ram Belitkar", role: SCREEN },
  { name: "Rushi", role: WORKSHOPS },
  { name: "Saniya Sande", role: `${SPEAKERS} & registration` },
  { name: "Shivam Awasare" },
  { name: "Siddhi Soni", role: REGISTRATION },
  { name: "Vaishnavi Pawar", role: SOCIAL },
  { name: "Vinayak Govindalwar", role: `${WORKSHOPS} lead` },
  { name: "Yash Bade" },
  { name: "Yash Deore", role: SOCIAL },
  { name: "Yash Gwalvanshi" },
];

/** Everyone, organisers and volunteers together, in one alphabetical list. */
export const TEAM: Person[] = people([...ORGANISERS, ...VOLUNTEERS]);
