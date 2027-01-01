import { Link, Outlet } from 'react-router-dom';

export default function Layout() {
  return (
    <>
      <header>
        <nav aria-label="Main navigation">
          <Link to="/">Home</Link> | <Link to="/tasks">Tasks</Link> |{' '}
          <Link to="/tasks/new">Add Task</Link>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </>
  );
}