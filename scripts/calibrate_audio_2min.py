import os
import asyncio
import edge_tts
import subprocess

# Precise narration tailored to total 120 seconds (2.0 minutes)
SCENES = [
    {
        "id": "scene_01",
        "frame": "01_hero.png",
        "voice": "en-IN-PrabhatNeural",
        "rate": "+15%",
        "text": (
            "Welcome to Kalai Pechu, Art Spoken — our entry for the Build for Bharat Hackathon by Scaler and Wispr Flow. "
            "Master artisans handcraft heirlooms worth lakhs, yet typing keyboards locks them behind catalogue walls. "
            "Kalai Pechu empowers artisans to speak their heritage in their mother tongue and generate certified commerce in sixty seconds."
        )
    },
    {
        "id": "scene_02",
        "frame": "02_studio.png",
        "voice": "en-IN-PrabhatNeural",
        "rate": "+15%",
        "text": (
            "Inside the Artisan Studio, powered by Wispr Flow acoustic intelligence, noisy loom clatter is filtered in real-time. "
            "Artisans like Meenakshi Ammal simply tap and speak naturally. The engine transcribes, structures pricing, and preserves their spoken voice."
        )
    },
    {
        "id": "scene_03",
        "frame": "03_specs.png",
        "voice": "ta-IN-PallaviNeural",
        "rate": "+10%",
        "text": (
            "வணக்கம். இது காஞ்சிபுரம் தூய பட்டு சேலை. நாற்பத்தி எட்டு நாட்கள் கையால் நெய்தது. "
            "தூய தங்கம் மற்றும் வெள்ளி ஜரிகை. பட்டு முத்திரை மற்றும் புவிசார் குறியீடு பதிவு எண் கொண்டது."
        )
    },
    {
        "id": "scene_04",
        "frame": "04_qr_passport.png",
        "voice": "en-IN-PrabhatNeural",
        "rate": "+15%",
        "text": (
            "Kalai Pechu creates a three-by-two inch physical QR Voice Tag and tamper-proof digital passport. "
            "Scanning this tag connects luxury buyers directly to the artisan's genuine voice story, backed by Silk Mark and GI Registry credentials."
        )
    },
    {
        "id": "scene_05",
        "frame": "05_buyer_showcase.png",
        "voice": "en-IN-PrabhatNeural",
        "rate": "+15%",
        "text": (
            "The Buyer Showcase delivers an intimate luxury experience. "
            "Collectors can listen to the creator's voice note before completing purchases via integrated WhatsApp and secure payment rails."
        )
    },
    {
        "id": "scene_06",
        "frame": "06_expose_fakes.png",
        "voice": "en-IN-PrabhatNeural",
        "rate": "+15%",
        "text": (
            "To safeguard master crafts against synthetic copies, Expose Fakes delivers forensic micro-audits — "
            "verifying twenty-four karat electroplating, pure silver silk cores, and Silk Mark authority numbers."
        )
    },
    {
        "id": "scene_07",
        "frame": "07_value_chain.png",
        "voice": "en-IN-PrabhatNeural",
        "rate": "+15%",
        "text": (
            "Through ONDC fair network integration, Kalai Pechu channels sixty-six percent of product valuation directly to artisans, bypassing predatory markups. "
            "Don't type. Just speak your heritage. Thank you."
        )
    }
]

output_dir = "d:/HACKATHONS/kalai-pechu/public/video/audio"
os.makedirs(output_dir, exist_ok=True)

async def main():
    total_dur = 0
    for scene in SCENES:
        out_file = os.path.join(output_dir, f"{scene['id']}.mp3")
        communicate = edge_tts.Communicate(scene["text"], scene["voice"], rate=scene["rate"])
        await communicate.save(out_file)
        
        # Measure duration with ffmpeg
        p = subprocess.run(['D:/bin/ffmpeg.exe', '-i', out_file], stderr=subprocess.PIPE, stdout=subprocess.PIPE, text=True)
        for line in p.stderr.split('\n'):
            if 'Duration:' in line:
                dur_str = line.split('Duration:')[1].split(',')[0].strip()
                parts = dur_str.split(':')
                sec = float(parts[0])*3600 + float(parts[1])*60 + float(parts[2])
                print(f"{scene['id']}: {sec:.2f}s")
                total_dur += sec
    print(f"\nFinal Total Audio Duration: {total_dur:.2f}s ({total_dur/60:.2f} mins)")

asyncio.run(main())
