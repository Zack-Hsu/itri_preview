import os
import re

folder_path = r"C:\\Users\\zackx\Downloads\\NO1.1.點燃，護國的矽金：半導體產業-20231128T103814Z-001\\NO1.1.點燃，護國的矽金：半導體產業"  # 請替換成你的實際文件夾路徑

files = os.listdir(folder_path)

for file in files:
    file_path = os.path.join(folder_path, file)

    if os.path.isfile(file_path) and any(file.lower().endswith(ext) for ext in (".png", ".svg", ".jpg")):
        new_file_path = os.path.join(folder_path,re.sub(r'^0', '', f"{file[:2]}.png", flags=re.MULTILINE) )
        os.rename(file_path, new_file_path)

print("文件已統一改為.png")