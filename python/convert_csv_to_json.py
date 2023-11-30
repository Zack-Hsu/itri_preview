import os
import csv
import json
import re

def csv_to_json(csv_path, json_path):
    with open(csv_path, 'r', encoding='utf-8') as csv_file:
        csv_reader = csv.DictReader(csv_file)
        data = [row for row in csv_reader]

    with open(json_path, 'w', encoding='utf-8') as json_file:
        json.dump(data, json_file, ensure_ascii=False, indent=2)

def convert_files_in_directory(directory):
    for filename in os.listdir(directory):
        if filename.endswith('.csv'):
            csv_path = os.path.join(directory, filename)
            json_path = os.path.splitext(csv_path)[0] + '.json'
            csv_to_json(csv_path, json_path)
            print(f'Converted: {filename}')
            json_to_js_object(json_path)  # 新增這一行

def json_to_js_object(json_path):
    with open(json_path, 'r', encoding='utf-8') as json_file:
        data = json.load(json_file)

    # 將 Python list 轉換為 JavaScript array，並手動處理 JSON 數據以生成 JavaScript 物件字符串
    js_object_str = 'export default ' + json.dumps(data, ensure_ascii=False, indent=2)
    pattern = r'"{1}(.*)"{1}:{1}'

    # 使用正則表達式搜索和替換
    js_object_str = re.sub(pattern, r'\1:', js_object_str)
    # 將 JavaScript object 寫入與 JSON 文件相同的目錄中
    js_object_path = os.path.splitext(json_path)[0] + '.ts'
    with open(js_object_path, 'w', encoding='utf-8') as js_file:
        js_file.write(js_object_str)

    print(f'JavaScript object generated: {js_object_path}')

if __name__ == "__main__":
    target_directory = r'D:\\Web-Develop\\Next.js-Project\\audio-guide\\guide_data\\TourMode\\zh-TW\\20min'
    convert_files_in_directory(target_directory)
