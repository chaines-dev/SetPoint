
import subprocess
import sys

def install_and_import(package):
    try:
        __import__(package)
    except ImportError:
        subprocess.check_call([sys.executable, "-m", "pip", "install", package])

# Install PIL (Pillow)
install_and_import('PIL')

from PIL import Image

def remove_green_background(input_path, output_path, tolerance=50):
    img = Image.open(input_path)
    img = img.convert("RGBA")
    datas = img.getdata()

    new_data = []
    for item in datas:
        # Green is (0, 255, 0)
        # Check if pixel is close to pure green
        # Tolerance allows for some compression artifacts or lighting variations
        if item[0] < tolerance and item[1] > (255 - tolerance) and item[2] < tolerance:
            new_data.append((255, 255, 255, 0))  # Transparent
        else:
            new_data.append(item)

    img.putdata(new_data)
    img.save(output_path, "PNG")
    print(f"Saved transparent image to {output_path}")

# Process both images
remove_green_background(
    "/Users/conner/.gemini/antigravity/brain/d3bad33d-7794-4120-be4f-7b1c433c3404/crane_with_house_greenscreen_1767624725705.png",
    "/Users/conner/mod wrx tester/public/assets/crane-with-house-fixed-v2.png"
)

remove_green_background(
    "/Users/conner/.gemini/antigravity/brain/d3bad33d-7794-4120-be4f-7b1c433c3404/small_crane_greenscreen_1767624742692.png",
    "/Users/conner/mod wrx tester/public/assets/small-crane-fixed-v2.png"
)
