export default function Footer() {
  return (
    <footer
      id="contact"
      className="flex justify-center border-t border-gray-100 px-6 py-14 text-center text-xs text-gray-500 dark:border-white/10 dark:text-neutral-400 sm:px-10 md:px-16"
    >
      <div>
        <p className="font-serif text-2xl font-black text-black dark:text-white">
          Hiring for a senior or lead role?
        </p>
        <p className="mt-2 text-sm">
          <a
            href="mailto:contact@nguyenthanhhuy.io.vn"
            className="underline underline-offset-4 hover:text-black dark:hover:text-white"
          >
            contact@nguyenthanhhuy.io.vn
          </a>
          {" · "}
          <a
            href="/cv/"
            className="underline underline-offset-4 hover:text-black dark:hover:text-white"
          >
            Printable CV
          </a>
        </p>
        <p className="mt-4">© 2026 Nguyen Thanh Huy. Aesthetic inspiration from Steve Jobs.</p>
      </div>
    </footer>
  );
}
