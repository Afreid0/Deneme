# (kimlik, altyazi, bekleme)
R=[("SolidWorks'te","solidvörkste"),("SolidWorks","solidvörks"),("Ansys Fluent'te","ensis fluıntta"),("Ansys","ensis"),("AutoCAD Electrical","otoked elektrikıl"),("AutoCAD'i","otokedi"),("AutoCAD","otoked"),("XFLR5'te","eks ef el ar beşte"),("MATLAB'de","matlabda"),("CATIA","katya"),("LTspice'ta","el ti spaysta"),("Altium'da","altiyumda"),("Altium","altiyum"),("KiCad","kiked"),("ETAP","itap"),("C++","si artı artı"),("Python'la","paytınla"),("Python","paytın"),("Linux","linuks"),("Simulink'i","simulinki"),("ROS 2","ros iki"),("PLC","pi el si"),("TIA Portal","tiya portal"),("QGIS'te","kyu cis'te"),("SAP2000'de","sap iki binde"),("Revit'te","revitte"),("ETABS","itabs"),("Aspen Plus'ta","espın plasta"),("Thermo-Calc'ta","termo kalkta"),("LabVIEW","Lebviyuv"),("3D Slicer","üç de slaysır"),("SQL","es kyu el"),("Power BI'da","pavır bi ayda"),("Excel'i","ekseli"),("Excel","eksel"),("drone'u","dronu"),("drone","dron"),("21.40","dokuzu kırk geçiyor")]
def say(s):
    for a,b in R: s=s.replace(a,b)
    return s
SC=[
("prolog",3.0,.4,[
("p1","Gece, 21.40.",1.0),
("p2","Dağ köyünde bir hasta kan bekliyor. Yol kardan kapalı.",1.0),
("p3","Hastanenin çatısında küçük bir drone uyanıyor.",1.5),
("p4","Rüzgâr sert. Görüş neredeyse sıfır. Yine de kalkıyor.",2.4),
("p5","Burada duralım.",1.6),
("p6","Bu drone'u kim yaptı?",1.2),
("p7","Tek bir mühendis değil. Dokuz masa, dokuz ekran.",.5),
("p8","Her birinde başka bir yazılım açıktı.",5.6)]),
("mak",1.0,.7,[
("a1","Her şey bir çizgiyle başladı. Makine mühendisi, gövdeyi SolidWorks'te çizdi.",.5),
("a2","Sonra sordu: bu kol kırılır mı? Cevabı Ansys verdi. Kırmızı yer, en çok zorlanan yerdi.",.5),
("a3","Orayı kalınlaştırdı. İlk kırılma ekranda oldu, havada değil.",.6),
("a4","Makinedeysen sıra şu: önce SolidWorks, sonra Ansys. AutoCAD'i de okuyabil.",.5)]),
("hav",1.0,.7,[
("b1","Havacılık mühendisi aynı gövdeye baktı, ama çevresindeki havayı gördü.",.5),
("b2","Akışı Ansys Fluent'te çözdü. Kanat kesitini XFLR5'te seçti.",.5),
("b3","Uçuş hesabını MATLAB'de yaptı. Büyük firmalarda bir de CATIA göreceksin.",.5)]),
("elk",1.0,.7,[
("c1","Gövde hazırdı, ama içinden akım geçmiyordu.",.5),
("c2","Elektronik mühendisi devreyi önce LTspice'ta denedi, sonra kartı Altium'da çizdi.",.5),
("c3","Altium pahalı gelirse KiCad var. Ücretsiz, ve onunla gerçek kart üretilir.",.5),
("c4","Elektrik tarafındaysan, ETAP ve AutoCAD Electrical da listende olsun.",.5)]),
("bil",1.0,.7,[
("d1","Kart uyandı. Şimdi ona ne yapacağını söylemek gerekiyordu.",.5),
("d2","Uçuş kodu C++ ile yazıldı. Kamerayı yorumlayan kod, Python'la.",.5),
("d3","Yüzlerce değişikliği Git tuttu. Biri hata yaptığında, dünkü hâline dönebildiler.",.6),
("d4","Bilgisayar mühendisi için dil gelir geçer. Git, Linux ve veritabanı kalır.",.5)]),
("mek",1.0,.7,[
("e1","İlk uçuşta sallandı.",.9),
("e2","Kontrol mühendisi Simulink'i açtı. Sensör eğimi söylüyor, motor düzeltiyor. Saniyede yüzlerce kez.",.4),
("e3","Önce savruldu. Sonra daha az. Sonra, durdu.",.9),
("e4","Mekatronikteysen Simulink ve ROS 2 öğren. Fabrikaya gireceksen, PLC için TIA Portal.",.5)]),
("ins",1.0,.7,[
("f1","Peki nereden geçecek, nereye inecek?",.5),
("f2","Harita mühendisi dağı QGIS'te katman katman açtı. Güvenli rotayı buldu.",.6),
("f3","İnşaat mühendisi çatıyı SAP2000'de hesapladı, binayı Revit'te modelledi.",.5),
("f4","İnşaatta AutoCAD hâlâ ortak dil. Üstüne Revit ve ETABS koy.",.5)]),
("kim",1.0,.7,[
("g1","Eksi on iki derecede pil zayıflar.",.6),
("g2","Kimya mühendisi, pil kimyasalının üretim hattını Aspen Plus'ta kurdu.",.5),
("g3","Malzeme mühendisi, kolun alaşımını Thermo-Calc'ta aradı. Hafif, ama soğukta kırılmayan.",.5),
("g4","İkisi de veriyi Python'la okudu.",.6)]),
("biy",1.0,.7,[
("h1","Ve bütün bunlar, şu küçük kutu içindi.",.8),
("h2","Biyomedikal mühendisi kutunun sıcaklığını LabVIEW ile izledi. Kan, dört derecede kalmalıydı.",.6),
("h3","Tıbbi görüntüyle çalışacaksan 3D Slicer, sinyalle çalışacaksan MATLAB.",.5)]),
("end",1.0,.7,[
("i1","Bir drone yapmak başka. Her gece yüz tanesini uçurmak başka.",.5),
("i2","Endüstri mühendisi seferleri Arena programında denedi, veriyi SQL ile çekti, Power BI'da gösterdi.",.5),
("i3","Excel'i de küçümseme. Herkesin açtığı ilk dosya odur.",.6)]),
("son",.8,2.6,[
("j1","Dokuz ekran kapandı. Geriye tek bir iş kaldı.",1.3),
("j2","Uçmak.",10.5),
("j4","On sekiz dakika sonra, kan ulaştı.",2.2)]),
("karar",.8,7.5,[
("k1","Şimdi sıra sende. Hepsini öğrenmeye çalışma.",.6),
("k2","Üç adım yeter. Birincisi ortak zemin: Excel ve biraz Python.",.5),
("k3","İkincisi, bölümünün ana programı. Bir tane. Ama iyi bil.",.5),
("k4","Üçüncüsünü projen seçsin. İhtiyaç duyduğun gün öğren.",.8),
("k5","Listenin tamamı burada. Durdur, ekran görüntüsünü al.",9.0),
("k6","Çoğunun ücretsiz ya da öğrenci sürümü var. Kaçak yazılıma gerek yok.",1.0),
("k7","Programlar değişir. On yıl sonra başka adları olacak.",.7),
("k8","Ama iyi bir mühendisin ilk sorusu aynı kalır. Bu, kime lazım?",.4)]),
]
