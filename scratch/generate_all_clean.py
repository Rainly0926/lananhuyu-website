import sys
sys.path.append('/Users/macbook/Library/Python/3.13/lib/python/site-packages')
from PIL import Image, ImageDraw, ImageEnhance, ImageFilter
import os

os.makedirs('scratch/v3_clean', exist_ok=True)

# Precise coordinates for 100% clean character portrait (zero badges, zero red rings, zero dark corners)
crops = {
    # 01 (旧雨): 248x278 -> crop face & hoodie (176x176)
    1: (36, 24, 212, 200),
    
    # 02 (达令): 280x334 -> Kirito face, hair, and sword (176x176), strictly above bottom badge (y < 215)
    2: (62, 28, 238, 204),
    
    # 03 (晔冬): 232x264 -> Elf girl (170x170), strictly inside circle
    3: (31, 41, 201, 211),
    
    # 04 (澈澈): 136x148 -> Boy with cap (104x104), strictly inside circle
    4: (16, 18, 120, 122),
    
    # 05 (西巴老马): 122x134 -> Killua (96x96), strictly inside circle
    5: (13, 16, 109, 112),
    
    # 06 (小土豆): 148x166 -> Rabbit girl (108x108), strictly inside circle
    6: (20, 26, 128, 134),
    
    # 07 (狼颜知己): 166x172 -> Wolf smiling face and paw (94x94), strictly below top badge (y > 65)
    7: (38, 67, 132, 161),
    
    # 08 (淡蓝君): 166x160 -> Jing Yuan (116x116), strictly inside circle
    8: (25, 22, 141, 138),
    
    # 09 (所有美好的故事): 168x176 -> Cat in hat (116x116), strictly inside circle
    9: (26, 30, 142, 146),
}

target_size = 256

for i in range(1, 10):
    src = Image.open(f'assets/avatars/{i:02d}.png').convert('RGBA')
    box = crops[i]
    cropped = src.crop(box)
    
    # High-quality resize
    resized = cropped.resize((target_size, target_size), Image.Resampling.LANCZOS)
    
    # Subtle sharpening filter to make smaller original avatars look crisp
    enhancer = ImageEnhance.Sharpness(resized)
    sharpened = enhancer.enhance(1.25)
    
    # Create circular mask for clean edges
    mask = Image.new('L', (target_size * 2, target_size * 2), 0)
    draw = ImageDraw.Draw(mask)
    draw.ellipse((0, 0, target_size * 2 - 1, target_size * 2 - 1), fill=255)
    mask = mask.resize((target_size, target_size), Image.Resampling.LANCZOS)
    
    output = Image.new('RGBA', (target_size, target_size), (0, 0, 0, 0))
    output.paste(sharpened, (0, 0), mask)
    
    out_path = f'scratch/v3_clean/{i:02d}.png'
    output.save(out_path, 'PNG')
    print(f'Done {i:02d}: {box} -> {out_path}')
