import fitz


def extract_text(file_path: str) -> str:
    """Extract text from a PDF file using PyMuPDF."""
    doc = fitz.open(file_path)
    pages = []
    for page in doc:
        text = page.get_text()
        pages.append(text)
    doc.close()

    raw = "\n".join(pages)
    return _clean_text(raw)


def _clean_text(text: str) -> str:
    """Normalize whitespace and clean up extracted text."""
    import re

    # Replace multiple newlines with a single one
    text = re.sub(r"\n{3,}", "\n\n", text)
    # Replace multiple spaces with a single one
    text = re.sub(r" {2,}", " ", text)
    # Strip leading/trailing whitespace per line
    lines = [line.strip() for line in text.split("\n")]
    text = "\n".join(lines)
    return text.strip()
