from PIL import Image
import os

def convert_images_to_png(input_folder, output_folder):
    # 確保輸出資料夾存在
    if not os.path.exists(output_folder):
        os.makedirs(output_folder)

    # 遍歷輸入資料夾中的所有檔案
    for filename in os.listdir(input_folder):
        # 檢查是否為圖片檔案（可根據實際需求擴展）
        if filename.lower().endswith(('.png', '.jpg', '.jpeg', '.gif')):
            # 構造輸入和輸出的完整檔案路徑
            input_path = os.path.join(input_folder, filename)
            output_path = os.path.join(output_folder, os.path.splitext(filename)[0] + ".png")

            # 打開圖片檔案
            with Image.open(input_path) as img:
                # 轉換為PNG格式並保存到輸出資料夾
                img.save(output_path, format="PNG")
                print(f"Converted {filename} to PNG")

# 輸入資料夾的路徑
input_folder_path = "D:\\Web-Develop\\Next.js-Project\\audio-guide\\public\\assets\\images\\TourMode\\40min"

# 輸出資料夾的路徑
output_folder_path = "D:\\Web-Develop\\Next.js-Project\\audio-guide\\public\\assets\\images\\TourMode\\40min"

# 執行轉換
convert_images_to_png(input_folder_path, output_folder_path)