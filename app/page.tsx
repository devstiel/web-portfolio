import Link from "next/link";
import Image from "next/image";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import WorkGrid from "@/components/WorkGrid";
import Desk from "@/components/Desk";
import {
  capabilities,
  certifications,
  education,
  experiences,
  profile,
  works,
} from "@/data/portfolioData";
import styles from "./page.module.css";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <section
          className={`shell ${styles.hero}`}
          aria-labelledby="intro-title"
        >
          <div className={styles.identity}>
            <p className={styles.hello}>Hello, I’m</p>
            <h1 id="intro-title" className={styles.name}>
              Devy Relliani<span>.</span>
            </h1>
          </div>
          <Desk />
          <div className={styles.pitch}>
            <p className={styles.disciplines}>
              Product QA &amp; Business Analysis
            </p>
            <p className={styles.intro}>{profile.introduction}</p>
            <div className={styles.actions}>
              <a href="#work" className={styles.cta}>
                Selected work <span aria-hidden="true">↓</span>
              </a>
              <a href="#contact" className="text-link">
                Get in touch ↗
              </a>
            </div>
          </div>
        </section>
        <dl className={`shell ${styles.numbers}`}>
          <div>
            <dt>Products tested</dt>
            <dd>02</dd>
          </div>
          <div>
            <dt>EV transactions analysed</dt>
            <dd>39,349</dd>
          </div>
          <div>
            <dt>Specialists led</dt>
            <dd>21</dd>
          </div>
        </dl>
        <section
          id="work"
          className={`shell ${styles.work}`}
          aria-labelledby="work-title"
        >
          <h2 id="work-title" className={styles.selected}>
            Selected <em>work</em>
          </h2>
          <WorkGrid />
        </section>
        <section
          id="about"
          className={styles.about}
          aria-labelledby="about-title"
        >
          <div className={`shell ${styles.aboutGrid}`}>
            <div>
              <p className="eyebrow">02 / Background</p>
              <h2 id="about-title">About</h2>
              <figure className={styles.portrait}>
                <Image
                  src="/work/devy-portrait.webp"
                  alt="Devy wearing her ITS Social Media team shirt and giving a peace sign."
                  width={1287}
                  height={855}
                  sizes="(max-width: 760px) 80vw, 320px"
                />
              </figure>
            </div>
            <div className={styles.aboutCopy}>
              {profile.about.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <a
                href={profile.socials[0].url}
                target="_blank"
                rel="noreferrer"
                className="text-link"
              >
                More on LinkedIn{" "}
                <span className="arrow" aria-hidden="true">
                  ↗
                </span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </div>
          <div className={`shell ${styles.capabilities}`}>
            {capabilities.map((group) => (
              <div key={group.title}>
                <h3>{group.title}</h3>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section
          id="experience"
          className={`shell ${styles.experience}`}
          aria-labelledby="experience-title"
        >
          <div className={styles.sectionHeading}>
            <div>
              <p className="eyebrow">03 / Career</p>
              <h2 id="experience-title">Experience</h2>
            </div>
            <a className="pill-link" href={profile.resume} download>
              Download my CV{" "}
              <span className="arrow" aria-hidden="true">
                ↓
              </span>
              <span className="sr-only"> (PDF)</span>
            </a>
          </div>
          <div className={styles.timeline}>
            {experiences.map((experience) => {
              const project = works.find(
                (work) => work.company === experience.company,
              );
              return (
                <article
                  key={experience.company}
                  className={styles.experienceRow}
                >
                  <p className={styles.period}>{experience.period}</p>
                  <div className={styles.job}>
                    <h3>
                      {project ? (
                        <Link href={`/work/${project.slug}`}>
                          {experience.company} ↗
                        </Link>
                      ) : (
                        experience.company
                      )}
                    </h3>
                    <p className={styles.role}>{experience.role}</p>
                    <p>{experience.detail}</p>
                  </div>
                </article>
              );
            })}
          </div>
          <div className={styles.education}>
            <div>
              <h3>Education</h3>
              <p>
                <strong>{education.institution}</strong>
                <br />
                {education.degree}
                <br />
                {education.period} · GPA {education.gpa}
              </p>
            </div>
            <div>
              <h3>Scholarships</h3>
              <ul>
                {education.scholarships.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Continued learning</h3>
              <ul>
                {certifications.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
