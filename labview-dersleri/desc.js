const fs=require('fs');
const I={1:['Bu derste LabVIEW\'da ilk programını yazıyorsun: içeri volt giriyor, dışarı newton çıkıyor. Front Panel, Block Diagram, kablo çekme ve hata bulma.','Santigratı Fahrenhayta çeviren bir VI yaz. 25 girince 77 çıkmalı.','ilkprogram'],
2:['Donanım olmadan sahte bir basınç sensörü kurup canlı grafiğe çizdiriyoruz. While döngüsü, Wait, Waveform Chart ve en yüksek değeri tutan shift register.','En düşük basıncı da sakla ve göster.','shiftregister'],
3:['Basınç sınırı aşınca LED yakan ve durumu yazan bir program kuruyoruz. Karşılaştırma, Boolean veri ve Case yapısı.','Alarm bir kez yanınca program durana kadar sönmesin.','casestructure'],
4:['Kodunu tek bir bloğa dönüştür, 100 ölçüm al, ortalamasını bul. SubVI, For döngüsü, diziye otomatik toplama ve Waveform Graph.','N = 10 ve N = 10000 ile dene. Ortalama hangisinde 45\'e daha yakın?','subvi'],
5:['Bekle, ateşle, ölç, kapat: bir test sırasını durum makinesiyle (state machine) kuruyoruz. Enum, Type Def., Case yapısı ve shift register.','Ateşle\'den önce 3 saniyelik bir Geri Sayım durumu ekle.','statemachine'],
6:['DAQ kartın yoksa NI MAX\'te simüle kart oluştur, DAQmx ile oku, ölçümü TDMS dosyasına kaydet. NI-DAQmx sürücüsü kurulu olmalı.','5. dersteki Ölç durumuna bu kaydı ekle.','daqmx']};
const m=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');let all='';
for(let n=1;n<=6;n++){const D=JSON.parse(fs.readFileSync(`d${n}.json`)),ch=[[0,'Giriş']];D.ev.filter(e=>e.k=='step').forEach(e=>ch.push([e.t,D.steps[e.i-1]]));ch.push([D.ev.filter(e=>e.k=='over'&&e.type=='hw').at(-1).t,'Ödev']);
 if(n==3){ch.splice(5,1);ch[4][1]='False ve True sayfaları'}ch[1][0]=Math.max(10,ch[1][0]);const z=ch.at(-1);z[0]=Math.min(z[0],Math.floor(D.dur)-11);
 ch.forEach((q,i)=>{const s=Math.floor(q[0]),nx=Math.floor(i+1<ch.length?ch[i+1][0]:D.dur);q.len=nx-s});
 const T=`${I[n][0]}\n\nBÖLÜMLER\n${ch.map(q=>m(q[0])+' '+q[1]).join('\n')}\n\nÖDEV\n${I[n][1]}\nTakıldığın yeri yoruma yaz.\n\nDers ${n}/6. Serinin tamamı: [OYNATMA LİSTESİ LİNKİ]\n\nEkrandaki arayüz temsili çizimdir, menü adları sürüme göre değişebilir. Seslendirme yapay zekâ ile üretilmiştir.\nLabVIEW, NI'ın ticari markasıdır. Bu seri bağımsızdır; NI ile bağlantılı veya NI onaylı değildir.\n\n#LabVIEW #mühendislik #${I[n][2]}\n`;
 fs.writeFileSync(`out/aciklama_${n}.txt`,T);console.log('=====',n,'kisa bolum:',ch.filter(q=>q.len<10).map(q=>q[1]+' '+q.len).join(', ')||'yok');console.log(ch.map(q=>m(q[0])+' '+q[1]).join(' | '))}
