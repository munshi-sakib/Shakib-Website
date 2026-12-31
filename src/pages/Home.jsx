import React, { useState, useEffect, useRef } from 'react';
import { CONTACT_EMAIL } from '../assets/data';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import StatsMarquee from '../components/StatsMarquee';
import About from '../components/About';
import Projects from '../components/Projects';
import Services from '../components/Services';
import Certifications from '../components/Certifications';
import Contact from '../components/Contact';
import Modals from '../components/Modals';
import CustomCursor from '../components/CustomCursor';
import ScrollToTop from '../components/ScrollToTop';

export default function Home() {
  const [activeNav, setActiveNav] = useState('Home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [activeProject, setActiveProject] = useState(null);
  const [cursorState, setCursorState] = useState({ visible: false, x: 0, y: 0 });
  const [mouseMode, setMouseMode] = useState('default'); // 'default' | 'pointer' | 'project'
  const [mouseActive, setMouseActive] = useState(false);
  const [mouseDown, setMouseDown] = useState(false);
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const targetPos = useRef({ x: -100, y: -100 });
  const ringPos = useRef({ x: -100, y: -100 });
  const [modal, setModal] = useState(null); // 'hire' | 'resume' | 'allworks' | null
  const [toast, setToast] = useState('');
  const [hireForm, setHireForm] = useState({
    name: '',
    email: '',
    service: 'Power BI / Tableau Dashboard',
  });
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    message: '',
  });

  useEffect(() => {
    const isFinePointer = window.matchMedia && window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;

    let rafId;
    const onMove = (e) => {
      targetPos.current.x = e.clientX;
      targetPos.current.y = e.clientY;
      setMouseActive(true);
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
      }
      const el = e.target;
      if (el && el.closest && el.closest('a, button, input, textarea, select')) {
        if (el.closest('[data-project-card="true"]')) {
          setMouseMode('project');
        } else {
          setMouseMode('pointer');
        }
      } else {
        setMouseMode('default');
      }
    };
    const onLeave = () => setMouseActive(false);
    const onDown = () => setMouseDown(true);
    const onUp = () => setMouseDown(false);

    const animate = () => {
      ringPos.current.x += (targetPos.current.x - ringPos.current.x) * 0.14;
      ringPos.current.y += (targetPos.current.y - ringPos.current.y) * 0.14;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', onMove);
    document.addEventListener('mouseleave', onLeave);
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY || document.documentElement.scrollTop || 0;
      setScrolled(y > 36);
      setShowScrollTop(y > 400);
      const ids = ['about', 'projects', 'services', 'certifications', 'contact'];
      const pos = window.scrollY + 180;
      let current = 'Home';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= pos) {
          current = id.charAt(0).toUpperCase() + id.slice(1);
        }
      }
      setActiveNav(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3800);
  };

  const scrollToSection = (label) => {
    setActiveNav(label);
    setMobileMenuOpen(false);
    if (label === 'Home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const id = label.toLowerCase();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const copyEmail = () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(CONTACT_EMAIL).catch(() => {});
    } else {
      const ta = document.createElement('textarea');
      ta.value = CONTACT_EMAIL;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch (_) {}
      document.body.removeChild(ta);
    }
    showToast(`Email copied: ${CONTACT_EMAIL}`);
  };

  const openMailto = (subject, body) => {
    const url = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    const a = document.createElement('a');
    a.href = url;
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const handleHireSubmit = (e) => {
    e.preventDefault();
    const name = hireForm.name.trim() || 'Client';
    const email = hireForm.email.trim();
    const service = hireForm.service;
    openMailto(
      `Hiring Inquiry: ${service} — from ${name}`,
      `Name: ${name}\nEmail: ${email}\nService: ${service}\n\nHi Shakib, I'd like to discuss a project.`
    );
    setModal(null);
    setHireForm({ name: '', email: '', service: 'Power BI / Tableau Dashboard' });
    showToast(`Opening email app to send your inquiry to ${CONTACT_EMAIL}`);
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    const name = contactForm.name.trim() || 'Client';
    const email = contactForm.email.trim();
    const message = contactForm.message.trim();
    openMailto(
      `Portfolio Message from ${name}`,
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );
    setContactForm({ name: '', email: '', message: '' });
    showToast(`Opening email app to send your message to ${CONTACT_EMAIL}`);
  };

  const handleCardMouseMove = (e) => {
    setCursorState({ visible: true, x: e.clientX, y: e.clientY });
  };
  const handleCardMouseEnter = (e) => {
    setCursorState({ visible: true, x: e.clientX, y: e.clientY });
  };
  const handleCardMouseLeave = () => {
    setCursorState((prev) => ({ ...prev, visible: false }));
  };

  // Smooth 3D perspective tilt on hover (safe, GPU-accelerated, resets cleanly)
  const handleTiltMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    e.currentTarget.style.transform = `perspective(950px) rotateX(${(-y * 8).toFixed(2)}deg) rotateY(${(x * 8).toFixed(2)}deg) translateY(-4px)`;
  };
  const handleTiltLeave = (e) => {
    e.currentTarget.style.transform = '';
  };

  useEffect(() => {
    const targets = document.querySelectorAll('section[id]:not(#hero) h2, footer h2, section[id]:not(#hero) article');
    if (!('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('reveal-in'));
      return;
    }
    targets.forEach((el) => el.classList.add('reveal-target'));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-in');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -20px 0px' }
    );
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);


  return (
    <div className="min-h-screen w-full bg-[#0B0908] text-white font-sans antialiased overflow-x-hidden selection:bg-[#E05A1E] selection:text-white">
      <Navbar
        scrolled={scrolled}
        activeNav={activeNav}
        setActiveNav={setActiveNav}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        scrollToSection={scrollToSection}
        setModal={setModal}
      />
      <Hero setModal={setModal} />
      <StatsMarquee />
      <About
        setModal={setModal}
        scrollToSection={scrollToSection}
        handleTiltMove={handleTiltMove}
        handleTiltLeave={handleTiltLeave}
      />
      <Projects
        handleCardMouseMove={handleCardMouseMove}
        handleCardMouseEnter={handleCardMouseEnter}
        handleCardMouseLeave={handleCardMouseLeave}
        handleTiltMove={handleTiltMove}
        handleTiltLeave={handleTiltLeave}
      />
      <Services
        setModal={setModal}
        handleTiltMove={handleTiltMove}
        handleTiltLeave={handleTiltLeave}
      />
      <Certifications
        setModal={setModal}
        handleTiltMove={handleTiltMove}
        handleTiltLeave={handleTiltLeave}
      />
      <Contact
        contactForm={contactForm}
        setContactForm={setContactForm}
        handleContactSubmit={handleContactSubmit}
        copyEmail={copyEmail}
        setModal={setModal}
        scrollToSection={scrollToSection}
      />
      <Modals
        activeProject={activeProject}
        setActiveProject={setActiveProject}
        modal={modal}
        setModal={setModal}
        hireForm={hireForm}
        setHireForm={setHireForm}
        handleHireSubmit={handleHireSubmit}
        showToast={showToast}
      />
      <CustomCursor
        ringRef={ringRef}
        mouseActive={mouseActive}
        mouseMode={mouseMode}
        mouseDown={mouseDown}
      />
      <ScrollToTop showScrollTop={showScrollTop} />

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-[80] max-w-sm rounded-xl bg-[#1e130d] border border-[#E05A1E]/50 px-4 py-3 text-xs text-white shadow-2xl">
          {toast}
        </div>
      )}
    </div>
  );
}
