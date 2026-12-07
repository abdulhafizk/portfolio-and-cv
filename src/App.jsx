import { useEffect, useState, useCallback } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Achievements from "./components/Achievements";
import Projects from "./components/Projects";
import ProjectDetailPage from "./components/ProjectDetailPage";
import DesignGallerySection from "./components/DesignGallerySection";
import Contact from "./components/Contact";
import Books from "./components/Books";
import BookDetailPage from "./components/BookDetailPage";
import BackToTop from "./components/BackToTop";
import IntroSplash from "./components/IntroSplash";
import { PROFILE_DATA, PROJECTS_DATA, BOOKS_DATA } from "./data/portfolioData";

const THEME_STORAGE_KEY = "portfolio-theme-preference";
const SECTION_IDS = [
  "about",
  "skills",
  "achievements",
  "projects",
  "design-gallery",
  "books",
  "contact",
];

function findEntityFromHash(hash, prefix, list) {
  if (!hash.startsWith(prefix) || !Array.isArray(list)) return null;
  const id = hash.replace(prefix, "");
  return list.find((item) => String(item.id) === id) ?? null;
}

export default function App() {
  const [showIntro, setShowIntro] = useState(true);

  const [isDark, setIsDark] = useState(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === "dark") return true;
      if (saved === "light") return false;
      return window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? false;
    } catch {
      return false;
    }
  });

  const [activeSection, setActiveSection] = useState("about");
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedBook, setSelectedBook] = useState(null);
  const [toastMessage, setToastMessage] = useState("");

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, isDark ? "dark" : "light");
    } catch {
      // Abaikan jika penyimpanan browser tidak tersedia
    }
  }, [isDark]);

  // Sinkronkan hash URL saat membuka/menutup halaman studi kasus proyek
  const handleSelectProject = useCallback((project) => {
    if (!project) return;
    setSelectedBook(null);
    setSelectedProject(project);
    if (project.id) {
      window.location.hash = `project-${project.id}`;
    }
  }, []);

  const handleBackFromProject = useCallback(() => {
    setSelectedProject(null);
    if (window.location.hash.startsWith("#project-")) {
      window.history.replaceState(null, "", "#projects");
    }
    requestAnimationFrame(() => {
      setTimeout(() => {
        document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
      }, 40);
    });
  }, []);

  // Sinkronkan hash URL saat membuka/menutup halaman pratinjau buku
  const handleSelectBook = useCallback((book) => {
    if (!book) return;
    setSelectedProject(null);
    setSelectedBook(book);
    if (book.id) {
      window.location.hash = `book-${book.id}`;
    }
  }, []);

  const handleBackFromBook = useCallback(() => {
    setSelectedBook(null);
    if (window.location.hash.startsWith("#book-")) {
      window.history.replaceState(null, "", "#books");
    }
    requestAnimationFrame(() => {
      setTimeout(() => {
        document.getElementById("books")?.scrollIntoView({ behavior: "smooth" });
      }, 40);
    });
  }, []);

  const handleNavigateSection = useCallback(
    (sectionId) => {
      const scrollToTarget = () => {
        if (sectionId === "hero") {
          window.scrollTo({ top: 0, behavior: "smooth" });
          return;
        }
        const target = document.getElementById(sectionId);
        if (target) {
          target.scrollIntoView({ behavior: "smooth" });
        }
      };

      if (selectedProject || selectedBook) {
        setSelectedProject(null);
        setSelectedBook(null);
        if (
          window.location.hash.startsWith("#project-") ||
          window.location.hash.startsWith("#book-")
        ) {
          window.history.replaceState(null, "", `#${sectionId}`);
        }
        requestAnimationFrame(() => {
          setTimeout(scrollToTarget, 60);
        });
        return;
      }

      scrollToTarget();
    },
    [selectedProject, selectedBook]
  );

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash;
      if (hash.startsWith("#project-")) {
        setSelectedBook(null);
        setSelectedProject(findEntityFromHash(hash, "#project-", PROJECTS_DATA));
      } else if (hash.startsWith("#book-")) {
        setSelectedProject(null);
        setSelectedBook(findEntityFromHash(hash, "#book-", BOOKS_DATA));
      } else {
        setSelectedProject(null);
        setSelectedBook(null);
      }
    };

    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    window.addEventListener("popstate", syncFromHash);
    return () => {
      window.removeEventListener("hashchange", syncFromHash);
      window.removeEventListener("popstate", syncFromHash);
    };
  }, []);

  useEffect(() => {
    if (selectedProject || selectedBook) return;

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 140;

      // Jika sudah mentok sampai bagian paling bawah halaman, aktifkan section terakhir yang ada
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24;

      if (nearBottom) {
        for (let i = SECTION_IDS.length - 1; i >= 0; i -= 1) {
          const el = document.getElementById(SECTION_IDS[i]);
          if (el) {
            setActiveSection(SECTION_IDS[i]);
            return;
          }
        }
      }

      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.offsetTop;
        const height = el.offsetHeight;
        if (scrollPosition >= top && scrollPosition < top + height) {
          setActiveSection(id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [selectedProject, selectedBook]);

  const showToast = useCallback((message) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(""), 2800);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const currentProjectIndex = selectedProject
    ? PROJECTS_DATA.findIndex((p) => p.id === selectedProject.id)
    : -1;
  const prevProject =
    currentProjectIndex > 0 ? PROJECTS_DATA[currentProjectIndex - 1] : null;
  const nextProject =
    currentProjectIndex >= 0 && currentProjectIndex < PROJECTS_DATA.length - 1
      ? PROJECTS_DATA[currentProjectIndex + 1]
      : null;

  const booksList = Array.isArray(BOOKS_DATA) ? BOOKS_DATA : [];
  const currentBookIndex = selectedBook
    ? booksList.findIndex((b) => b.id === selectedBook.id)
    : -1;
  const prevBook = currentBookIndex > 0 ? booksList[currentBookIndex - 1] : null;
  const nextBook =
    currentBookIndex >= 0 && currentBookIndex < booksList.length - 1
      ? booksList[currentBookIndex + 1]
      : null;

  const navActiveSection = selectedProject
    ? "projects"
    : selectedBook
      ? "books"
      : activeSection;

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] transition-colors duration-300">
      {showIntro && (
        <IntroSplash isDark={isDark} onFinish={() => setShowIntro(false)} />
      )}

      <Navbar
        activeSection={navActiveSection}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onNavigateSection={handleNavigateSection}
      />

      <main>
        {selectedProject ? (
          <ProjectDetailPage
            project={selectedProject}
            onBack={handleBackFromProject}
            onSelectProject={handleSelectProject}
            prevProject={prevProject}
            nextProject={nextProject}
          />
        ) : selectedBook ? (
          <BookDetailPage
            book={selectedBook}
            onBack={handleBackFromBook}
            onSelectBook={handleSelectBook}
            prevBook={prevBook}
            nextBook={nextBook}
          />
        ) : (
          <>
            <Hero onShowToast={showToast} introDone={!showIntro} />
            <About />
            <Skills />
            <Achievements />
            <Projects onSelectProject={handleSelectProject} />
            <Books onSelectBook={handleSelectBook} />
            <DesignGallerySection />
            <Contact onShowToast={showToast} />
          </>
        )}
      </main>

      <footer className="border-t border-[var(--border-hairline)] py-8 text-center text-xs text-[var(--text-secondary)]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 sm:flex-row sm:px-8">
          <p>
            © {new Date().getFullYear()} {PROFILE_DATA.name}. Dibuat dengan React
            & Tailwind CSS.
          </p>
          <p>{PROFILE_DATA.location}</p>
        </div>
      </footer>

      <BackToTop />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="modal-animate-in fixed bottom-5 right-5 z-50 rounded-2xl border border-[var(--border-hairline)] bg-stone-900 px-4 py-3 text-xs font-semibold text-white shadow-lg dark:bg-stone-100 dark:text-stone-950"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}