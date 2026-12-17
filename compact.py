from pathlib import Path
from PIL import Image
from concurrent.futures import ThreadPoolExecutor
out=Path('public/compact')
out.mkdir(exist_ok=True)
def encode(i):
 with Image.open(f'public/frames/{i}.webp') as frame:
  frame.resize((540,540),Image.Resampling.LANCZOS).save(out/f'{i}.webp',quality=76,method=2)
with ThreadPoolExecutor(3) as pool:
 list(pool.map(encode,range(120)))
