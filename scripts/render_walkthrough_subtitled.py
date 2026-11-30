import os
import subprocess

ffmpeg = "D:/bin/ffmpeg.exe"
frames_dir = "d:/HACKATHONS/kalai-pechu/public/video/frames"
audio_dir = "d:/HACKATHONS/kalai-pechu/public/video/audio"
segments_dir = "d:/HACKATHONS/kalai-pechu/public/video/segments"
output_file = "d:/HACKATHONS/kalai-pechu/public/video/kalai_pechu_walkthrough_2min.mp4"

os.makedirs(segments_dir, exist_ok=True)

SCENES = [
    {
        "id": "scene_01",
        "frame": "01_hero.png",
        "audio": "scene_01.mp3",
        "title": "KALAI PECHU (ART SPOKEN)",
        "desc": "Build for Bharat (Scaler x Wispr Flow) | Zero-Keyboard Voice Engine"
    },
    {
        "id": "scene_02",
        "frame": "02_studio.png",
        "audio": "scene_02.mp3",
        "title": "ARTISAN STUDIO: WISPR FLOW ACOUSTIC AI",
        "desc": "Real-Time Loom Clatter Filter | Dialect Normalization | Mother Tongue Recording"
    },
    {
        "id": "scene_03",
        "frame": "03_specs.png",
        "audio": "scene_03.mp3",
        "title": "OFFICIAL CERTIFICATIONS & TAMIL PROOF",
        "desc": "Silk Mark #SMOI-TN-98241 | GI Registry #GI-IN-TN-02 | 24K Gold Zari"
    },
    {
        "id": "scene_04",
        "frame": "04_qr_passport.png",
        "audio": "scene_04.mp3",
        "title": "PHYSICAL 3x2 INCH QR VOICE TAG",
        "desc": "Instant Provenance PDF Passport | Scan to Hear Authentic Artisan Audio"
    },
    {
        "id": "scene_05",
        "frame": "05_buyer_showcase.png",
        "audio": "scene_05.mp3",
        "title": "LUXURY BUYER SHOWCASE",
        "desc": "Listen to Spoken Creator Blessing | Direct WhatsApp Concierge Checkout"
    },
    {
        "id": "scene_06",
        "frame": "06_expose_fakes.png",
        "audio": "scene_06.mp3",
        "title": "EXPOSE FAKES: FORENSIC MICRO-AUDIT",
        "desc": "Pure Silver Silk Core | 24K Electroplating Thickness | Defeating Imitations"
    },
    {
        "id": "scene_07",
        "frame": "07_value_chain.png",
        "audio": "scene_07.mp3",
        "title": "FAIR VALUE CHAIN & ONDC INTEGRATION",
        "desc": "66% Direct Artisan Payout Realization vs 15% Under Exploitative Middlemen"
    },
    {
        "id": "scene_08",
        "frame": "08_spoken_desk.png",
        "audio": "scene_08.mp3",
        "title": "SPOKEN DESK: ZERO-KEYBOARD OPERATIONS",
        "desc": "Voice-Driven Inventory, Logistics & Support | Don't Type. Just Speak Your Heritage."
    }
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
    
    dur = get_audio_duration(audio_path)
    print(f"Building {s['id']} ({dur:.2f}s)...")
    
    # Clean lower-third subtitle banner overlay using drawbox & drawtext
    # Escape single quotes and colons for ffmpeg filters
    safe_title = s["title"].replace(":", "\\:").replace("'", "").replace("%", " percent")
    safe_desc = s["desc"].replace(":", "\\:").replace("'", "").replace("%", " percent")
    
    filter_graph = (
        f"[0:v]scale=1920:1080,"
        f"drawbox=y=920:color=black@0.75:width=1920:height=160:t=fill,"
        f"drawbox=y=920:color=0x0F4A40@1.0:width=1920:height=4:t=fill,"
        f"drawtext=text='{safe_title}':fontcolor=0xFFD700:fontsize=36:x=60:y=945,"
        f"drawtext=text='{safe_desc}':fontcolor=0xFFFFFF:fontsize=24:x=60:y=995,"
        f"format=yuv420p[v];"
        f"[1:a]aformat=channel_layouts=stereo:sample_rates=44100[a]"
    )
    
    cmd = [
        ffmpeg, '-y',
        '-loop', '1',
        '-i', frame_path,
        '-i', audio_path,
        '-filter_complex', filter_graph,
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
    print(f"Generated {seg_output}")

# Create concat list
concat_list_path = os.path.join(segments_dir, "concat_list_subtitles.txt")
with open(concat_list_path, "w", encoding="utf-8") as f:
    for seg in segment_files:
        clean_path = seg.replace("\\", "/")
        f.write(f"file '{clean_path}'\n")

print("\nConcatenating all segments into final 2-minute master walkthrough with subtitles...")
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
