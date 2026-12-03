from pathlib import Path
from PIL import Image, ImageDraw

public = Path(__file__).resolve().parent.parent / "public"
for size in (192, 512):
    scale = 3
    image = Image.new("RGB", (size * scale, size * scale), "#173e45")
    draw = ImageDraw.Draw(image)
    def box(x, y, width, height):
        return tuple(round(value * size * scale / 512) for value in (x, y, x + width, y + height))
    draw.ellipse(box(109, 119, 166, 166), fill="#f8ce66")
    draw.ellipse(box(237, 119, 166, 166), fill="#86d2bc")
    width = round(37 * size * scale / 512)
    draw.arc(box(78, 270, 228, 230), 180, 285, fill="white", width=width)
    draw.arc(box(206, 270, 228, 230), 255, 360, fill="white", width=width)
    draw.rounded_rectangle(box(164, 329, 184, 72), radius=round(30 * size * scale / 512), fill="#173e45")
    draw.ellipse(box(220, 199, 36, 36), fill="#ed8374")
    draw.ellipse(box(256, 199, 36, 36), fill="#ed8374")
    draw.polygon([(round(x * size * scale / 512), round(y * size * scale / 512)) for x, y in [(220, 220), (292, 220), (256, 264)]], fill="#ed8374")
    image.resize((size, size), Image.Resampling.LANCZOS).save(public / f"app-icon-{size}.png")
