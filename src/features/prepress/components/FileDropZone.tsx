import React, {useCallback, useRef, useState} from 'react';

interface Props {
  onFiles: (files: File[]) => void;
  multiple?: boolean;
  maxFiles?: number;
  hint?: string;
}

export default function FileDropZone({
  onFiles,
  multiple = false,
  maxFiles = 6,
  hint = '仅使用 PDF 第 1 页，尺寸取自 Adobe Illustrator 裁切框',
}: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const acceptFiles = useCallback(
    (list: FileList | null) => {
      if (!list || list.length === 0) return;
      const pdfs = Array.from(list).filter(
        (file) => file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf'),
      );
      if (pdfs.length === 0) {
        setError('请选择 PDF 文件');
        return;
      }
      if (!multiple && pdfs.length > 1) {
        setError('一次只能上传一个 PDF 文件');
        return;
      }
      const limited = pdfs.slice(0, maxFiles);
      setError(pdfs.length > maxFiles ? `最多支持 ${maxFiles} 个文件，已取前 ${maxFiles} 个` : null);
      onFiles(limited);
    },
    [maxFiles, multiple, onFiles],
  );

  return (
    <div>
      <div
        className={`pp-dropzone${dragging ? ' is-dragging' : ''}`}
        role="button"
        tabIndex={0}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') inputRef.current?.click();
        }}
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(event) => {
          event.preventDefault();
          setDragging(false);
          acceptFiles(event.dataTransfer.files);
        }}
      >
        <div className="pp-dropzone-icon">📄</div>
        <div className="pp-dropzone-title">
          {multiple ? '点击或拖拽多个 PDF 到此处' : '点击或拖拽 PDF 到此处'}
        </div>
        <p className="pp-dropzone-hint">{hint}</p>
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="application/pdf,.pdf"
        multiple={multiple}
        hidden
        onChange={(event) => {
          acceptFiles(event.target.files);
          event.target.value = '';
        }}
      />
      {error && <div className="pp-note is-warning" style={{marginTop: '0.5rem'}}>{error}</div>}
    </div>
  );
}
