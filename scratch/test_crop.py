import sys
sys.path.append('/Users/macbook/Library/Python/3.13/lib/python/site-packages')
from PIL import Image, ImageDraw, ImageFilter
import os

os.makedirs('scratch/cleaned', exist_ok=True)

# Let's inspect each image and find best crop box
# Format: (left, top, right, bottom)
# We want square crop focusing on character face and avoiding any "直播中" badge or dark borders.
crops = {
    # 01 (旧雨): 248x278. Face is in upper-mid. Badge is y=210..260. Red ring is at edges.
    # Safe square: x=[35, 215], y=[25, 205] -> 180x180
    1: (35, 22, 215, 202),
    
    # 02 (达令): 280x334. Kirito face and sword. Badge is y=220..300.
    # Safe square: x=[45, 245], y=[40, 240] -> 200x200
    2: (45, 45, 235, 235),
    
    # 03 (晔冬): 232x264. Elf girl. Dark border outside circle (radius ~ 100, center ~ (116, 126))
    # Safe square: x=[22, 32, 210, 220] -> 188x188
    3: (22, 32, 210, 220),
    
    # 04 (澈澈): 136x148. Anime boy cap. Circle center ~ (68, 70).
    # Safe square: x=[12, 14, 124, 126] -> 112x112
    4: (12, 14, 124, 126),
    
    # 05 (西巴老马): 122x134. Killua. Circle center ~ (61, 64).
    # Safe square: x=[8, 12, 114, 118] -> 106x106
    5: (8, 12, 114, 118),
    
    # 06 (小土豆): 148x166. Rabbit girl. Circle center ~ (74, 80).
    # Safe square: x=[16, 22, 134, 140] -> 118x118
    6: (16, 22, 134, 140),
    
    # 07 (狼颜知己): 166x172. Wolf. Badge "直播" is at top! y=20..60.
    # Safe square: lower portion focusing on face/smile/paw: x=[24, 40, 148, 164] -> 124x124
    7: (24, 42, 148, 166),
    
    # 08 (淡蓝君): 166x160. Jing Yuan. Circle center ~ (83, 80).
    # Safe square: x=[18, 15, 148, 145] -> 130x130
    8: (18, 15, 148, 145),
    
    # 09 (所有美好的故事): 168x176. Cat in hat. Circle center ~ (84, 88).
    # Safe square: x=[18, 22, 150, 154] -> 132x132
    9: (18, 22, 150, 154),
}

target_size = 256

for i in range(1, 10):
    src = Image.open(f'assets/avatars/{i:02d}.png').convert('RGBA')
    box = crops[i]
    cropped = src.crop(box)
    
    # High-quality resize to target_size
    resized = cropped.resize((target_size, target_size), Image.Resampling.LANCZOS)
    
    # Create circular mask for clean edges
    mask = Image.new('L', (target_size * 2, target_size * 2), 0)
    draw = ImageDraw.Draw(mask)
    draw.ellipse((0, 0, target_size * 2 - 1, target_size * 2 - 1), fill=255)
    mask = mask.resize((target_size, target_size), Image.Resampling.LANCZOS)
    
    output = Image.new('RGBA', (target_size, target_size), (0, 0, 0, 0))
    output.paste(resized, (0, 0), mask)
    
    out_path = f'scratch/cleaned/{i:02d}.png'
    output.save(out_path, 'PNG')
    print(f'Saved {out_path}')
