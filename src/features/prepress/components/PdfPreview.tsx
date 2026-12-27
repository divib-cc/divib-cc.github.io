import React from 'react';
import {downloadPdfBytes} from '../pdf/document';

interface Props {
  url: string | null;
  bytes: Uint8Array | null;
  filename: string;
  busy?: boolean;
  error?: string | null;
  emptyText?: string;
}

export default function PdfPreview({
  url,
  bytes,
  filename,
  busy = false,
  error = null,
  emptyText = '上传 PDF 后自动生成预览',
}: Props) {
  return (
    <div className="pp-preview">
      <div className="pp-preview-bar">
        <strong>PDF 预览</strong>
        <button
          type="button"
          className="button button--primary button--sm"
          disabled={!bytes}
          onClick={() => bytes && downloadPdfBytes(bytes, filename)}
        >
          下载 PDF
        </button>
      </div>
      {error ? (
        <div className="pp-empty">
          <div className="pp-empty-icon">⚠️</div>
          <div>{error}</div>
        </div>
      ) : busy ? (
        <div className="pp-empty">
          <div className="pp-empty-icon">⏳</div>
          <div>正在生成 PDF…</div>
        </div>
      ) : url ? (
        <iframe className="pp-preview-frame" src={url} title="PDF 预览" />
      ) : (
        <div className="pp-empty">
          <div className="pp-empty-icon">📄</div>
          <div>{emptyText}</div>
        </div>
      )}
    </div>
  );
}
