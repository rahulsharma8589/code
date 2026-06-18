import { Link } from 'react-router-dom';

export default function SnippetCard({ snippet, isDashboard = false }) {
  // Fallback in case the snippet doesn't have an author populated yet
  const authorName = snippet.author?.username || 'Unknown Developer';

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-all duration-300 flex flex-col h-full">
      
      {/* 🖥️ Live Preview Window (Read-Only) */}
      <div className="h-48 bg-gray-50 border-b border-gray-100 relative pointer-events-none overflow-hidden">
        <iframe
          title={snippet.title || 'Code Preview'}
          // Render the HTML code inside the iframe safely
          srcDoc={snippet.code?.html || "<h3 style='font-family:sans-serif; color:gray; text-align:center; margin-top:20px;'>No visual output</h3>"}
          className="w-full h-full border-none"
          sandbox="allow-scripts"
        />
      </div>

      {/* 📝 Project Details */}
      <div className="p-5 flex flex-col flex-grow">
        <h3 className="font-bold text-gray-900 text-lg truncate mb-1">
          {snippet.title || 'Untitled Project'}
        </h3>
        
        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-2 mb-4">
          {snippet.tags && snippet.tags.map((tag, index) => (
            <span key={index} className="px-2.5 py-1 bg-blue-50 text-blue-600 text-xs rounded-md font-semibold">
              #{tag}
            </span>
          ))}
        </div>

        {/* 👤 Author & Action Button */}
        <div className="mt-auto flex justify-between items-center pt-4 border-t border-gray-100">
          <span className="text-sm text-gray-500 font-medium truncate pr-2">
            @{authorName}
          </span>
          <Link 
            to={isDashboard ? `/edit/${snippet._id}` : `/snippet/${snippet._id}`}
            className="px-4 py-1.5 bg-gray-900 text-white text-sm font-semibold rounded-lg hover:bg-blue-600 transition-colors pointer-events-auto"
          >
            {isDashboard ? "✎ Edit Project" : "View / Fork"}
          </Link>
        </div>
      </div>

    </div>
  );
}