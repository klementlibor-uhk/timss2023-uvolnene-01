'use strict';

// Remove the name kept by versions up to 14 when upgrading an existing tab.
try {
  sessionStorage.removeItem('timss-test1-name');
} catch {
  // The test also works when browser storage is disabled.
}

let pupilName = '';

function askPrintName(openPreview) {
  const dialog = document.querySelector('#print-name-dialog');
  const field = dialog.querySelector('input');
  field.value = pupilName;
  dialog.querySelector('form').onsubmit = event => {
    event.preventDefault();
    pupilName = field.value.trim();
    dialog.close();
    openPreview();
  };
  dialog.showModal();
  field.select();
}

const printNameDialog = document.querySelector('#print-name-dialog');
if (printNameDialog) {
  printNameDialog.querySelector('[data-back]').onclick = () => printNameDialog.close();
  printNameDialog.addEventListener('close', () => {
    printNameDialog.querySelector('input').value = '';
  });
  window.addEventListener('pagehide', () => {
    pupilName = '';
    printNameDialog.querySelector('input').value = '';
    if (printNameDialog.open) printNameDialog.close();
    document.querySelector('#portfolio .portfolio-name')?.remove();
    if (finished) prepareCertificate();
  });
}
