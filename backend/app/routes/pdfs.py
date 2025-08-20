from fastapi import APIRouter, UploadFile, File, Form, HTTPException, Depends
from typing import Optional, List
from ..utils.pdf_processor import process_pdf_file
from ..core.ingest import ingest_pdf

router = APIRouter()

@router.post("/upload-pdf/")
async def upload_pdf(
    file: UploadFile = File(...),
    title: Optional[str] = Form(None),
    subject: Optional[str] = Form(None),
    source_id: Optional[str] = Form(None)
):
    """
    Upload and process a PDF file
    
    Args:
        file: The PDF file to upload
        title: Optional title for the document
        subject: Optional subject category
        source_id: Optional custom source ID
        
    Returns:
        Status of the ingestion process
    """
    if not file.filename.lower().endswith('.pdf'):
        raise HTTPException(status_code=400, detail="File must be a PDF")
    
    try:
        # Process the PDF file
        pdf_data = process_pdf_file(
            pdf_file=file,
            source_id=source_id,
            title=title,
            subject=subject
        )
        
        # Ingest the processed PDF
        result = ingest_pdf(pdf_data)
        
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error processing PDF: {str(e)}")

@router.post("/upload-multiple-pdfs/")
async def upload_multiple_pdfs(
    files: List[UploadFile] = File(...),
    subject: Optional[str] = Form(None)
):
    """
    Upload and process multiple PDF files
    
    Args:
        files: List of PDF files to upload
        subject: Optional subject category for all files
        
    Returns:
        Status of the ingestion process for each file
    """
    results = []
    
    for file in files:
        if not file.filename.lower().endswith('.pdf'):
            results.append({
                "filename": file.filename,
                "status": "error",
                "message": "File must be a PDF"
            })
            continue
        
        try:
            # Process the PDF file
            pdf_data = process_pdf_file(
                pdf_file=file,
                subject=subject
            )
            
            # Ingest the processed PDF
            result = ingest_pdf(pdf_data)
            results.append({
                "filename": file.filename,
                **result
            })
        except Exception as e:
            results.append({
                "filename": file.filename,
                "status": "error",
                "message": f"Error processing PDF: {str(e)}"
            })
    
    return {"results": results}
