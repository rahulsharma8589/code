import { useEffect, useState, useRef } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import Editor from "@monaco-editor/react";
import toast, { Toaster } from 'react-hot-toast'; 
import api from '../api';

export default function Single() {
  const navigate = useNavigate();
  const location = useLocation();
  const path = location.pathname.split("/")[2]; // Gets the project ID from the URL
  
  // Safely check if user is logged in
  const user = localStorage.getItem("user") ? JSON.parse(localStorage.getItem("user")) : null;
  
  const iframeRef = useRef(null);

  const [snippet, setSnippet] = useState(null);
  const [activeFileIndex, setActiveFileIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getSnippet = async () => {
      try {
        const res = await api.get("/snippets/find/" + path);
        setSnippet(res.data);
        
        // Auto-run the code in the preview iframe after a short delay
        setTimeout(() => { runCode(res.data.files); }, 500);
      } catch (err) { 
        toast.error("Failed to load project"); 
      } finally {
        setLoading(false);
      }
    };
    getSnippet();
  }, [path]); 

  const runCode = (filesToRun) => {
    if (!navigator.serviceWorker.controller || !filesToRun) return;
    const fileMap = {};
    filesToRun.forEach(f => { fileMap[f.name] = { ...f }; });
    navigator.serviceWorker.controller.postMessage({ type: "UPDATE_FILES", files: fileMap });
    setTimeout(() => { 
        if (iframeRef.current) iframeRef.current.src = "/sandbox/index.html"; 
    }, 50);
  };

  const handleFork = async () => {
    if (!user) {
        toast.error("You must be logged in to fork this project!");
        navigate("/login");
        return;
    }
    
    try {
        const toastId = toast.loading("Cloning project to your dashboard...");
        // Call the backend fork route
        const res = await api.post(`/snippets/fork/${path}`, { userId: user._id });
        toast.success("Project Forked Successfully!", { id: toastId });
        
        // Instantly teleport the user to the Edit page of their NEW copy
        navigate(`/edit/${res.data._id}`);
    } catch (err) {
        toast.error("Failed to fork project. Are you sure you are logged in?");
        console.error(err);
    }
  };

  if (loading) return <div style={{ height: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#1e1e1e", color: "white" }}>Loading project...</div>;
  if (!snippet) return <div style={{ height: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#1e1e1e", color: "white" }}>Project not found.</div>;

  const activeFile = snippet.files && snippet.files[activeFileIndex];

  return (
    <div style={{ height: "calc(100vh - 60px)", display: "flex", flexDirection: "column", backgroundColor: "#1e1e1e", color: "#ccc", fontFamily: "sans-serif" }}>
      <Toaster position="top-center" />
      
      {/* Header Bar */}
      <div style={{ height: "50px", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 15px", backgroundColor: "#252526", borderBottom: "1px solid #000" }}>
         <div style={{display: "flex", alignItems: "center", gap: "15px"}}>
            <Link to="/" style={{textDecoration: "none", color: "#ccc", fontSize: "18px", fontWeight: "bold"}}>← Back</Link>
            <span style={{fontWeight: "bold", color: "#fff", fontSize: "18px"}}>{snippet.title || "Untitled"}</span>
            <span style={{fontSize: "11px", background: "#444", padding: "3px 8px", borderRadius: "12px", textTransform: "uppercase", letterSpacing: "1px", fontWeight: "bold"}}>Read-Only</span>
         </div>
         
         <div>
             <button onClick={handleFork} style={{ backgroundColor: "#8a2be2", color: "white", border: "none", padding: "8px 16px", borderRadius: "4px", cursor: "pointer", fontWeight: "bold", display: "flex", alignItems: "center", gap: "5px", transition: "background 0.2s" }}>
                 ⑂ Fork to My Dashboard
             </button>
         </div>
      </div>

      <div style={{ display: "flex", flexGrow: 1, overflow: "hidden" }}>
        
        {/* Left Side: File Explorer & Editor */}
        <div style={{ width: "50%", display: "flex", flexDirection: "column", borderRight: "1px solid #2d2d2d" }}>
            
            {/* File Tabs */}
            <div style={{ display: "flex", background: "#252526", borderBottom: "1px solid #111" }}>
                {snippet.files?.map((file, idx) => (
                    <button 
                        key={idx} 
                        onClick={() => setActiveFileIndex(idx)}
                        style={{ padding: "10px 15px", background: activeFileIndex === idx ? "#1e1e1e" : "transparent", border: "none", color: activeFileIndex === idx ? "#007acc" : "#888", cursor: "pointer", borderTop: activeFileIndex === idx ? "2px solid #007acc" : "2px solid transparent", outline: "none" }}
                    >
                        {file.name}
                    </button>
                ))}
            </div>

            {/* Read-Only Monaco Editor */}
            <div style={{ flexGrow: 1, paddingTop: "10px" }}>
                {activeFile && (
                    <Editor 
                        height="100%" 
                        language={activeFile.language} 
                        theme="vs-dark" 
                        value={activeFile.value} 
                        options={{ minimap: { enabled: false }, readOnly: true, fontSize: 14, scrollBeyondLastLine: false }} 
                    />
                )}
            </div>
        </div>

        {/* Right Side: Live Preview Window */}
        <div style={{ width: "50%", display: "flex", flexDirection: "column", backgroundColor: "white" }}>
            <div style={{ height: "41px", display: "flex", alignItems: "center", padding: "0 15px", background: "#f0f0f0", borderBottom: "1px solid #ddd" }}>
                 <span style={{fontSize: "12px", color: "#555", fontWeight: "bold"}}>Live Preview Output</span>
            </div>
            <div style={{ flexGrow: 1, position: "relative" }}>
                <iframe ref={iframeRef} title="output" style={{ width: "100%", height: "100%", border: "none" }} />
            </div>
        </div>

      </div>
    </div>
  );
}