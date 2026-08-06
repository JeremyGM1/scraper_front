import "./topBar.css";

export default function TopBar({ title = "Dashboard" }) {
  return (
    <header className="top-bar">
      <h1 className="topbar-title">{title}</h1>
    </header>
  );
}