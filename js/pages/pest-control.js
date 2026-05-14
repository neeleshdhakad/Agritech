/* ============================================
   Agritech — Pest Control JS
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  initDragAndDrop();
});

/* ── Scan Dropzone Drag & Drop ── */
function initDragAndDrop() {
  const dropzone = document.querySelector('.scan-dropzone__inner');
  if (!dropzone) return;

  ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
    dropzone.addEventListener(eventName, preventDefaults, false);
  });

  function preventDefaults(e) {
    e.preventDefault();
    e.stopPropagation();
  }

  ['dragenter', 'dragover'].forEach(eventName => {
    dropzone.addEventListener(eventName, () => {
      dropzone.style.borderColor = '#16a34a';
      dropzone.style.background = '#f0fdf4';
    }, false);
  });

  ['dragleave', 'drop'].forEach(eventName => {
    dropzone.addEventListener(eventName, () => {
      dropzone.style.borderColor = '';
      dropzone.style.background = '';
    }, false);
  });

  dropzone.addEventListener('drop', (e) => {
    const dt = e.dataTransfer;
    const files = dt.files;
    
    if (files.length) {
      // Simulate processing
      const btn = dropzone.querySelector('.btn-dark');
      const originalText = btn.textContent;
      btn.textContent = 'Uploading...';
      btn.style.pointerEvents = 'none';
      btn.style.opacity = '0.7';
      
      setTimeout(() => {
        btn.textContent = 'Analysis Complete';
        setTimeout(() => {
          btn.textContent = originalText;
          btn.style.pointerEvents = '';
          btn.style.opacity = '';
        }, 2000);
      }, 1500);
    }
  }, false);
}
