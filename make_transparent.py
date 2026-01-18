from PIL import Image
import os

def make_transparent(input_path, output_path):
    img = Image.open(input_path)
    img = img.convert("RGBA")
    
    datas = img.getdata()
    
    newData = []
    for item in datas:
        # Si el pixel es muy cercano al blanco (R, G, B > 245), lo hacemos transparente
        if item[0] > 245 and item[1] > 245 and item[2] > 245:
            newData.append((255, 255, 255, 0))
        else:
            newData.append(item)
    
    img.putdata(newData)
    img.save(output_path, "PNG")
    print(f"Imagen procesada y guardada en {output_path}")

if __name__ == "__main__":
    src = r"C:\Users\Usuario\.gemini\antigravity\brain\bd8e07cb-0d49-456c-b383-1ad88f8efc77\uploaded_image_1768708287305.png"
    dest = r"c:\Users\Usuario\Documents\Desarrollo de Power Platform\COMUNICACIONES\dmr-tech-web\src\app\icon_transparent.png"
    make_transparent(src, dest)
