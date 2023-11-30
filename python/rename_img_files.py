import os
import re

folder_pathes = [
    r'D:\\Web-Develop\\Next.js-Project\\audio-guide\\public\\assets\\images\\TourMode\\40min',
    r'D:\\Web-Develop\\Next.js-Project\\audio-guide\\public\\assets\\images\\TourMode\\20min'
]

for folder in folder_pathes:
    files = os.listdir(folder)

    for file in files:
        file_path = os.path.join(folder, file)

        if os.path.isfile(file_path) and any(file.lower().endswith(ext) for ext in (".png", ".svg", ".jpg")):
            new_file_path = os.path.join(folder,re.sub(r'^0', '', f"{file[:2]}.png", flags=re.MULTILINE) )
            os.rename(file_path, new_file_path)

    print("文件已統一改為.png")