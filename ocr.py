import pytesseract
from PIL import Image
import io

def read_text(image_bytes):
    image = Image.open(io.BytesIO(image_bytes))
    text = pytesseract.image_to_string(image, lang="eng+tel")
    return text.strip()
