import sys
sys.path.append('/Users/macbook/Library/Python/3.13/lib/python/site-packages')
from PIL import Image, ImageFilter

im = Image.open('assets/avatars/07.png').convert('RGBA')
w, h = im.size

# Let's inspect the avatar circle:
# The avatar circle center is approximately (85, 96), radius ~ 58
# The pink badge is at y=28..66, x=50..120
# Let's see what is inside the badge
for y in range(25, 70):
    for x in range(40, 130):
        r, g, b, a = im.getpixel((x, y))
        # Pink badge or white text in badge
        if (r > 190 and g < 100) or (r > 230 and g > 230 and b > 230 and y < 65):
            # Calculate gradient between blue sky at x=45 and x=125
            # Sky color is around (45, 150, 235)
            # Add subtle noise or gradient
            im.putpixel((x, y), (48, 152, 238, 255))

im.save('scratch/inpaint_07_v2.png')
print('Done inpaint 07')
