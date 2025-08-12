function Footer() {
  return (
    <footer className="bg-green-500 text-block py-6 ">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
        
        {/* Left side */}
        <p className="text-sm">&copy; {new Date().getFullYear()} Heybe. All rights reserved.</p>
        
        {/* Right side */}
        <ul className="flex space-x-6 mt-4 md:mt-0">
          <li><a href="/" className="hover:text-yellow-400">Home</a></li>
          <li><a href="/about" className="hover:text-yellow-400">About</a></li>
          <li><a href="/contact" className="hover:text-yellow-400">Contact</a></li>
        </ul>
      </div>
    </footer>
  )
}

export default Footer
