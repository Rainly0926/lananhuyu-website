from PIL import Image, ImageOps
import numpy as np
import os

out_dir = '/Users/macbook/Desktop/蓝桉互娱网站/assets/games'
os.makedirs(out_dir, exist_ok=True)

# -------------------------------------------------------------
# 1. 鸣潮 (Wuthering Waves)
# -------------------------------------------------------------
mc_src = Image.open('/Users/macbook/.gemini/antigravity/brain/b2d6c821-51e5-4de5-85d8-86ed00d56c6f/.user_uploaded/media_1789788778634.png').convert('RGBA')
arr_mc = np.array(mc_src)
# Bounding box of content (where color is not ~247)
gray_mc = np.array(mc_src.convert('L'))
y_idx, x_idx = np.where(gray_mc < 230)
min_x, max_x = x_idx.min(), x_idx.max()
min_y, max_y = y_idx.min(), y_idx.max()
print(f'MC bbox: x=[{min_x}, {max_x}], y=[{min_y}, {max_y}]')

# Crop the content
mc_crop = mc_src.crop((min_x, min_y, max_x + 1, max_y + 1))
cw, ch = mc_crop.size

# Place onto a clean square badge (e.g. 320x320) with pure white or transparent background
# Let's create both a transparent PNG and a clean badge
# Transparent version: where lightness close to 247 becomes transparent
alpha = 255 - np.clip((gray_mc - 30) * (255.0 / (247 - 30)), 0, 255)
# Make clean transparent image
mc_rgba = np.zeros((mc_src.height, mc_src.width, 4), dtype=np.uint8)
mc_rgba[:, :, :3] = 0 # black ink
# Calculate alpha: 247 is transparent (0), 0 is opaque (255)
mask = 255 - np.clip(np.array(mc_src.convert('L'), dtype=np.float32) / 247.0 * 255.0, 0, 255).astype(np.uint8)
mc_rgba[:, :, 3] = mask
mc_trans = Image.fromarray(mc_rgba, 'RGBA')
mc_trans_crop = mc_trans.crop((min_x, min_y, max_x + 1, max_y + 1))

# Fit into 256x256 square with padding
badge_size = 256
mc_square = Image.new('RGBA', (badge_size, badge_size), (255, 255, 255, 255))
# scale crop to fit nicely (e.g. width 210)
scale = 200.0 / cw
new_w = int(cw * scale)
new_h = int(ch * scale)
mc_scaled = mc_trans_crop.resize((new_w, new_h), Image.Resampling.LANCZOS)
pos_x = (badge_size - new_w) // 2
pos_y = (badge_size - new_h) // 2
mc_square.paste(mc_scaled, (pos_x, pos_y), mc_scaled)
mc_square.save(os.path.join(out_dir, 'official_mingchao.png'))
print('Saved official_mingchao.png')

# -------------------------------------------------------------
# 2. 绝区零 (Zenless Zone Zero)
# -------------------------------------------------------------
zzz_src = Image.open('/Users/macbook/.gemini/antigravity/brain/b2d6c821-51e5-4de5-85d8-86ed00d56c6f/.user_uploaded/media_1789788814887.png').convert('RGBA')
arr_zzz = np.array(zzz_src)
# Clean top right artifact (pixels near corner that are white)
arr_zzz[:15, -15:, :3] = 0
zzz_cleaned = Image.fromarray(arr_zzz, 'RGBA')

# Find content bounds
gray_zzz = np.array(zzz_cleaned.convert('L'))
y_idx, x_idx = np.where(gray_zzz > 25)
min_x, max_x = x_idx.min(), x_idx.max()
min_y, max_y = y_idx.min(), y_idx.max()
print(f'ZZZ bbox: x=[{min_x}, {max_x}], y=[{min_y}, {max_y}]')

zzz_crop = zzz_cleaned.crop((min_x, min_y, max_x + 1, max_y + 1))
cw, ch = zzz_crop.size

# Place onto 256x256 dark badge
zzz_square = Image.new('RGBA', (badge_size, badge_size), (10, 10, 10, 255))
scale = 170.0 / ch
new_w = int(cw * scale)
new_h = int(ch * scale)
zzz_scaled = zzz_crop.resize((new_w, new_h), Image.Resampling.LANCZOS)
pos_x = (badge_size - new_w) // 2
pos_y = (badge_size - new_h) // 2
zzz_square.paste(zzz_scaled, (pos_x, pos_y), zzz_scaled)
zzz_square.save(os.path.join(out_dir, 'official_juequling.png'))
print('Saved official_juequling.png')

# -------------------------------------------------------------
# 3. 崩坏：星穹铁道 (Honkai: Star Rail)
# -------------------------------------------------------------
bt_src = Image.open('/Users/macbook/.gemini/antigravity/brain/b2d6c821-51e5-4de5-85d8-86ed00d56c6f/.user_uploaded/media_1789788738614.png').convert('RGBA')
arr_bt = np.array(bt_src)

# The logo is centered vertically between row 40 and 195
# Let's crop tightly around the logo region
bt_crop = bt_src.crop((0, 45, bt_src.width, 195))
cw, ch = bt_crop.size

# Place onto 256x256 badge with background tone matching the image corners
bg_r = int(arr_bt[10, 10, 0])
bg_g = int(arr_bt[10, 10, 1])
bg_b = int(arr_bt[10, 10, 2])
bt_square = Image.new('RGBA', (badge_size, badge_size), (bg_r, bg_g, bg_b, 255))

scale = 210.0 / cw
new_w = int(cw * scale)
new_h = int(ch * scale)
bt_scaled = bt_crop.resize((new_w, new_h), Image.Resampling.LANCZOS)
pos_x = (badge_size - new_w) // 2
pos_y = (badge_size - new_h) // 2
bt_square.paste(bt_scaled, (pos_x, pos_y), bt_scaled)
bt_square.save(os.path.join(out_dir, 'official_bengtie.png'))
print('Saved official_bengtie.png')
