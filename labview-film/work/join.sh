ls seg/???.mp4 | sed "s/.*/file '&'/" > list.txt
test -f m2.wav || ffmpeg -loglevel error -y -i mix.wav -af 'volume=2.3dB,alimiter=limit=0.7:level=false:attack=2:release=80' -c:a pcm_s24le m2.wav
ffmpeg -loglevel error -y -f concat -i list.txt -i m2.wav -i film.srt -map 0:v -map 1:a -map 2:s -c:v copy -c:a aac -b:a 224k -c:s mov_text -metadata:s:s:0 language=tur -metadata:s:a:0 language=tur -metadata title="AKIŞ: LabVIEW, baştan sona" -movflags +faststart AKIS_LabVIEW_bastan_sona.mp4
ffprobe -v error -show_entries stream=codec_name,width,height,nb_frames,duration:format=duration,size -of compact AKIS_LabVIEW_bastan_sona.mp4
