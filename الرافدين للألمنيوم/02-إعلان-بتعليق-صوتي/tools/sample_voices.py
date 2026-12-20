import asyncio, sys, os, subprocess, edge_tts
out = sys.argv[1]
TEXT = ("بيتك يستاهل لمسة تلمع. "
        "مرايا بإضاءة، تنوّر المكان. "
        "كباين شاور، بزجاج يوسّع المساحة. "
        "وشبابيك وأبواب، تكمّل الصورة. "
        "هندسة الرافدين للمقاولات العامة. "
        "زجاج، مرايا، أبواب، شبابيك، وكباين شاور، في الدوحة. "
        "تواصل معنا اليوم.")
VOICES = [("1-معاذ-قطري", "ar-QA-MoazNeural", "-6%", "-3Hz"),
          ("2-حامد-سعودي", "ar-SA-HamedNeural", "-6%", "-3Hz"),
          ("3-حمدان-إماراتي", "ar-AE-HamdanNeural", "-6%", "-3Hz"),
          ("4-أندرو-متعدد", "en-US-AndrewMultilingualNeural", "-4%", "-2Hz")]
# سلسلة «صوت إعلان»: قص الأعماق، دفء، وضوح، ضغط، تطبيع
CHAIN = ("highpass=f=75,equalizer=f=140:t=q:w=1:g=3,equalizer=f=350:t=q:w=1.2:g=-2,"
         "equalizer=f=3200:t=q:w=1.5:g=2.5,equalizer=f=7500:t=q:w=2:g=-1.5,"
         "acompressor=threshold=-20dB:ratio=3:attack=6:release=90:makeup=3,"
         "aecho=0.8:0.85:28:0.06,loudnorm=I=-16:TP=-1.5:LRA=7")
async def main():
    for name, v, rate, pitch in VOICES:
        raw = os.path.join(out, f"_{name}.mp3")
        await edge_tts.Communicate(TEXT, v, rate=rate, pitch=pitch).save(raw)
        dst = os.path.join(out, f"{name}.mp3")
        subprocess.run(["ffmpeg","-v","error","-y","-i",raw,"-af",CHAIN,"-ar","48000","-b:a","192k",dst], check=True)
        os.remove(raw)
        d = subprocess.run(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",dst],capture_output=True,text=True).stdout.strip()
        print(name, v, d)
asyncio.run(main())
