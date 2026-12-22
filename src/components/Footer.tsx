import { CV } from "../data/cv";

const linkClass = "underline underline-offset-4 hover:text-black dark:hover:text-white";

export default function Footer() {
  return (
    <footer
      id="contact"
      className="flex justify-center border-t border-gray-100 px-6 py-14 text-center text-xs text-gray-500 dark:border-white/10 dark:text-neutral-400 sm:px-10 md:px-16"
    >
      <div>
        <p className="font-serif text-2xl font-black text-black dark:text-white">
          Hiring? Let's talk.
        </p>
        <p className="mt-2 text-sm">
          <a href={`mailto:${CV.email}`} className={linkClass}>
            {CV.email}
          </a>
          {" · "}
          <a href={CV.linkedin} className={linkClass} rel="me noopener" target="_blank">
            LinkedIn
          </a>
          {" · "}
          <a href="/cv/" className={linkClass}>
            Printable CV
          </a>
        </p>
        <p className="mt-4">© 2026 Nguyen Thanh Huy</p>
      </div>
    </footer>
  );
}
