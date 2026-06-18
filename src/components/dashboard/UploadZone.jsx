import { useRef, useState, useCallback } from "react";
import { formatBytes } from "../../utils/formatters";
import ProgressBar from "../ui/ProgressBar";
import Button from "../ui/Button";

const ALLOWED_TYPES = [
  "application/pdf",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  "application/zip",
  "image/png",
  "image/jpeg",
  "text/plain"
];
const MAX_SIZE = 100 * 1024 * 1024;

export default function UploadZone({ onUpload, uploading, progress }) {
  const inputRef = useRef(null);
  const [dragOver, setDragOver] = useState(false);
  const [file, setFile] = useState(null);
  const [fileError, setFileError] = useState("");

  function validate(f) {
    if (!ALLOWED_TYPES.includes(f.type)) {
      setFileError(`File type not allowed: ${f.type || "unknown"}`);
      return false;
    }
    if (f.size > MAX_SIZE) {
      setFileError(`File too large. Maximum size is 100 MB.`);
      return false;
    }
    setFileError("");
    return true;
  }

  function handleFile(f) {
    if (validate(f)) setFile(f);
    else setFile(null);
  }

  const onDrop = useCallback((e) => {
    e.preventDefault();
    setDragOver(false);
    const dropped = e.dataTransfer.files[0];
    if (dropped) handleFile(dropped);
  }, []);

  const onDragOver = useCallback((e) => {
    e.preventDefault();
    setDragOver(true);
  }, []);

  const onDragLeave = () => setDragOver(false);

  function onInputChange(e) {
    const selected = e.target.files[0];
    if (selected) handleFile(selected);
  }

  function handleUpload() {
    if (file) onUpload(file);
  }

  function clearFile() {
    setFile(null);
    setFileError("");
    if (inputRef.current) inputRef.current.value = "";
  }

  return (
    <div className="space-y-4">
      <div
        className={`upload-zone ${dragOver ? "drag-over" : ""}`}
        onDrop={onDrop}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onClick={() => !file && inputRef.current?.click()}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === "Enter" && !file && inputRef.current?.click()}
      >
        <input
          ref={inputRef}
          type="file"
          className="hidden"
          accept={ALLOWED_TYPES.join(",")}
          onChange={onInputChange}
          id="file-upload-input"
        />

        {!file ? (
          <>
            <div className="w-16 h-16 rounded-2xl bg-brand-600/15 border border-brand-600/30 flex items-center justify-center">
              <svg className="w-8 h-8 text-brand-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                  d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
            </div>
            <div className="text-center">
              <p className="text-slate-200 font-medium">Drop file here or <span className="text-brand-400">browse</span></p>
              <p className="text-xs text-slate-500 mt-1">PDF, DOCX, XLSX, PPTX, ZIP, PNG, JPG, TXT · Max 100 MB</p>
            </div>
          </>
        ) : (
          <div className="text-center space-y-2 w-full max-w-xs" onClick={(e) => e.stopPropagation()}>
            <div className="w-14 h-14 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center mx-auto">
              <svg className="w-7 h-7 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <p className="text-slate-200 font-medium text-sm truncate px-4">{file.name}</p>
            <p className="text-xs text-slate-500">{formatBytes(file.size)}</p>
          </div>
        )}
      </div>

      {fileError && (
        <p className="text-xs text-red-400 flex items-center gap-1.5">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm.75 14.25h-1.5v-1.5h1.5v1.5zm0-3h-1.5V7.5h1.5v5.75z"/>
          </svg>
          {fileError}
        </p>
      )}

      {uploading && (
        <ProgressBar value={progress} label="Uploading & encrypting…" />
      )}

      {file && !uploading && (
        <div className="flex gap-2">
          <Button onClick={handleUpload} className="flex-1">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
            </svg>
            Upload Encrypted
          </Button>
          <Button variant="ghost" onClick={clearFile}>Clear</Button>
        </div>
      )}
    </div>
  );
}
