
import { useState, useEffect, useRef } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import {
  FileText, Plus, Search, Share2, Bold, Italic,
  Underline as UnderlineIcon, List, ListOrdered,
  Heading1, Heading2, Trash2, Upload, Check
} from "lucide-react";
import { supabase } from "./supabase";
import "./App.css";

function App() {
  const [docs, setDocs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeId, setActiveId] = useState(null);
  const activeIdRef = useRef(activeId);
  activeIdRef.current = activeId;
  const [search, setSearch] = useState("");
  const [shareOpen, setShareOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [shared, setShared] = useState({});
  const [saved, setSaved] = useState(true);

  const activeDoc = docs.find(d => d.id === activeId) || docs[0];

  useEffect(() => {
    async function loadDocuments() {
      setLoading(true);
      const { data, error } = await supabase
        .from("documents")
        .select("*")
        .order("updated_at", { ascending: false });

      if (error) {
        console.error("Load error:", error);
        alert("Could not load documents from the cloud: " + error.message);
        setLoading(false);
        return;
      }

      let loadedDocs = data || [];
      if (loadedDocs.length === 0) {
        const { data: newDoc, error: insertError } = await supabase
          .from("documents")
          .insert({
            title: "Welcome to DocSpace",
            content: "<h1>Welcome to DocSpace 👋</h1><p>Your workspace for creating and sharing documents.</p><h2>Getting started</h2><ul><li>Create your first document</li><li>Format your content</li><li>Share with your team</li></ul>"
          })
          .select()
          .single();

        if (insertError) {
          console.error("Starter document error:", insertError);
          alert("Could not create the starter document: " + insertError.message);
          setLoading(false);
          return;
        }
        loadedDocs = [newDoc];
      }

      setDocs(loadedDocs);
      setActiveId(loadedDocs[0].id);
      setLoading(false);
    }
    loadDocuments();
  }, []);

  const editor = useEditor({
    extensions: [StarterKit, Underline],
    content: activeDoc?.content || "",
    
onUpdate: ({ editor }) => {
  setSaved(false);

  const content = editor.getHTML();
  const documentId = activeIdRef.current;
  if (!documentId) return;

  setDocs(prev => prev.map(d =>
    d.id === documentId ? { ...d, content } : d
  ));

  supabase
    .from("documents")
    .update({ content, updated_at: new Date().toISOString() })
    .eq("id", documentId)
    .then(({ error }) => {
      if (error) throw error;
      setSaved(true);
    })
    .catch(error => {
      console.error("Save error:", error);
      setSaved(false);
    });
}

  });

  useEffect(() => {
    if (editor && activeDoc) {
      editor.commands.setContent(activeDoc.content || "", { emitUpdate: false });
    }
  }, [activeId, editor]);

  
async function createDocument() {
  const { data: doc, error } = await supabase
    .from("documents")
    .insert({ title: "Untitled document", content: "<p>Start writing your document...</p>" })
    .select()
    .single();

  if (error) {
    console.error("Create error:", error);
    alert("Could not create document: " + error.message);
    return;
  }

  setDocs(prev => [doc, ...prev]);
  setActiveId(doc.id);
  setSaved(true);
}

async function renameDocument() {
  const title = prompt("Enter document name:", activeDoc.title);
  if (!title?.trim()) return;

  const { data: updatedDoc, error } = await supabase
    .from("documents")
    .update({ title: title.trim(), updated_at: new Date().toISOString() })
    .eq("id", activeId)
    .select()
    .single();

  if (error) {
    console.error("Rename error:", error);
    alert("Could not rename document: " + error.message);
    return;
  }

  setDocs(prev => prev.map(d => d.id === activeId ? updatedDoc : d));
}

async function deleteDocument(id) {
  if (docs.length === 1) {
    return alert("Keep at least one document.");
  }
  if (!confirm("Delete this document?")) return;

  const { error } = await supabase.from("documents").delete().eq("id", id);
  if (error) {
    console.error("Delete error:", error);
    alert("Could not delete document: " + error.message);
    return;
  }

  const next = docs.filter(d => d.id !== id);
  setDocs(next);
  if (activeId === id) setActiveId(next[0].id);
}

function importFile(event) {
  const file = event.target.files?.[0];
  if (!file) return;

  if (!/\.(txt|md)$/i.test(file.name)) {
    alert("Please upload a .txt or .md file.");
    event.target.value = "";
    return;
  }

  const reader = new FileReader();

  reader.onload = async () => {
    try {
      const content =
        "<p>" +
        String(reader.result)
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;")
          .replace(/\n/g, "<br>") +
        "</p>";

      const { data: doc, error } = await supabase
        .from("documents")
        .insert({
          title: file.name.replace(/\.(txt|md)$/i, ""),
          content
        })
        .select()
        .single();

      if (error) throw error;

      setDocs(prev => [...prev, doc]);
      setActiveId(doc.id);

      alert("File imported and saved successfully!");
    } catch (error) {
      console.error("Import error:", error);
      alert("Could not import file. Please try again.");
    }
  };

  reader.onerror = () => {
    alert("Could not read this file.");
  };

  reader.readAsText(file);
  event.target.value = "";
}
  function shareDocument() {
    if (!email.includes("@")) {
      alert("Enter a valid email address.");
      return;
    }
    setShared(prev => ({
      ...prev,
      [activeId]: [...(prev[activeId] || []), email]
    }));
    setEmail("");
    alert("Access added for this demo session.");
  }

  if (loading) return <div className="app">Loading your cloud documents...</div>;
  if (!editor || !activeDoc) return <div className="app">No document is available. Please refresh the page.</div>;

  const tool = (label, active, action, icon) => (
  <button
    className={`tool ${active ? "active" : ""}`}
    title={label}
    onMouseDown={(e) => e.preventDefault()}
    onClick={action}
    type="button"
  >
    {icon}
  </button>
);

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon"><FileText /></div>
          <span>DocSpace</span>
        </div>

        <button className="new-btn" onClick={createDocument}>
          <Plus size={18} /> New document
        </button>

        <div className="side-label">WORKSPACE</div>
        <div className="search-box">
          <Search size={16} />
          <input
            placeholder="Search documents..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        <div className="side-label">MY DOCUMENTS</div>
        <div className="document-list">
          {docs.filter(d => d.title.toLowerCase().includes(search.toLowerCase())).map(doc => (
            <div
              key={doc.id}
              className={`doc-item ${activeId === doc.id ? "selected" : ""}`}
            >
              <button className="doc-select" onClick={() => setActiveId(doc.id)}>
                <FileText size={16} />
                <span>{doc.title}</span>
              </button>
              <button className="delete-btn" onClick={() => deleteDocument(doc.id)}>
                <Trash2 size={14} />
              </button>
            </div>
          ))}
        </div>

        <label className="upload-btn">
          <Upload size={17} /> Import .txt / .md
          <input type="file" accept=".txt,.md,text/plain,text/markdown"
            onChange={importFile} hidden />
        </label>

        <div className="sidebar-footer">
          <div className="avatar">SF</div>
          <div><strong>Shahd Fayez</strong><small>My workspace</small></div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div className="breadcrumb">
            <span>My workspace</span><span>/</span>
            <strong>{activeDoc.title}</strong>
          </div>
          <div className="top-actions">
            <span className="save-status">
              <Check size={15} /> {saved ? "Saved to cloud" : "Saving..."}
            </span>
            <button className="share-btn" onClick={() => setShareOpen(true)}>
              <Share2 size={16} /> Share
            </button>
          </div>
        </header>

        <section className="editor-area">
          <div className="document-heading">
            <input
              className="title-input"
              value={activeDoc.title}
              onChange={e => setDocs(prev => prev.map(d =>
                d.id === activeId ? { ...d, title: e.target.value } : d
              ))}
              placeholder="Untitled document"
            />
            <button className="rename-btn" onClick={renameDocument}>
              Rename
            </button>
          </div>

          <div className="toolbar">
            {tool("Bold", editor.isActive("bold"), () => editor.chain().focus().toggleBold().run(), <Bold size={17} />)}
            {tool("Italic", editor.isActive("italic"), () => editor.chain().focus().toggleItalic().run(), <Italic size={17} />)}
            {tool("Underline", editor.isActive("underline"), () => editor.chain().focus().toggleUnderline().run(), <UnderlineIcon size={17} />)}
            <div className="separator" />
            {tool("Heading 1", editor.isActive("heading", { level: 1 }), () => editor.chain().focus().toggleHeading({ level: 1 }).run(), <Heading1 size={18} />)}
            {tool("Heading 2", editor.isActive("heading", { level: 2 }), () => editor.chain().focus().toggleHeading({ level: 2 }).run(), <Heading2 size={18} />)}
            <div className="separator" />
            {tool("Bullet list", editor.isActive("bulletList"), () => editor.chain().focus().toggleBulletList().run(), <List size={18} />)}
            {tool("Numbered list", editor.isActive("orderedList"), () => editor.chain().focus().toggleOrderedList().run(), <ListOrdered size={18} />)}
          </div>

          <div className="paper">
            <EditorContent editor={editor} className="tiptap" />
          </div>
          <div className="editor-footer">
            Changes are stored in Supabase · DocSpace
          </div>
        </section>
      </main>

      {shareOpen && (
        <div className="modal-backdrop" onClick={() => setShareOpen(false)}>
          <div className="share-modal" onClick={e => e.stopPropagation()}>
            <h2>Share document</h2>
            <p>Invite someone to access this document.</p>
            <input
              type="email"
              placeholder="name@example.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
            <button className="share-btn full" onClick={shareDocument}>
              Invite
            </button>
            <div className="shared-list">
              <strong>People with access</strong>
              <p>Shahd Fayez · Owner</p>
              {(shared[activeId] || []).map((person, i) => (
                <p key={i}>{person} · Editor (demo)</p>
              ))}
            </div>
            <button className="close-btn" onClick={() => setShareOpen(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;