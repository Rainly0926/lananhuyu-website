import sys
sys.path.append('/Users/macbook/Library/Python/3.13/lib/python/site-packages')
from PIL import Image, ImageDraw, ImageEnhance

# Refine 06
src6 = Image.open('assets/avatars/06.png').convert('RGBA')
cropped6 = src6.crop((24, 32, 124, 132)) # 100x100
target_size = 256
resized6 = cropped6.resize((target_size, target_size), Image.Resampling.LANCZOS)
enhancer6 = ImageEnhance.Sharpness(resized6)
sharpened6 = enhancer6.enhance(1.2)

mask = Image.new('L', (target_size * 2, target_size * 2), 0)
draw = ImageDraw.Draw(mask)
draw.ellipse((0, 0, target_size * 2 - 1, target_size * 2 - 1), fill=255)
mask = mask.resize((target_size, target_size), Image.Resampling.LANCZOS)

out6 = Image.new('RGBA', (target_size, target_size), (0, 0, 0, 0))
out6.paste(sharpened6, (0, 0), mask)
out6.save('scratch/v3_clean/06_refined.png')

# Refine 07:
# Let's clone the forehead fur / sky over the badge, then crop cleanly centered on the wolf
src7 = Image.open('assets/avatars/07.png').convert('RGBA')
pixels7 = src7.load()

# In 07, forehead at y=70..75, x=75..95 is white/grey fur.
# Badge is y=28..65, x=60..110.
# The wolf's head top is around y=55..65.
# Let's see what is at (55, 65): blue sky!
# Let's fill the pink badge pixels with the surrounding sky (blue) and head fur (grey/white)
for y in range(25, 66):
    for x in range(55, 115):
        r, g, b, a = pixels7[x, y]
        # if pink or white badge text
        if (r > 190 and g < 110) or (r > 220 and g > 220 and b > 220 and y < 65):
            # If closer to center-bottom, it's the wolf's head fur
            if y >= 56 and 75 <= x <= 95:
                # wolf forehead fur: grey (60, 70, 80) or white (220, 220, 225)
                # blend from y=66 fur
                ref_color = pixels7[x, 66]
                pixels7[x, y] = ref_color
            else:
                # sky color: blue (45, 145, 230)
                pixels7[x, y] = (50, 145, 232, 255)

# Now crop cleanly inside circle (avoiding red ring):
# Center is (85, 95), radius ~ 46
# Box: x=[39, 131], y=[49, 141] (92x92)
cropped7 = src7.crop((39, 49, 131, 141))
resized7 = cropped7.resize((target_size, target_size), Image.Resampling.LANCZOS)
enhancer7 = ImageEnhance.Sharpness(resized7)
sharpened7 = enhancer7.enhance(1.2)

out7 = Image.new('RGBA', (target_size, target_size), (0, 0, 0, 0))
out7.paste(sharpened7, (0, 0), mask)
out7.save('scratch/v3_clean/07_refined.png')

print("Done refining 06 and 07")
