/* Deep Work: haftalık YKS programı.
   Programı değiştirmek için sadece bu dosya güncellenir.
   PROGRAM_VER arttığında uygulama "Yeni program hazır" uyarısı gösterir.
   Satır biçimi: I(başlangıç, bitiş, ders, not, renk, görev mi)
   renk: mavi=matematik, yesil=fen, turuncu=geometri, mor=deneme, "" = mola/varsayılan
   görev=1 ise Takvim'de işaretlenebilir görev de oluşur, 0 ise sadece zaman bloğu. */
var PROGRAM_VER="1";
(function(){
  var I=function(a,b,s,n,c,t){return {a:a,b:b,s:s,n:n,c:c,t:t}};
  var MOLA=function(a,b,n){return I(a,b,"",n||"Mola","",0)};
  var GEO=I("09:00","10:00","Geometri","konu + soru","turuncu",1);
  var KAMP=function(a,b){return I(a,b,"AYT Matematik","kamp günü: video + test","mavi",1)};
  var PKO=I("15:00","15:45","TYT Matematik","PKO","mavi",1);
  var SON=I("16:00","16:45","AYT Biyoloji","veya TYT fen, sonda 15-20 dk paragraf","yesil",1);
  window.PROGRAM={name:"YKS haftalık program",days:{
    1:[ /* Pazartesi */
      I("09:00","12:00","Deneme Analizi","Genel TYT deneme","mor",1),
      MOLA("12:00","13:30","Mola ve öğle"),
      I("13:30","14:30","AYT Fizik","konu + soru","yesil",1),
      KAMP("14:45","17:15"),
      I("17:15","17:35","TYT Türkçe","paragraf","",1)],
    2:[ /* Salı */
      I("09:00","10:45","Deneme Analizi","yanlış/boş sorular + analiz","mor",1),
      KAMP("11:00","13:30"),
      MOLA("13:30","14:15","Öğle"),
      I("14:15","15:45","AYT Kimya","konu + soru","yesil",1),
      MOLA("15:45","16:00"),SON],
    3:[ /* Çarşamba */
      GEO,MOLA("10:00","10:15"),KAMP("10:15","12:45"),MOLA("12:45","13:30","Öğle"),
      I("13:30","15:00","AYT Fizik","konu + soru","yesil",1),PKO,MOLA("15:45","16:00"),SON],
    4:[ /* Perşembe */
      GEO,MOLA("10:00","10:15"),KAMP("10:15","12:45"),MOLA("12:45","13:30","Öğle"),
      I("13:30","15:00","AYT Biyoloji","konu + soru","yesil",1),PKO,MOLA("15:45","16:00"),SON],
    5:[ /* Cuma */
      GEO,I("10:00","10:45","TYT Matematik","branş denemesi","mor",1),MOLA("10:45","11:00"),
      KAMP("11:00","13:30"),MOLA("13:30","14:15","Öğle"),
      I("14:15","15:45","AYT Fizik","konu + soru","yesil",1),MOLA("15:45","16:00"),SON],
    6:[ /* Cumartesi */
      GEO,I("10:00","10:45","TYT Matematik","branş denemesi","mor",1),MOLA("10:45","11:00"),
      KAMP("11:00","13:30"),MOLA("13:30","14:15","Öğle"),
      I("14:15","15:45","AYT Kimya","konu + soru","yesil",1),MOLA("15:45","16:00"),
      I("16:00","16:45","Deneme Analizi","haftalık tekrar: işaretli sorular + TYT fen defteri","yesil",1)]
    /* 0 = Pazar: off günü, boş */
  }};
})();
