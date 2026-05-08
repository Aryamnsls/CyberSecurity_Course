from PIL import Image

def remove_white_bg(input_path, output_path):
    img = Image.open(input_path).convert("RGBA")
    data = img.getdata()
    
    new_data = []
    for item in data:
        r, g, b, a = item
        
        # Calculate how close to white the pixel is
        # white is 255, 255, 255
        avg = (r + g + b) / 3
        
        if avg > 200:
            # The closer to white, the more transparent
            # If avg is 255, alpha is 0
            # If avg is 200, alpha is 255
            # Map 200-255 to 255-0
            alpha = int(255 - ((avg - 200) * (255 / 55)))
            
            # To avoid halo, keep the color but reduce alpha
            new_data.append((r, g, b, alpha))
        else:
            new_data.append((r, g, b, a))
            
    img.putdata(new_data)
    img.save(output_path, "PNG")

if __name__ == "__main__":
    remove_white_bg("logo.png", "logo_processed.png")
