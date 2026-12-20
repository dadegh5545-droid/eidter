# -*- coding: utf-8 -*-
"""voice.py --own لكن الكلمات من تفريغ faster-whisper medium جاهز (<wav>.words.json من يوتيوب/fw.py، بدون prompt).
وِسبر small داخل voice.py لخبط المحاذاة (10 كلمات بـ0.66 ث)، والـprompt يخلي medium يهلوس.
python -X utf8 voice_fw.py <proj> --own <wav> --keep-silence"""
import os, sys, json
M = "C:/Users/DELL/.claude/plugins/cache/majed-plugins/majed-video/6.3.0/video-ad-editor/motion"
sys.path.insert(0, M); os.chdir(M)
import voice
def fw_words(path, *a, **k):
    src = sys.argv[sys.argv.index('--own') + 1]
    ws = json.load(open(os.path.splitext(src)[0] + '.words.json', encoding='utf-8'))
    return [{'w': w, 's': float(s), 'e': float(e)} for s, w, e in ws if voice.norm(w)]
voice.whisper_words = fw_words
sys.argv = ['voice.py'] + sys.argv[1:]
voice.main()
