import cv2
import numpy as np

def detect_color(image_bytes):
    img = cv2.imdecode(np.frombuffer(image_bytes, np.uint8), cv2.IMREAD_COLOR)
    avg = img.mean(axis=0).mean(axis=0)
    b, g, r = avg

    if r > g and r > b:
        return "The object is red in color", "వస్తువు ఎరుపు రంగులో ఉంది"
    elif g > r and g > b:
        return "The object is green in color", "వస్తువు ఆకుపచ్చ రంగులో ఉంది"
    elif b > r and b > g:
        return "The object is blue in color", "వస్తువు నీలం రంగులో ఉంది"
    else:
        return "Color could not be identified", "రంగును గుర్తించలేకపోయాం"
