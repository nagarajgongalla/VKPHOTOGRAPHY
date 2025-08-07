// === Show/hide service options on event checkbox toggle ===
document.querySelectorAll('.event-check').forEach(checkbox => {
  checkbox.addEventListener('change', function () {
    const target = document.getElementById(this.dataset.target);
    const serviceCheckboxes = target.querySelectorAll('input[type="checkbox"]');

    if (this.checked) {
      target.classList.add('visible');
      serviceCheckboxes.forEach(cb => cb.checked = true);
    } else {
      target.classList.remove('visible');
      serviceCheckboxes.forEach(cb => cb.checked = false);
    }
  });
});

// === PDF Generators for each section ===
function generateWeddingPDF() {
  generatePDF('wedding-section', 'Wedding Photography Quotation');
}
function generateBabyPDF() {
  generatePDF('baby-section', 'Baby Photography Quotation');
}
function generateCorporatePDF() {
  generatePDF('corporate-section', 'Corporate Photography Quotation');
}

// === Generic PDF generator ===
function generatePDF(sectionId, titleText) {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();

  const logoImg = new Image();
  logoImg.src = "logo.png";

  logoImg.onload = function () {
    doc.addImage(logoImg, "PNG", 15, 10, 25, 20);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(18);
    doc.setTextColor(0, 51, 102);
    doc.text("QUOTATION", pageWidth / 2, 20, { align: "center" });

    doc.setFontSize(9);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(50);
    doc.text(`Quote ID: #${Math.floor(Math.random() * 1000000)}`, pageWidth - 60, 16);
    doc.text(`Date: ${new Date().toLocaleDateString()}`, pageWidth - 60, 22);

    doc.setFontSize(12);
    doc.setTextColor(20);
    doc.setFont("helvetica", "bold");
    doc.text(titleText, 15, 40);

    let y = 50;
    doc.setFillColor(0, 51, 102);
    doc.setTextColor(255);
    doc.rect(15, y, pageWidth - 30, 10, 'F');
    doc.text("ID", 18, y + 7);
    doc.text("DESCRIPTION", 30, y + 7);
    doc.text("PRICE", pageWidth - 25, y + 7, { align: "right" });
    y += 14;

    let id = 1;
    let total = 0;

    document.querySelectorAll(`#${sectionId} .options.visible input[type=checkbox]:checked`).forEach(cb => {
      const label = cb.dataset.label;
      const price = parseInt(cb.dataset.price || "0");

      doc.setFontSize(10);
      doc.setTextColor(0);
      doc.setFont("helvetica", "normal");
      doc.text(String(id), 18, y);
      doc.text(label, 30, y);
      doc.text(`Rs.${price}`, pageWidth - 25, y, { align: "right" });

      total += price;
      id++;
      y += 8;
      if (y > 270) {
        doc.addPage();
        y = 20;
      }
    });

    const offer = Math.round(total * 0.15);
    const net = total - offer;

    y += 10;
    doc.setFontSize(11);
    doc.text(`Total: Rs.${total}`, pageWidth - 25, y, { align: "right" }); y += 6;
    doc.text(`Offer (15%): -Rs.${offer}`, pageWidth - 25, y, { align: "right" }); y += 6;
    doc.setFont("helvetica", "bold");
    doc.text(`Net: Rs.${net}`, pageWidth - 25, y, { align: "right" }); y += 12;

    doc.setFontSize(10);
    doc.setFont("helvetica", "italic");
    doc.text("Note: Please feel free to contact us for customized packages or other events.", 15, y); y += 10;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    doc.setTextColor(0, 102, 204);
    doc.text("Thank you for reaching out to VK Photography!", 15, y); y += 12;

    doc.setFontSize(10);
    doc.setTextColor(0);
    doc.text("Signature / Stamp:", 15, y + 10);
    doc.line(15, y + 12, 80, y + 12);

    doc.save(`${titleText.replace(/\s+/g, "_")}_Quote.pdf`);
  };
}
