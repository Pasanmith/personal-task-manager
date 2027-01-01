import { Link, Outlet } from 'react-router-dom';

export default function Layout() {
  return (
    <>
      <header>
        <nav aria-label="Main navigation">
          <Link to="/">Home</Link> | <Link to="/tasks">Tasks</Link>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </>
  );
}