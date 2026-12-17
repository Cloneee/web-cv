export default function Footer() {
  return (
    <footer
      id="contact"
      className="flex flex-col gap-4 border-t border-gray-100 px-6 py-10 text-xs text-gray-500 dark:border-white/10 dark:text-neutral-400 sm:flex-row sm:items-center sm:justify-between sm:px-10 md:px-16"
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
        </p>
        <p className="mt-4">© 2026 Nguyen Thanh Huy. Aesthetic inspiration from Steve Jobs.</p>
      </div>
    </footer>
  );
}
