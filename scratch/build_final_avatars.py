import sys
sys.path.append('/Users/macbook/Library/Python/3.13/lib/python/site-packages')
from PIL import Image, ImageDraw, ImageEnhance
import os

target_size = 256

# High precision crop boxes
crops = {
    # 01 (旧雨): 248x278 -> face & hoodie (176x176)
    1: (36, 24, 212, 200),
    
    # 02 (达令): 280x334 -> Kirito face, hair, sword (176x176), above badge
    2: (62, 28, 238, 204),
    
    # 03 (晔冬): 232x264 -> Elf girl (170x170), strictly inside circle
    3: (31, 41, 201, 211),
    
    # 04 (澈澈): 136x148 -> Boy with cap (104x104)
    4: (16, 18, 120, 122),
    
    # 05 (西巴老马): 122x134 -> Killua (96x96)
    5: (13, 16, 109, 112),
    
    # 06 (小土豆): 148x166 -> Rabbit girl (100x100), refined crop avoiding dark rim
    6: (24, 32, 124, 132),
    
    # 07 (狼颜知己): 166x172 -> Wolf smiling face (76x76), strictly below top badge & inside bottom circle
    7: (48, 66, 124, 142),
    
    # 08 (淡蓝君): 166x160 -> Jing Yuan (116x116)
    8: (25, 22, 141, 138),
    
    # 09 (所有美好的故事): 168x176 -> Cat in hat (116x116)
    9: (26, 30, 142, 146),
}

# Generate smooth anti-aliased circular mask
mask = Image.new('L', (target_size * 2, target_size * 2), 0)
draw = ImageDraw.Draw(mask)
draw.ellipse((0, 0, target_size * 2 - 1, target_size * 2 - 1), fill=255)
mask = mask.resize((target_size, target_size), Image.Resampling.LANCZOS)

for i in range(1, 10):
    src = Image.open(f'assets/avatars/{i:02d}.png').convert('RGBA')
    box = crops[i]
    cropped = src.crop(box)
    
    resized = cropped.resize((target_size, target_size), Image.Resampling.LANCZOS)
    enhancer = ImageEnhance.Sharpness(resized)
    sharpened = enhancer.enhance(1.22)
    
    final_img = Image.new('RGBA', (target_size, target_size), (0, 0, 0, 0))
    final_img.paste(sharpened, (0, 0), mask)
    
    dest_path = f'assets/avatars/{i:02d}.png'
    final_img.save(dest_path, 'PNG')
    print(f'Successfully built final avatar: {dest_path}')

