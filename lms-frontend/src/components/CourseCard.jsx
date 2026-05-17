import { BookOpen, User, Tag } from 'lucide-react';
import { motion } from 'framer-motion';

const CourseCard = ({ course, onAction, actionLabel, actionIcon: ActionIcon }) => {
  return (
    <motion.div 
      whileHover={{ y: -8 }}
      className="glass-card group overflow-hidden flex flex-col h-full"
    >
      <div className="relative aspect-video overflow-hidden">
        <img 
          src={course.image || "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1000&auto=format&fit=crop"} 
          alt={course.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-80" />
        <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
          <span className="rounded-full bg-primary/80 backdrop-blur-md px-3 py-1 text-xs font-semibold text-white shadow-lg">
            ${course.price}
          </span>
          {course.category && (
             <span className="flex items-center gap-1 text-xs font-medium text-white/80 bg-black/40 backdrop-blur-md px-2 py-1 rounded-full">
               <Tag className="w-3 h-3" />
               {course.category.name}
             </span>
          )}
        </div>
      </div>
      
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="mb-2 text-xl font-bold text-white line-clamp-2 leading-tight">
          {course.title}
        </h3>
        <p className="mb-4 text-sm text-white/60 line-clamp-2 flex-grow">
          {course.description}
        </p>
        
        <div className="mt-auto space-y-4">
          {course.mentor && (
            <div className="flex items-center gap-2 border-t border-white/10 pt-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary/20 text-secondary">
                <User className="h-4 w-4" />
              </div>
              <span className="text-sm font-medium text-white/80">
                {course.mentor.name}
              </span>
            </div>
          )}
          
          {onAction && (
             <button 
               onClick={() => onAction(course)}
               className="w-full flex justify-center items-center gap-2 bg-white/10 hover:bg-white/20 active:scale-95 transition-all text-white py-2.5 rounded-xl font-medium"
             >
               {ActionIcon && <ActionIcon className="w-4 h-4" />}
               <span>{actionLabel}</span>
             </button>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default CourseCard;
