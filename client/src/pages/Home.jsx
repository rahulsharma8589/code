import { useState, useEffect } from 'react';
import api from '../api'; // Your axios instance
import SnippetCard from '../components/SnippetCard';

export default function Home() {
  const [snippets, setSnippets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch all public projects when the homepage loads
    const fetchPublicSnippets = async () => {
      try {
        const res = await api.get('/snippets/public'); 
        setSnippets(res.data);
      } catch (error) {
        console.error("Error fetching snippets:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPublicSnippets();
  }, []);

  // Show a loading spinner while waiting for the database
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="mb-10">
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">Explore Projects</h1>
          <p className="text-lg text-gray-500 mt-2">Discover, fork, and build upon community creations.</p>
        </div>

        {/* Pinterest-style Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {snippets.length > 0 ? (
            snippets.map((snippet) => (
              <SnippetCard key={snippet._id} snippet={snippet} />
            ))
          ) : (
            <div className="col-span-full text-center py-20 bg-white rounded-xl border border-gray-200 border-dashed">
              <p className="text-xl text-gray-500 font-medium">No public projects found yet.</p>
              <p className="text-gray-400 mt-1">Be the first to share one!</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}