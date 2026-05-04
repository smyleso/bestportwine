#!/usr/bin/env python3
"""Remove background from a bottle image and save as PNG."""
import sys
from rembg import remove
from PIL import Image
import io

def process_bottle(input_path, output_path, target_height=500):
    with open(input_path, 'rb') as f:
        input_data = f.read()

    output_data = remove(input_data)
    img = Image.open(io.BytesIO(output_data))

    # Resize to consistent height maintaining aspect ratio
    ratio = target_height / img.height
    new_width = int(img.width * ratio)
    img = img.resize((new_width, target_height), Image.LANCZOS)

    # Save as PNG with transparency
    img.save(output_path, 'PNG', optimize=True)
    print(f"OK: {output_path} ({new_width}x{target_height})")

if __name__ == '__main__':
    if len(sys.argv) < 3:
        print("Usage: process-bottle.py input.jpg output.png")
        sys.exit(1)
    process_bottle(sys.argv[1], sys.argv[2])
