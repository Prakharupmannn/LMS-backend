import { Link, useLocation } from 'react-router-dom';
import { BookOpen, Compass, LayoutDashboard, LogIn, UserPlus, LogOut } from 'lucide-react';
import { motion } from 'framer-motion';

const Navbar = () => {
  const location = useLocation();
  const userId = localStorage.getItem('userId');
  const userName = localStorage.getItem('userName');

  const navLinks = [
    { name: 'Discover', path: '/', icon: Compass },
    { name: 'Courses', path: '/courses', icon: BookOpen },
    ...(userId ? [{ name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard }] : []),
  ];

  const handleLogout = () => {
    localStorage.removeItem('userId');
    localStorage.removeItem('userName');
    window.location.href = '/';
  };

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="sticky top-0 z-50 w-full border-b border-white/10 bg-surface/50 backdrop-blur-xl"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary shadow-lg shadow-primary/20">
            <BookOpen className="h-6 w-6 text-white" />
          </div>
          <span className="bg-gradient-to-r from-white to-white/70 bg-clip-text text-2xl font-bold tracking-tight text-transparent">
            LMS<span className="text-primary">Pro</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            const Icon = link.icon;
            return (
              <Link
                key={link.name}
                to={link.path}
                className="relative group flex items-center gap-2 text-sm font-medium transition-colors"
              >
                <span className={isActive ? "text-primary" : "text-white/70 group-hover:text-white"}>
                  <Icon className="w-4 h-4" />
                </span>
                <span className={isActive ? "text-white" : "text-white/70 group-hover:text-white"}>
                  {link.name}
                </span>
                {isActive && (
                  <motion.div
                    layoutId="navbar-indicator"
                    className="absolute -bottom-6 left-0 right-0 h-0.5 bg-primary"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </div>

        {/* User Actions */}
        <div className="flex items-center gap-4">
          {userId ? (
            <div className="flex items-center gap-4">
              <span className="text-sm font-medium text-white/70">
                Hi, <span className="text-white">{userName}</span>
              </span>
              <button onClick={handleLogout} className="glass-card flex items-center gap-2 px-4 py-2 text-sm font-medium text-white/80 hover:text-red-400 hover:border-red-500/30 transition-colors">
                <LogOut className="w-4 h-4" />
                <span>Logout</span>
              </button>
            </div>
          ) : (
            <>
              <Link to="/login" className="flex items-center gap-2 text-sm font-medium text-white/80 hover:text-white transition-colors">
                <LogIn className="w-4 h-4" />
                <span>Login</span>
              </Link>
              <Link to="/register" className="btn-primary flex items-center gap-2 py-2 px-4 text-sm">
                <UserPlus className="w-4 h-4" />
                <span>Get Started</span>
              </Link>
            </>
          )}
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
