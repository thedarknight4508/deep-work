/* Deep Work: örnek haftalık program (düz metin).
   Uygulamada Takvim > Haftalık düzen ekranında herkes kendi metnini bu biçimle yazabilir.
   Bu dosya sadece "Örnek programı yükle" düğmesinin kullandığı başlangıç metnidir.
   PROGRAM_VER arttığında, örnek programı kullananlara "Örnek program güncellendi" uyarısı çıkar.

   Biçim:
   - Gün başlığı: Pazartesi, Salı, Çarşamba, Perşembe, Cuma, Cumartesi, Pazar (kısaltma da olur: Pzt, Sal, Çar...)
   - Satır: 09:00-10:00 Ders: not
   - Ders adı Sayaç'taki derslerden biriyle aynıysa işaretlenebilir görev olur, değilse sadece zaman bloğu olur (mola gibi).
   - # ile başlayan satır yorumdur. */
var PROGRAM_VER="2";
var PROGRAM_NAME="YKS sayısal, örnek hafta";
var PROGRAM_TEXT=[
"Pazartesi",
"09:00-12:00 Deneme Analizi: Genel TYT deneme",
"12:00-13:30 Mola ve öğle",
"13:30-14:30 AYT Fizik: konu + soru",
"14:45-17:15 AYT Matematik: kamp günü, video + test",
"17:15-17:35 TYT Türkçe: paragraf",
"",
"Salı",
"09:00-10:45 Deneme Analizi: yanlış/boş sorular + analiz",
"11:00-13:30 AYT Matematik: kamp günü, video + test",
"13:30-14:15 Öğle",
"14:15-15:45 AYT Kimya: konu + soru",
"15:45-16:00 Mola",
"16:00-16:45 AYT Biyoloji: veya TYT fen, sonda 15-20 dk paragraf",
"",
"Çarşamba",
"09:00-10:00 Geometri: konu + soru",
"10:00-10:15 Mola",
"10:15-12:45 AYT Matematik: kamp günü, video + test",
"12:45-13:30 Öğle",
"13:30-15:00 AYT Fizik: konu + soru",
"15:00-15:45 TYT Matematik: PKO",
"15:45-16:00 Mola",
"16:00-16:45 AYT Biyoloji: veya TYT fen, sonda 15-20 dk paragraf",
"",
"Perşembe",
"09:00-10:00 Geometri: konu + soru",
"10:00-10:15 Mola",
"10:15-12:45 AYT Matematik: kamp günü, video + test",
"12:45-13:30 Öğle",
"13:30-15:00 AYT Biyoloji: konu + soru",
"15:00-15:45 TYT Matematik: PKO",
"15:45-16:00 Mola",
"16:00-16:45 AYT Biyoloji: veya TYT fen, sonda 15-20 dk paragraf",
"",
"Cuma",
"09:00-10:00 Geometri: konu + soru",
"10:00-10:45 TYT Matematik: branş denemesi",
"10:45-11:00 Mola",
"11:00-13:30 AYT Matematik: kamp günü, video + test",
"13:30-14:15 Öğle",
"14:15-15:45 AYT Fizik: konu + soru",
"15:45-16:00 Mola",
"16:00-16:45 AYT Biyoloji: veya TYT fen, sonda 15-20 dk paragraf",
"",
"Cumartesi",
"09:00-10:00 Geometri: konu + soru",
"10:00-10:45 TYT Matematik: branş denemesi",
"10:45-11:00 Mola",
"11:00-13:30 AYT Matematik: kamp günü, video + test",
"13:30-14:15 Öğle",
"14:15-15:45 AYT Kimya: konu + soru",
"15:45-16:00 Mola",
"16:00-16:45 Deneme Analizi: haftalık tekrar, işaretli sorular + TYT fen defteri",
"",
"Pazar",
"# off günü"
].join("\n");
