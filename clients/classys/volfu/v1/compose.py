import subprocess, sys
D = 22.6
# (file, start-in-clip, duration, timeline start)
CL = [('clips/c1.mp4', 0, 5.0, 0.0), ('clips/c2.mp4', 0, 5.0, 5.0), ('clips/c3.mp4', 0, 5.0, 12.2), ('clips/c4.mp4', 0, 5.0, 17.2)]
ins = ['-f', 'lavfi', '-i', f'color=c=white:s=1080x1920:r=30:d={D},format=rgb24']
fc = []; last = '[0:v]'
for k, (f, ss, dur, t0) in enumerate(CL):
    ins += ['-i', f]; i = k + 1
    hold = 0.5 if k == len(CL) - 1 else 0
    fc.append(f"[{i}:v]fps=30,trim=start={ss}:duration={dur},setpts=PTS-STARTPTS,scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,format=rgb24,"
              f"tpad=start_duration={t0}:color=white:stop_mode=clone:stop_duration={hold+0.1}[c{k}]")
    fc.append(f"{last}[c{k}]overlay=0:0:format=rgb:enable='between(t,{t0},{t0+dur+hold})':eof_action=pass[b{k}]"); last = f'[b{k}]'
n = len(CL) + 1
ins += ['-framerate', '30', '-i', 'fr/f%05d.png']
fc.append(f"[{n}:v]format=rgba[ov];{last}[ov]overlay=0:0:shortest=1:format=rgb,format=gbrp,scale=out_color_matrix=bt709:out_range=tv,format=yuv420p[v]")
subprocess.run(['ffmpeg', '-nostdin', '-y', '-loglevel', 'error'] + ins + ['-filter_complex', ';'.join(fc), '-map', '[v]', '-c:v', 'libx264', '-preset', 'slow', '-crf', '16',
                '-pix_fmt', 'yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv', '-t', str(D), 'vtmp.mp4'], check=True)
A = f"[1:a]aresample=48000,aformat=channel_layouts=stereo,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000,apad,atrim=0:{D},asetpts=N/SR/TB[a]"
subprocess.run(['ffmpeg', '-nostdin', '-y', '-loglevel', 'error', '-i', 'vtmp.mp4', '-i', 'sfx.wav', '-filter_complex', A, '-map', '0:v', '-map', '[a]', '-c:v', 'copy',
                '-c:a', 'aac', '-b:a', '192k', '-t', str(D), '-movflags', '+faststart', sys.argv[1] if len(sys.argv) > 1 else 'volfu.mp4'], check=True)
print('ok')
