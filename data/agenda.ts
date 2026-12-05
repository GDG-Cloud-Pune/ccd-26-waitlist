/** Final running order (CCD Pune 2026 - Final Schedule). Times are 24h, event-local (IST). */
export type AgendaTrack = "all" | "main" | "work";

export type Session = {
  track: AgendaTrack;
  start: string;
  end: string;
  kind: "Break" | "Opening" | "Keynote" | "Talk" | "Panel" | "Workshop" | "Lightning" | "Closing";
  title: string;
  speaker?: string;
  /** Speaker photos from public/speakers/, one per person named in `speaker`. */
  photos?: string[];
  /** A short line under the title, e.g. a cut-off time. */
  note?: string;
  /** Draw in yellow like the keynote, opening and closing slots. */
  highlight?: true;
};

export const DAY_START = "08:00";
export const DAY_END = "16:55";
/** Minutes per grid row. */
export const SLOT_MINUTES = 5;

export const SESSIONS: Session[] = [
  { track: "all", start: "08:00", end: "09:30", kind: "Break", title: "Registration & breakfast", note: "Registration will close at 9:30 AM", highlight: true },
  { track: "all", start: "10:00", end: "10:20", kind: "Opening", title: "Welcome note" },
  { track: "all", start: "10:20", end: "10:50", kind: "Keynote", title: "Agentic AI 2.0: Powering the Autonomous Enterprise with Gemini 4", speaker: "Vijaykumar Jangamashetti (VJ)", photos: ["/speakers/vijaykumar-jangamashetti.jpg"] },
  { track: "main", start: "10:50", end: "11:20", kind: "Talk", title: "Bye Bye Sidekick: Next-Gen Kubernetes Service Mesh without the Overhead", speaker: "Sayed Imran", photos: ["/speakers/sayed-imran.jpg"] },
  { track: "main", start: "11:20", end: "11:50", kind: "Talk", title: "Engineering Advanced RAG Systems with Gemini on Google Cloud", speaker: "Nikhilesh Tayal", photos: ["/speakers/nikhilesh-tayal.jpg"] },
  { track: "main", start: "11:50", end: "12:00", kind: "Break", title: "Activity" },
  { track: "main", start: "12:00", end: "12:30", kind: "Talk", title: "Large Scale Enterprise Migration on Google Cloud", speaker: "Nakul Narang", photos: ["/speakers/nakul-narang.jpg"] },
  { track: "main", start: "12:30", end: "13:00", kind: "Talk", title: "Your Next Caller Is a Bot: Building a Trust Gateway for Agent-to-Agent Customer Service on Google Cloud", speaker: "Akshay Nara", photos: ["/speakers/akshay-nara.jpg"] },
  { track: "work", start: "10:50", end: "11:35", kind: "Workshop", title: "Add AI to Your Existing Firebase App in 45 Minutes", speaker: "Vrijraj Singh", photos: ["/speakers/vrijraj-singh.jpg"] },
  { track: "work", start: "11:35", end: "13:00", kind: "Workshop", title: "Connect to Remote Agents with ADK and the A2A", speaker: "Vaibhav Malpani", photos: ["/speakers/vaibhav-malpani.jpg"] },
  { track: "all", start: "13:00", end: "14:00", kind: "Break", title: "Lunch" },
  { track: "main", start: "14:00", end: "14:30", kind: "Talk", title: "Agentic SRE with Google Cloud: Detect, Diagnose, and Remediate Faster", speaker: "Neel Shah", photos: ["/speakers/neel-shah.jpg"] },
  { track: "main", start: "14:30", end: "14:45", kind: "Talk", title: "Engineering Persistent Memory for Gemini Agents", speaker: "Sanika Kotgire", photos: ["/speakers/sanika-kotgire.jpg"] },
  { track: "main", start: "14:45", end: "15:00", kind: "Talk", title: "Beyond the Endpoint: MCP Authorization with Kuadrant", speaker: "Chinmayi D S", photos: ["/speakers/chinmayi-d-s.jpg"] },
  { track: "main", start: "15:00", end: "15:30", kind: "Talk", title: "Scaling Agentic Workloads on Kubernetes", speaker: "Asmita Khuspe", photos: ["/speakers/asmita-khuspe.jpg"] },
  { track: "main", start: "15:30", end: "16:30", kind: "Panel", title: "Classroom to Boardroom: AI’s Real Impact", speaker: "Antrixsh Gupta (moderator), Dr. Anand Kolharkar, Dr. Yogesh Kulkarni, Rutuja Udyawar", photos: ["/speakers/antrixsh-gupta.jpg", "/speakers/anand-kolharkar.jpg", "/speakers/yogesh-kulkarni.jpg", "/speakers/rutuja-udyawar.jpg"] },
  { track: "work", start: "14:00", end: "15:30", kind: "Workshop", title: "Shipping, Observing and Operating AI Agents on GKE", speaker: "Sagar Utekar", photos: ["/speakers/sagar-utekar.jpg"] },
  { track: "work", start: "15:30", end: "16:30", kind: "Workshop", title: "Stopping “denial of wallet”: Rate limiting AI agents with Cloud Armor", speaker: "Ashutosh Bhakare", photos: ["/speakers/ashutosh-bhakare.jpg"] },
  { track: "all", start: "16:30", end: "16:55", kind: "Closing", title: "End note, photos & high tea" },
];

export const minutesOf = (time: string) => {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
};

export const durationLabel = (start: string, end: string) => {
  const d = minutesOf(end) - minutesOf(start);
  if (d < 60) return `${d} min`;
  const rest = d % 60;
  return `${Math.floor(d / 60)}h${rest ? ` ${rest}m` : ""}`;
};
