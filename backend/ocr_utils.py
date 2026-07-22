import re
import fitz  # PyMuPDF
import pytesseract
from PIL import Image
import os

def clean_extracted_text(text: str) -> str:
    """Clean the extracted text by removing extra whitespace and unprintable characters."""
    if not text:
        return ""
    # Remove non-printable characters
    text = re.sub(r'[^\x00-\x7F]+', ' ', text)
    # Replace multiple spaces with a single space
    text = re.sub(r' +', ' ', text)
    # Replace multiple newlines with a double newline
    text = re.sub(r'\n{3,}', '\n\n', text)
    return text.strip()

def extract_text_from_image(filepath: str) -> str:
    """Extract text from an image using pytesseract."""
    try:
        image = Image.open(filepath)
        text = pytesseract.image_to_string(image)
        return clean_extracted_text(text)
    except Exception as e:
        error_msg = f"Error extracting text from image: {e}"
        print(error_msg)
        return error_msg

def extract_text_from_pdf(filepath: str) -> str:
    """
    Extract text from a PDF. If a page has little to no text, 
    assume it's a scanned page and fallback to OCR.
    """
    extracted_text = []
    try:
        doc = fitz.open(filepath)
        for page_num in range(len(doc)):
            page = doc.load_page(page_num)
            text = page.get_text()
            
            # If little text is found, fallback to OCR
            if len(text.strip()) < 50:
                pix = page.get_pixmap(dpi=300) # Higher DPI for better OCR
                # Convert PyMuPDF pixmap to PIL Image
                mode = "RGBA" if pix.alpha else "RGB"
                img = Image.frombytes(mode, [pix.width, pix.height], pix.samples)
                ocr_text = pytesseract.image_to_string(img)
                extracted_text.append(ocr_text)
            else:
                extracted_text.append(text)
                
        full_text = "\n\n".join(extracted_text)
        return clean_extracted_text(full_text)
    except Exception as e:
        error_msg = f"Error extracting text from PDF: {e}"
        print(error_msg)
        return error_msg

def process_document(filepath: str) -> str:
    """Process a document and return its extracted text."""
    ext = os.path.splitext(filepath)[1].lower()
    if ext == '.pdf':
        return extract_text_from_pdf(filepath)
    elif ext in ['.jpg', '.jpeg', '.png']:
        return extract_text_from_image(filepath)
    else:
        return ""
