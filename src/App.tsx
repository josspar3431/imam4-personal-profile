import { useEffect, useState } from "react";
import { Code2, Moon, School, Share2, Sun } from "lucide-react";
import { ProfileHeader } from "./components/ProfileHeader";
import { SectionTitle } from "./components/SectionTitle";
import { InfoList, type InfoItem } from "./components/InfoList";
import { SocialButton } from "./components/SocialButton";
import "./styles.css";

const SKILLS: InfoItem[] = [
  {
    label: "Web Development",
    value: "HTML, CSS, React TypeScript",
    meta: "Frontend",
    level: 85,
    tags: ["Vite", "Component Props", "Responsive"],
  },
  {
    label: "Pemrograman",
    value: "C++",
    meta: "Core Logic",
    level: 78,
    tags: ["Struktur Data", "Algoritma"],
  },
  {
    label: "Teknis & Kreatif",
    value: "Hardware, Software, Desain Grafis",
    meta: "Support",
    level: 82,
    tags: ["Troubleshooting", "Visual Layout"],
  },
];

const EDUCATION: InfoItem[] = [
  {
    label: "2021 - 2024",
    value: "SMAN 1 Kota Tanjungpinang",
    meta: "SMA",
  },
  {
    label: "2018 - 2021",
    value: "SMPN 4 Kota Tanjungpinang",
    meta: "SMP",
  },
  {
    label: "2012 - 2018",
    value: "SDN 014 BB Kota Tanjungpinang",
    meta: "SD",
  },
];

const STATS = [
  { value: "3+", label: "Fokus Keahlian" },
  { value: "12 Th", label: "Riwayat Sekolah" },
  { value: "React", label: "Stack Utama" },
];

type TabKey = "all" | "skills" | "education";

export function App() {
  const [activeTab, setActiveTab] = useState<TabKey>("all");
  const [darkMode, setDarkMode] = useState<boolean>(true);

  useEffect(() => {
    document.documentElement.setAttribute(
      "data-theme",
      darkMode ? "dark" : "light"
    );
  }, [darkMode]);

  return (
    <div className="app-shell">
      <nav className="topnav" aria-label="Navigasi utama">
        <a href="#profil" className="brand">
          imam.dev
        </a>
        <div className="nav-right">
          <div className="nav-links">
            <a href="#profil">Profil</a>
            <a href="#konten">Ringkasan</a>
            <a href="#sosial">Kontak</a>
          </div>
          <button
            type="button"
            className="theme-toggle"
            onClick={() => setDarkMode((prev) => !prev)}
            aria-label="Ganti tema gelap atau terang"
          >
            {darkMode ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </div>
      </nav>

      <main className="page">
        <div id="profil">
          <ProfileHeader
            name="Mohamad Imam Merintria"
            role="Mahasiswa Teknik Informatika"
            status="Open to Collaborate"
            location="Kota Tanjungpinang"
            summary="Membangun antarmuka web modern berbasis React dan TypeScript sambil mengasah logika pemrograman serta dukungan teknis."
            highlights={["React 18 + TS", "C++ & Hardware", "Desain Grafis"]}
            stats={STATS}
          />
        </div>

        <section className="box" id="konten">
          <div className="toolbar">
            <SectionTitle
              title="Portofolio Singkat"
              subtitle="Filter bagian yang ingin dilihat"
              icon={<Code2 size={18} aria-hidden="true" />}
            />
            <div className="tabs" role="tablist" aria-label="Filter konten">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "all"}
                className={activeTab === "all" ? "tab is-active" : "tab"}
                onClick={() => setActiveTab("all")}
              >
                Semua
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "skills"}
                className={activeTab === "skills" ? "tab is-active" : "tab"}
                onClick={() => setActiveTab("skills")}
              >
                Skill
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "education"}
                className={activeTab === "education" ? "tab is-active" : "tab"}
                onClick={() => setActiveTab("education")}
              >
                Pendidikan
              </button>
            </div>
          </div>

          <div
            className={
              activeTab === "all" ? "bento-grid" : "bento-grid bento-grid--single"
            }
          >
            {(activeTab === "all" || activeTab === "skills") && (
              <div className="sub-block">
                <SectionTitle
                  title="Skill"
                  subtitle="Kemampuan utama & pendukung"
                  icon={<Code2 size={16} aria-hidden="true" />}
                />
                <InfoList items={SKILLS} variant="cards" />
              </div>
            )}

            {(activeTab === "all" || activeTab === "education") && (
              <div className="sub-block">
                <SectionTitle
                  title="Riwayat Sekolah"
                  subtitle="Jejak pendidikan formal"
                  icon={<School size={16} aria-hidden="true" />}
                />
                <InfoList items={EDUCATION} variant="timeline" />
              </div>
            )}
          </div>
        </section>

        <section className="box" id="sosial">
          <SectionTitle
            title="Media Sosial"
            subtitle="Terhubung langsung untuk diskusi & kolaborasi"
            icon={<Share2 size={16} aria-hidden="true" />}
          />
          <SocialButton
            label="Instagram"
            handle="@mohdimam18"
            url="https://www.instagram.com/mohdimam18?stkn=b2hkMmI4Y3V4MDAz&utm_source=qr"
          />
        </section>
      </main>

      <footer className="footer">
        <span>Mohamad Imam Merintria</span>
        <span>Praktikum Perencanaan Web · React + TypeScript</span>
      </footer>
    </div>
  );
}

export default App;