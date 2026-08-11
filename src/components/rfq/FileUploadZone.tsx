import React, { useState, useRef } from 'react';
import { Upload, FileText, X, CheckCircle, FileSpreadsheet, FileImage } from 'lucide-react';
import { UploadedFile } from '../../types';

interface FileUploadZoneProps {
  files: UploadedFile[];
  onFilesChange: (files: UploadedFile[]) => void;
}

export const FileUploadZone: React.FC<FileUploadZoneProps> = ({ files, onFilesChange }) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  };

  const handleFileSelection = (newFileList: FileList | null) => {
    if (!newFileList) return;
    const addedFiles: UploadedFile[] = Array.from(newFileList).map((file) => ({
      id: Math.random().toString(36).substring(2, 9),
      name: file.name,
      size: file.size,
      type: file.type,
      fileObj: file,
    }));
    onFilesChange([...files, ...addedFiles]);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files) {
      handleFileSelection(e.dataTransfer.files);
    }
  };

  const removeFile = (id: string) => {
    onFilesChange(files.filter((f) => f.id !== id));
  };

  const getFileIcon = (fileName: string) => {
    const ext = fileName.split('.').pop()?.toLowerCase();
    if (['xls', 'xlsx', 'csv'].includes(ext || '')) return <FileSpreadsheet className="w-5 h-5 text-brand-blue" />;
    if (['png', 'jpg', 'jpeg'].includes(ext || '')) return <FileImage className="w-5 h-5 text-brand-blue" />;
    return <FileText className="w-5 h-5 text-brand-blue" />;
  };

  return (
    <div className="space-y-4">
      {/* Drop Zone Box */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`border-2 border-dashed rounded-card p-8 text-center cursor-pointer transition-all duration-200 ${
          isDragOver
            ? 'border-brand-blue bg-brand-blue-light/50'
            : 'border-brand-border bg-brand-bg-alt hover:border-brand-blue/50 hover:bg-white'
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept=".pdf,.doc,.docx,.xls,.xlsx,.csv,.png,.jpg,.jpeg"
          onChange={(e) => handleFileSelection(e.target.files)}
          className="hidden"
        />

        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-3 shadow-subtle border border-brand-border">
          <Upload className="w-6 h-6 text-brand-blue" />
        </div>

        <h4 className="text-sm font-bold text-brand-navy mb-1">
          Drop procurement documents here or <span className="text-brand-blue underline">browse</span>
        </h4>
        <p className="text-xs text-brand-slate">
          Accepts PDF, Excel (XLSX, CSV), Word (DOCX), or images (PNG, JPG). Max 25MB per file.
        </p>
      </div>

      {/* Selected File List */}
      {files.length > 0 && (
        <div className="space-y-2">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-brand-slate block">
            ATTACHED DOCUMENTS ({files.length}):
          </span>
          <div className="space-y-2">
            {files.map((file) => (
              <div
                key={file.id}
                className="bg-white p-3 rounded-precise border border-brand-border flex items-center justify-between shadow-subtle"
              >
                <div className="flex items-center space-x-3 truncate">
                  <div className="w-8 h-8 bg-brand-blue-light rounded-precise flex items-center justify-center shrink-0">
                    {getFileIcon(file.name)}
                  </div>
                  <div className="truncate">
                    <p className="text-xs font-bold text-brand-navy truncate">{file.name}</p>
                    <p className="text-[10px] font-mono text-brand-slate">{formatFileSize(file.size)}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3 shrink-0">
                  <span className="inline-flex items-center space-x-1 text-[10px] font-mono bg-brand-sage text-brand-navy px-2 py-0.5 rounded-full font-semibold">
                    <CheckCircle className="w-3 h-3 text-brand-blue" />
                    <span>READY</span>
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      removeFile(file.id);
                    }}
                    className="p-1 text-brand-slate hover:text-red-600 transition-colors"
                    title="Remove file"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
