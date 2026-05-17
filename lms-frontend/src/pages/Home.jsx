import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, BookOpen, Trophy } from 'lucide-react';

const Home = () => {
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-primary/30 rounded-full blur-[120px] animate-blob" />
      <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-secondary/30 rounded-full blur-[120px] animate-blob" style={{ animationDelay: '2s' }} />
      <div className="absolute top-[40%] left-[50%] w-96 h-96 bg-accent/20 rounded-full blur-[120px] animate-blob" style={{ animationDelay: '4s' }} />

      <div className="relative z-10 mx-auto max-w-7xl px-6 pt-32 pb-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto space-y-8"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 backdrop-blur-md">
            <Sparkles className="h-4 w-4 text-accent" />
            <span className="text-sm font-medium text-white/80">The Future of E-Learning</span>
          </div>
          
          <h1 className="text-5xl font-extrabold tracking-tight text-white sm:text-7xl">
            Master your craft with <br/>
            <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              world-class experts
            </span>
          </h1>
          
          <p className="text-lg text-white/60 sm:text-xl leading-relaxed">
            Elevate your skills through immersive, interactive courses designed to give you a competitive edge in today's rapidly evolving digital landscape.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
            <Link to="/courses" className="btn-primary flex items-center justify-center gap-2 w-full sm:w-auto">
              <span>Explore Courses</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link to="/register" className="btn-secondary w-full sm:w-auto">
              Join for Free
            </Link>
          </div>
        </motion.div>

        {/* Feature Grid */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-32 grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {[
            { icon: BookOpen, title: 'Premium Content', desc: 'Access to hundreds of high-quality courses' },
            { icon: Trophy, title: 'Expert Mentors', desc: 'Learn directly from industry leaders' },
            { icon: Sparkles, title: 'Interactive Learning', desc: 'Engaging assignments and real-time feedback' }
          ].map((feature, idx) => (
            <div key={idx} className="glass-card p-8 text-left hover:-translate-y-2 transition-transform duration-300">
              <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 border border-white/10 text-primary">
                <feature.icon className="h-7 w-7" />
              </div>
              <h3 className="mb-3 text-xl font-bold text-white">{feature.title}</h3>
              <p className="text-white/60">{feature.desc}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default Home;
