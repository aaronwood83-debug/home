import os
from fpdf import FPDF
from datetime import datetime
from dotenv import load_dotenv

class PDFGenerator:
    """Generates PDF cover letters"""

    def __init__(self):
        load_dotenv()
        self.name = os.getenv("YOUR_NAME", "Aaron Wood")
        self.email = os.getenv("YOUR_EMAIL", "")
        self.phone = os.getenv("YOUR_PHONE", "")
        self.address = os.getenv("YOUR_ADDRESS", "")

    def create_cover_letter_pdf(self, cover_letter_text: str, output_path: str,
                                company: str = "", position: str = ""):
        """Create a professional PDF cover letter"""

        pdf = FPDF()
        pdf.add_page()
        pdf.set_auto_page_break(auto=True, margin=15)

        # Header with contact information
        pdf.set_font("Arial", "B", 12)
        pdf.cell(0, 6, self.name, ln=True, align="L")

        pdf.set_font("Arial", "", 10)
        if self.address:
            pdf.cell(0, 5, self.address, ln=True, align="L")
        if self.phone:
            pdf.cell(0, 5, f"Phone: {self.phone}", ln=True, align="L")
        if self.email:
            pdf.cell(0, 5, f"Email: {self.email}", ln=True, align="L")

        # Date
        pdf.ln(5)
        pdf.cell(0, 5, datetime.now().strftime("%B %d, %Y"), ln=True, align="L")

        # Space before letter body
        pdf.ln(10)

        # Cover letter body
        pdf.set_font("Arial", "", 11)

        # Process the cover letter text
        # Remove any existing header info that might be in the AI-generated text
        lines = cover_letter_text.split('\n')

        for line in lines:
            line = line.strip()
            if line:
                # Use multi_cell for text wrapping
                pdf.multi_cell(0, 6, line)
                pdf.ln(2)  # Small space between paragraphs

        # Save the PDF
        pdf.output(output_path)

    def generate(self, cover_letter_text: str, company: str = "", position: str = "",
                 output_dir: str = "cover_letters") -> str:
        """Generate PDF and return the file path"""

        # Create output directory if it doesn't exist
        os.makedirs(output_dir, exist_ok=True)

        # Generate filename
        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        if company:
            safe_company = "".join(c for c in company if c.isalnum() or c in (' ', '-', '_')).rstrip()
            safe_company = safe_company.replace(' ', '_')
            filename = f"aaron_wood_cover_letter_{safe_company}_{timestamp}.pdf"
        else:
            filename = f"aaron_wood_cover_letter_{timestamp}.pdf"

        output_path = os.path.join(output_dir, filename)

        # Create the PDF
        self.create_cover_letter_pdf(cover_letter_text, output_path, company, position)

        return output_path
