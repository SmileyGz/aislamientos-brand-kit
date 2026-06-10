import './style.css';

document.addEventListener('DOMContentLoaded', () => {
  const toast = document.getElementById('toast');
  
  const showToast = (message) => {
    toast.textContent = message;
    toast.classList.remove('hidden');
    setTimeout(() => {
      toast.classList.add('hidden');
    }, 2500);
  };

  // Color Copying
  const colorSwatches = document.querySelectorAll('.color-swatch');
  colorSwatches.forEach(swatch => {
    swatch.addEventListener('click', () => {
      const hex = swatch.getAttribute('data-hex');
      navigator.clipboard.writeText(hex).then(() => {
        showToast(`Copiado: ${hex}`);
      });
    });
  });

  // Typography Preview
  const typeInput = document.getElementById('type-input');
  const previewH1 = document.getElementById('preview-h1');
  const previewP = document.getElementById('preview-p');

  if (typeInput) {
    typeInput.addEventListener('input', (e) => {
      const text = e.target.value || 'Aislamientos y Forros del Caribe';
      previewH1.textContent = text;
      previewP.textContent = text;
    });
  }

  // Copywriting Sections
  const copyBtns = document.querySelectorAll('.copy-btn');
  copyBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-target');
      const textToCopy = document.getElementById(targetId).textContent;
      navigator.clipboard.writeText(textToCopy).then(() => {
        showToast('Texto copiado al portapapeles');
      });
    });
  });
});
