import os

folder_path = "D:\\Web-Develop\\Next.js-Project\\audio-guide\\guide_data\\en"

for filename in os.listdir(folder_path):
    if filename.startswith("zh-TW"):
        new_filename = filename.replace("zh-TW", "en")
        old_filepath = os.path.join(folder_path, filename)
        new_filepath = os.path.join(folder_path, new_filename)
        os.rename(old_filepath, new_filepath)
        print(f"Renamed: {filename} to {new_filename}")