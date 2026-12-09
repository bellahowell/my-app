"use client";

import Link from "next/link";
import { useState } from "react";

/* Images are exported from Figma into /public/booth-buzz/.
   If a file isn't there yet, the figure simply hides itself. */
function Figure({ src, alt, className = "figImg" }: { src: string; alt: string; className?: string }) {
  return (
    <img
      src={`/booth-buzz/${src}`}
      alt={alt}
      className={className}
      onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }}
    />
  );
}

export default function BoothBuzzPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <main className="page">

      {/* PROFILE BUTTON */}
      <a href="/" className="profileButton">
        <div className="profileContent">
          <img src="/profile.JPG" alt="profile" className="profileImage" />
          <div className="profileText">
            <h3>Bella Howell</h3>
            <p>San Diego, CA</p>
          </div>
        </div>
        <div className="hoverContent">
          <div className="arrowCircle">←</div>
          <div className="hoverText">
            <span>Go back to</span>
            <p>Homepage</p>
          </div>
        </div>
      </a>

      {/* MOBILE NAV BAR */}
      <div className="mobileNav">
        <a href="/" className="mobileNavProfile">
          <img src="/profile.JPG" alt="profile" className="mobileNavImg" />
          <div>
            <div className="mobileNavName">Bella Howell</div>
            <div className="mobileNavLocation">San Diego, CA</div>
          </div>
        </a>
        <button className="mobileMenuBtn" onClick={() => setMobileMenuOpen(v => !v)}>
          MENU ☰
        </button>
        {mobileMenuOpen && (
          <div className="mobileMenuDropdown">
            <Link href="/about" onClick={() => setMobileMenuOpen(false)}>About</Link>
            <Link href="/fun" onClick={() => setMobileMenuOpen(false)}>Fun</Link>
            <a href="/resume" onClick={() => setMobileMenuOpen(false)}>Resume</a>
          </div>
        )}
      </div>

      {/* DESKTOP NAV */}
      <nav className="nav">
        <div className="pillNav">
          <Link href="/about">About</Link>
          <Link href="/fun">Fun</Link>
          <a href="/resume">Resume</a>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="heroInner">
          <p className="heroLabel">BOOTH BUZZ ⟡ CONCEPT 2026</p>
          <h1>Empowering farmer market vendors with creative marketing tools</h1>
          <p className="heroIntro">Booth Buzz is a self-directed UX project completed for my Interaction Design course, where I independently conducted research, defined the problem space, designed the interface, and built a functional prototype. The goal was to support farmers market vendors in creating compelling marketing language and connecting with a peer community, all through an accessible, lightweight digital platform.</p>
          <Figure src="hero.png" alt="Booth Buzz website" className="heroImg" />
        </div>
      </section>

      <div className="container">

        {/* META */}
        <div className="meta">
          <div className="metaItem">
            <span className="metaLabel">TEAM</span>
            <span className="metaValue">Solo Project</span>
          </div>
          <div className="metaItem">
            <span className="metaLabel">MY ROLE</span>
            <span className="metaValue">UX research, User research & testing, Prototyping</span>
          </div>
          <div className="metaItem">
            <span className="metaLabel">TIMELINE</span>
            <span className="metaValue">October - December 2025 (3 months)</span>
          </div>
          <div className="metaItem">
            <span className="metaLabel">TOOLS</span>
            <span className="metaValue">Figma, Google Suite</span>
          </div>
        </div>

        {/* PROBLEM */}
        <section className="textSection">
          <span className="sectionLabel">PROBLEM</span>
          <h2>Farmers market vendors struggle to market themselves effectively</h2>
          <p>Farmers market vendors struggle to communicate their value quickly and effectively in crowded, high-traffic environments, resulting in missed opportunities to attract and convert passing shoppers.</p>
        </section>

        {/* SOLUTION */}
        <section className="textSection">
          <span className="sectionLabel">THE SOLUTION</span>
          <h2>Empowering vendors to stand out</h2>
        </section>

        <div className="featureBlock">
          <div>
            <h3>Craft Catchy Slogans</h3>
            <ul>
              <li>Generate tailored, attention-grabbing booth phrases instantly</li>
              <li>Adapt slogans based on vendor type (produce, baked goods, handmade, etc.)</li>
              <li>Test multiple variations to find what resonates</li>
            </ul>
            <p className="featureNote">Because sometimes you don’t need better products, you need better punchlines</p>
          </div>
          <div>
            <h3>Connect with other vendors</h3>
            <ul>
              <li>Share ideas and marketing tips in a discussion forum</li>
              <li>Ask questions and receive real-time feedback</li>
              <li>Build community instead of competing</li>
            </ul>
          </div>
        </div>
        <Figure src="solution.png" alt="Booth Buzz slogan generator and discussion forum on laptops" />

        {/* OBSERVATIONS */}
        <section className="textSection">
          <span className="sectionLabel">OBSERVATIONS</span>
          <h2>Understanding vendor & shopper behavior in a live market</h2>
        </section>

        <div className="meta obsMeta">
          <div className="metaItem">
            <span className="metaLabel">LOCATION</span>
            <span className="metaValue">Little Italy Farmers Market, San Diego</span>
          </div>
          <div className="metaItem">
            <span className="metaLabel">DURATION</span>
            <span className="metaValue">4 hours across 2 visits</span>
          </div>
          <div className="metaItem">
            <span className="metaLabel">PARTICIPANTS</span>
            <span className="metaValue">Vendors & shoppers</span>
          </div>
          <div className="metaItem">
            <span className="metaLabel">METHOD</span>
            <span className="metaValue">Passive observation & note-taking</span>
          </div>
        </div>

        <Figure src="observations.png" alt="Vendor observations at the Little Italy Farmers Market" />

        <div className="reflections obsList">
          <div className="reflection">
            <h3>Aliza’s Raw & Unfiltered Honey</h3>
            <p>“Would you like to try some with gummy?” “Whatever bees they catch they relocate to the red dots.” Friendly hook & origin storytelling built trust and often led to purchase.</p>
          </div>
          <div className="reflection">
            <h3>MC’s Kitchen</h3>
            <p>“This will be your new addiction.” “You thought I was kidding about that addiction?” “You got sucked in right after that gravy!” Confident repetition of his creative script created momentum and group buy-in.</p>
          </div>
          <div className="reflection">
            <h3>Down to ferment</h3>
            <p>“Come join us on this flavor journey.” “It’s like my dating life.” Playful, branded language turned sampling into entertainment.</p>
          </div>
        </div>

        {/* PERSONA */}
        <section className="textSection">
          <h2>Persona & empathy map</h2>
          <p>Current primary users are small, independent market vendors navigating crowded, fast-paced environments, where booth visibility and first impressions significantly impact sales performance.</p>
        </section>
        <Figure src="persona.png" alt="Persona and empathy map" />

        {/* DESIGN */}
        <section className="textSection">
          <span className="sectionLabel">DESIGN</span>
          <h2>Information Architecture</h2>
          <p>To structure Booth Buzz, I defined:</p>
          <ul className="plainList">
            <li>Product goals</li>
            <li>User needs</li>
            <li>Required tasks</li>
            <li>Core content</li>
            <li>Logical groupings</li>
          </ul>
          <p>I translated these into 20 content cards and organized them into the site map below.</p>
        </section>
        <Figure src="sitemap.png" alt="Booth Buzz site map" />

        <section className="textSection">
          <h2>Initial Ideas & New Direction</h2>
          <p>I dug deeper into the themes I uncovered from my market observations, particularly around messaging, confidence, and vendor engagement, to determine the direction of my product. After my ideation phase, I initially explored a broader, feature-heavy version of Booth Buzz that included expanded pages and additional functionality. However, as much as I wanted to build a more complex platform, this direction did not align with my users’ primary need for simplicity and quick, actionable support. Based on three criteria — 1) accessibility, 2) clarity, and 3) everyday usability in a fast-paced market environment — it became clear that a streamlined slogan generator with focused community features was the most effective approach. As a result, I refined my structure and shifted toward a more lightweight, task-oriented experience.</p>
          <p>In developing the first prototype, I intentionally applied principles of proximity, alignment, repetition, and contrast to create visual clarity and hierarchy. By grouping related elements, maintaining consistent alignment, reinforcing cohesive typography and color patterns, and using strong contrast to highlight key actions, I ensured the interface felt intuitive and easy to navigate.</p>
        </section>

        <span className="iterTag">SKETCHING</span>
        <Figure src="sketching.png" alt="Early sketches" />

        <span className="iterTag">PROTOTYPE</span>
        <Figure src="prototype.png" alt="First prototype screens" />

        {/* TESTING */}
        <section className="textSection">
          <span className="sectionLabel">PREVIOUS TESTS & SUGGESTIONS FOR IMPROVEMENT</span>
          <h2>Major improvements in my design</h2>
          <p>In response to feedback, I created multiple iterations and focused on the highest-impact changes to improve clarity, consistency, and flow:</p>
          <ul className="plainList">
            <li>Unified the sign-in experience by matching the card-based layout and button styling across the site.</li>
            <li>Improved form usability with clearer, more descriptive placeholder text that sets expectations and reduces input errors.</li>
            <li>Expanded slogan output from 4 to 10 to increase value while keeping the results scannable.</li>
            <li>Reduced friction in the forum flow by allowing immediate browsing, with login required only for posting.</li>
          </ul>
        </section>

        <section className="textSection">
          <span className="sectionLabel">USABILITY TESTING</span>
          <h2>My findings</h2>
          <p>To evaluate my first prototype, I conducted usability tests focused on navigation clarity, visual hierarchy, and user flow efficiency. The goal was to identify friction points and refine the experience before further iteration.</p>
        </section>

        <div className="reflections findings">
          <div className="reflection">
            <h3>Users do not know how to go back to other pages within the website</h3>
            <p><strong>Finding:</strong> Participants struggled to move between pages because navigation options were not always visible while scrolling.</p>
            <p><strong>Solution:</strong> Added a sticky top navigation bar so the menu remains visible at all times.</p>
            <p><strong>Impact:</strong> This allows users to recover from mistakes more easily, maintain a clear sense of location, and navigate confidently without feeling lost.</p>
          </div>
          <div className="reflection">
            <h3>Users can not see the navigation links clearly</h3>
            <p><strong>Finding:</strong> Participants overlooked navigation options due to low visual emphasis and weak hierarchy.</p>
            <p><strong>Solution:</strong> Increased visibility of primary navigation links by bolding them and enhancing contrast within the header.</p>
            <p><strong>Impact:</strong> This strengthens visual hierarchy, makes key actions easier to identify, and encourages exploration across pages.</p>
          </div>
          <div className="reflection">
            <h3>Users do not know where they are within the website</h3>
            <p><strong>Finding:</strong> Testers expressed confusion about their current location within the site structure.</p>
            <p><strong>Solution:</strong> Improved page hierarchy and added clear, descriptive page titles to immediately orient users upon arrival.</p>
            <p><strong>Impact:</strong> Each page now feels logically connected to the overall structure, reducing cognitive load and improving overall usability.</p>
          </div>
        </div>

        <Figure src="iterations.png" alt="Prototype iterations" />

        {/* FINAL SCREENS */}
        <section className="textSection">
          <span className="sectionLabel">THE FINAL SCREENS</span>
          <h2>The final screens</h2>
        </section>
        <Figure src="final-screens.png" alt="Slogan generator flow and discussion board flow" />

        {/* REFLECTION */}
        <section className="textSection">
          <h2>What I’d do differently next time...</h2>
        </section>

        <div className="reflections">
          <div className="reflection">
            <h3>Conduct deeper competitive research</h3>
            <p>While I reviewed similar tools during iteration, I would begin the project with a more structured competitive analysis to better understand positioning, feature gaps, and opportunities for differentiation from the start.</p>
          </div>
          <div className="reflection">
            <h3>Interview both vendors and shoppers</h3>
            <p>My need finding primarily focused on vendor observations. In a future iteration, I would conduct formal interviews with both vendors and shoppers to uncover deeper motivations, communication preferences, and real-world behaviors that could further shape the product strategy.</p>
          </div>
          <div className="reflection wide">
            <h3>Revisit the experience with a stronger UI and mobile-first strategy</h3>
            <p>After completing the project and continuing to grow in my understanding of UI systems and marketing strategy, I can now see areas I would refine from stronger brand positioning and visual hierarchy to a more intentional, mobile-first approach. Designing primarily for desktop shaped many early layout decisions, and if I were to revisit Booth Buzz, I would start with mobile constraints to prioritize clarity and simplicity from the beginning. That said, within the short project timeline, I’m proud of how I translated research into a cohesive, user-centered prototype.</p>
          </div>
        </div>

      </div>

      <style jsx>{`
        .page {
          min-height: 100vh;
          background: #fff;
          font-family: var(--font-sans, Arial, sans-serif);
          color: rgba(50,64,79,0.58);
        }
        .page p { color: rgba(50,64,79,0.58); }

        /* ===== PROFILE BUTTON ===== */
        .profileButton {
          position: fixed; top: 24px; left: 24px;
          width: 320px; height: 82px;
          background: rgba(248,248,248,0.9);
          backdrop-filter: blur(10px);
          border-radius: 999px;
          display: flex; align-items: center;
          padding: 10px 18px; overflow: hidden;
          text-decoration: none;
          box-shadow: 0 4px 18px rgba(0,0,0,0.04);
          cursor: pointer; z-index: 10;
        }
        .profileContent, .hoverContent {
          position: absolute; inset: 0;
          display: flex; align-items: center;
          padding: 10px 18px;
          transition: opacity 0.35s ease, transform 0.45s cubic-bezier(0.22,1,0.36,1);
        }
        .profileContent { opacity: 1; transform: translateY(0); }
        .hoverContent   { opacity: 0; transform: translateY(20px); }
        .profileButton:hover .profileContent { opacity: 0; transform: translateY(-20px); }
        .profileButton:hover .hoverContent   { opacity: 1; transform: translateY(0); }
        .profileImage { width: 58px; height: 58px; border-radius: 999px; object-fit: cover; }
        .profileText { margin-left: 18px; }
        .profileText h3 { font-size: 20px; font-weight: 600; color: #111; font-family: var(--font-mono); }
        .profileText p  { font-size: 16px; color: #999; margin-top: 2px; font-family: var(--font-mono); }
        .arrowCircle {
          width: 58px; height: 58px; border-radius: 999px;
          background: black; color: white;
          display: flex; align-items: center; justify-content: center;
          font-size: 36px;
        }
        .hoverText { margin-left: 18px; }
        .hoverText span { font-size: 20px; color: #111; font-family: var(--font-mono); }
        .hoverText p    { font-size: 16px; color: #999; margin-top: 2px; font-family: var(--font-mono); }

        /* ===== MOBILE NAV ===== */
        .mobileNav {
          display: none;
          position: fixed; top: 0; left: 0; right: 0;
          height: 64px;
          background: rgba(248,248,248,0.95);
          backdrop-filter: blur(10px);
          align-items: center;
          justify-content: space-between;
          padding: 0 16px;
          z-index: 100;
          box-shadow: 0 2px 12px rgba(0,0,0,0.06);
        }
        .mobileNavProfile {
          display: flex; align-items: center; gap: 10px;
          text-decoration: none; color: inherit;
        }
        .mobileNavImg { width: 36px; height: 36px; border-radius: 999px; object-fit: cover; }
        .mobileNavName { font-family: var(--font-mono); font-size: 13px; font-weight: 600; color: #111; text-transform: uppercase; letter-spacing: 1px; }
        .mobileNavLocation { font-family: var(--font-mono); font-size: 11px; color: #999; }
        .mobileMenuBtn {
          font-family: var(--font-mono); font-size: 12px; font-weight: 600;
          letter-spacing: 1.5px; text-transform: uppercase;
          background: none; border: none; cursor: pointer; color: #111;
          padding: 8px 12px;
        }
        .mobileMenuDropdown {
          position: fixed; top: 64px; left: 0; right: 0;
          background: rgba(248,248,248,0.98);
          backdrop-filter: blur(10px);
          display: flex; flex-direction: column;
          padding: 12px 0;
          box-shadow: 0 8px 24px rgba(0,0,0,0.08);
          z-index: 99;
        }
        .mobileMenuDropdown a, .mobileMenuDropdown :global(a) {
          display: block; padding: 14px 24px;
          font-family: var(--font-mono); font-size: 13px;
          font-weight: 600; letter-spacing: 1.5px;
          text-transform: uppercase; color: #111;
          text-decoration: none;
        }
        .mobileMenuDropdown a:hover, .mobileMenuDropdown :global(a:hover) { background: #f5f5f5; }

        /* ===== NAV ===== */
        .nav {
          position: fixed; top: 24px; left: 50%;
          transform: translateX(-50%); z-index: 10;
        }
        .pillNav {
          display: flex; align-items: center; gap: 48px;
          background: rgba(248,248,248,0.9);
          backdrop-filter: blur(10px);
          padding: 20px 38px; border-radius: 999px;
          box-shadow: 0 4px 18px rgba(0,0,0,0.04);
        }
        .pillNav a, .pillNav :global(a) {
          text-decoration: none; color: #111;
          font-size: 13px; font-weight: 400;
          font-family: var(--font-mono);
          letter-spacing: 1.5px; text-transform: uppercase;
          position: relative; transition: opacity 0.25s ease;
        }
        .pillNav a:hover, .pillNav :global(a:hover) { opacity: 0.6; }
        .pillNav a::after, .pillNav :global(a::after) {
          content: ""; position: absolute;
          left: 0; bottom: -6px; width: 0%; height: 2px;
          background: black; transition: width 0.3s ease;
        }
        .pillNav a:hover::after, .pillNav :global(a:hover::after) { width: 100%; }

        /* ===== HERO ===== */
        .hero { padding-top: 140px; padding-bottom: 60px; background: #fff; }
        .heroInner { max-width: 900px; margin: 0 auto; padding: 0 40px; }
        .heroLabel {
          font-family: var(--font-mono);
          font-size: 15px; font-weight: 400;
          text-transform: uppercase;
          margin-bottom: 20px;
        }
        .hero h1 {
          font-family: var(--font-garamond);
          font-size: 44px; font-weight: 500;
          line-height: 1.15; color: #111;
          margin-bottom: 24px;
        }
        .heroIntro { font-size: 16px; line-height: 1.75; margin-bottom: 40px; }
        .heroImg { width: 100%; height: auto; display: block; }

        /* ===== CONTAINER ===== */
        .container { max-width: 900px; margin: 0 auto; padding: 0 40px 80px; }

        /* ===== META ===== */
        .meta {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
          padding: 40px 0;
          border-top: 1px solid rgba(50,64,79,0.12);
          border-bottom: 1px solid rgba(50,64,79,0.12);
          margin-bottom: 60px;
        }
        .obsMeta { margin-bottom: 32px; }
        .metaItem { display: flex; flex-direction: column; gap: 6px; }
        .metaLabel, .metaValue {
          font-family: var(--font-mono);
          font-size: 15px; font-weight: 400;
          color: rgba(50,64,79,0.58); line-height: 1.5;
        }

        /* ===== TEXT SECTIONS ===== */
        .textSection { margin-bottom: 48px; }
        .sectionLabel {
          display: block;
          font-family: var(--font-mono);
          font-size: 15px; font-weight: 400;
          color: rgba(50,64,79,0.58);
          margin-bottom: 14px;
        }
        .textSection h2 {
          font-family: var(--font-garamond);
          font-size: 32px; font-weight: 600;
          color: #32404f; line-height: 1.2;
          margin-bottom: 16px;
        }
        .textSection p { font-size: 16px; line-height: 1.75; margin-bottom: 12px; }
        .textSection p:last-child { margin-bottom: 0; }
        .plainList { margin: 0 0 12px 20px; padding: 0; list-style: disc; font-size: 16px; line-height: 1.75; }
        .plainList li { color: rgba(50,64,79,0.58); }

        .iterTag {
          display: inline-block;
          font-family: var(--font-mono);
          font-size: 16px; font-weight: 400;
          color: rgba(50,64,79,0.58);
          margin-bottom: 20px;
        }

        /* ===== FEATURES ===== */
        .featureBlock {
          display: grid; grid-template-columns: repeat(2, 1fr);
          gap: 40px; margin-bottom: 40px;
        }
        .featureBlock h3 {
          font-family: var(--font-garamond);
          font-size: 21.2px; font-weight: 600;
          color: #32404f; line-height: 1.3; margin-bottom: 12px;
        }
        .featureBlock ul { margin: 0 0 12px 20px; padding: 0; list-style: disc; font-size: 16px; line-height: 1.75; }
        .featureBlock li { color: rgba(50,64,79,0.58); }
        .featureNote { font-size: 16px; line-height: 1.75; font-style: italic; }

        /* ===== FIGURES ===== */
        .figImg {
          width: 100%; height: auto; display: block;
          margin-bottom: 60px;
        }

        /* ===== REFLECTIONS / CARDS ===== */
        .reflections {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 40px;
          margin-bottom: 60px;
        }
        .reflection.wide { grid-column: 1 / -1; }
        .reflection h3 {
          font-family: var(--font-garamond);
          font-size: 21.2px; font-weight: 600;
          color: #32404f; line-height: 1.3;
          margin-bottom: 12px;
        }
        .reflection p { font-size: 16px; line-height: 1.75; margin-bottom: 10px; }
        .reflection strong { color: #32404f; font-weight: 600; }
        .findings { grid-template-columns: 1fr; }
        .obsList { margin-top: 40px; }

        /* ===== RESPONSIVE ===== */
        @media (max-width: 900px) {
          .profileButton { display: none; }
          .mobileNav { display: flex; }
          .nav { display: none; }
          .hero { padding-top: 80px; }
          .heroInner { padding: 0 20px; }
          .hero h1 { font-size: 32px; }
          .container { padding: 0 20px 60px; }
          .meta { grid-template-columns: repeat(2, 1fr); }
          .featureBlock, .reflections { grid-template-columns: 1fr; }
        }

        @media (max-width: 640px) {
          .hero h1 { font-size: 26px; }
          .meta { gap: 16px; }
          .textSection h2 { font-size: 24px; }
          .reflections { gap: 28px; }
        }
      `}</style>
    </main>
  );
}
