import { useState, useRef } from 'react';
import { ArrowLeft, Download, Terminal, Eye, PenLine } from 'lucide-react';
import BuilderForm from './BuilderForm';
import ResumePaper from './ResumePaper';
import './Builder.css';

export default function Builder({ resume, setResume, onBack }) {
  const [mobileView, setMobileView] = useState('edit'); // 'edit' | 'preview'
  const [exporting, setExporting] = useState(false);
  const paperRef = useRef(null);

  async function handleExportPdf() {
    setExporting(true);
    try {
      const { default: jsPDF } = await import('jspdf');
      const { default: html2canvas } = await import('html2canvas');
      const node = paperRef.current;
      const canvas = await html2canvas(node, { scale: 2, backgroundColor: '#ffffff', useCORS: true });

      const pdf = new jsPDF({ unit: 'pt', format: 'a4' });
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();

      // Scale factor from canvas pixels to PDF points, fitting full width.
      const ratio = pageWidth / canvas.width;
      const sliceHeightPx = pageHeight / ratio; // how many canvas px fit one PDF page

      const totalPages = Math.max(1, Math.ceil(canvas.height / sliceHeightPx));

      for (let i = 0; i < totalPages; i += 1) {
        const sliceY = i * sliceHeightPx;
        const remainingPx = canvas.height - sliceY;
        const thisSliceHeightPx = Math.min(sliceHeightPx, remainingPx);
        if (thisSliceHeightPx <= 1) break; // skip negligible/empty trailing slivers

        const sliceCanvas = document.createElement('canvas');
        sliceCanvas.width = canvas.width;
        sliceCanvas.height = thisSliceHeightPx;
        const ctx = sliceCanvas.getContext('2d');
        ctx.drawImage(
          canvas,
          0, sliceY, canvas.width, thisSliceHeightPx,
          0, 0, canvas.width, thisSliceHeightPx
        );

        const imgData = sliceCanvas.toDataURL('image/png');
        if (i > 0) pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, 0, pageWidth, thisSliceHeightPx * ratio);
      }

      const fileName = `${(resume.contact.fullName || 'resume').trim().replace(/\s+/g, '_')}_Resume.pdf`;
      pdf.save(fileName);
    } catch (err) {
      console.error('PDF export failed', err);
    } finally {
      setExporting(false);
    }
  }

  return (
    <div className="bd">
      <header className="bd-topbar">
        <button className="bd-back" onClick={onBack}>
          <ArrowLeft size={15} />
          <span>Change role</span>
        </button>

        <div className="bd-topbar__center">
          <Terminal size={14} />
          <span className="bd-topbar__role">{resume.roleLabel || 'Resume'}</span>
        </div>

        <div className="bd-topbar__actions">
          <div className="bd-mobile-toggle">
            <button
              className={mobileView === 'edit' ? 'is-active' : ''}
              onClick={() => setMobileView('edit')}
            >
              <PenLine size={13} /> Edit
            </button>
            <button
              className={mobileView === 'preview' ? 'is-active' : ''}
              onClick={() => setMobileView('preview')}
            >
              <Eye size={13} /> Preview
            </button>
          </div>
          <button className="bd-export" onClick={handleExportPdf} disabled={exporting}>
            <Download size={14} />
            {exporting ? 'Exporting…' : 'Export PDF'}
          </button>
        </div>
      </header>

      <div className="bd-body">
        <div className={`bd-pane bd-pane--form dark-scroll ${mobileView === 'edit' ? 'is-visible-mobile' : ''}`}>
          <BuilderForm resume={resume} setResume={setResume} />
        </div>

        <div className={`bd-pane bd-pane--preview dark-scroll ${mobileView === 'preview' ? 'is-visible-mobile' : ''}`}>
          <div className="bd-preview-wrap">
            <div ref={paperRef}>
              <ResumePaper resume={resume} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
