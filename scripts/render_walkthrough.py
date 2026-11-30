import os
import subprocess

ffmpeg = "D:/bin/ffmpeg.exe"
frames_dir = "d:/HACKATHONS/kalai-pechu/public/video/frames"
audio_dir = "d:/HACKATHONS/kalai-pechu/public/video/audio"
segments_dir = "d:/HACKATHONS/kalai-pechu/public/video/segments"
output_file = "d:/HACKATHONS/kalai-pechu/public/video/kalai_pechu_walkthrough_2min.mp4"

os.makedirs(segments_dir, exist_ok=True)

# 7 Scenes with their frame and audio
SCENES = [
    {"id": "scene_01", "frame": "01_hero.png", "audio": "scene_01.mp3"},
    {"id": "scene_02", "frame": "02_studio.png", "audio": "scene_02.mp3"},
    {"id": "scene_03", "frame": "03_specs.png", "audio": "scene_03.mp3"},
    {"id": "scene_04", "frame": "04_qr_passport.png", "audio": "scene_04.mp3"},
    {"id": "scene_05", "frame": "05_buyer_showcase.png", "audio": "scene_05.mp3"},
    {"id": "scene_06", "frame": "06_expose_fakes.png", "audio": "scene_06.mp3"},
    {"id": "scene_07", "frame": "07_value_chain.png", "audio": "scene_07.mp3"},
]

def get_audio_duration(path):
    p = subprocess.run([ffmpeg, '-i', path], stderr=subprocess.PIPE, stdout=subprocess.PIPE, text=True)
    for line in p.stderr.split('\n'):
        if 'Duration:' in line:
            dur_str = line.split('Duration:')[1].split(',')[0].strip()
            parts = dur_str.split(':')
            return float(parts[0])*3600 + float(parts[1])*60 + float(parts[2])
    return 15.0

segment_files = []

for s in SCENES:
    frame_path = os.path.join(frames_dir, s["frame"])
    audio_path = os.path.join(audio_dir, s["audio"])
    seg_output = os.path.join(segments_dir, f"{s['id']}.mp4")
    
    dur = get_audio_duration(audio_path) + 1.2 # add slight breathing room at scene boundaries
    print(f"Building {s['id']} (duration: {dur:.2f}s)...")
    
    # Render with subtle zoom/pan and clean 1080p 30fps h264
    cmd = [
        ffmpeg, '-y',
        '-loop', '1',
        '-i', frame_path,
        '-i', audio_path,
        '-filter_complex', (
            f"[0:v]scale=1920:1080,format=yuv420p[v];"
            f"[1:a]apad=pad_dur=1.2[a]"
        ),
        '-map', '[v]',
        '-map', '[a]',
        '-c:v', 'libx264',
        '-tune', 'stillimage',
        '-c:a', 'aac',
        '-b:a', '192k',
        '-pix_fmt', 'yuv420p',
        '-t', str(dur),
        seg_output
    ]
    subprocess.run(cmd, check=True)
    segment_files.append(seg_output)
    print(f"Successfully generated {seg_output}")

# Create concat list
concat_list_path = os.path.join(segments_dir, "concat_list.txt")
with open(concat_list_path, "w", encoding="utf-8") as f:
    for seg in segment_files:
        clean_path = seg.replace("\\", "/")
        f.write(f"file '{clean_path}'\n")

print("\nConcatenating all segments into final 2-minute master walkthrough...")
concat_cmd = [
    ffmpeg, '-y',
    '-f', 'concat',
    '-safe', '0',
    '-i', concat_list_path,
    '-c', 'copy',
    output_file
]
subprocess.run(concat_cmd, check=True)
print(f"\n Master Walkthrough Rendered: {output_file}")
