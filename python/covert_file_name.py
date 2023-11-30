import os
import re

directory =    r'D:\\Web-Develop\\Next.js-Project\\audio-guide\\public\\assets\\images\\TourMode\\40min\\area_no'

for filename in os.listdir(directory):
    base, extension = os.path.splitext(filename)
    match = re.match(r'map(\d+)', base)
    if match:
        new_filename = "map" + match.group(1) + extension
        os.rename(os.path.join(directory, filename), os.path.join(directory, new_filename))