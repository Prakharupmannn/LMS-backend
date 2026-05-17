import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import { enrollmentAPI } from '../services/api';
import CourseCard from '../components/CourseCard';

const Dashboard = () => {
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const userId = localStorage.getItem('userId');
  const userName = localStorage.getItem('userName');

  useEffect(() => {
    if (userId) {
      fetchEnrollments();
    } else {
      window.location.href = '/login';
    }
  }, [userId]);

  const fetchEnrollments = async () => {
    try {
      const response = await enrollmentAPI.getUserEnrollments(userId);
      setEnrollments(response.data);
    } catch (error) {
      console.error("Error fetching enrollments", error);
    } finally {
      setLoading(false);
    }
  };

  const handleStartLearning = (course) => {
    // In a real app, this would route to a course player page
    alert(`Starting course: ${course.title}`);
  };

  return (
    <div className="min-h-screen px-6 py-12 relative overflow-hidden">
      {/* Background Effect */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="mx-auto max-w-7xl relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-4xl font-bold text-white mb-4">Welcome back, {userName}! 👋</h1>
          <p className="text-white/60">Ready to continue your learning journey?</p>
        </motion.div>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <>
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              My Courses
              <span className="bg-primary/20 text-primary px-3 py-1 rounded-full text-sm">
                {enrollments.length}
              </span>
            </h2>
            
            {enrollments.length > 0 ? (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              >
                {enrollments.map(enrollment => (
                  <CourseCard 
                    key={enrollment.id} 
                    course={enrollment.course} 
                    onAction={handleStartLearning}
                    actionLabel="Continue Learning"
                    actionIcon={Play}
                  />
                ))}
              </motion.div>
            ) : (
              <div className="text-center py-20 glass-card">
                <h3 className="text-2xl font-bold text-white mb-4">You haven't enrolled in any courses yet.</h3>
                <a href="/courses" className="btn-primary inline-flex">Browse Courses</a>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
