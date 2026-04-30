import base64
import os
import re

cwd = "/Users/ashleyngo/Downloads/repo/portfolio-website"
html_path = os.path.join(cwd, "index.html")
css_path = os.path.join(cwd, "style.css")
js_path = os.path.join(cwd, "script.js")
out_path = os.path.join(cwd, "zipline_index.html")

with open(html_path, "r", encoding="utf-8") as f:
    html = f.read()

with open(css_path, "r", encoding="utf-8") as f:
    css = f.read()

with open(js_path, "r", encoding="utf-8") as f:
    js = f.read()

# Inline CSS
html = html.replace('<link rel="stylesheet" href="style.css">', f"<style>\n{css}\n</style>")

# Inline JS
html = html.replace('<script src="script.js"></script>', f"<script>\n{js}\n</script>")

# Inline Images Base64
def base64_img(match):
    src = match.group(1)
    if src.startswith("http") or src.startswith("data:"):
        return match.group(0)
    
    local_path = os.path.join(cwd, src)
    if os.path.exists(local_path):
        ext = os.path.splitext(src)[1].replace(".", "")
        with open(local_path, "rb") as img_f:
            encoded = base64.b64encode(img_f.read()).decode("utf-8")
        return f'src="data:image/{ext};base64,{encoded}"'
    return match.group(0)

html = re.sub(r'src="([^"]+)"', base64_img, html)

with open(out_path, "w", encoding="utf-8") as f:
    f.write(html)

print(f"✅ Successfully built self-contained deployment artifact: {out_path}")
