import React, { useState, useEffect, useRef, useCallback } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  RiMenu3Fill,
  RiContactsBook2Fill,
  RiFolderInfoFill,
} from "react-icons/ri";
import { GiCrossMark } from "react-icons/gi";
import { FaHome, FaDownload, FaGithub, FaLinkedin } from "react-icons/fa";
import { MdWork } from "react-icons/md";
import "../../../pages/shared/Shared.css";
import { PrimaryBtn } from "../../../components";
import { RESUME_LINK, SITE_PROFILE } from "../../../Utils/SiteContent";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);
  const { pathname } = useLocation();
  const year = new Date().getFullYear();

  const closeDrawer = useCallback(() => {
    if (dialogRef.current?.open) {
      dialogRef.current.close();
    }
    setIsOpen(false);
  }, []);

  useEffect(() => {
    if (!isOpen) return undefined;

    const dialog = dialogRef.current;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    closeButtonRef.current?.focus();
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
      if (dialog.open) dialog.close();
    };
  }, [isOpen]);

  useEffect(() => {
    closeDrawer();
  }, [pathname, closeDrawer]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const handleChange = (event) => {
      if (event.matches) closeDrawer();
    };
    desktop.addEventListener("change", handleChange);
    return () => desktop.removeEventListener("change", handleChange);
  }, [closeDrawer]);

  const navLinks = [
    { title: "Home", link: "/", icon: <FaHome /> },
    { title: "About", link: "/about", icon: <RiFolderInfoFill /> },
    { title: "Projects", link: "/project", icon: <MdWork /> },
    { title: "Resume", link: "/resume", icon: <RiFolderInfoFill /> },
    { title: "Contact", link: "/contact", icon: <RiContactsBook2Fill /> },
  ];
  const linkClassName = ({ isActive }) =>
    ["site-nav__link", isActive && "site-nav__link--active"]
      .filter(Boolean)
      .join(" ");
  const quickLinks = [
    {
      label: "GitHub",
      href: SITE_PROFILE.githubUrl,
      icon: <FaGithub />,
    },
    {
      label: "LinkedIn",
      href: SITE_PROFILE.linkedinUrl,
      icon: <FaLinkedin />,
    },
  ];

  // Show Navbar on Scroll UP
  const [show, setShow] = useState(false);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const controlNavbar = () => {
      const currentScrollY = window.scrollY;

      setShow(currentScrollY > lastScrollY && currentScrollY > 80);
      lastScrollY = currentScrollY;
    };

    controlNavbar();

    window.addEventListener("scroll", controlNavbar, { passive: true });

    return () => {
      window.removeEventListener("scroll", controlNavbar);
    };
  }, []);

  return (
    <header
      className={`visible ${show && !isOpen ? "nav-hidden" : ""}`}
      onFocusCapture={() => setShow(false)}
    >
      <div className="parent site-nav">
        <Link to="/" className="site-brand" aria-label="Go to the homepage">
          <span className="site-brand__mark">ZB</span>
          <span className="site-brand__text">
            <strong>{SITE_PROFILE.name}</strong>
            <span>{SITE_PROFILE.title}</span>
          </span>
        </Link>

        <div className="site-nav__desktop">
          <nav aria-label="Primary">
            <ul className="site-nav__links">
              {navLinks.map((navItem) => (
                <li key={navItem.title}>
                  <NavLink to={navItem.link} className={linkClassName}>
                    {navItem.title}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="site-nav__actions">
            <span className="site-nav__status">Open to frontend roles</span>
            <PrimaryBtn
              as="a"
              href={RESUME_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="site-nav__resume"
              aria-label="Open resume in a new tab"
            >
              <span>View resume</span>
              <span>
                <FaDownload />
              </span>
            </PrimaryBtn>
          </div>
        </div>

        <div className="site-nav__mobile-actions">
          <div
            className="site-nav__quick-links"
            aria-label="Quick profile links"
          >
            {quickLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.label}
                className="site-nav__quick-link"
              >
                {link.icon}
              </a>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className="site-nav__menu"
            aria-label="Open navigation menu"
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            aria-haspopup="dialog"
          >
            <RiMenu3Fill />
          </button>
        </div>
        <div className="block lg:hidden">
          <dialog
            ref={dialogRef}
            id="mobile-navigation"
            aria-label="Navigation menu"
            onCancel={() => setIsOpen(false)}
            onClose={() => setIsOpen(false)}
            onKeyDown={(event) => {
              if (event.key !== "Tab") return;
              const controls = [
                ...event.currentTarget.querySelectorAll(
                  'a[href], button:not([disabled]), [tabindex="0"]',
                ),
              ].filter((element) => element.getClientRects().length > 0);
              const first = controls[0];
              const last = controls[controls.length - 1];
              if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last?.focus();
              } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first?.focus();
              }
            }}
            onClick={(event) => {
              if (event.target !== event.currentTarget) return;
              const bounds = event.currentTarget.getBoundingClientRect();
              if (
                event.clientX < bounds.left ||
                event.clientX > bounds.right ||
                event.clientY < bounds.top ||
                event.clientY > bounds.bottom
              )
                closeDrawer();
            }}
            className="site-drawer"
          >
            <div className="site-drawer__inner">
              <div className="site-drawer__header">
                <div>
                  <p className="site-drawer__eyebrow">{SITE_PROFILE.title}</p>
                  <h2 className="site-drawer__name">{SITE_PROFILE.name}</h2>
                </div>
                <button
                  ref={closeButtonRef}
                  type="button"
                  className="site-drawer__close"
                  onClick={closeDrawer}
                  aria-label="Close navigation menu"
                >
                  <GiCrossMark />
                </button>
              </div>

              <nav aria-label="Mobile">
                <ul className="site-drawer__links">
                  {navLinks.map((navItem) => (
                    <li key={navItem.title} className="site-drawer__item">
                      <NavLink
                        to={navItem.link}
                        className={linkClassName}
                        onClick={closeDrawer}
                      >
                        <span className="site-drawer__icon">
                          {navItem.icon}
                        </span>
                        <span>{navItem.title}</span>
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="site-drawer__footer">
                <p className="site-nav__status site-nav__status--mobile">
                  Open to frontend roles
                </p>
                <PrimaryBtn
                  as="a"
                  href={RESUME_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full"
                  aria-label="Open resume in a new tab"
                >
                  <span>View resume</span>
                  <span>
                    <FaDownload />
                  </span>
                </PrimaryBtn>
                <p className="site-drawer__copyright">
                  &copy; {year} {SITE_PROFILE.name}
                </p>
              </div>
            </div>
          </dialog>
        </div>
      </div>
    </header>
  );
}
