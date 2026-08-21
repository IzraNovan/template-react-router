import { Link } from 'react-router';

export default function SimpleSidebar({ menu = [] }) {
  return (
    <aside className='sticky top-0 h-full w-44 bg-gray-100 dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 p-4 overflow-y-auto'>
      <nav className='space-y-1'>
        {menu.map((item) => (
          <Link
            key={item.id}
            className='block px-3 py-2 rounded-md text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors'>
            {item.name}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
