"""Render the loader video: python3 -I render.py OUT_DIR  (needs playwright + ffmpeg)."""
import asyncio, base64, os, subprocess, sys, pathlib
from playwright.async_api import async_playwright

FRAMES, FPS = 180, 30
out = pathlib.Path(sys.argv[1]); out.mkdir(parents=True, exist_ok=True)
frames_dir = out / 'frames'; frames_dir.mkdir(exist_ok=True)
scene = pathlib.Path(__file__).with_name('scene.html').resolve().as_uri()

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=os.environ.get('CHROME', '/usr/bin/google-chrome'), args=['--no-sandbox'])
        pg = await b.new_page(viewport={'width': 1280, 'height': 720})
        await pg.goto(scene)
        for i in range(FRAMES):
            data = await pg.evaluate(f'renderFrame({i},{FRAMES})')
            (frames_dir / f'f_{i:04d}.jpg').write_bytes(base64.b64decode(data.split(',')[1]))
        await b.close()
asyncio.run(main())

src = str(frames_dir / 'f_%04d.jpg')
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-framerate', str(FPS), '-i', src, '-c:v', 'libx264', '-preset', 'slow',
                '-crf', '29', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-an', str(out / 'loader.mp4')], check=True)
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-framerate', str(FPS), '-i', src, '-c:v', 'libvpx-vp9', '-crf', '37', '-b:v', '0',
                '-pix_fmt', 'yuv420p', '-an', str(out / 'loader.webm')], check=True)
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', str(frames_dir / 'f_0000.jpg'), '-vf', 'scale=960:-1', '-q:v', '60',
                str(out / 'loader-poster.webp')], check=True)
print('done')
