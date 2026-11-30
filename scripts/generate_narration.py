import os
import asyncio
import edge_tts

# 7 Scenes mapped to the 7 frames for a ~120-second (2 minute) walkthrough
SCENES = [
    {
        "id": "scene_01",
        "voice": "en-IN-PrabhatNeural",
        "rate": "+0%",
        "text": (
            "Welcome to Kalai Pechu, Art Spoken — our solution for the Build for Bharat Hackathon by Scaler and Wispr Flow. "
            "India's master artisans create heirlooms worth lakhs of rupees, yet they are locked out of global luxury commerce "
            "because keyboard cataloging is an impassable digital barrier. Kalai Pechu turns spoken voice into certified luxury commerce."
        )
    },
    {
        "id": "scene_02",
        "voice": "en-IN-PrabhatNeural",
        "rate": "+0%",
        "text": (
            "Here in the Artisan Studio, our zero-keyboard interface empowers creators like Master Weaver Meenakshi Ammal in Kanchipuram. "
            "With Wispr Flow acoustic intelligence, artisans speak naturally in their mother tongue amidst clattering looms and workshop noise. "
            "They record live or speak, and our engine automatically isolates loom harmonics, cleans regional hesitations, and captures the artisan's genuine voice."
        )
    },
    {
        "id": "scene_03",
        "voice": "ta-IN-PallaviNeural", # Meenakshi speaking authentic Tamil in the studio demo
        "rate": "+0%",
        "text": (
            "வணக்கம். இது காஞ்சிபுரம் தூய பட்டு சேலை. நாற்பத்தி எட்டு நாட்கள் கையால் நெய்தது. "
            "இருபத்தி நான்கு காரட் தூய தங்கம் மற்றும் வெள்ளி ஜரிகை. பட்டு முத்திரை மற்றும் புவிசார் குறியீடு பதிவு எண் இதில் உள்ளது."
        )
    },
    {
        "id": "scene_04",
        "voice": "en-IN-PrabhatNeural",
        "rate": "+0%",
        "text": (
            "Kalai Pechu instantly generates a printable three-by-two inch physical QR Voice Tag and a tamper-proof digital passport. "
            "When high-net-worth buyers scan the QR code on the saree or artifact, they don't just see a boring product receipt. "
            "They hear the authentic voice and story of the master creator, verified by the Silk Mark Organisation and Geographical Indications Registry."
        )
    },
    {
        "id": "scene_05",
        "voice": "en-IN-PrabhatNeural",
        "rate": "+0%",
        "text": (
            "On the Buyer Showcase, collectors experience immersive luxury storytelling. "
            "Every artifact includes an integrated audio player, direct WhatsApp checkout, and full provenance transparency. "
            "Buyers can listen to the artisan's spoken blessing before making their purchase, turning an online transaction into an intimate cultural connection."
        )
    },
    {
        "id": "scene_06",
        "voice": "en-IN-PrabhatNeural",
        "rate": "+0%",
        "text": (
            "Counterfeits plague the craft industry with copper and plastic imitation threads. "
            "Our Expose Fakes forensic audit tests silk fibers and zari cores down to the micro-level. "
            "We inspect silver core percentage, gold electroplating thickness, and burn tests, completely shielding real handlooms from industrial duplicates."
        )
    },
    {
        "id": "scene_07",
        "voice": "en-IN-PrabhatNeural",
        "rate": "+0%",
        "text": (
            "Finally, the Fair Value Chain directly integrates with India's ONDC Open Network. "
            "Instead of middlemen pocketing seventy percent margins, Kalai Pechu ensures sixty-six percent of the final price flows straight to the artisan. "
            "Kalai Pechu — Don't type. Just speak your heritage. Thank you."
        )
    }
]

output_dir = "d:/HACKATHONS/kalai-pechu/public/video/audio"
os.makedirs(output_dir, exist_ok=True)

async def generate_scene_audio():
    for scene in SCENES:
        out_file = os.path.join(output_dir, f"{scene['id']}.mp3")
        communicate = edge_tts.Communicate(scene["text"], scene["voice"], rate=scene["rate"])
        await communicate.save(out_file)
        print(f"Generated {out_file}")

asyncio.run(generate_scene_audio())
