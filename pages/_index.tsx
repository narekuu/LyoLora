import React, { useState } from "react";
import { Headphones, Search, Compass, Library, Heart, Play, Pause, SkipBack, SkipForward, Shuffle, Repeat2, Volume2, MoreHorizontal, Plus, ArrowUpRight, Music2, Disc3, Download, ListMusic } from "lucide-react";
import { Button } from "../components/Button";
import { ThemeModeSwitch } from "../components/ThemeModeSwitch";
import styles from "./_index.module.css";

type Section = "Home" | "Search" | "Explore" | "Library";

export default function HomePage() {
  const [section, setSection] = useState<Section>("Home");
  const [query, setQuery] = useState("");
  const [liked, setLiked] = useState(false);
  const [playing, setPlaying] = useState(false);

  const nav = [
    { name: "Home" as Section, icon: Headphones },
    { name: "Search" as Section, icon: Search },
    { name: "Explore" as Section, icon: Compass },
    { name: "Library" as Section, icon: Library },
  ];

  return (
    <main className={styles.appShell}>
      <aside className={styles.sidebar}>
        <a className={styles.brand} href="/" aria-label="LyoLora home">
          <span className={styles.brandMark}><Disc3 size={22} /></span>
          <span>lyolora<span className={styles.brandDot}>.</span></span>
        </a>
        <div className={styles.sideLabel}>MENU</div>
        <nav className={styles.sideNav} aria-label="Main navigation">
          {nav.map(({ name, icon: Icon }) => (
            <button key={name} className={`${styles.navItem} ${section === name ? styles.navActive : ""}`} onClick={() => setSection(name)}>
              <Icon size={18} strokeWidth={1.8} /><span>{name}</span>
            </button>
          ))}
        </nav>
        <div className={styles.sideDivider} />
        <div className={styles.sideLabel}>YOUR COLLECTION</div>
        <button className={styles.navItem} onClick={() => setSection("Library")}><Heart size={18} /><span>Liked songs</span></button>
        <button className={styles.navItem} onClick={() => setSection("Library")}><Download size={18} /><span>Downloads</span></button>
        <button className={styles.navItem} onClick={() => setSection("Library")}><ListMusic size={18} /><span>Your playlists</span></button>
        <div className={styles.sidebarBottom}>
          <div className={styles.noteIcon}><Music2 size={17} /></div>
          <p>Your sound, your space.</p>
          <span>Discover independent music.</span>
        </div>
      </aside>

      <section className={styles.mainArea}>
        <header className={styles.topbar}>
          <div className={styles.mobileBrand}><span className={styles.brandMark}><Disc3 size={20} /></span>lyolora<span className={styles.brandDot}>.</span></div>
          <div className={styles.searchWrap}>
            <Search size={17} />
            <input value={query} onChange={(e) => { setQuery(e.target.value); if (e.target.value) setSection("Search"); }} placeholder="Search songs, artists, albums..." aria-label="Search music" />
            <kbd>⌘ K</kbd>
          </div>
          <div className={styles.topActions}><span className={styles.statusPill}><i /> Preview</span><ThemeModeSwitch /></div>
        </header>

        <div className={styles.content}>
          <div className={styles.greetingRow}>
            <div><p className={styles.eyebrow}>A LITTLE MORE YOU, IN EVERY NOTE</p><h1>{section === "Home" ? <>Find your <em>frequency.</em></> : section === "Search" ? <>Search the <em>sound.</em></> : section === "Explore" ? <>Explore the <em>feeling.</em></> : <>Your music, <em>your way.</em></>}</h1><p className={styles.subheading}>A quieter place to find the music that feels like yours.</p></div>
            <div className={styles.dateStamp}>LYOLORA / 001</div>
          </div>

          {section === "Search" && query.trim() ? (
            <section className={styles.emptySearch}><div className={styles.emptyIcon}><Search size={24} /></div><h2>No catalog connected yet</h2><p>We’ll search songs and artists here once a licensed music catalog is connected.</p><span>Search: “{query}”</span></section>
          ) : section === "Library" ? (
            <section className={styles.emptySearch}><div className={styles.emptyIcon}><Library size={24} /></div><h2>Your library starts here</h2><p>Liked tracks, playlists, and permitted offline downloads will appear here when music is available.</p><Button onClick={() => setSection("Explore")}><Compass size={16} /> Explore LyoLora</Button></section>
          ) : (
            <>
              <section className={styles.featureCard}>
                <div className={styles.featureGlow} />
                <div className={styles.featureCopy}><span className={styles.featureTag}>THE LYOLORA LISTENING ROOM</span><h2>Music should<br />feel like <em>something.</em></h2><p>Discover original sounds and independent voices, all in one considered space.</p><Button className={styles.featureButton} onClick={() => setSection("Explore")}><Compass size={16} /> Explore the space <ArrowUpRight size={15} /></Button></div>
                <div className={styles.recordArt} aria-hidden="true"><div className={styles.recordOuter}><div className={styles.recordInner}><div className={styles.recordLabel}><span>LYO</span><small>SIDE A · 001</small></div></div></div><div className={styles.recordCaption}>SOUND IN ITS OWN SHAPE</div></div>
                <span className={styles.featureIndex}>01 — 04</span>
              </section>

              <div className={styles.sectionHeading}><div><p className={styles.eyebrow}>MAKE YOURSELF AT HOME</p><h2>{section === "Explore" ? "Explore LyoLora" : "Made for your mood"}</h2></div><span className={styles.comingLabel}>CATALOG NOT CONNECTED</span></div>
              <div className={styles.moodGrid}>
                <article className={`${styles.moodCard} ${styles.moodOne}`}><span className={styles.moodNumber}>01</span><div className={styles.moodShape}><div /></div><div><h3>Slow mornings</h3><p>Soft sounds, open windows.</p></div><ArrowUpRight size={18} className={styles.moodArrow} /></article>
                <article className={`${styles.moodCard} ${styles.moodTwo}`}><span className={styles.moodNumber}>02</span><div className={styles.moodShape}><div /></div><div><h3>After hours</h3><p>For the hours that are yours.</p></div><ArrowUpRight size={18} className={styles.moodArrow} /></article>
                <article className={`${styles.moodCard} ${styles.moodThree}`}><span className={styles.moodNumber}>03</span><div className={styles.moodShape}><div /></div><div><h3>In your orbit</h3><p>Find a rhythm and stay awhile.</p></div><ArrowUpRight size={18} className={styles.moodArrow} /></article>
              </div>

              <section className={styles.catalogNotice}><div className={styles.catalogIcon}><Disc3 size={19} /></div><div><strong>The music comes next.</strong><p>LyoLora’s listening catalog is not connected yet. No tracks or artists are being presented as real until their music rights and source are verified.</p></div><span className={styles.noticeMark}>LYO / NOTE</span></section>
            </>
          )}
        </div>
      </section>

      <footer className={styles.playerBar}>
        <div className={styles.nowPlaying}><div className={styles.miniArt}><Disc3 size={23} /></div><div><strong>Nothing playing</strong><span>Choose music to begin</span></div><Button variant="ghost" size="icon-sm" aria-label="Like current track" disabled><Heart size={16} /></Button></div>
        <div className={styles.playerControls}><div className={styles.controlButtons}><Button variant="ghost" size="icon-sm" aria-label="Shuffle" disabled><Shuffle size={16} /></Button><Button variant="ghost" size="icon-sm" aria-label="Previous track" disabled><SkipBack size={18} /></Button><Button className={styles.playButton} size="icon-lg" aria-label="Play" disabled><Play size={17} fill="currentColor" /></Button><Button variant="ghost" size="icon-sm" aria-label="Next track" disabled><SkipForward size={18} /></Button><Button variant="ghost" size="icon-sm" aria-label="Repeat" disabled><Repeat2 size={16} /></Button></div><div className={styles.progressRow}><span>0:00</span><div className={styles.progressTrack}><i /></div><span>0:00</span></div></div>
        <div className={styles.playerRight}><Volume2 size={17} /><div className={styles.volumeTrack}><i /></div><Button variant="ghost" size="icon-sm" aria-label="Queue" disabled><MoreHorizontal size={18} /></Button></div>
      </footer>
    </main>
  );
}
