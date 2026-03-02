from PIL import Image, ImageOps, ImageDraw

# Load the original image
img = Image.open(r'C:\Users\david\Downloads\Forgelock-Logo.png').convert('RGBA')

# Invert colors
inverted = ImageOps.invert(img.convert('RGB')).convert('RGBA')
if img.mode == 'RGBA':
    inverted.putalpha(img.split()[3])

# Resize to 512x512
size = 512
resized = inverted.resize((size, size), Image.Resampling.LANCZOS)

# Create rounded corner mask
mask = Image.new('L', (size, size), 0)
draw = ImageDraw.Draw(mask)
radius = 90
draw.rounded_rectangle([(0, 0), (size, size)], radius=radius, fill=255)

# Create final image with black background
final = Image.new('RGBA', (size, size), (0, 0, 0, 255))
final.paste(resized, (0, 0), resized)
final.putalpha(mask)

# Save as icon.png
final.save(r'c:\Users\david\Desktop\Development\personal-website\forgelock-main\app\icon.png')
print("Favicon created successfully!")
