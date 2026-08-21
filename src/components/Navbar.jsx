function Navbar() {
  return (
    <nav className='bg-white shadow-sm fixed top-0 left-0 w-full'>
      <div className='max-w-6xl mx-auto px-4 flex justify-between items-center h-12'>
        <div className='space-x-6'>
          <a
            href='#'
            className='text-gray-700 hover:text-blue-600'>
            Home
          </a>
          <a
            href='#'
            className='text-gray-700 hover:text-blue-600'>
            Features
          </a>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
