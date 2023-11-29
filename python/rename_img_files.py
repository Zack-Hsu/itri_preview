import os
import re

folder_path = r"public\\assets\\images\\FreeMode\\No1"  # 請替換成你的實際文件夾路徑
folder_pathes = [
    r'D:\\Web-Develop\\Next.js-Project\\audio-guide\\public\\assets\\images\\FreeMode\\No1',
    r'D:\\Web-Develop\\Next.js-Project\\audio-guide\\public\\assets\\images\\FreeMode\\No2',
    r'D:\\Web-Develop\\Next.js-Project\\audio-guide\\public\\assets\\images\\FreeMode\\No3',
    r'D:\\Web-Develop\\Next.js-Project\\audio-guide\\public\\assets\\images\\FreeMode\\No5',
    r'D:\\Web-Develop\\Next.js-Project\\audio-guide\\public\\assets\\images\\FreeMode\\No6',
    r'D:\\Web-Develop\\Next.js-Project\\audio-guide\\public\\assets\\images\\FreeMode\\No7'
]

for folder in folder_pathes:
    files = os.listdir(folder)

    for file in files:
        file_path = os.path.join(folder, file)

        if os.path.isfile(file_path) and any(file.lower().endswith(ext) for ext in (".png", ".svg", ".jpg")):
            new_file_path = os.path.join(folder,re.sub(r'^0', '', f"{file[:2]}.png", flags=re.MULTILINE) )
            os.rename(file_path, new_file_path)

    print("文件已統一改為.png")