"""
Utility for processing PDF files
"""
import os
import tempfile
from typing import List, Dict, Any, Optional
from pypdf import PdfReader


def extract_text_from_pdf(pdf_file_path: str) -> str:
    """
    Extract text content from a PDF file
    
    Args:
        pdf_file_path: Path to the PDF file
        
    Returns:
        Extracted text from the PDF
    """
    try:
        reader = PdfReader(pdf_file_path)
        text = ""
        
        # Extract metadata if available
        metadata = reader.metadata
        if metadata:
            if metadata.title:
                text += f"Title: {metadata.title}\n\n"
            if metadata.author:
                text += f"Author: {metadata.author}\n\n"
            if metadata.subject:
                text += f"Subject: {metadata.subject}\n\n"
                
        # Process each page
        for i, page in enumerate(reader.pages):
            page_text = page.extract_text()
            if page_text:
                text += f"--- Page {i+1} ---\n{page_text}\n\n"
        
        return text
    except Exception as e:
        raise Exception(f"Error extracting text from PDF: {str(e)}")


def process_pdf_file(
    pdf_file: Any,
    source_id: Optional[str] = None,
    title: Optional[str] = None,
    subject: Optional[str] = None
) -> Dict[str, Any]:
    """
    Process an uploaded PDF file and extract its content
    
    Args:
        pdf_file: The uploaded PDF file object
        source_id: Optional custom source ID
        title: Optional title for the document
        subject: Optional subject category
        
    Returns:
        Dictionary with processed PDF information
    """
    # Create a temporary file to store the uploaded PDF
    with tempfile.NamedTemporaryFile(delete=False, suffix='.pdf') as temp_file:
        temp_file.write(pdf_file.read())
        temp_file_path = temp_file.name
    
    try:
        # Extract text from the PDF
        extracted_text = extract_text_from_pdf(temp_file_path)
        
        # Generate source_id if not provided
        if not source_id:
            base_filename = os.path.basename(pdf_file.filename)
            source_id = f"pdf_{base_filename.replace('.pdf', '').replace(' ', '_').lower()}"
        
        # Extract title from PDF metadata if not provided
        if not title:
            reader = PdfReader(temp_file_path)
            if reader.metadata and reader.metadata.title:
                title = reader.metadata.title
            else:
                # Use filename as title if metadata title not available
                title = os.path.basename(pdf_file.filename).replace('.pdf', '')
        
        # Extract subject from PDF metadata if not provided
        if not subject and reader.metadata and reader.metadata.subject:
            subject = reader.metadata.subject
        
        return {
            "source_id": source_id,
            "title": title,
            "subject": subject,
            "text": extracted_text,
            "filename": pdf_file.filename
        }
    
    finally:
        # Clean up the temporary file
        if os.path.exists(temp_file_path):
            os.remove(temp_file_path)
