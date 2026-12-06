export function Footer() {
  return (
    <footer className="mt-auto border-t border-outline bg-surface py-6">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-2 px-4 text-sm text-on-surface-variant">
        <p>
          &copy; {new Date().getFullYear()}{" "}
          <span className="font-display text-primary">Cook.io</span>. Built by
          Billal Ben.
        </p>
        <a
          href="https://www.edamam.com"
          target="_blank"
          rel="noopener noreferrer"
          className="transition-colors hover:text-primary"
        >
          Powered by Edamam
        </a>
      </div>
    </footer>
  );
}
