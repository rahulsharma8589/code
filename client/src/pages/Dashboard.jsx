import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api';
import SnippetCard from '../components/SnippetCard';
import toast, { Toaster } from 'react-hot-toast';

export default function Dashboard() {
  const [snippets, setSnippets] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

   const fetchMySnippets = async () => {
      try {
        const res = await api.get('/snippets/user/' + user._id); 
        setSnippets(res.data);
      } catch (error) {
        console.error("Error fetching dashboard:", error);
        toast.error("Failed to load your projects.");
      } finally {
        setLoading(false);
      }
    };

    fetchMySnippets();
  }, [user, navigate]);

  if (loading) {
    return <div className="min-h-screen bg-gray-50 flex justify-center items-center">Loading your locker room...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <Toaster position="top-center" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Dashboard Header */}
        <div className="flex justify-between items-end border-b border-gray-200 pb-5 mb-8">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">My Dashboard</h1>
            <p className="text-gray-500 mt-1">Manage all your saved projects.</p>
          </div>
          <Link to="/create" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-5 rounded-lg shadow transition-colors">
            + New Project
          </Link>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {snippets.length > 0 ? (
            snippets.map((snippet) => (
              // Notice we are passing isDashboard={true} here!
              <SnippetCard key={snippet._id} snippet={snippet} isDashboard={true} />
            ))
          ) : (
            <div className="col-span-full text-center py-20 bg-white rounded-xl border border-gray-200 border-dashed">
              <h3 className="text-xl text-gray-700 font-bold mb-2">Your locker is empty!</h3>
              <p className="text-gray-500 mb-6">You haven't saved any projects yet. Time to start building.</p>
              <Link to="/create" className="bg-gray-900 text-white px-6 py-2 rounded-lg font-medium hover:bg-gray-800">
                Start a Project
              </Link>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}