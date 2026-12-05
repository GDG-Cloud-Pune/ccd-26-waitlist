import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Icon } from "@/components/brand/Icon";
import { PhotoSlot } from "@/components/site/PhotoSlot";
import { TEAM } from "@/data/team";
import { EVENT } from "@/lib/event";
import { sharePreview } from "@/lib/site";
import styles from "./page.module.css";

const description = `The ${EVENT.organiser} members and volunteers who organise ${EVENT.name}.`;

/** While the page is switched off it answers 404, so the tab shouldn't be titled as if it were live. */
const notFoundMetadata: Metadata = { title: "Page not found", robots: { index: false, follow: true } };

export function generateMetadata(): Metadata {
  if (!EVENT.teamPublished) return notFoundMetadata;
  return {
    title: "Team",
    description,
    alternates: { canonical: "/team" },
    ...sharePreview(`Team · ${EVENT.name} ${EVENT.year}`, description, "/team"),
  };
}

export default function TeamPage() {
  // Hidden until the team line-up is final: flip EVENT.teamPublished in lib/event.ts.
  if (!EVENT.teamPublished) notFound();

  return (
    <>
      <section className={styles.header}>
        <div className={styles.headerInner}>
          <span className={styles.eyebrow}>Team</span>
          <h1 className={styles.title}>
            Run by the <span className={styles.yellow}>community.</span>
          </h1>
          <p className={styles.lede}>
            {EVENT.name} is organised entirely by {EVENT.organiser} members and volunteers who give their weekends to
            make it happen.
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionInner}>
          <div data-reveal="0" className={styles.sectionHead}>
            <h2 className={styles.h2}>The team</h2>
            <span className={styles.count}>{TEAM.length} people</span>
          </div>
          <div className={styles.volunteerGrid}>
            {TEAM.map((person, i) => (
              <div key={person.id} data-reveal={(i % 6) * 60}>
                <div className={styles.volunteerCard}>
                  <div className={styles.volunteerPhoto}>
                    <PhotoSlot src={person.photo} alt={person.name} label="Photo" sizes="(max-width: 900px) 40vw, 180px" />
                  </div>
                  <div className={styles.volunteerText}>
                    <div className={styles.volunteerName}>{person.name}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.ctaSection}>
        <div data-reveal="0" className={styles.ctaCard}>
          <h2 className={styles.ctaTitle}>Want to help run CCD?</h2>
          <a href={`mailto:${EVENT.contactEmail}`} className={styles.ctaButton}>
            Get in touch <Icon name="arrow-right" />
          </a>
        </div>
      </section>
    </>
  );
}
