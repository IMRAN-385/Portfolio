type NavbarProps = {
  onThemeToggle: () => void;
  isLightTheme: boolean;
};

export default function Navbar({
  onThemeToggle,
  isLightTheme,
}: NavbarProps) {
  return (
    <nav className="navbar">
      <a className="logo" href="#home">
        YN
      </a>

      <div className="nav-links">
        <a href="#projects">Projects</a>
        <a href="#experience">Experience</a>
        <a href="#writing">Writing</a>

        <button
          type="button"
          onClick={onThemeToggle}
          aria-label="Change website theme"
        >
          {isLightTheme ? "☾" : "☀"}
        </button>
      </div>
    </nav>
  );
}