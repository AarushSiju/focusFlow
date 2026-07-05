export default function TopBar({ title, onMenuClick }) {
  return (
    <header className="topbar">
      <button className="topbar__menu" onClick={onMenuClick} aria-label="Open menu">
        <span />
        <span />
        <span />
      </button>
      <h1 className="topbar__title">{title}</h1>
    </header>
  );
}
