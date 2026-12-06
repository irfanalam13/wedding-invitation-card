from pathlib import Path
from PIL import Image, ImageDraw
import random

random.seed(21)
size = 256
image = Image.new("RGB", (size, size), (255, 250, 244))
pixels = image.load()

for y in range(size):
    for x in range(size):
        variation = random.randint(-3, 3)
        pixels[x, y] = (
            max(0, min(255, 255 + variation)),
            max(0, min(255, 250 + variation)),
            max(0, min(255, 244 + variation)),
        )

draw = ImageDraw.Draw(image, "RGBA")
for _ in range(180):
    x = random.randrange(size)
    y = random.randrange(size)
    length = random.randrange(4, 18)
    draw.line((x, y, x + length, y), fill=(125, 94, 72, 10), width=1)

output = Path(__file__).resolve().parents[1] / "assets" / "textures" / "paper.webp"
output.parent.mkdir(parents=True, exist_ok=True)
image.save(output, "WEBP", quality=82, method=6)
