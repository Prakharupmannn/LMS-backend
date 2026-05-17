import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { courseAPI, categoryAPI, authAPI } from '../services/api';

const AddCourseModal = ({ isOpen, onClose, onCourseAdded }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    image: '',
    categoryId: '',
    mentorId: ''
  });
  
  const [categories, setCategories] = useState([]);
  const [mentors, setMentors] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen) {
      fetchData();
    }
  }, [isOpen]);

  const DUMMY_CATEGORIES = [
    { id: 1, name: 'Web Development' },
    { id: 2, name: 'Data Science' },
    { id: 3, name: 'Design' }
  ];

  const DUMMY_MENTORS = [
    { id: 1, name: 'John Doe' },
    { id: 2, name: 'Sarah Connor' },
    { id: 3, name: 'Alan Turing' }
  ];

  const fetchData = async () => {
    try {
      const catRes = await categoryAPI.getAll();
      setCategories(catRes.data.length > 0 ? catRes.data : DUMMY_CATEGORIES);
      
      const userRes = await authAPI.getUsers();
      const fetchedMentors = userRes.data.filter(u => u.role === 'MENTOR' || u.role === 'ADMIN');
      setMentors(fetchedMentors.length > 0 ? fetchedMentors : DUMMY_MENTORS);
    } catch (error) {
      console.error("Error fetching form data, using dummy data", error);
      setCategories(DUMMY_CATEGORIES);
      setMentors(DUMMY_MENTORS);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        title: formData.title,
        description: formData.description,
        price: parseFloat(formData.price),
        image: formData.image,
        category: { id: parseInt(formData.categoryId) },
        mentor: { id: parseInt(formData.mentorId) }
      };
      await courseAPI.create(payload);
      onCourseAdded();
      onClose();
    } catch (error) {
      console.error("Error creating course", error);
      alert("Failed to add course");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="glass-card w-full max-w-lg p-6 relative"
          >
            <button 
              onClick={onClose}
              className="absolute right-4 top-4 text-white/60 hover:text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
            
            <h2 className="text-2xl font-bold text-white mb-6">Add New Course</h2>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm text-white/80 mb-1">Title</label>
                <input required type="text" className="input-field" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} />
              </div>
              <div>
                <label className="block text-sm text-white/80 mb-1">Description</label>
                <textarea required className="input-field min-h-[100px]" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-white/80 mb-1">Price ($)</label>
                  <input required type="number" step="0.01" className="input-field" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} />
                </div>
                <div>
                  <label className="block text-sm text-white/80 mb-1">Image URL</label>
                  <input required type="text" className="input-field" placeholder="https://..." value={formData.image} onChange={e => setFormData({...formData, image: e.target.value})} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-white/80 mb-1">Category</label>
                  <select required className="input-field" value={formData.categoryId} onChange={e => setFormData({...formData, categoryId: e.target.value})}>
                    <option value="" disabled>Select Category</option>
                    {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-white/80 mb-1">Mentor</label>
                  <select required className="input-field" value={formData.mentorId} onChange={e => setFormData({...formData, mentorId: e.target.value})}>
                    <option value="" disabled>Select Mentor</option>
                    {mentors.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
                  </select>
                </div>
              </div>
              
              <button type="submit" disabled={loading} className="btn-primary w-full mt-4 flex justify-center">
                {loading ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> : "Add Course"}
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default AddCourseModal;
