import type { TrackName } from "@/lib/event";

export type Speaker = {
  id: string;
  name: string;
  /** "Role · Company". Left out until we have it; the card shows nothing in its place. */
  role?: string;
  track: TrackName;
  /** Start time of their session, as on the agenda. */
  time: string;
  talk: string;
  /** A few lines on the session, shown on the back of the card. */
  abstract?: string;
  /** Card photo: public/speakers/cards/<id>.jpg, a 600×720 portrait. */
  photo?: string;
  linkedin?: string;
  x?: string;
};

const PANEL = "Classroom to Boardroom: AI’s Real Impact";

/** The confirmed line-up (sessions as in data/agenda.ts). */
const LINE_UP: Omit<Speaker, "photo">[] = [
  { id: "vijaykumar-jangamashetti", name: "Vijaykumar Jangamashetti (VJ)", track: "Main Stage", time: "10:20", talk: "Agentic AI 2.0: Powering the Autonomous Enterprise with Gemini 4", linkedin: "https://www.linkedin.com/in/vijaykumar-jangamashetti/" },
  { id: "sayed-imran", name: "Sayed Imran", track: "Main Stage", time: "10:50", talk: "Bye Bye Sidekick: Next-Gen Kubernetes Service Mesh without the Overhead", linkedin: "https://www.linkedin.com/in/sayed-imran/" },
  { id: "vrijraj-singh", name: "Vrijraj Singh", track: "Workshops", time: "10:50", talk: "Add AI to Your Existing Firebase App in 45 Minutes", linkedin: "https://www.linkedin.com/in/vrijrajsingh/" },
  { id: "nikhilesh-tayal", name: "Nikhilesh Tayal", track: "Main Stage", time: "11:20", talk: "Engineering Advanced RAG Systems with Gemini on Google Cloud", linkedin: "https://www.linkedin.com/in/nikhileshtayal/" },
  { id: "vaibhav-malpani", name: "Vaibhav Malpani", track: "Workshops", time: "11:35", talk: "Connect to Remote Agents with ADK and the A2A", linkedin: "https://www.linkedin.com/in/ivaibhavmalpani/" },
  { id: "nakul-narang", name: "Nakul Narang", track: "Main Stage", time: "12:00", talk: "Large Scale Enterprise Migration on Google Cloud", linkedin: "https://www.linkedin.com/in/nakul-narang07" },
  { id: "akshay-nara", name: "Akshay Nara", track: "Main Stage", time: "12:30", talk: "Your Next Caller Is a Bot: Building a Trust Gateway for Agent-to-Agent Customer Service on Google Cloud", linkedin: "https://www.linkedin.com/in/akshaynara" },
  { id: "neel-shah", name: "Neel Shah", track: "Main Stage", time: "14:00", talk: "Agentic SRE with Google Cloud: Detect, Diagnose, and Remediate Faster", linkedin: "https://www.linkedin.com/in/neel-shah-07460218a/" },
  { id: "sagar-utekar", name: "Sagar Utekar", track: "Workshops", time: "14:00", talk: "Shipping, Observing and Operating AI Agents on GKE", linkedin: "https://www.linkedin.com/in/sagar-utekar/" },
  { id: "sanika-kotgire", name: "Sanika Kotgire", track: "Main Stage", time: "14:30", talk: "Engineering Persistent Memory for Gemini Agents", linkedin: "https://www.linkedin.com/in/sanika-kotgire-69b361234/" },
  { id: "chinmayi-d-s", name: "Chinmayi D S", track: "Main Stage", time: "14:45", talk: "Beyond the Endpoint: MCP Authorization with Kuadrant", linkedin: "https://www.linkedin.com/in/chinmayi-d-s-2608b0263/" },
  { id: "asmita-khuspe", name: "Asmita Khuspe", track: "Main Stage", time: "15:00", talk: "Scaling Agentic Workloads on Kubernetes", linkedin: "https://www.linkedin.com/in/asmita-khuspe/" },
  { id: "ashutosh-bhakare", name: "Ashutosh Bhakare", track: "Workshops", time: "15:30", talk: "Stopping “denial of wallet”: Rate limiting AI agents with Cloud Armor", linkedin: "https://www.linkedin.com/in/abhakare/" },
  { id: "anand-kolharkar", name: "Dr. Anand Kolharkar", track: "Main Stage", time: "15:30", talk: PANEL, linkedin: "https://www.linkedin.com/in/dr-anand-kolharkar/" },
  { id: "yogesh-kulkarni", name: "Dr. Yogesh Kulkarni", track: "Main Stage", time: "15:30", talk: PANEL, linkedin: "https://www.linkedin.com/in/yogeshkulkarni/" },
  { id: "rutuja-udyawar", name: "Rutuja Udyawar", track: "Main Stage", time: "15:30", talk: PANEL, linkedin: "https://www.linkedin.com/in/rutujaudyawar/" },
];

/** Alphabetical by name, ignoring a "Dr." title. */
const sortName = (name: string) => name.replace(/^Dr\.\s+/, "");

export const SPEAKERS: Speaker[] = LINE_UP.map((speaker) => ({ ...speaker, photo: `/speakers/cards/${speaker.id}.jpg` })).sort(
  (a, b) => sortName(a.name).localeCompare(sortName(b.name)),
);

const byId = (id: string) => SPEAKERS.find((s) => s.id === id)!;

/** The four shown in the home page preview: the keynote, then a mix of both tracks. */
export const FEATURED_SPEAKERS: Speaker[] = [
  byId("vijaykumar-jangamashetti"),
  byId("vrijraj-singh"),
  byId("nikhilesh-tayal"),
  byId("vaibhav-malpani"),
];
