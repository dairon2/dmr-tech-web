from PIL import Image
import os

def make_transparent_aggressive(input_path, output_path):
    img = Image.open(input_path)
    img = img.convert("RGBA")
    
    datas = img.getdata()
    
    newData = []
    for item in datas:
        # Si el pixel es muy claro (R, G, B > 200), lo hacemos transparente
        # Esto capturará blancos, grises claros y el "blanco sucio" que detectamos
        if item[0] > 200 and item[1] > 200 and item[2] > 200:
            newData.append((255, 255, 255, 0))
        else:
            newData.append(item)
    
    img.putdata(newData)
    img.save(output_path, "PNG")
    print(f"Imagen procesada (Agresivo) y guardada en {output_path}")

if __name__ == "__main__":
    src = r"C:\Users\Usuario\.gemini\antigravity\brain\bd8e07cb-0d49-456c-b383-1ad88f8efc77\uploaded_image_1768708287305.png"
    dest = r"c:\Users\Usuario\Documents\Desarrollo de Power Platform\COMUNICACIONES\dmr-tech-web\src\app\icon_transparent_v2.png"
    make_transparent_aggressive(src, dest)
