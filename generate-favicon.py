#!/usr/bin/env python3
from PIL import Image, ImageDraw, ImageFont

def create_favicon(size, filename):
    # Create image with red background
    img = Image.new('RGB', (size, size), color='#DC2626')  # Red color
    draw = ImageDraw.Draw(img)

    # Draw white circle
    margin = size // 10
    draw.ellipse([margin, margin, size-margin, size-margin], fill='#DC2626')

    # Create circular mask
    mask = Image.new('L', (size, size), 0)
    mask_draw = ImageDraw.Draw(mask)
    mask_draw.ellipse([0, 0, size, size], fill=255)

    # Apply mask to create circle
    output = Image.new('RGBA', (size, size), (220, 38, 38, 255))
    draw = ImageDraw.Draw(output)

    # Draw the letter 'A' in white
    try:
        # Try to use a nice font
        font_size = int(size * 0.6)
        font = ImageFont.truetype("/System/Library/Fonts/Helvetica.ttc", font_size)
    except:
        font = ImageFont.load_default()

    # Get text bounding box and center it
    text = "A"
    bbox = draw.textbbox((0, 0), text, font=font)
    text_width = bbox[2] - bbox[0]
    text_height = bbox[3] - bbox[1]

    x = (size - text_width) // 2 - bbox[0]
    y = (size - text_height) // 2 - bbox[1]

    draw.text((x, y), text, fill='white', font=font)

    output.save(filename)
    print(f"Created {filename}")

# Generate all sizes
create_favicon(180, 'public/apple-touch-icon.png')
create_favicon(32, 'public/favicon-32x32.png')
create_favicon(16, 'public/favicon-16x16.png')

# Also create .ico file (32x32)
img_32 = Image.open('public/favicon-32x32.png')
img_32.save('public/favicon.ico', format='ICO', sizes=[(32, 32)])
print("Created public/favicon.ico")
