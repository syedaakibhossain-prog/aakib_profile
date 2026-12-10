// src/sections/About.tsx
import { useState } from 'react';
import { about } from '../data/portfolio';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { RichText } from '../components/RichText';
import profileImg from '../assets/aakib_pic.jpeg';

export function About() {
  const titleRef = useScrollReveal<HTMLDivElement>();
  const textRef = useScrollReveal<HTMLDivElement>();
  const imageRef = useScrollReveal<HTMLDivElement>();
  const [imgError, setImgError] = useState(false);

  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container">
        <div className="section-header reveal" ref={titleRef}>
          <span className="section-number mono">01.</span>
          <h2 className="section-title" id="about-title">
            About Me
          </h2>
          <span className="section-line" aria-hidden="true" />
        </div>

        <div className="about-grid">
          <div className="about-text reveal reveal-left" ref={textRef}>
            {about.paragraphs.map((segments, i) => (
              <p key={i}>
                <RichText segments={segments} />
              </p>
            ))}

            <ul className="bullet-list focus-list" aria-label="Technical focus areas">
              {about.focusList.map((segments, i) => (
                <li key={i}>
                  <RichText segments={segments} />
                </li>
              ))}
            </ul>

            <blockquote className="about-pull-quote">
              <RichText segments={about.pullQuote} />
            </blockquote>
          </div>

          <div className="about-image-col reveal reveal-right reveal-delay-1" ref={imageRef}>
            <div className="about-image-wrap">
              {imgError ? (
                <div
                  className="profile-initials"
                  aria-label="Syed Aakib Hossain — SAH initials placeholder"
                >
                  SAH
                </div>
              ) : (
                <img
                  src={profileImg}
                  alt="Syed Aakib Hossain — profile photo"
                  className="about-img"
                  width={320}
                  height={320}
                  onError={() => setImgError(true)}
                />
              )}
              <div className="about-image-badge mono">
                <span className="badge-dot" aria-hidden="true" />
                CSE · AI &amp; ML
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
