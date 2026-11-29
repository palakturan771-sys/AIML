import pytesseract

pytesseract.pytesseract.tesseract_cmd = (
    r"C:\Program Files\Tesseract-OCR\tesseract.exe"
)

print("Tesseract Version:", pytesseract.get_tesseract_version())
print("OCR is working successfully!")