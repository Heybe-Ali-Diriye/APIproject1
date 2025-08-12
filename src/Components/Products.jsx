function Products(){
    return     <footer className="bg-gray-900 text-white py-6 mt-[3800px] ">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
        
        {/* Left side */}
        <p className="text-sm">&copy; {new Date().getFullYear()} Heybe. All rights reserved.</p>
        
        {/* Right side */}
        <ul className="flex space-x-6 mt-4 md:mt-0">
          <li><a href="/" className="hover:text-yellow-400">Home</a></li>
          <li><a href="/shop" className="hover:text-yellow-400">Shop</a></li>
          <li><a href="/about" className="hover:text-yellow-400">About</a></li>
          <li><a href="/contact" className="hover:text-yellow-400">Contact</a></li>
        </ul>
      </div>
    </footer>
}

export default Products