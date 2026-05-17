import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, Plus, FolderPlus } from 'lucide-react';
import { courseAPI, enrollmentAPI } from '../services/api';
import CourseCard from '../components/CourseCard';
import AddCourseModal from '../components/AddCourseModal';

const Courses = () => {
  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const userId = localStorage.getItem('userId');

  useEffect(() => {
    fetchCourses();
  }, []);

  const DUMMY_COURSES = [
    {
      id: 901,
      title: 'Advanced React Patterns',
      description: 'Learn modern React design patterns to build highly scalable applications.',
      price: 49.99,
      image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=1000',
      category: { name: 'Frontend' },
      mentor: { name: 'Jane Doe' }
    },
    {
      id: 902,
      title: 'Spring Boot Microservices',
      description: 'Master backend architecture with Java Spring Boot and Spring Cloud.',
      price: 69.99,
      image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1000',
      category: { name: 'Backend' },
      mentor: { name: 'John Smith' }
    },
    {
      id: 903,
      title: 'UI/UX Design Masterclass',
      description: 'Design beautiful, usable interfaces with Figma and advanced design principles.',
      price: 39.99,
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=1000',
      category: { name: 'Design' },
      mentor: { name: 'Alice Walker' }
    }
  ];

  const fetchCourses = async () => {
    try {
      const response = await courseAPI.getAll();
      if (response.data && response.data.length > 0) {
        setCourses(response.data);
      } else {
        setCourses(DUMMY_COURSES);
      }
    } catch (error) {
      console.error("Error fetching courses, using dummy courses", error);
      setCourses(DUMMY_COURSES);
    } finally {
      setLoading(false);
    }
  };

  const handleEnroll = async (course) => {
    if (!userId) {
      alert("Please login to enroll in a course.");
      window.location.href = '/login';
      return;
    }

    try {
      await enrollmentAPI.enroll({
        user: { id: parseInt(userId) },
        course: { id: course.id },
        enrolledAt: new Date().toISOString()
      });
      alert(`Successfully enrolled in ${course.title}!`);
    } catch (error) {
      console.error("Error enrolling", error);
      alert("Failed to enroll. You might already be enrolled.");
    }
  };

  const filteredCourses = courses.filter(c => 
    c.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen px-6 py-12">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col gap-4"
          >
            <div>
              <h1 className="text-4xl font-bold text-white mb-4">Explore Courses</h1>
              <p className="text-white/60">Discover new skills and level up your career.</p>
            </div>
            {/* Show Add Course button to all users, or you can restrict it by role later */}
            <button 
              onClick={() => setIsModalOpen(true)}
              className="btn-primary w-fit flex items-center gap-2 text-sm py-2 px-4"
            >
              <FolderPlus className="w-4 h-4" />
              Add New Course
            </button>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="w-full md:w-96 relative"
          >
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
            <input 
              type="text" 
              placeholder="Search courses..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input-field pl-12"
            />
          </motion.div>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredCourses.map(course => (
              <CourseCard 
                key={course.id} 
                course={course} 
                onAction={handleEnroll}
                actionLabel="Enroll Now"
                actionIcon={Plus}
              />
            ))}
          </motion.div>
        )}
        
        {!loading && filteredCourses.length === 0 && (
          <div className="text-center py-20 glass-card">
            <h3 className="text-2xl font-bold text-white mb-2">No courses found</h3>
            <p className="text-white/60">Try adjusting your search criteria.</p>
          </div>
        )}
      </div>

      <AddCourseModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onCourseAdded={fetchCourses} 
      />
    </div>
  );
};

export default Courses;
