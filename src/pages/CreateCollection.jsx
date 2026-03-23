import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import { UploadCloud, Music, Plus, Trash2 } from "lucide-react";
import { Calendar } from "lucide-react";

export default function CreateCollection() {
  const [collectionTitle, setCollectionTitle] = useState("Summer Memories 2025");
  const [description, setDescription] = useState("A celebration of warmth, freedom, and vibrant energy...");
  const [musicFile, setMusicFile] = useState(null);
  const [musicUrl, setMusicUrl] = useState("");
  const [tags, setTags] = useState(["Minimalistic", "Portrait"]);
  const [tagInput, setTagInput] = useState("");
  const [coverImage, setCoverImage] = useState(null);
  const [coverImagePreview, setCoverImagePreview] = useState(null);
  const [displayMinutes, setDisplayMinutes] = useState(0);
  const [displayHours, setDisplayHours] = useState(0);
  const [savedCollections, setSavedCollections] = useState([]);

  const onChooseMusic = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setMusicFile(file);
  };

  const onChooseCoverImage = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setCoverImage(file);
    setCoverImagePreview(URL.createObjectURL(file));
  };

  const onAddTag = () => {
    const value = tagInput.trim();
    if (!value) return;
    if (tags.includes(value)) {
      setTagInput("");
      return;
    }
    setTags((prev) => [...prev, value]);
    setTagInput("");
  };

  const onDeleteTag = (tag) => {
    setTags((prev) => prev.filter((t) => t !== tag));
  };

  const [imageEntries, setImageEntries] = useState([
    {
      id: 1,
      title: "Sunset at the beach",
      startTime: "",
      duration: "",
      notes: "",
      preview: "/images/art2.png",
      fileName: "",
    },
  ]);

  const addImageEntry = () => {
    setImageEntries((prev) => [
      ...prev,
      {
        id: Date.now(),
        title: "",
        startTime: "",
        duration: "",
        notes: "",
        preview: null,
      },
    ]);
  };

  const onAddMore = () => {
    const next = {
      id: Date.now(),
      title: collectionTitle,
      description,
      coverImagePreview,
      displayMinutes,
      displayHours,
      musicFileName: musicFile?.name || "",
      musicUrl,
      tags: [...tags],
      images: imageEntries.map((entry) => ({
        title: entry.title,
        startTime: entry.startTime,
        duration: entry.duration,
        notes: entry.notes,
        preview: entry.preview,
      })),
    };

    setSavedCollections((prev) => [...prev, next]);
  };


  const removeImageEntry = (id) => {
    setImageEntries((prev) => prev.filter((entry) => entry.id !== id));
  };

  const updateImageEntry = (id, field, value) => {
    setImageEntries((prev) =>
      prev.map((entry) => (entry.id === id ? { ...entry, [field]: value } : entry))
    );
  };

  const onImageFileChange = (id, file) => {
    if (!file) return;
    const preview = URL.createObjectURL(file);
    setImageEntries((prev) =>
      prev.map((entry) =>
        entry.id === id
          ? { ...entry, preview, file, fileName: file.name }
          : entry
      )
    );
  };

  return (
<div
  style={{
    background: "linear-gradient(135deg, #f8fafc, #eef2ff)",
    minHeight: "100vh",
  }}
>
      <Topbar />

      <div style={{ display: "flex", padding: "20px", gap: "20px" }}>
        <Sidebar />

        {/* MAIN */}
        <div style={{ flex: 1 }}>
<h2
  style={{
    marginBottom: "20px",
    color: "#000",
    textAlign: "left", // ✅ fix
  }}
>
            Collection Media
          </h2>

          {/* FORM CARD */}
          <div
style={{
  background: "#f8fafc",
  borderRadius: "20px",
  padding: "30px",
  boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
}}
          >
            {/* TITLE */}
            <div style={fieldWrapper}>
  <label style={label}>Collection Title*</label>
  <input
    style={input}
    value={collectionTitle}
    onChange={(e) => setCollectionTitle(e.target.value)}
  />
</div>

            {/* DESCRIPTION */}
            <label style={label}>Description</label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              style={textarea1}
            />

            {/* COVER IMAGE UPLOAD */}
            <h4 style={sectionTitle}>Cover Image</h4>
            <div
              style={{
                ...card,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: "12px",
                textAlign: "center",
              }}
            >
              <input
                id="cover-image-upload"
                type="file"
                accept="image/*"
                onChange={onChooseCoverImage}
                style={{ display: "none" }}
              />

              <button
                style={{
                  ...fileBtn,
                  background: "linear-gradient(90deg,#10b981,#14b8a6)",
                  width: "200px",
                  justifyContent: "center",
                }}
                onClick={() => document.getElementById("cover-image-upload").click()}
              >
                <UploadCloud size={16} />
                Upload Cover Image
              </button>

              {coverImagePreview ? (
                <img
                  src={coverImagePreview}
                  alt="cover preview"
                  style={{
                    width: "100%",
                    maxHeight: "220px",
                    objectFit: "contain",
                    borderRadius: "12px",
                    background: "#f5f7fa",
                  }}
                />
              ) : (
                <div
                  style={{
                    width: "100%",
                    height: "140px",
                    borderRadius: "12px",
                    border: "2px dashed #cbd5e1",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#64748b",
                    fontSize: "14px",
                    background: "#f8fafc",
                  }}
                >
                  No cover selected yet
                </div>
              )}
            </div>

            {/* DISPLAY PERIOD */}
            <h4 style={sectionTitle}>Collection Display Period</h4>
            <div
              style={{
                display: "flex",
                gap: "15px",
                alignItems: "center",
                background: "#f1f5f9",
                padding: "15px",
                borderRadius: "16px",
                boxShadow: "inset 0 2px 6px rgba(0,0,0,0.05)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <Calendar size={16} />
                <input
                  type="number"
                  min={0}
                  value={displayMinutes}
                  onChange={(e) => setDisplayMinutes(Number(e.target.value))}
                  style={{ ...input, width: "80px", marginBottom: 0 }}
                  placeholder="Min"
                />
                min
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <Calendar size={16} />
                <input
                  type="number"
                  min={0}
                  value={displayHours}
                  onChange={(e) => setDisplayHours(Number(e.target.value))}
                  style={{ ...input, width: "80px", marginBottom: 0 }}
                  placeholder="Hours"
                />
                h
              </div>
            </div>
            {/* MUSIC */}
            <h4 style={sectionTitle}>Background Music</h4>

            <div style={card}>
              <label style={{ color: "#555" }}>
                Upload Music File (MP3,WAV)
              </label>

              <input
                type="file"
                accept="audio/*"
                id="music-upload"
                style={{ display: "none" }}
                onChange={onChooseMusic}
              />

              <div style={{ display: "flex", gap: "10px", marginTop: "10px", alignItems: "center" }}>
                <button
                  style={fileBtn}
                  onClick={() => document.getElementById("music-upload").click()}
                >
                  <Music size={16} /> Choose Music
                </button>
                <span style={{ color: "#888" }}>
                  {musicFile ? musicFile.name : "No File Chosen"}
                </span>
              </div>

              <p style={{ margin: "15px 0 5px", color: "#777" }}>
                Or Add Music URL
              </p>

              <input
                value={musicUrl}
                onChange={(e) => setMusicUrl(e.target.value)}
                placeholder="https://music.youtube.com/..."
                style={input}
              />
            </div>

            {/* TAGS */}
            <h4 style={sectionTitle}>Tags and Labels</h4>

            <div style={card}>
              <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                {tags.map((tag) => (
                  <Tag key={tag} text={tag} onRemove={() => onDeleteTag(tag)} />
                ))}
              </div>

              <div style={{ display: "flex", gap: "10px", marginTop: "15px" }}>
                <input
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      onAddTag();
                    }
                  }}
                  placeholder="New Tag"
                  style={input}
                />

                <button style={addBtn} onClick={onAddTag}>
                  Add Tag
                </button>
              </div>
            </div>

            {/* IMAGES */}
            <h4 style={sectionTitle}>Collection Images</h4>

            <div style={{ textAlign: "right", marginBottom: "10px" }}>
              <button style={addBtn} onClick={onAddMore}>
                <Plus size={16} /> Add More+
              </button>
            </div>

            <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
              {imageEntries.map((entry) => (
                <ImageCard
                  key={entry.id}
                  entry={entry}
                  onRemove={() => removeImageEntry(entry.id)}
                  onChange={(field, value) => updateImageEntry(entry.id, field, value)}
                  onFileChange={(file) => onImageFileChange(entry.id, file)}
                />
              ))}
            </div>

            {savedCollections.length > 0 && (
              <div style={{ marginTop: "30px" }}>
                <h4 style={sectionTitle}>Saved Collections</h4>
                <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
                  {savedCollections.map((col) => (
                    <div
                      key={col.id}
                      style={{
                        flex: "0 1 300px",
                        background: "#ffffff",
                        boxShadow: "0 6px 20px rgba(0,0,0,0.06)",
                        borderRadius: "15px",
                        padding: "10px",
                      }}
                    >
                      {col.coverImagePreview && (
                        <div style={{ position: "relative", marginBottom: "10px" }}>
                          <img
                            src={col.coverImagePreview}
                            alt="saved cover"
                            style={{
                              width: "100%",
                              height: "180px",
                              objectFit: "contain",
                              borderRadius: "12px",
                              background: "#f5f7fa",
                            }}
                          />
                        </div>
                      )}

                      <h5 style={{ margin: "0 0 6px", fontSize: "14px", fontWeight: "600" }}>
                        {col.title}
                      </h5>
                      <p style={{ margin: "0 0 8px", color: "#4b5563", fontSize: "12px", lineHeight: "1.4" }}>
                        {col.description}
                      </p>

                      <div style={{ display: "flex", gap: "6px", marginBottom: "8px", flexWrap: "wrap" }}>
                        {col.tags.length > 0 &&
                          col.tags.map((tag) => (
                            <span
                              key={tag}
                              style={{
                                background: "#dbeafe",
                                color: "#1d4ed8",
                                padding: "2px 6px",
                                borderRadius: "999px",
                                fontSize: "11px",
                              }}
                            >
                              {tag}
                            </span>
                          ))}
                      </div>

                      <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", fontSize: "11px", color: "#666" }}>
                        {col.displayHours > 0 || col.displayMinutes > 0 ? (
                          <span>{col.displayHours}h {col.displayMinutes}m</span>
                        ) : null}
                        {(col.musicFileName || col.musicUrl) && (
                          <span>🎵 {col.musicFileName || "URL"}</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

//////////////////////////////////////////////////////////

const label = {
  display: "block",
  textAlign: "left",
  marginBottom: "6px",
  color: "#444",
};

const displayBox = {
  flex: 1,
  background: "#fff",
  padding: "14px",
  borderRadius: "12px",
  boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
  cursor: "pointer",
  display: "flex",            // ✅ align icon + text
  alignItems: "center",
  gap: "8px",                 // space between icon & text
  color: "#000",
};

const input = {
  width: "95%",
  padding: "16px",
  borderRadius: "14px",
  
  border: "1px solid #e2e8f0",
  background: "#ffffff",
  color: "#000",
  fontSize: "14px",
  boxShadow: "inset 0 2px 6px rgba(0,0,0,0.05)",
  marginBottom: "18px",
  outline: "none",
};
const textarea = {
  ...input,
  height: "90px",
  width: "250px",
  resize: "none",
};
const textarea1 = {
  ...input,
  height: "90px",
  resize: "none",
};
const select = {
  flex: 1,
  padding: "14px",
  borderRadius: "12px",
  border: "1px solid #e2e8f0",
  background: "#fff",
  boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
};
const sectionTitle = {
  marginTop: "20px",
  marginBottom: "10px",
  color: "#000",
  textAlign: "left", // ✅ fix
};

const card = {
  background: "#ffffff",
  padding: "20px",
  borderRadius: "16px",
  boxShadow: "0 6px 20px rgba(0,0,0,0.06)",
  marginTop: "10px",
};
const fileBtn = {
  display: "flex",
  alignItems: "center",
  gap: "6px",
background: "#3b82f6",
color: "#fff",
  border: "none",
  padding: "10px 14px",
  borderRadius: "10px",
  cursor: "pointer",
};

const addBtn = {
  background: "linear-gradient(90deg,#7c3aed,#9333ea)",
  color: "#fff",
  border: "none",
  padding: "8px 14px",
  fontSize: "13px",
  borderRadius: "6px",
  cursor: "pointer",
};

const fieldWrapper = {
  width: "70%",      // 🔥 controls alignment like design
  textAlign: "left",
};

//////////////////////////////////////////////////////////

function Tag({ text, onRemove }) {
  return (
    <div
      style={{
        background: "#3b82f6",
        color: "#fff",
        padding: "6px 12px",
        borderRadius: "20px",
        display: "flex",
        alignItems: "center",
        gap: "8px",
      }}
    >
      <span>{text}</span>
      <button
        type="button"
        onClick={onRemove}
        style={{
          border: "none",
          background: "rgba(255,255,255,0.25)",
          color: "#fff",
          borderRadius: "50%",
          width: "18px",
          height: "18px",
          padding: 0,
          cursor: "pointer",
        }}
      >
        ✕
      </button>
    </div>
  );
}

//////////////////////////////////////////////////////////

function ImageCard({ entry, onRemove, onChange, onFileChange }) {
  return (
    <div
      style={{
        flex: "0 1 300px",
        background: "#ffffff",
        boxShadow: "0 6px 20px rgba(0,0,0,0.06)",
        borderRadius: "15px",
        padding: "10px",
      }}
    >
      <div style={{ position: "relative" }}>
        <img
          src={entry.preview || "/images/art2.png"}
          alt="art"
          style={{
            width: "100%",
            height: "180px",
            borderRadius: "12px",
            objectFit: "contain",
            background: "#f5f7fa",
          }}
        />

        <div
          style={{
            position: "absolute",
            top: "8px",
            right: "8px",
            background: "#fff",
            borderRadius: "50%",
            padding: "6px",
            cursor: "pointer",
          }}
          onClick={onRemove}
        >
          <Trash2 size={14} />
        </div>
      </div>

      <input
        value={entry.title}
        onChange={(e) => onChange("title", e.target.value)}
        placeholder="Title"
        style={{ ...input, marginTop: "10px" }}
      />

      <div style={{ display: "flex", gap: "10px" }}>
        <input
          value={entry.startTime}
          onChange={(e) => onChange("startTime", e.target.value)}
          placeholder="HH:MM:SS"
          style={input}
        />
        <input
          value={entry.duration}
          onChange={(e) => onChange("duration", e.target.value)}
          placeholder="MM:SS"
          style={input}
        />
      </div>

      <textarea
        value={entry.notes}
        onChange={(e) => onChange("notes", e.target.value)}
        placeholder="Meta Notes"
        rows={2}
        style={textarea}
      />

      <input
        id={`image-upload-${entry.id}`}
        type="file"
        accept="image/*"
        onChange={(e) => onFileChange(e.target.files?.[0])}
        style={{ display: "none" }}
      />


      {entry.fileName && (
        <div style={{ marginTop: "8px", color: "#4b5563", fontSize: "12px" }}>
          {entry.fileName}
        </div>
      )}
    </div>
  );
}