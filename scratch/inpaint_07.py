import sys
sys.path.append('/Users/macbook/Library/Python/3.13/lib/python/site-packages')
from PIL import Image

im = Image.open('assets/avatars/07.png').convert('RGB')
pixels = im.load()

# In 07.png, the badge is roughly x=50..115, y=30..68
# Let's inspect the sky color at x=45, y=45:
sky_color = pixels[45, 45]
print("Sky color at (45,45):", sky_color)

# Replace pink badge pixels and badge text with sky blue
for y in range(25, 72):
    for x in range(48, 118):
        r, g, b = pixels[x, y]
        # Pink badge or white text inside badge
        if (r > 190 and g < 100) or (r > 220 and g > 220 and b > 220):
            # blend with sky color
            pixels[x, y] = sky_color

im.save('scratch/inpaint_07.png')
print("Saved scratch/inpaint_07.png")
