AI FILM STUDIO — ஆரம்ப PWA

இந்த ZIP ஒரு Android-friendly Progressive Web App prototype.
இப்போது செயல்படுபவை:
- Script / project விவரங்களை எழுதுதல்
- Duration அடிப்படையில் scene outline உருவாக்குதல்
- Scene prompt-களைத் திருத்துதல் / நீக்குதல்
- Browser/Android-ல் கிடைக்கும் Tamil Text-to-Speech குரலைப் பயன்படுத்துதல்
- Video files தேர்வு செய்து பட்டியலிடுதல்
- Project JSON ஆக download செய்தல்
- ஆதரிக்கும் browser-ல் PWA install

முக்கிய வரம்பு:
Text-to-video, image-to-video, உண்மையான AI cinematic generation, multi-track editing,
music/effects/transitions உடன் MP4 rendering ஆகியவை இந்த prototype-ல் இன்னும் இணைக்கப்படவில்லை.
அவற்றிற்கு AI model/API அல்லது self-hosted backend, storage மற்றும் video rendering engine தேவை.
Free-tier சேவைகளுக்கு usage limits இருக்கலாம்; unlimited free 10-minute 4K generation உறுதி இல்லை.

Android-ல் சோதிக்க:
1. இந்த கோப்புகளை HTTPS hosting-ல் upload செய்யவும் (எ.கா. static hosting).
2. Android Chrome-ல் அந்த website திறக்கவும்.
3. Menu > Add to Home screen / Install app தேர்வு செய்யவும்.
4. Tamil voice கிடைக்கவில்லை என்றால் Android Settings > Text-to-speech output-ல் Tamil voice நிறுவவும்.

இது முழுமையான video generator அல்ல; அடுத்த கட்டத்தில் generation provider மற்றும் rendering backend இணைக்க வேண்டிய starter project.
