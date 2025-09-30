import { Leaf } from "lucide-react";
import Link from "next/link";

const Navbar = () => {
  return (
    <header className="border-b bg-white/80 backdrop-blur-sm dark:bg-gray-900/80">
      <Link href="/" className="flex items-center justify-between p-4">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 bg-green-100 dark:bg-green-900 rounded-lg shadow-sm">
                <Leaf className="w-6 h-6 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Plant Monitor
                </h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Smart Plant Care System
                </p>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </header>
  );
};

export default Navbar;
