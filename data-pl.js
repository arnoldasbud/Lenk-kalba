/* Lenkų kurso turinys: pamokos, gramatika, gramatikos žingsniai ir etapai. Kraunamas prieš index.html programą. */
/* ===== Pamokos (kurso tvarka). Kiekviena: žodžiai [lenk., liet.], dialogas [kas, lenk., liet.], pastaba (HTML),
   gr – gramatikos užduotys [sakinys su ___, atsakymas, užuomina, [klaidingi variantai], gramatikos tema] ===== */
const PL_LESSONS=[
{id:"l1",t:"Tarimas ir pirmi žodžiai",d:"Kaip skaityti lenkiškas raides",
 tip:`<p>Lenkų raidynas atrodo baisiai, bet lietuviui tai lengva: daugelis garsų yra tokie patys, tik užrašomi kitaip.</p>
 <table class="snd">
 <tr><td><b>sz</b></td><td>š</td><td data-say="szkoła">szkoła</td></tr>
 <tr><td><b>cz</b></td><td>č</td><td data-say="czas">czas</td></tr>
 <tr><td><b>rz, ż</b></td><td>ž</td><td data-say="rzeka, żaba">rzeka, żaba</td></tr>
 <tr><td><b>dż</b></td><td>dž</td><td data-say="dżem">dżem</td></tr>
 <tr><td><b>ś, si</b></td><td>minkštas š</td><td data-say="siostra">siostra</td></tr>
 <tr><td><b>ć, ci</b></td><td>minkštas č</td><td data-say="ciocia">ciocia</td></tr>
 <tr><td><b>ź, zi</b></td><td>minkštas ž</td><td data-say="zima">zima</td></tr>
 <tr><td><b>dz</b></td><td>dz (kietas)</td><td data-say="dzwon">dzwon</td></tr>
 <tr><td><b>dź, dzi</b></td><td>minkštas dž</td><td data-say="dziękuję">dziękuję</td></tr>
 <tr><td><b>ń, ni</b></td><td>minkštas n</td><td data-say="nie">nie</td></tr>
 <tr><td><b>ł</b></td><td>kaip angl. <i>w</i></td><td data-say="mały">mały</td></tr>
 <tr><td><b>w</b></td><td>v</td><td data-say="woda">woda</td></tr>
 <tr><td><b>ch, h</b></td><td>ch</td><td data-say="chleb">chleb</td></tr>
 <tr><td><b>ó, u</b></td><td>u</td><td data-say="góra">góra</td></tr>
 <tr><td><b>y</b></td><td>kaip rusų ы</td><td data-say="my">my</td></tr>
 <tr><td><b>ą, ę</b></td><td>nosiniai: on, en</td><td data-say="są, ręka">są, ręka</td></tr>
 </table>
 <p><b>Kirtis</b> beveik visada krinta į priešpaskutinį skiemenį: dzię-<b>KU</b>-ję, prze-<b>PRA</b>-szam. Žodžio gale <b>ę</b> tariama beveik kaip paprasta e: <i>proszę</i>.</p>`,
 words:[["tak","taip"],["nie","ne"],["proszę","prašau"],["dziękuję","ačiū"],["przepraszam","atsiprašau"],["dobrze","gerai"],["woda","vanduo"],["mleko","pienas"],["poproszę","prašyčiau (paduoti)"],["proszę bardzo","prašom (atsakant į ačiū)"]],
 dialog:[["A","Przepraszam!","Atsiprašau!"],["B","Tak?","Taip?"],["A","Poproszę wodę.","Prašyčiau vandens."],["B","Proszę bardzo.","Prašom."],["A","Dziękuję!","Ačiū!"]]},

{id:"l2",t:"Pasisveikinimai",d:"Labas, kaip sekasi, iki",
 tip:`<p><b>Cześć</b> sakome draugams, <b>dzień dobry</b> nepažįstamiems ir parduotuvėje. Lenkai mandagiai kreipiasi ne „jūs“, o <b>pan</b> (ponas) ir <b>pani</b> (ponia) su 3 asmeniu:</p>
 <p><i>Jak się masz?</i> = Kaip tau sekasi?<br><i>Jak się pan ma?</i> = Kaip jums sekasi? (vyrui)<br><i>Jak się pani ma?</i> = Kaip jums sekasi? (moteriai)</p>`,
 words:[["dzień dobry","laba diena"],["dobry wieczór","labas vakaras"],["cześć","labas, sveikas"],["do widzenia","viso gero"],["na razie","iki"],["do zobaczenia","iki pasimatymo"],["dobranoc","labanakt"],["jak się masz?","kaip sekasi?"],["świetnie","puikiai"],["tak sobie","šiaip sau"],["a ty?","o tu?"],["dzięki","ačiū (šnekamai)"],["pan","ponas (jūs vyrui)"],["pani","ponia (jūs moteriai)"],["zmęczony","pavargęs"],["odpocznij","pailsėk"]],
 dialog:[["Ania","Cześć, Tomek!","Labas, Tomekai!"],["Tomek","Cześć, Ania! Jak się masz?","Labas, Ania! Kaip sekasi?"],["Ania","Dobrze, dzięki. A ty?","Gerai, ačiū. O tau?"],["Tomek","Tak sobie. Jestem zmęczony.","Šiaip sau. Esu pavargęs."],["Ania","Oj! To odpocznij.","Oi! Tai pailsėk."],["Tomek","Dobrze. Na razie!","Gerai. Iki!"],["Ania","Na razie!","Iki!"]]},

{id:"l3",t:"Prisistatymas",d:"Vardas, iš kur esi, ar kalbi lenkiškai",
 tip:`<p>Veiksmažodis <b>być</b> (būti):</p>
 <p class="conj">jestem — aš esu<br>jesteś — tu esi<br>jest — jis, ji yra<br>jesteśmy — mes esame<br>jesteście — jūs esate<br>są — jie yra</p>
 <p>Įvardžio dažnai nesakome: <i>Jestem z Litwy</i> = (Aš) esu iš Lietuvos.</p>`,
 words:[["jak masz na imię?","kuo tu vardu?"],["mam na imię","mano vardas"],["jestem","aš esu"],["skąd jesteś?","iš kur tu?"],["jestem z Litwy","esu iš Lietuvos"],["Litwa","Lietuva"],["Polska","Lenkija"],["miło mi","malonu"],["mówisz po polsku?","ar kalbi lenkiškai?"],["trochę","truputį"],["nie rozumiem","nesuprantu"],["uczę się","mokausi"],["wolniej","lėčiau"],["powtórz, proszę","pakartok, prašau"],["ale","bet"],["mów","kalbėk"]],
 dialog:[["Ola","Cześć! Jak masz na imię?","Labas! Kuo tu vardu?"],["Jonas","Mam na imię Jonas. A ty?","Mano vardas Jonas. O tu?"],["Ola","Ola. Miło mi! Skąd jesteś?","Ola. Malonu! Iš kur tu?"],["Jonas","Jestem z Litwy, z Wilna.","Esu iš Lietuvos, iš Vilniaus."],["Ola","Mówisz po polsku?","Kalbi lenkiškai?"],["Jonas","Trochę. Uczę się.","Truputį. Mokausi."],["Ola","Mówisz bardzo dobrze!","Kalbi labai gerai!"],["Jonas","Dziękuję! Ale mów wolniej, proszę.","Ačiū! Bet kalbėk lėčiau, prašau."]]},

{id:"l11",t:"Klausimai",d:"Kas, kur, kada, kodėl, ar; mano brolis",
 tip:`<p>Lietuvių „kas“ lenkiškai yra du žodžiai: <b>kto</b> (apie žmogų) ir <b>co</b> (apie daiktą). <i>Kto to jest?</i> = Kas tai (per žmogus)? <i>Co to jest?</i> = Kas tai (per daiktas)?</p>
 <p>Klausimas „taip / ne“ dažnai prasideda <b>czy</b>, kaip lietuvių „ar“: <i>Czy to jest kawa?</i> = Ar tai kava?</p>
 <p><b>Mano</b> derinasi su gimine: <i>mój brat</i>, <i>moja siostra</i>, <i>moje dziecko</i>.</p>`,
 words:[["kto?","kas? (apie žmogų)"],["co?","kas? ką? (apie daiktą)"],["gdzie?","kur?"],["kiedy?","kada?"],["dlaczego?","kodėl?"],["jak?","kaip?"],["czy","ar (klausime)"],["to jest","tai yra"],["mój","mano"],["on","jis"],["ona","ji"],["teraz","dabar"],["naprawdę?","tikrai?"],["może","gal"],["nie wiem","nežinau"],["po litewsku","lietuviškai"]],
 dialog:[["Ola","Kto to jest?","Kas tai?"],["Jonas","To jest mój brat, Paweł.","Tai mano brolis Paulius."],["Ola","A gdzie on jest teraz?","O kur jis dabar?"],["Jonas","W Polsce, w Krakowie.","Lenkijoje, Krakove."],["Ola","Naprawdę? Dlaczego?","Tikrai? Kodėl?"],["Jonas","Nie wiem. Może ma tam dziewczynę!","Nežinau. Gal turi ten merginą!"],["Ola","Czy on mówi po polsku?","Ar jis kalba lenkiškai?"],["Jonas","Tak, i trochę po litewsku.","Taip, ir truputį lietuviškai."]]},

{id:"l4",t:"Skaičiai ir amžius",d:"0–10, 20, 30, kiek tau metų",
 tip:`<p>Amžių sakome su <b>mieć</b> (turėti): <i>Mam trzydzieści lat</i> = Man trisdešimt metų (pažodžiui: turiu 30 metų).</p>
 <p>Žodis „metai“ keičiasi pagal skaičių: <i>1 rok</i>, <i>2–4 lata</i>, <i>5 ir daugiau lat</i>. Pvz. <i>mam dwa lata</i>, <i>mam pięć lat</i>.</p>`,
 words:[["zero","nulis"],["jeden","vienas"],["dwa","du"],["trzy","trys"],["cztery","keturi"],["pięć","penki"],["sześć","šeši"],["siedem","septyni"],["osiem","aštuoni"],["dziewięć","devyni"],["dziesięć","dešimt"],["dwadzieścia","dvidešimt"],["trzydzieści","trisdešimt"],["ile?","kiek?"],["ile masz lat?","kiek tau metų?"],["numer telefonu","telefono numeris"],["zadzwonię","paskambinsiu"]],
 dialog:[["Ola","Ile masz lat?","Kiek tau metų?"],["Jonas","Mam trzydzieści lat. A ty?","Man trisdešimt metų. O tau?"],["Ola","Mam dwadzieścia osiem lat.","Man dvidešimt aštuoneri."],["Jonas","Masz numer telefonu?","Turi telefono numerį?"],["Ola","Tak. Sześć, dwa, trzy, dziewięć, pięć.","Taip. Šeši, du, trys, devyni, penki."],["Jonas","Dzięki! Zadzwonię jutro.","Ačiū! Paskambinsiu rytoj."]]},

{id:"l12",t:"Skaičiai iki 1000 ir kainos",d:"11–19, dešimtys, šimtai, kasoje",
 tip:`<p><b>11–19</b> daromi su <b>-naście</b> (kaip lietuvių -lika): jedenaście, dwanaście, trzynaście, czternaście, piętnaście, szesnaście, siedemnaście, osiemnaście, dziewiętnaście.</p>
 <p><b>Dešimtys:</b> dwadzieścia, trzydzieści, czterdzieści (20 su -dzieścia, 30 ir 40 su -dzieści), pięćdziesiąt, sześćdziesiąt, siedemdziesiąt, osiemdziesiąt, dziewięćdziesiąt (5–9 su -dziesiąt).</p>
 <p><b>Šimtai:</b> sto, dwieście, trzysta, czterysta, pięćset… Sudėtiniai kaip lietuviškai: <i>czterdzieści pięć</i> = keturiasdešimt penki.</p>
 <p>Pinigai: <i>1 złoty</i>, <i>2–4 złote</i>, <i>5+ złotych</i>. Taip pat <i>grosz / grosze / groszy</i>. Po 22–24, 32–34… vėl <i>złote</i>: <i>dwadzieścia trzy złote</i>.</p>`,
 words:[["jedenaście","vienuolika"],["dwanaście","dvylika"],["piętnaście","penkiolika"],["dziewiętnaście","devyniolika"],["czterdzieści","keturiasdešimt"],["pięćdziesiąt","penkiasdešimt"],["sto","šimtas"],["dwieście","du šimtai"],["tysiąc","tūkstantis"],["grosz","grašis (1/100 zloto)"],["razem","iš viso"],["kartą","kortele (mokėti)"],["gotówką","grynaisiais"],["reszta","grąža"],["paragon","kvitas (čekis)"],["niestety","deja"],["tylko","tik"]],
 dialog:[["Kasjerka","Dzień dobry. Razem czterdzieści pięć złotych.","Laba diena. Iš viso keturiasdešimt penki zlotai."],["Klient","Kartą, proszę.","Kortele, prašau."],["Kasjerka","Niestety, tylko gotówką.","Deja, tik grynaisiais."],["Klient","Dobrze. Proszę, sto złotych.","Gerai. Prašom, šimtas zlotų."],["Kasjerka","Pięćdziesiąt pięć złotych reszty. I paragon.","Penkiasdešimt penki zlotai grąžos. Ir kvitas."],["Klient","Dziękuję. Do widzenia!","Ačiū. Viso gero!"]]},

{id:"l5",t:"Kavinėje",d:"Užsisakyti kavos ir susimokėti",
 tip:`<p>Po <b>poproszę</b> (prašyčiau) daiktavardis keičiasi, kaip lietuvių galininkas. Moteriškos giminės <b>-a</b> virsta <b>-ę</b>:</p>
 <p><i>kawa → poproszę kawę</i><br><i>herbata → poproszę herbatę</i><br><i>woda → poproszę wodę</i></p>
 <p>Vyriškos giminės negyvi daiktai nekinta: <i>poproszę sok</i>.</p>`,
 words:[["kawa","kava"],["herbata","arbata"],["sok","sultys"],["piwo","alus"],["ciastko","pyragaitis"],["z mlekiem","su pienu"],["bez cukru","be cukraus"],["co dla pana?","ko jums? (vyrui)"],["coś jeszcze?","dar ko nors?"],["to wszystko","tai viskas"],["rachunek","sąskaita"],["ile płacę?","kiek mokėti?"],["złoty","zlotas"],["i","ir"]],
 dialog:[["Kelner","Dzień dobry, co dla pana?","Laba diena, ko jums?"],["Klient","Poproszę kawę z mlekiem.","Prašyčiau kavos su pienu."],["Kelner","Coś jeszcze?","Dar ko nors?"],["Klient","I ciastko.","Ir pyragaitį."],["Kelner","Proszę bardzo.","Prašom."],["Klient","Ile płacę?","Kiek mokėti?"],["Kelner","Dwadzieścia złotych.","Dvidešimt zlotų."],["Klient","Proszę. Dziękuję!","Prašom. Ačiū!"]]},

{id:"l6",t:"Parduotuvėje",d:"Maistas, kainos, kur yra",
 tip:`<p>Žodis „zlotas“ keičiasi pagal skaičių: <i>1 złoty</i>, <i>2–4 złote</i>, <i>5 ir daugiau złotych</i> (lietuviškai riba kitur: 2–9 eurai, 10 eurų).</p>
 <p><b>Po lewej</b> = kairėje, <b>po prawej</b> = dešinėje. <b>Obok</b> = šalia (po jo žodis keičiasi kaip kilmininkas: <i>obok mleka</i> = šalia pieno).</p>
 <p><b>Šis, ši, šitas</b>: <i>ten ser</i> (vyr.), <i>ta ryba</i> (mot.), <i>to masło</i> (bevardė giminė).</p>
 <p><b>Atsargiai, netikri draugai:</b> lenkų <i>ten</i> reiškia „šis“, o lietuvių „ten“ lenkiškai yra <i>tam</i>. <i>Sklep</i> – parduotuvė, ne rūsys.</p>`,
 words:[["sklep","parduotuvė"],["chleb","duona"],["ser","sūris"],["masło","sviestas"],["jajka","kiaušiniai"],["jabłko","obuolys"],["ziemniaki","bulvės"],["mięso","mėsa"],["ryba","žuvis"],["gdzie jest...?","kur yra...?"],["ile kosztuje?","kiek kainuoja?"],["drogo","brangu"],["tanio","pigu"],["po lewej","kairėje"],["po prawej","dešinėje"],["obok","šalia"],["ten","šis, tas"]],
 dialog:[["Klientka","Przepraszam, gdzie jest chleb?","Atsiprašau, kur yra duona?"],["Sprzedawca","Tam, po lewej.","Ten, kairėje."],["Klientka","A ser?","O sūris?"],["Sprzedawca","Ser jest obok mleka.","Sūris yra šalia pieno."],["Klientka","Ile kosztuje ten ser?","Kiek kainuoja šis sūris?"],["Sprzedawca","Dziesięć złotych.","Dešimt zlotų."],["Klientka","Trochę drogo. Ale dobrze, poproszę.","Truputį brangu. Bet gerai, prašyčiau."]]},

{id:"l8",t:"Šeima",d:"Broliai, seserys, vaikai",
 tip:`<p>Kaip ir lietuvių kalboje, po neiginio žodis keičiasi į kilmininką: <i>mam brata</i> (turiu brolį), bet <i>nie mam brata</i> (neturiu brolio).</p>
 <p>Gyvi vyriškos giminės daiktavardžiai galininke gauna <b>-a</b>: <i>brat → mam brata</i>, <i>syn → mam syna</i>, <i>pies → mam psa</i>.</p>`,
 words:[["rodzina","šeima"],["mama","mama"],["tata","tėtis"],["brat","brolis"],["siostra","sesuo"],["syn","sūnus"],["córka","dukra"],["mąż","vyras (sutuoktinis)"],["żona","žmona"],["dziecko","vaikas"],["dzieci","vaikai"],["rodzeństwo","broliai ir seserys"],["pies","šuo"],["mam","turiu"],["nie mam","neturiu"]],
 dialog:[["Ola","Masz rodzeństwo?","Turi brolių ar seserų?"],["Jonas","Tak, mam brata i siostrę.","Taip, turiu brolį ir seserį."],["Ola","A dzieci?","O vaikų?"],["Jonas","Mam syna i córkę. A ty?","Turiu sūnų ir dukrą. O tu?"],["Ola","Nie mam dzieci. Ale mam psa!","Neturiu vaikų. Bet turiu šunį!"],["Jonas","Jak ma na imię?","Kuo jis vardu?"],["Ola","Burek.","Burekas."]]},

{id:"l9",t:"Darbas ir namai",d:"Kur gyveni, ką dirbi, ką mėgsti",
 tip:`<p>Dauguma veiksmažodžių keičiasi pagal du modelius:</p>
 <p class="conj"><b>mieszkać</b> (gyventi): mieszkam, mieszkasz, mieszka, mieszkamy, mieszkacie, mieszkają</p>
 <p class="conj"><b>pracować</b> (dirbti): pracuję, pracujesz, pracuje, pracujemy, pracujecie, pracują</p>
 <p>Miestai po <b>w</b> keičiasi (vietininkas): <i>Wilno → w Wilnie</i>, <i>Kowno → w Kownie</i>, <i>Warszawa → w Warszawie</i>.</p>
 <p>Profesija po <b>jestem</b> – įnagininkas, kaip lietuvių „dirbu vairuotoju“: <i>jestem kierowcą</i>, <i>jestem lekarzem</i>.</p>`,
 words:[["mieszkać","gyventi"],["pracować","dirbti"],["lubić","mėgti"],["robić","daryti"],["jeść","valgyti"],["pić","gerti"],["mieszkam","gyvenu"],["pracuję","dirbu"],["lubię","mėgstu"],["praca","darbas"],["biuro","biuras"],["dom","namas, namai"],["w domu","namie"],["kierowca","vairuotojas"],["bardzo","labai"]],
 dialog:[["Ola","Gdzie mieszkasz?","Kur gyveni?"],["Jonas","Mieszkam w Kownie. A ty?","Gyvenu Kaune. O tu?"],["Ola","W Wilnie. Gdzie pracujesz?","Vilniuje. Kur dirbi?"],["Jonas","Jestem kierowcą. A ty?","Esu vairuotojas. O tu?"],["Ola","Pracuję w biurze.","Dirbu biure."],["Jonas","Lubisz swoją pracę?","Ar mėgsti savo darbą?"],["Ola","Tak, bardzo lubię.","Taip, labai mėgstu."]]},

{id:"l13",t:"Koks? Būdvardžiai ir spalvos",d:"Didelis, naujas, raudonas; trys giminės",
 tip:`<p>Būdvardis derinasi su daiktavardžio gimine, kaip lietuviškai. Tik lenkų kalboje giminės <b>trys</b>:</p>
 <p class="conj">vyr.: <b>duży</b> dom, <b>tani</b> ser<br>mot.: <b>duża</b> kawa, <b>tania</b> ryba<br>bevardė: <b>duże</b> piwo, <b>tanie</b> mleko</p>
 <p>Giminę dažniausiai matai iš galūnės: priebalsis – vyriškoji (dom, ser), <b>-a</b> – moteriškoji (kawa, ulica), <b>-o, -e, -ę</b> – bevardė (mleko, piwo, dziecko).</p>`,
 words:[["jaki?","koks?"],["duży","didelis"],["mały","mažas"],["nowy","naujas"],["stary","senas"],["dobry","geras"],["ładny","gražus"],["tani","pigus"],["drogi","brangus"],["biały","baltas"],["czarny","juodas"],["czerwony","raudonas"],["zielony","žalias"],["niebieski","mėlynas"],["samochód","automobilis"],["twój","tavo"]],
 dialog:[["Ola","Masz nowy samochód?","Turi naują automobilį?"],["Jonas","Tak! Jest czerwony i bardzo ładny.","Taip! Jis raudonas ir labai gražus."],["Ola","Duży czy mały?","Didelis ar mažas?"],["Jonas","Mały, ale dobry. A twój?","Mažas, bet geras. O tavo?"],["Ola","Mój jest stary i biały. Ale lubię go!","Mano senas ir baltas. Bet aš jį mėgstu!"]]},

{id:"l14",t:"Noriu, galiu, turiu",d:"chcieć, móc, musieć + veiksmažodis",
 tip:`<p>Po šių veiksmažodžių eina bendratis (-ć), kaip lietuviškai: <i>Chcę pić</i> = Noriu gerti.</p>
 <p class="conj"><b>chcieć</b>: chcę, chcesz, chce, chcemy, chcecie, chcą<br><b>móc</b>: mogę, możesz, może, możemy, możecie, mogą<br><b>musieć</b>: muszę, musisz, musi, musimy, musicie, muszą</p>
 <p>Mandagiai: <i>Chciałbym</i> (sako vyras) / <i>Chciałabym</i> (sako moteris) = Norėčiau. Pastaba: <i>może</i> = „gal“ ir „(jis) gali“.</p>`,
 words:[["chcieć","norėti"],["chcę","noriu"],["chcesz?","ar nori?"],["móc","galėti"],["mogę","galiu"],["możesz?","ar gali?"],["musieć","privalėti"],["muszę","turiu (privalau)"],["chciałbym","norėčiau (sako vyras)"],["chciałabym","norėčiau (sako moteris)"],["pomóc","padėti"],["kupić","nupirkti"],["później","vėliau"],["dużo","daug"],["czas","laikas"],["nie mam czasu","neturiu laiko"]],
 dialog:[["Jonas","Ola, możesz mi pomóc?","Ola, ar gali man padėti?"],["Ola","Teraz nie mogę. Muszę pracować.","Dabar negaliu. Turiu dirbti."],["Jonas","A później?","O vėliau?"],["Ola","Później tak. Co chcesz zrobić?","Vėliau taip. Ką nori padaryti?"],["Jonas","Chcę kupić nowy telewizor.","Noriu nusipirkti naują televizorių."],["Ola","Dobrze, ale nie mam dużo czasu.","Gerai, bet neturiu daug laiko."],["Jonas","Dzięki! Potem kawa?","Ačiū! Paskui kavos?"],["Ola","Chętnie!","Mielai!"]]},

{id:"l10",t:"Dienos ir planai",d:"Savaitės dienos, susitikimas",
 tip:`<p>Kada? <b>w</b> + diena: <i>w poniedziałek, we wtorek, w środę, w czwartek, w piątek, w sobotę, w niedzielę</i>. Moteriškos giminės dienos keičia galūnę (<i>środa → w środę</i>).</p>
 <p><b>O której?</b> = Kelintą valandą? Atsakymas: <i>o siódmej</i> (septintą).</p>`,
 words:[["poniedziałek","pirmadienis"],["wtorek","antradienis"],["środa","trečiadienis"],["czwartek","ketvirtadienis"],["piątek","penktadienis"],["sobota","šeštadienis"],["niedziela","sekmadienis"],["dzisiaj","šiandien"],["jutro","rytoj"],["wczoraj","vakar"],["rano","ryte"],["wieczorem","vakare"],["o której?","kelintą valandą?"],["chętnie","mielai"],["kino","kinas"],["nic","nieko"]],
 dialog:[["Ola","Co robisz w sobotę?","Ką veiki šeštadienį?"],["Jonas","Nic. Dlaczego?","Nieko. Kodėl?"],["Ola","Idziemy do kina?","Einam į kiną?"],["Jonas","Chętnie! O której?","Mielai! Kelintą valandą?"],["Ola","O siódmej wieczorem.","Septintą vakare."],["Jonas","Dobrze. Do zobaczenia w sobotę!","Gerai. Iki pasimatymo šeštadienį!"]]},

{id:"l15",t:"Kelinta valanda?",d:"Valandos, pusė, po penkių minučių",
 tip:`<p>Valandos sakomos kelintiniais skaitvardžiais (moteriškoji giminė, nes <i>godzina</i>): pierwsza, druga, trzecia, czwarta, piąta, szósta, siódma, ósma, dziewiąta, dziesiąta, jedenasta, dwunasta.</p>
 <p><i>Która jest godzina?</i> – <i>Jest ósma.</i> (Aštunta.)<br>Kada? <b>o</b> + galūnė <b>-ej</b>: <i>o ósmej</i> (aštuntą), <i>o dziewiątej</i> (devintą).</p>
 <p><b>Wpół do dziewiątej</b> = pusė devynių (8:30), lygiai kaip lietuviškai. Paprasčiau: <i>ósma trzydzieści</i>. <b>Za pięć minut</b> = po penkių minučių.</p>`,
 words:[["która jest godzina?","kelinta valanda?"],["godzina","valanda"],["minuta","minutė"],["pierwsza","pirma (valanda)"],["druga","antra (valanda)"],["trzecia","trečia (valanda)"],["ósma","aštunta (valanda)"],["dziewiąta","devinta (valanda)"],["o dziewiątej","devintą (valandą)"],["wpół do","pusė (8:30 = wpół do dziewiątej)"],["pół godziny","pusvalandis"],["za pięć minut","po penkių minučių"],["po południu","po pietų"],["pociąg","traukinys"],["jeszcze","dar"],["spokojnie","ramiai"]],
 dialog:[["Ania","Przepraszam, która jest godzina?","Atsiprašau, kelinta valanda?"],["Tomek","Jest wpół do dziewiątej.","Pusė devynių."],["Ania","Oj! Pociąg jest o dziewiątej!","Oi! Traukinys devintą!"],["Tomek","Spokojnie, masz jeszcze pół godziny.","Ramiai, dar turi pusvalandį."],["Ania","A o której jest autobus na dworzec?","O kelintą autobusas į stotį?"],["Tomek","Za pięć minut. Tam, na przystanku.","Po penkių minučių. Ten, stotelėje."],["Ania","Dziękuję!","Ačiū!"]]},

{id:"l7",t:"Mieste",d:"Klausiame kelio, transportas",
 tip:`<p><b>W lewo</b> = į kairę (kryptis), <b>po lewej</b> = kairėje (vieta). Taip pat <b>w prawo</b> ir <b>po prawej</b>.</p>
 <p>Kai kas nors padėkoja, atsakoma <b>nie ma za co</b> (nėra už ką).</p>`,
 words:[["dworzec","stotis"],["przystanek","stotelė"],["ulica","gatvė"],["prosto","tiesiai"],["w lewo","į kairę"],["w prawo","į dešinę"],["potem","paskui"],["daleko","toli"],["blisko","arti"],["tutaj","čia"],["tam","ten"],["autobus","autobusas"],["tramwaj","tramvajus"],["bilet","bilietas"],["pieszo","pėsčiomis"],["nie ma za co","nėra už ką"],["kiosk","kioskas"]],
 dialog:[["Turysta","Przepraszam, gdzie jest dworzec?","Atsiprašau, kur yra stotis?"],["Pani","Prosto, potem w lewo.","Tiesiai, paskui į kairę."],["Turysta","Czy to daleko?","Ar tai toli?"],["Pani","Nie, blisko. Pięć minut pieszo.","Ne, arti. Penkios minutės pėsčiomis."],["Turysta","A gdzie kupię bilet?","O kur nusipirksiu bilietą?"],["Pani","W kiosku, tam po prawej.","Kioske, ten dešinėje."],["Turysta","Dziękuję bardzo!","Labai ačiū!"],["Pani","Nie ma za co.","Nėra už ką."]]},

{id:"l16",t:"Eiti ar važiuoti",d:"iść, jechać; į ką ir kuo",
 tip:`<p>Lenkai skiria: <b>iść</b> = eiti pėsčiomis, <b>jechać</b> = važiuoti.</p>
 <p class="conj"><b>iść</b>: idę, idziesz, idzie, idziemy, idziecie, idą<br><b>jechać</b>: jadę, jedziesz, jedzie, jedziemy, jedziecie, jadą</p>
 <p>Kur (į ką)? Dažniausiai <b>do</b> + kilmininkas: <i>do domu, do pracy, do Warszawy, do kina</i>. Į renginį ar atvirą vietą – <b>na</b>: <i>na dworzec, na koncert</i>.</p>
 <p>Kuo? Įnagininkas, kaip lietuviškai: <i>autobusem</i> (autobusu), <i>pociągiem</i>, <i>samochodem</i>.</p>`,
 words:[["iść","eiti"],["idę","einu"],["jechać","važiuoti"],["jadę","važiuoju"],["dokąd?","kur? (į kur?)"],["do domu","namo"],["do pracy","į darbą"],["na dworzec","į stotį"],["autobusem","autobusu"],["pociągiem","traukiniu"],["samochodem","automobiliu"],["samolotem","lėktuvu"],["wracać","grįžti"],["szczęśliwej podróży!","laimingos kelionės!"]],
 dialog:[["Ola","Cześć! Dokąd idziesz?","Labas! Kur eini?"],["Jonas","Idę na dworzec. Jadę do Warszawy.","Einu į stotį. Važiuoju į Varšuvą."],["Ola","Pociągiem?","Traukiniu?"],["Jonas","Tak. Samolotem jest drogo.","Taip. Lėktuvu brangu."],["Ola","A kiedy wracasz?","O kada grįžti?"],["Jonas","W niedzielę wieczorem.","Sekmadienį vakare."],["Ola","Szczęśliwej podróży!","Laimingos kelionės!"]]},

{id:"l17",t:"Restorane",d:"Užsisakyti patiekalą, su kuo, skanaus",
 tip:`<p>Su kuo? <b>z</b> + įnagininkas: vyr. ir bev. giminė <b>-em</b> (<i>z serem, z mięsem</i>), mot. giminė <b>-ą</b> (<i>z rybą, z cytryną</i>).</p>
 <p>Užsisakant: <i>Dla mnie…</i> = Man… <i>Smacznego!</i> = Skanaus! Sąskaitos prašome: <i>Poproszę rachunek</i>.</p>`,
 words:[["menu","meniu"],["co pan poleca?","ką rekomenduojate? (vyrui)"],["polecam","rekomenduoju"],["pierogi","pierogai (koldūnai)"],["zupa","sriuba"],["sałatka","salotos"],["kurczak","vištiena"],["dla mnie","man (užsakant)"],["albo","arba"],["do picia","atsigerti"],["cytryna","citrina"],["smacznego!","skanaus!"],["pyszne","labai skanu"],["deser","desertas"],["kelner","padavėjas"]],
 dialog:[["Kelner","Dobry wieczór. Proszę, tu jest menu.","Labas vakaras. Prašom, štai meniu."],["Klientka","Dziękuję. Co pan poleca?","Ačiū. Ką rekomenduojate?"],["Kelner","Polecam pierogi z mięsem albo zupę.","Rekomenduoju pierogus su mėsa arba sriubą."],["Klientka","Dla mnie pierogi i sałatka.","Man pierogai ir salotos."],["Kelner","A do picia?","O ką gersite?"],["Klientka","Woda z cytryną, proszę.","Vanduo su citrina, prašau."],["Kelner","Proszę bardzo. Smacznego!","Prašom. Skanaus!"],["Klientka","Pyszne! Poproszę rachunek.","Labai skanu! Prašyčiau sąskaitos."]]},

{id:"l18",t:"Savijauta ir gydytojas",d:"Man skauda, jaučiuosi blogai, vaistinė",
 tip:`<p><b>Boli mnie</b> + kas (vardininkas): <i>Boli mnie głowa</i> = Man skauda galvą (pažodžiui „skauda mane galva“). Daugiskaita: <i>Bolą mnie nogi</i>.</p>
 <p><i>Czuję się dobrze / źle</i> = Jaučiuosi gerai / blogai. Būdvardis pagal lytį: <i>jestem chory</i> (vyras), <i>jestem chora</i> (moteris).</p>
 <p>Pagalbos numeris Lenkijoje, kaip ir Lietuvoje: <b>112</b>.</p>`,
 words:[["lekarz","gydytojas"],["apteka","vaistinė"],["co się dzieje?","kas vyksta? (kas atsitiko?)"],["źle","blogai"],["czuję się","jaučiuosi"],["boli mnie","man skauda"],["głowa","galva"],["gardło","gerklė"],["brzuch","pilvas"],["ząb","dantis"],["gorączka","karščiavimas"],["grypa","gripas"],["tabletka","tabletė"],["trzy razy dziennie","tris kartus per dieną"],["chory","sergantis (vyr.)"]],
 dialog:[["Lekarz","Dzień dobry. Co się dzieje?","Laba diena. Kas atsitiko?"],["Jonas","Źle się czuję. Boli mnie głowa i gardło.","Blogai jaučiuosi. Skauda galvą ir gerklę."],["Lekarz","Ma pan gorączkę?","Ar karščiuojate?"],["Jonas","Tak, trochę. Od wczoraj.","Taip, truputį. Nuo vakar."],["Lekarz","To grypa. Proszę dużo pić i odpoczywać.","Tai gripas. Gerkite daug ir ilsėkitės."],["Lekarz","I tabletka trzy razy dziennie.","Ir tabletė tris kartus per dieną."],["Jonas","Dziękuję bardzo.","Labai ačiū."]]},

{id:"l19",t:"Vakar: būtasis laikas",d:"Buvau, dariau, mačiau",
 tip:`<p>Būtasis laikas lenkų kalboje skiriasi pagal lytį! Kalbantis vyras sako <b>byłem</b> (buvau), moteris – <b>byłam</b>.</p>
 <p class="conj">vyras: byłem, byłeś, był<br>moteris: byłam, byłaś, była<br>bevardė: było (<i>Było pyszne</i> = Buvo skanu)</p>
 <p>Daryba paprasta: bendratis be <b>-ć</b> + <b>ł</b> + galūnė: <i>robić → robiłem / robiłam</i>, <i>widzieć → widziałem / widziałam</i>, <i>pracować → pracowałem / pracowałam</i>.</p>`,
 words:[["byłem","buvau (sako vyras)"],["byłam","buvau (sako moteris)"],["był","buvo (jis)"],["była","buvo (ji)"],["było","buvo (bev. g.)"],["byłeś?","ar buvai? (vyrui)"],["byłaś?","ar buvai? (moteriai)"],["robiłem","dariau (sako vyras)"],["robiłam","dariau (sako moteris)"],["widziałem","mačiau (sako vyras)"],["widziałam","mačiau (sako moteris)"],["kolacja","vakarienė"],["też","irgi"],["kiedyś","kada nors"],["rok temu","prieš metus"],["film","filmas"]],
 dialog:[["Ola","Co robiłeś wczoraj wieczorem?","Ką veikei vakar vakare?"],["Jonas","Byłem w kinie. A ty?","Buvau kine. O tu?"],["Ola","Ja byłam w domu. Robiłam kolację.","Aš buvau namie. Gaminau vakarienę."],["Jonas","Widziałem nowy film. Był świetny!","Mačiau naują filmą. Buvo puikus!"],["Ola","Naprawdę? Ja też chcę go zobaczyć.","Tikrai? Aš irgi noriu jį pamatyti."],["Jonas","Byłaś kiedyś w Gdańsku?","Ar kada nors buvai Gdanske?"],["Ola","Tak, rok temu. Było pięknie!","Taip, prieš metus. Buvo gražu!"]]},

{id:"l20",t:"Orai ir metų laikai",d:"Šilta, šalta, lyja, žiemą",
 tip:`<p><i>Jaka jest pogoda?</i> = Koks oras? Atsakymas su prieveiksmiu, kaip lietuviškai: <i>jest ciepło</i> (šilta), <i>jest zimno</i> (šalta).</p>
 <p><b>Pada deszcz</b> = lyja, <b>pada śnieg</b> = sninga (pažodžiui „krenta lietus, sniegas“).</p>
 <p>Kada? Metų laikai įnagininku: <i>zimą</i> (žiemą), <i>latem</i> (vasarą), <i>wiosną</i>, <i>jesienią</i>. Po neiginio kilmininkas: <i>nie lubię zimy</i> (nemėgstu žiemos).</p>`,
 words:[["pogoda","oras"],["jaka jest pogoda?","koks oras?"],["ciepło","šilta"],["zimno","šalta"],["gorąco","karšta"],["słońce","saulė"],["pada deszcz","lyja"],["pada śnieg","sninga"],["zima","žiema"],["wiosna","pavasaris"],["lato","vasara"],["jesień","ruduo"],["zimą","žiemą"],["latem","vasarą"],["parasol","skėtis"],["znowu","vėl"]],
 dialog:[["Ania","Jaka jest dzisiaj pogoda?","Koks šiandien oras?"],["Tomek","Zimno i pada deszcz.","Šalta ir lyja."],["Ania","Znowu! Wczoraj też padało.","Vėl! Vakar irgi lijo."],["Tomek","Weź parasol!","Pasiimk skėtį!"],["Ania","A jutro?","O rytoj?"],["Tomek","Jutro będzie ciepło. Będzie słońce!","Rytoj bus šilta. Švies saulė!"],["Ania","Super! Lubię lato, nie lubię zimy.","Super! Mėgstu vasarą, nemėgstu žiemos."]]},

{id:"l21",t:"Drabužiai ir apsipirkimas",d:"Ieškau, pasimatuoti, per didelis",
 tip:`<p><b>Szukam</b> (ieškau) + kilmininkas, kaip lietuviškai: <i>szukam kurtki</i> (ieškau striukės).</p>
 <p>Spalva derinasi su gimine: <i>czarny sweter</i>, <i>czarna kurtka</i>, <i>czarne buty</i> (daugiskaita daiktams – <b>-e</b>). <i>Spodnie</i>, kaip ir „kelnės“, turi tik daugiskaitą.</p>
 <p><b>Za duży</b> = per didelis. Galininkas nuo <i>ta</i> yra <b>tę</b>: <i>Mogę przymierzyć tę kurtkę?</i></p>`,
 words:[["w czym mogę pomóc?","kuo galiu padėti?"],["szukam","ieškau"],["kurtka","striukė"],["sweter","megztinis"],["koszula","marškiniai"],["spodnie","kelnės"],["buty","batai"],["sukienka","suknelė"],["rozmiar","dydis"],["przymierzyć","pasimatuoti"],["przymierzalnia","matavimosi kabina"],["za duży","per didelis"],["za mały","per mažas"],["oczywiście","žinoma"],["promocja","akcija (nuolaida)"]],
 dialog:[["Sprzedawczyni","Dzień dobry, w czym mogę pomóc?","Laba diena, kuo galiu padėti?"],["Klient","Szukam kurtki. Czarnej albo niebieskiej.","Ieškau striukės. Juodos arba mėlynos."],["Sprzedawczyni","Jaki rozmiar?","Koks dydis?"],["Klient","M. Mogę przymierzyć tę?","M. Ar galiu pasimatuoti šitą?"],["Sprzedawczyni","Oczywiście. Przymierzalnia jest tam.","Žinoma. Matavimosi kabina ten."],["Klient","Jest trochę za duża. Ma pani rozmiar S?","Šiek tiek per didelė. Ar turite S dydį?"],["Sprzedawczyni","Tak, proszę. I dzisiaj jest promocja!","Taip, prašom. O šiandien akcija!"]]},

{id:"l22",t:"Viešbutyje",d:"Rezervacija, kambarys, pusryčiai",
 tip:`<p><i>Mam rezerwację na nazwisko…</i> = Turiu rezervaciją … pavarde.</p>
 <p>Kur? <b>w / na</b> + vietininkas: <i>w pokoju</i> (kambaryje), <i>w łazience</i> (vonioje), <i>na drugim piętrze</i> (antrame aukšte).</p>
 <p>Atsargiai: Lenkijoje pirmas aukštas vadinamas <i>parter</i>, todėl <i>pierwsze piętro</i> yra lietuviškas antras aukštas.</p>
 <p><i>Czy jest…?</i> = Ar yra…? Neigiamas atsakymas <b>nie ma</b> + kilmininkas: <i>Nie ma ręcznika</i> = Nėra rankšluosčio.</p>`,
 words:[["hotel","viešbutis"],["recepcja","registratūra"],["pokój","kambarys"],["klucz","raktas"],["rezerwacja","rezervacija"],["na nazwisko","... pavarde"],["noc","naktis"],["śniadanie","pusryčiai"],["piętro","aukštas"],["winda","liftas"],["łazienka","vonios kambarys"],["ręcznik","rankšluostis"],["nie ma","nėra"],["od ... do ...","nuo ... iki ..."],["hasło","slaptažodis"]],
 dialog:[["Recepcjonistka","Dobry wieczór. W czym mogę pomóc?","Labas vakaras. Kuo galiu padėti?"],["Jonas","Dobry wieczór. Mam rezerwację na nazwisko Kazlauskas.","Labas vakaras. Turiu rezervaciją Kazlausko pavarde."],["Recepcjonistka","Tak, pokój na dwie noce. Proszę, klucz.","Taip, kambarys dviem naktims. Prašom, raktas."],["Jonas","Na którym piętrze?","Kuriame aukšte?"],["Recepcjonistka","Na trzecim. Winda jest po prawej.","Trečiame. Liftas dešinėje."],["Jonas","O której jest śniadanie?","Kelintą pusryčiai?"],["Recepcjonistka","Od siódmej do dziesiątej.","Nuo septintos iki dešimtos."],["Jonas","A jakie jest hasło do wifi?","O koks wifi slaptažodis?"],["Recepcjonistka","Hasło jest na karcie.","Slaptažodis yra ant kortelės."]]},

{id:"l23",t:"Savaitgalis",d:"Nuėjau, nuvažiavau, susitikau",
 tip:`<p>Lenkų veiksmažodžiai turi poras, kaip lietuvių <i>daryti – padaryti</i>: <i>robić – zrobić</i>, <i>jechać – pojechać</i>. Baigtam veiksmui praeityje dažniausiai naudojamas veiksmažodis su priešdėliu.</p>
 <p class="conj">iść → <b>poszedłem</b> (vyras) / <b>poszłam</b> (moteris) – nuėjau<br>jechać → <b>pojechałem</b> / <b>pojechałam</b> – nuvažiavau<br>spotkać → <b>spotkałem</b> / <b>spotkałam</b> – sutikau, susitikau</p>
 <p><b>Nad</b> + vandens telkinys: <i>nad jezioro, nad morze</i> (prie ežero, prie jūros).</p>`,
 words:[["weekend","savaitgalis"],["jak minął weekend?","kaip praėjo savaitgalis?"],["poszedłem","nuėjau (sako vyras)"],["poszłam","nuėjau (sako moteris)"],["pojechałem","nuvažiavau (sako vyras)"],["pojechałam","nuvažiavau (sako moteris)"],["spotkałem","susitikau (sako vyras)"],["spotkałam","susitikau (sako moteris)"],["jezioro","ežeras"],["nad jezioro","prie ežero (kryptis)"],["znajomi","pažįstami, draugai"],["spacer","pasivaikščiojimas"],["sam","vienas (pats)"],["fajnie","šaunu"],["kawiarnia","kavinė"]],
 dialog:[["Ania","Jak minął weekend?","Kaip praėjo savaitgalis?"],["Tomek","Super! Pojechałem nad jezioro.","Puikiai! Nuvažiavau prie ežero."],["Ania","Sam?","Vienas?"],["Tomek","Nie, ze znajomymi. Było fajnie. A ty?","Ne, su draugais. Buvo šaunu. O tu?"],["Ania","W sobotę poszłam na spacer.","Šeštadienį nuėjau pasivaikščioti."],["Ania","A w niedzielę spotkałam siostrę w kawiarni.","O sekmadienį susitikau su seserimi kavinėje."],["Tomek","Fajnie!","Šaunu!"]]},

{id:"l24",t:"Planai: būsimasis laikas",d:"Būsiu, veiksiu, nuvažiuosiu",
 tip:`<p>Būsimasis laikas paprastas: <b>będę</b> + bendratis: <i>będę pracować</i> = dirbsiu.</p>
 <p class="conj"><b>być</b> ateityje: będę, będziesz, będzie, będziemy, będziecie, będą</p>
 <p>Baigtam veiksmui ateityje – priešdėlinis veiksmažodis esamojo laiko forma, kaip lietuvių „padarysiu“: <i>zrobię</i> (padarysiu), <i>kupię</i> (nupirksiu), <i>pojadę</i> (nuvažiuosiu), <i>zadzwonię</i> (paskambinsiu).</p>`,
 words:[["będę","būsiu"],["będziesz","būsi"],["będzie","bus"],["będziemy","būsime"],["wakacje","atostogos"],["plan","planas"],["miesiąc","mėnuo"],["morze","jūra"],["nad morze","prie jūros (kryptis)"],["pojadę","nuvažiuosiu"],["w przyszłym tygodniu","kitą savaitę"],["za rok","po metų"],["na pewno","tikrai"],["chyba","turbūt"],["zobaczymy","pamatysim"],["nauczyć się","išmokti"]],
 dialog:[["Ola","Jakie masz plany na wakacje?","Kokie tavo atostogų planai?"],["Jonas","Będę w Polsce cały miesiąc!","Visą mėnesį būsiu Lenkijoje!"],["Ola","Super! Co będziesz robić?","Super! Ką veiksi?"],["Jonas","Pojadę do Krakowa i nad morze.","Nuvažiuosiu į Krakovą ir prie jūros."],["Ola","A będziesz mówić po polsku?","O kalbėsi lenkiškai?"],["Jonas","Na pewno! Chcę się dobrze nauczyć polskiego.","Tikrai! Noriu gerai išmokti lenkų kalbą."],["Ola","Brawo! Zadzwoń, jak wrócisz.","Šaunuolis! Paskambink, kai grįši."]]}
];

/* ===== Gramatikos skyrius: temos su paaiškinimu. Pratybos – visų jau atrakintų pamokų užduotys su ta tema.
   Tema atsiranda kartu su pamoka, kurioje ji pirmą kartą reikalinga (from) ===== */
const PL_GRAMMAR=[
{id:"byc",t:"Būti: jestem, jesteś…",from:"l3",
 ex:`<p>Veiksmažodis <b>być</b> keičiasi pagal asmenį, kaip lietuvių „būti“. Įvardį (ja, ty…) dažniausiai praleidžiame, nes forma ir taip parodo, kas kalba.</p>
 <table class="snd"><tr><td>ja <b>jestem</b></td><td>aš esu</td></tr><tr><td>ty <b>jesteś</b></td><td>tu esi</td></tr><tr><td>on, ona, ono <b>jest</b></td><td>jis, ji yra</td></tr><tr><td>my <b>jesteśmy</b></td><td>mes esame</td></tr><tr><td>wy <b>jesteście</b></td><td>jūs esate</td></tr><tr><td>oni, one <b>są</b></td><td>jie, jos yra</td></tr></table>
 <p>Pavyzdžiai: <i>Jestem z Litwy.</i> <i>Ola jest w domu.</i> <i>Te spodnie są drogie.</i></p>
 <p>Mandagiai „jūs“ lenkai sako <i>pan / pani</i> su 3 asmeniu: <i>Czy pan jest z Polski?</i> = Ar jūs iš Lenkijos?</p>`},
{id:"czas",t:"Veiksmažodžių asmenuotė",from:"l2",
 ex:`<p>Esamajame laike dauguma veiksmažodžių keičiasi pagal kelis modelius. Svarbiausia išmokti formas <b>aš</b>, <b>tu</b> ir <b>jis/ji</b>: jų užtenka daugumai pokalbių.</p>
 <table class="snd"><tr><td></td><td><b>-am</b> (mieszkać)</td><td><b>-ę</b> (pracować)</td><td><b>mieć</b> (turėti)</td></tr>
 <tr><td>ja</td><td>mieszkam</td><td>pracuję</td><td>mam</td></tr><tr><td>ty</td><td>mieszkasz</td><td>pracujesz</td><td>masz</td></tr><tr><td>on, ona</td><td>mieszka</td><td>pracuje</td><td>ma</td></tr>
 <tr><td>my</td><td>mieszkamy</td><td>pracujemy</td><td>mamy</td></tr><tr><td>wy</td><td>mieszkacie</td><td>pracujecie</td><td>macie</td></tr><tr><td>oni</td><td>mieszkają</td><td>pracują</td><td>mają</td></tr></table>
 <p>Patarimas: kai išmoksti naują veiksmažodį, iškart pasakyk jį su <i>ja</i>, <i>ty</i> ir <i>on</i>.</p>
 <p><b>Boli mnie głowa</b> (man skauda galvą): veiksmažodis derinasi su tuo, kas skauda. Kai skauda keli dalykai, <i>bolą</i>: <i>bolą mnie nogi</i>.</p>`},
{id:"pyt",t:"Klausimai",from:"l11",
 ex:`<p>Klausiamieji žodžiai:</p>
 <table class="snd"><tr><td><b>kto?</b></td><td>kas? (žmogus)</td></tr><tr><td><b>co?</b></td><td>kas? ką? (daiktas)</td></tr><tr><td><b>gdzie?</b></td><td>kur? (vieta)</td></tr><tr><td><b>dokąd?</b></td><td>kur? (kryptis)</td></tr><tr><td><b>skąd?</b></td><td>iš kur?</td></tr><tr><td><b>kiedy?</b></td><td>kada?</td></tr><tr><td><b>o której?</b></td><td>kelintą valandą?</td></tr><tr><td><b>ile?</b></td><td>kiek?</td></tr><tr><td><b>jak?</b></td><td>kaip?</td></tr><tr><td><b>jaki? jaka? jakie?</b></td><td>koks? kokia?</td></tr><tr><td><b>dlaczego?</b></td><td>kodėl?</td></tr></table>
 <p>Klausimą „taip / ne“ pradedame <b>czy</b> (ar): <i>Czy to daleko?</i> Šnekamojoje kalboje <i>czy</i> dažnai praleidžiamas, užtenka intonacijos: <i>Mówisz po polsku?</i></p>`},
{id:"lic",t:"Skaičiai ir žodis po jų",from:"l4",
 ex:`<p>Kaip lietuviškai (vienas euras, du eurai, dešimt eurų), po skaičiaus žodis keičiasi. Taisyklė lenkų kalboje paprasta:</p>
 <table class="snd"><tr><td><b>1</b></td><td>rok, złoty, grosz</td></tr><tr><td><b>2, 3, 4</b> (ir 22–24, 32–34…)</td><td>lata, złote, grosze</td></tr><tr><td><b>5–21</b> (ir 25–31, 35–41…)</td><td>lat, złotych, groszy</td></tr></table>
 <p>Pavyzdžiai: <i>mam dwa lata</i>, <i>mam pięć lat</i>, <i>dwadzieścia trzy złote</i>, <i>dwanaście złotych</i>.</p>
 <p>Atkreipk dėmesį: 12–14 yra <b>5+</b> grupėje (<i>trzynaście złotych</i>), nes baigiasi -naście.</p>`},
{id:"bier",t:"Galininkas: ką?",from:"l5",
 ex:`<p>Galininkas atsako į klausimą <b>ką?</b> (kogo? co?) ir eina po <i>mam, lubię, poproszę, kupię, widzę</i>. Lietuviui jis pažįstamas, tik galūnės kitos:</p>
 <table class="snd"><tr><td>mot. g. <b>-a → -ę</b></td><td>kawa → poproszę kawę; siostra → mam siostrę</td></tr>
 <tr><td>vyr. g. gyvi <b>+ -a</b></td><td>brat → mam brata; pies → mam psa</td></tr>
 <tr><td>vyr. g. negyvi</td><td>nekinta: mam samochód, poproszę sok</td></tr>
 <tr><td>bevardė giminė</td><td>nekinta: lubię piwo, poproszę ciastko</td></tr></table>
 <p>Svarbu: lietuviškai sakome „prašyčiau kavos“ (kilmininkas), o lenkiškai užsisakant įprasta <i>poproszę kawę</i> (galininkas). Išgirsi ir <i>poproszę wody, kawy</i> (truputį, šiek tiek) – tai irgi taisyklinga.</p>
 <p>Įvardis <i>ta</i> galininke virsta <b>tę</b>: <i>Mogę przymierzyć tę kurtkę?</i></p>`},
{id:"dop",t:"Kilmininkas: ko?",from:"l5",
 ex:`<p>Kilmininkas atsako į klausimą <b>ko?</b> (kogo? czego?). Vartojamas beveik kaip lietuviškai:</p>
 <p>• po neiginio: <i>nie mam brata</i>, <i>nie lubię zimy</i>, <i>nie ma chleba</i><br>• po <b>bez, obok, do, od, z</b> (iš): <i>bez cukru</i>, <i>obok mleka</i>, <i>do domu</i>, <i>z Litwy</i><br>• po <i>szukam</i> (ieškau): <i>szukam kurtki</i>; po kiekio: <i>dużo czasu</i></p>
 <table class="snd"><tr><td>mot. g. <b>-a → -y / -i</b></td><td>siostra → siostry; kurtka → kurtki</td></tr>
 <tr><td>vyr. g. <b>-a</b> arba <b>-u</b></td><td>brat → brata; chleb → chleba; cukier → cukru; czas → czasu</td></tr>
 <tr><td>bevardė <b>-o → -a</b></td><td>mleko → mleka; kino → kina</td></tr></table>
 <p>Vyriškosios giminės -a ar -u reikia tiesiog įsiminti su žodžiu. Todėl kartojime sakiniai labai padeda.</p>`},
{id:"przym",t:"Giminės, būdvardžiai, ten/ta/to",from:"l11",
 ex:`<p>Lenkų kalboje yra <b>trys giminės</b>: vyriškoji, moteriškoji ir <b>bevardė</b> (lietuvių kalboje jos beveik nebėra). Giminę matai iš galūnės:</p>
 <table class="snd"><tr><td>priebalsis</td><td>vyr.: dom, ser, samochód</td></tr><tr><td><b>-a</b></td><td>mot.: kawa, ulica, ryba</td></tr><tr><td><b>-o, -e, -ę</b></td><td>bev.: mleko, piwo, dziecko</td></tr></table>
 <p>Būdvardžiai, „šis“ ir „mano“ prisitaiko prie giminės:</p>
 <table class="snd"><tr><td>vyr.</td><td>ten <b>duży</b> dom · mój brat</td></tr><tr><td>mot.</td><td>ta <b>duża</b> kawa · moja siostra</td></tr><tr><td>bev.</td><td>to <b>duże</b> piwo · moje dziecko</td></tr><tr><td>daugisk. (daiktai)</td><td>te <b>duże</b> buty · moje buty</td></tr></table>
 <p>Oras ir būsena sakoma prieveiksmiu su <b>-o</b>: <i>jest ciepło, jest zimno, jest fajnie, drogo, tanio</i>. Prieveiksmis nesikeičia.</p>
 <p><b>Za</b> + būdvardis = per…: <i>za duży</i> (per didelis), <i>za drogo</i> (per brangu).</p>`},
{id:"miej",t:"Vietininkas: kur?",from:"l9",
 ex:`<p>Vietininkas atsako į klausimą <b>kur?</b> ir eina po <b>w</b> (-e) ir <b>na</b> (ant, -e). Lietuviškai vietininkas yra be prielinksnio (Vilniuje), o lenkiškai su prielinksniu: <i>w Wilnie</i>.</p>
 <table class="snd"><tr><td><b>-ie</b> (dažniausia)</td><td>Wilno → w Wilnie; Warszawa → w Warszawie; kino → w kinie</td></tr>
 <tr><td><b>-u</b> (po k, g, ch ir kt.)</td><td>dom → w domu; kiosk → w kiosku; pokój → w pokoju</td></tr>
 <tr><td><b>-ce, -dze</b> (po -ka, -ga)</td><td>łazienka → w łazience; Polska → w Polsce</td></tr></table>
 <p>Priebalsiai prieš <i>-ie</i> kartais keičiasi: <i>biuro → w biurze</i>, <i>piętro → na piętrze</i>, <i>Kraków → w Krakowie</i>. Tai išmoksi iš sakinių, ne iš taisyklių.</p>`},
{id:"modal",t:"Noriu, galiu, privalau + veiksmažodis",from:"l14",
 ex:`<p>Tai pats naudingiausias pradedančiojo modelis: išmokęs <i>chcę / mogę / muszę</i> ir bendratį, gali pasakyti beveik bet ką.</p>
 <table class="snd"><tr><td></td><td>chcieć (norėti)</td><td>móc (galėti)</td><td>musieć (privalėti)</td></tr>
 <tr><td>ja</td><td>chcę</td><td>mogę</td><td>muszę</td></tr><tr><td>ty</td><td>chcesz</td><td>możesz</td><td>musisz</td></tr><tr><td>on, ona</td><td>chce</td><td>może</td><td>musi</td></tr>
 <tr><td>my</td><td>chcemy</td><td>możemy</td><td>musimy</td></tr><tr><td>oni</td><td>chcą</td><td>mogą</td><td>muszą</td></tr></table>
 <p>Po jų – bendratis (-ć): <i>Chcę kupić bilet.</i> <i>Muszę iść do pracy.</i> <i>Czy mogę zapłacić kartą?</i></p>
 <p>Mandagiau: <i>chciałbym</i> (vyras), <i>chciałabym</i> (moteris) = norėčiau.</p>`},
{id:"kiedy",t:"Kada? Dienos ir valandos",from:"l10",
 ex:`<p><b>Diena:</b> <i>w</i> + galininkas: <i>w poniedziałek, w piątek</i>; prieš <i>w-</i> sakome <b>we</b>: <i>we wtorek</i>. Moteriškos giminės dienos: <i>środa → w środę, sobota → w sobotę, niedziela → w niedzielę</i>.</p>
 <p><b>Valanda:</b> <i>Która jest godzina? – Jest ósma.</i> Kada? <b>o</b> + <b>-ej</b>: <i>o ósmej, o dziewiątej, o siódmej</i>.</p>
 <p><b>Pusė:</b> <i>wpół do dziewiątej</i> = pusė devynių (8:30), kaip lietuviškai.</p>
 <p><b>Po … minučių:</b> <i>za pięć minut</i>. <b>Nuo … iki:</b> <i>od siódmej do dziesiątej</i>.</p>`},
{id:"ruch",t:"Kryptis ir vieta: do, na, w, po",from:"l7",
 ex:`<p><b>Kryptis (kur? į kur?):</b><br>• <b>do</b> + kilmininkas – į pastatą, miestą, šalį: <i>do domu, do pracy, do kina, do Warszawy</i><br>• <b>na</b> + galininkas – į renginį, atvirą vietą: <i>na dworzec, na spacer, na koncert</i><br>• <b>nad</b> – prie vandens: <i>nad morze, nad jezioro</i><br>• <b>w lewo / w prawo</b> – į kairę / į dešinę</p>
 <p><b>Vieta (kur?):</b> <i>po lewej / po prawej</i> (kairėje / dešinėje), <i>w kiosku, na przystanku</i>.</p>
 <p><b>Eiti ar važiuoti:</b> <i>iść</i> (idę, idziesz, idzie) – pėsčiomis; <i>jechać</i> (jadę, jedziesz, jedzie) – transportu. Lietuviškai sakome „einu į darbą“, net jei važiuojame, o lenkas pasakys <i>jadę do pracy</i>.</p>`},
{id:"narz",t:"Įnagininkas: kuo? su kuo?",from:"l5",
 ex:`<p>Įnagininkas atsako į klausimą <b>kuo? su kuo?</b>. Vartojamas trijose vietose:</p>
 <p>• po <b>z</b> (su): <i>z mlekiem, z cytryną, ze znajomymi</i><br>• transportas: <i>autobusem, pociągiem</i> (lietuviškai irgi „autobusu“)<br>• po <b>jestem</b> su profesija: <i>jestem kierowcą, jestem lekarzem</i></p>
 <table class="snd"><tr><td>vyr. ir bev. <b>-em</b></td><td>ser → z serem; mleko → z mlekiem; autobus → autobusem</td></tr>
 <tr><td>mot. <b>-ą</b></td><td>kawa → z kawą; ryba → z rybą; kierowca → kierowcą</td></tr></table>
 <p>Metų laikai irgi įnagininku: <i>zimą, latem, wiosną, jesienią</i>.</p>`},
{id:"przesz",t:"Būtasis laikas",from:"l19",
 ex:`<p>Būtasis laikas daromas lengvai: <b>bendratis be -ć + ł + galūnė</b>. Bet galūnė priklauso nuo kalbančiojo <b>lyties</b>.</p>
 <table class="snd"><tr><td></td><td>vyras</td><td>moteris</td></tr><tr><td>ja</td><td>był<b>em</b>, robił<b>em</b></td><td>był<b>am</b>, robił<b>am</b></td></tr>
 <tr><td>ty</td><td>był<b>eś</b>, robił<b>eś</b></td><td>był<b>aś</b>, robił<b>aś</b></td></tr><tr><td>on / ona</td><td>był, robił</td><td>była, robiła</td></tr></table>
 <p>Bevardė giminė: <i>było</i> (<i>Było fajnie!</i>). Daugiskaita: <i>byliśmy</i> (mes, kai yra vyrų), <i>byłyśmy</i> (mes, tik moterys), <i>byli / były</i> (jie / jos).</p>
 <p>Netaisyklingi: <i>iść → poszedłem / poszłam</i>, <i>jeść → jadłem / jadłam</i>. Baigtam veiksmui dažnai priešdėlis: <i>pojechałem, zrobiłam, spotkałem</i>.</p>`},
{id:"przysz",t:"Būsimasis laikas",from:"l24",
 ex:`<p>Du būdai, abu paprasti:</p>
 <p><b>1. będę + bendratis</b> – kai veiksmas trunka ar kartojasi: <i>będę pracować</i> (dirbsiu), <i>będziesz mówić</i> (kalbėsi).</p>
 <table class="snd"><tr><td>ja będę</td><td>my będziemy</td></tr><tr><td>ty będziesz</td><td>wy będziecie</td></tr><tr><td>on, ona będzie</td><td>oni będą</td></tr></table>
 <p><b>2. Priešdėlinis veiksmažodis esamojo laiko forma</b> – baigtas veiksmas, kaip lietuvių „padarysiu“: <i>zrobię, kupię, pojadę, zadzwonię</i>.</p>
 <p>Pavyzdys: <i>Jutro będę w domu. Zadzwonię wieczorem.</i></p>`}
];

/* ===== Gramatikos žingsniai. Kiekviena tema suskaidyta į mažus žingsnius: viena taisyklė ar viena funkcija vienu metu.
   Žingsnis atsiveria su pamoka (from), kai ankstesnis tos pačios temos žingsnis išmoktas (≥80%).
   Užduotis: [sakinys su ___, atsakymas, užuomina (bazinė forma → vertimas), [klaidingi variantai]] ===== */
const PL_GSTEPS=[
{id:"byc1",topic:"byc",from:"l3",t:"Aš esu, tu esi, jis yra",
 r:`<p><b>być</b> (būti) vienaskaitoje:</p><p class="conj">(ja) <b>jestem</b> – aš esu<br>(ty) <b>jesteś</b> – tu esi<br>(on, ona) <b>jest</b> – jis, ji yra</p><p>Įvardį dažniausiai praleidžiame: <i>Jestem z Litwy.</i></p>`,
 it:[["Ja ___ z Litwy.","jestem","Aš esu iš Lietuvos.",["jest","jesteś"]],["Ty ___ z Polski?","jesteś","Tu iš Lenkijos?",["jestem","jest"]],["Ola ___ z Warszawy.","jest","Ola iš Varšuvos.",["jestem","jesteś"]],["Tomek ___ zmęczony.","jest","Tomekas pavargęs.",["jestem","jesteś"]],["___ zmęczony.","Jestem","(aš) Esu pavargęs.",["Jest","Jesteś"]],["Skąd ___?","jesteś","(tu) Iš kur tu?",["jestem","jest"]]]},
{id:"byc2",topic:"byc",from:"l3",t:"Mes esame, jūs esate, jie yra",
 r:`<p>Daugiskaita:</p><p class="conj">(my) <b>jesteśmy</b> – mes esame<br>(wy) <b>jesteście</b> – jūs esate<br>(oni, one) <b>są</b> – jie, jos yra</p><p><i>Ania i Tomek są z Polski.</i></p>`,
 it:[["My ___ z Wilna.","jesteśmy","Mes iš Vilniaus.",["jesteście","są"]],["Oni ___ z Kowna.","są","Jie iš Kauno.",["jest","jesteśmy"]],["Wy ___ z Polski?","jesteście","Jūs iš Lenkijos?",["jesteśmy","są"]],["Ania i Tomek ___ zmęczeni.","są","Ania ir Tomekas pavargę.",["jest","jesteśmy"]],["Ja i Ola ___ z Wilna.","jesteśmy","Aš ir Ola iš Vilniaus.",["są","jesteście"]],["Skąd ___?","jesteście","(jūs) Iš kur jūs?",["jesteśmy","są"]]]},

{id:"czas1",topic:"czas",from:"l3",t:"Turėti: mam, masz, ma",
 r:`<p><b>mieć</b> (turėti): <b>mam</b> – turiu, <b>masz</b> – turi, <b>ma</b> – (jis, ji) turi.</p><p>Jis slepiasi pažįstamose frazėse: <i>Jak się masz?</i> (kaip sekasi), <i>Mam na imię…</i> (mano vardas). Mandagiai su <i>pan / pani</i> – 3 asmuo: <i>Jak się pan ma?</i></p>`,
 it:[["Jak się ___?","masz","(tu) Kaip tau sekasi?",["ma","mam"]],["Jak się pan ___?","ma","Kaip jums (vyrui) sekasi?",["masz","mam"]],["Jak ___ na imię?","masz","(tu) Kuo tu vardu?",["mam","ma"]],["___ na imię Jonas.","Mam","(aš) Mano vardas Jonas.",["Masz","Ma"]],["Jak ona ___ na imię?","ma","Kuo ji vardu?",["mam","masz"]],["Jak się pani ___?","ma","Kaip jums (moteriai) sekasi?",["masz","mam"]]]},
{id:"czas2",topic:"czas",from:"l9",t:"Veiksmažodžiai su -am: mieszkam",
 r:`<p>Didelė grupė veiksmažodžių (bendratis <b>-ać</b>) keičiasi taip:</p><p class="conj">mieszk<b>am</b>, mieszk<b>asz</b>, mieszk<b>a</b><br>mieszk<b>amy</b>, mieszk<b>acie</b>, mieszk<b>ają</b></p><p>Užtenka įsiminti galūnes <b>-am, -asz, -a</b>: taip pat <i>mam, masz, ma</i>.</p>`,
 it:[["Ja ___ w Wilnie.","mieszkam","mieszkać → Aš gyvenu Vilniuje.",["mieszka","mieszkasz"]],["Gdzie ty ___?","mieszkasz","mieszkać → Kur tu gyveni?",["mieszkam","mieszka"]],["Ola ___ w Wilnie.","mieszka","mieszkać → Ola gyvena Vilniuje.",["mieszkam","mieszkają"]],["My ___ w Kownie.","mieszkamy","mieszkać → Mes gyvename Kaune.",["mieszkają","mieszkam"]],["Oni ___ w Kownie.","mieszkają","mieszkać → Jie gyvena Kaune.",["mieszkamy","mieszka"]],["Gdzie ___ Paweł?","mieszka","mieszkać → Kur gyvena Paulius?",["mieszkam","mieszkasz"]]]},
{id:"czas3",topic:"czas",from:"l9",t:"Veiksmažodžiai su -ę: pracuję, lubię",
 r:`<p>Kita grupė: aš – <b>-ę</b>, tu – <b>-esz</b> arba <b>-isz</b>, jis – <b>-e</b> arba <b>-i</b>:</p><p class="conj">pracuj<b>ę</b>, pracuj<b>esz</b>, pracuj<b>e</b>, … pracuj<b>ą</b><br>lubi<b>ę</b>, lub<b>isz</b>, lub<b>i</b>, … lubi<b>ą</b></p><p>Svarbiausia: <b>aš = -ę</b>. <i>Pracuję, lubię, mówię, uczę się.</i></p>`,
 it:[["Ja ___ w biurze.","pracuję","pracować → Aš dirbu biure.",["pracuje","pracujesz"]],["Gdzie ty ___?","pracujesz","pracować → Kur tu dirbi?",["pracuję","pracuje"]],["Ona ___ w biurze.","pracuje","pracować → Ji dirba biure.",["pracuję","pracują"]],["Bardzo ___ kawę.","lubię","lubić → (aš) Labai mėgstu kavą.",["lubi","lubisz"]],["___ swoją pracę?","Lubisz","lubić → (tu) Ar mėgsti savo darbą?",["Lubię","Lubi"]],["Oni ___ w Wilnie.","pracują","pracować → Jie dirba Vilniuje.",["pracuje","pracujemy"]]]},
{id:"czas4",topic:"czas",from:"l18",t:"Skauda: boli ir bolą",
 r:`<p><b>Boli mnie głowa</b> – pažodžiui „skauda mane galva“. Tai, kas skauda, yra <b>vardininkas</b> (głowa, gardło), o ne galininkas, kaip lietuviškai.</p><p>Kai skauda keli dalykai: <b>bolą</b> (<i>bolą mnie nogi</i>). <i>Czuję się</i> = jaučiuosi.</p>`,
 it:[["Boli mnie ___.","głowa","głowa → Man skauda galvą.",["głowę","głowy"]],["___ mnie nogi.","Bolą","Man skauda kojas.",["Boli","Bolę"]],["Boli mnie ___.","gardło","gardło → Man skauda gerklę.",["gardła","gardłem"]],["Ja ___ się dobrze.","czuję","Aš jaučiuosi gerai.",["czuje","czujesz"]],["Jak się pan ___?","czuje","Kaip jūs (vyrui) jaučiatės?",["czuję","czujesz"]],["Boli mnie ___.","brzuch","brzuch → Man skauda pilvą.",["brzucha","brzuchem"]]]},

{id:"pyt1",topic:"pyt",from:"l11",t:"Kas? – kto ar co",
 r:`<p>Lietuvių „kas“ lenkiškai turi du žodžius:</p><p><b>kto?</b> – apie žmogų: <i>Kto to jest? – To jest Ola.</i><br><b>co?</b> – apie daiktą: <i>Co to jest? – To jest kawa.</i></p>`,
 it:[["___ to jest? – To jest Ola.","Kto","Kas tai? – Tai Ola.",["Co","Gdzie"]],["___ to jest? – To jest woda.","Co","Kas tai? – Tai vanduo.",["Kto","Jak"]],["___ to jest? – To jest mój brat.","Kto","Kas tai? – Tai mano brolis.",["Co","Gdzie"]],["___ to jest? – To jest mleko.","Co","Kas tai? – Tai pienas.",["Kto","Czy"]],["___ mówi po polsku? – Ola.","Kto","Kas kalba lenkiškai? – Ola.",["Co","Jak"]]]},
{id:"pyt2",topic:"pyt",from:"l11",t:"Kur, iš kur, kaip, ar",
 r:`<p><b>gdzie?</b> – kur? · <b>skąd?</b> – iš kur? · <b>jak?</b> – kaip? · <b>kiedy?</b> – kada? · <b>dlaczego?</b> – kodėl?</p><p>Klausimas „taip / ne“: <b>czy</b> (ar): <i>Czy on mówi po polsku?</i></p>`,
 it:[["___ jest Paweł? – W Krakowie.","Gdzie","Kur Paulius? – Krakove.",["Kiedy","Kto"]],["___ to jest kawa? – Tak.","Czy","Ar tai kava? – Taip.",["Co","Jak"]],["___ się masz? – Dobrze.","Jak","Kaip sekasi? – Gerai.",["Gdzie","Czy"]],["___ on mówi po polsku? – Tak, trochę.","Czy","Ar jis kalba lenkiškai? – Taip, truputį.",["Kto","Gdzie"]],["___ jesteś? – Z Litwy.","Skąd","Iš kur tu? – Iš Lietuvos.",["Gdzie","Kiedy"]]]},

{id:"przym1",topic:"przym",from:"l11",t:"Mano: mój, moja, moje",
 r:`<p>„Mano“ prisitaiko prie daikto giminės:</p><p><b>mój</b> brat (vyr.) · <b>moja</b> siostra (mot., -a) · <b>moje</b> mleko (bevardė, -o).</p><p>Giminę matai iš galūnės: priebalsis – vyr., <b>-a</b> – mot., <b>-o, -e</b> – bevardė.</p>`,
 it:[["To jest ___ brat.","mój","Tai mano brolis.",["moja","moje"]],["To jest ___ siostra.","moja","Tai mano sesuo.",["mój","moje"]],["To jest ___ mleko.","moje","Tai mano pienas.",["mój","moja"]],["To jest ___ woda.","moja","Tai mano vanduo.",["mój","moje"]],["Gdzie jest ___ brat?","mój","Kur mano brolis?",["moja","moje"]]]},
{id:"przym2",topic:"przym",from:"l6",t:"Šis: ten, ta, to",
 r:`<p>„Šis, ši“ irgi pagal giminę: <b>ten</b> ser · <b>ta</b> ryba · <b>to</b> masło.</p><p>Tas pats principas kaip <i>mój, moja, moje</i>.</p>`,
 it:[["Ile kosztuje ___ ser?","ten","Kiek kainuoja šis sūris?",["ta","to"]],["Ile kosztuje ___ ryba?","ta","Kiek kainuoja ši žuvis?",["ten","to"]],["Ile kosztuje ___ masło?","to","Kiek kainuoja šis sviestas?",["ten","ta"]],["Ile kosztuje ___ chleb?","ten","Kiek kainuoja ši duona?",["ta","to"]],["Ile kosztuje ___ jabłko?","to","Kiek kainuoja šis obuolys?",["ten","ta"]],["___ kawa jest dobra.","Ta","Ši kava gera.",["Ten","To"]]]},
{id:"przym3",topic:"przym",from:"l13",t:"Būdvardis pagal giminę",
 r:`<p>Būdvardžio galūnė rodo giminę:</p><p class="conj">vyr. <b>-y / -i</b>: duży dom, tani ser<br>mot. <b>-a</b>: duża kawa, tania ryba<br>bev. <b>-e</b>: duże piwo, tanie mleko</p><p>Patarimas: pažiūrėk į daiktavardžio galą ir pakartok tą patį „garsą“: kaw<b>a</b> → dobr<b>a</b>.</p>`,
 it:[["To jest ___ dom.","duży","duży → Tai didelis namas.",["duża","duże"]],["To jest ___ kawa.","dobra","dobry → Tai gera kava.",["dobry","dobre"]],["To jest ___ piwo.","tanie","tani → Tai pigus alus.",["tani","tania"]],["Mój samochód jest ___.","czerwony","czerwony → Mano automobilis raudonas.",["czerwona","czerwone"]],["Moja ulica jest ___.","stara","stary → Mano gatvė sena.",["stary","stare"]],["To jest ___ kawa?","twoja","twój → Ar tai tavo kava?",["twój","twoje"]],["To jest ___ mleko.","dobre","dobry → Tai geras pienas.",["dobry","dobra"]]]},
{id:"przym4",topic:"przym",from:"l20",t:"Šilta, šalta, pigu: prieveiksmis -o",
 r:`<p>Kai sakome, koks oras ar kaip yra, naudojame prieveiksmį su <b>-o</b>, kaip lietuvių „šilta“: <i>jest ciepło, jest zimno, drogo, tanio</i>. Jis nesikeičia.</p><p><b>za</b> + žodis = per…: <i>za drogo</i> (per brangu), <i>za duży</i> (per didelis).</p>`,
 it:[["Dzisiaj jest ___.","ciepło","ciepły → Šiandien šilta.",["ciepły","ciepła"]],["Jest bardzo ___.","zimno","zimny → Labai šalta.",["zimny","zimna"]],["Latem jest ___.","gorąco","gorący → Vasarą karšta.",["gorący","gorąca"]],["To jest ___ drogo!","za","Tai per brangu!",["na","po"]],["Dziesięć złotych? O, ___!","tanio","tani → Dešimt zlotų? O, pigu!",["tani","tania"]]]},
{id:"przym5",topic:"przym",from:"l21",t:"Daugiskaita ir šitą: czarne buty, tę",
 r:`<p>Daiktų daugiskaitoje būdvardis baigiasi <b>-e</b>: <i>czarne buty, drogie spodnie, te buty</i>.</p><p>„Šitą“ moteriškai: <b>tę</b>: <i>Mogę przymierzyć tę kurtkę?</i></p>`,
 it:[["Mam ___ buty.","czarne","czarny → Turiu juodus batus.",["czarny","czarna"]],["Te spodnie są ___.","drogie","drogi → Šios kelnės brangios.",["drogi","droga"]],["Ta kurtka jest za ___.","duża","duży → Ši striukė per didelė.",["duży","duże"]],["To jest ___ sweter.","nowy","nowy → Tai naujas megztinis.",["nowa","nowe"]],["Mogę przymierzyć ___ koszulę?","tę","ta → Ar galiu pasimatuoti šiuos marškinius?",["ten","to"]],["Moja sukienka jest ___.","czerwona","czerwony → Mano suknelė raudona.",["czerwony","czerwone"]]]},

{id:"lic1",topic:"lic",from:"l4",t:"Metai: rok, lata, lat",
 r:`<p>Kaip lietuviškai „vieneri, dveji, penkeri metai“, lenkiškai žodis keičiasi pagal skaičių:</p><p><b>1</b> rok · <b>2, 3, 4</b> lata · <b>5 ir daugiau</b> lat</p><p><i>Mam trzydzieści lat. Dziecko ma dwa lata.</i></p>`,
 it:[["Mam dwadzieścia ___.","lat","Man dvidešimt metų.",["lata","rok"]],["Dziecko ma dwa ___.","lata","Vaikui dveji metai.",["lat","rok"]],["Dziecko ma jeden ___.","rok","Vaikui vieneri metai.",["lata","lat"]],["Mam trzydzieści ___.","lat","Man trisdešimt metų.",["lata","rok"]],["Ona ma cztery ___.","lata","Jai ketveri metai.",["lat","rok"]],["Ile masz ___?","lat","Kiek tau metų?",["lata","rok"]]]},
{id:"lic2",topic:"lic",from:"l12",t:"Zlotai: złoty, złote, złotych",
 r:`<p>Ta pati taisyklė pinigams:</p><p><b>1</b> złoty · <b>2–4</b> złote · <b>5–21</b> złotych</p><p>Svarbu: 22–24, 32–34… vėl <b>złote</b> (<i>dwadzieścia trzy złote</i>), o 12–14 – <b>złotych</b>, nes baigiasi -naście.</p>`,
 it:[["To kosztuje dwa ___.","złote","Tai kainuoja du zlotus.",["złotych","złoty"]],["To kosztuje pięć ___.","złotych","Tai kainuoja penkis zlotus.",["złote","złoty"]],["To kosztuje jeden ___.","złoty","Tai kainuoja vieną zlotą.",["złote","złotych"]],["Razem dwadzieścia cztery ___.","złote","Iš viso dvidešimt keturi zlotai.",["złotych","złoty"]],["Razem trzynaście ___.","złotych","Iš viso trylika zlotų.",["złote","złoty"]],["Woda kosztuje trzy ___.","złote","Vanduo kainuoja tris zlotus.",["złotych","złoty"]],["Kawa kosztuje dziewięć ___.","złotych","Kava kainuoja devynis zlotus.",["złote","złoty"]]]},

{id:"bier1",topic:"bier",from:"l5",t:"Ką? Moteriškoji giminė: kawa → kawę",
 r:`<p>Kai daiktas yra veiksmo objektas (ką?), pvz. po <i>poproszę</i> (prašyčiau), moteriškosios giminės <b>-a</b> virsta <b>-ę</b>:</p><p><i>kawa → Poproszę kawę.</i> <i>woda → Poproszę wodę.</i></p><p>Kol kas tik tiek: viena galūnė.</p>`,
 it:[["Poproszę ___.","kawę","kawa → Prašyčiau kavos.",["kawa","kawie"]],["Poproszę ___.","herbatę","herbata → Prašyčiau arbatos.",["herbata","herbacie"]],["Poproszę ___.","wodę","woda → Prašyčiau vandens.",["woda","wodzie"]],["Poproszę ___ z mlekiem.","kawę","kawa → Prašyčiau kavos su pienu.",["kawa","kawą"]],["Poproszę ___ i ciastko.","herbatę","herbata → Prašyčiau arbatos ir pyragaičio.",["herbata","herbatą"]]]},
{id:"bier2",topic:"bier",from:"l5",t:"Ką? Daiktai vyr. ir bev. giminės nekinta",
 r:`<p>Vyriškosios giminės <b>daiktai</b> ir bevardė giminė galininke <b>nesikeičia</b>:</p><p><i>sok → Poproszę sok.</i> <i>ciastko → Poproszę ciastko.</i> <i>piwo → Poproszę piwo.</i></p><p>Keičiasi tik <b>-a</b> žodžiai (kawę).</p>`,
 it:[["Poproszę ___.","sok","sok → Prašyčiau sulčių.",["soka","sokiem"]],["Poproszę ___.","ciastko","ciastko → Prašyčiau pyragaičio.",["ciastkę","ciastkiem"]],["Poproszę ___.","piwo","piwo → Prašyčiau alaus.",["piwę","piwem"]],["Poproszę ___.","rachunek","rachunek → Prašyčiau sąskaitos.",["rachunka","rachunku"]],["Poproszę ___ i sok.","kawę","kawa → Prašyčiau kavos ir sulčių.",["kawa","kawie"]]]},
{id:"bier3",topic:"bier",from:"l8",t:"Ką? Gyvi vyriškosios: brat → brata",
 r:`<p>Vyriškosios giminės <b>gyvi</b> (žmonės, gyvūnai) galininke gauna <b>-a</b>:</p><p><i>brat → Mam brata.</i> <i>syn → Mam syna.</i> <i>pies → Mam psa.</i></p><p>Moteriškieji – kaip žinai: <i>siostra → siostrę</i>.</p>`,
 it:[["Mam ___.","brata","brat → Turiu brolį.",["brat","bratem"]],["Mam ___.","psa","pies → Turiu šunį.",["pies","psem"]],["Mam ___ i córkę.","syna","syn → Turiu sūnų ir dukrą.",["syn","synem"]],["Mam ___.","siostrę","siostra → Turiu seserį.",["siostra","siostrą"]],["Masz ___?","brata","brat → Ar turi brolį?",["brat","bratem"]],["Mam syna i ___.","córkę","córka → Turiu sūnų ir dukrą.",["córka","córką"]]]},
{id:"bier4",topic:"bier",from:"l17",t:"Ką? Užsisakant restorane",
 r:`<p>Ta pati taisyklė su naujais žodžiais: <b>-a → -ę</b> (<i>zupę, sałatkę</i>), gyvūnas <b>+a</b> (<i>kurczaka</i>), daiktai nekinta.</p><p><i>Pierogi</i> yra daugiskaita ir nekinta: <i>Polecam pierogi.</i></p>`,
 it:[["Poproszę ___.","zupę","zupa → Prašyčiau sriubos.",["zupa","zupą"]],["Poproszę ___.","sałatkę","sałatka → Prašyčiau salotų.",["sałatka","sałatką"]],["Poproszę ___.","kurczaka","kurczak → Prašyčiau vištienos.",["kurczak","kurczakiem"]],["Polecam ___.","pierogi","pierogi → Rekomenduoju pierogus.",["pierogów","pierogami"]],["Poproszę ___ z cytryną.","herbatę","herbata → Prašyčiau arbatos su citrina.",["herbata","herbatą"]]]},

{id:"dop1",topic:"dop",from:"l6",t:"Ko? Po bez, obok, z (iš)",
 r:`<p>Po <b>bez</b> (be), <b>obok</b> (šalia) ir <b>z</b> (iš) – kilmininkas, kaip lietuviškai „be cukraus, šalia pieno, iš Lietuvos“.</p><p>Kol kas tik dvi galūnės: <b>-o → -a</b> (mleko → mleka), <b>-a → -y</b> (ryba → ryby, Litwa → Litwy). Vyriškieji gauna <b>-a</b> arba <b>-u</b> (chleba, cukru) – įsimink su žodžiu.</p>`,
 it:[["Herbata bez ___.","cukru","cukier → Arbata be cukraus.",["cukier","cukrem"]],["Ser jest obok ___.","mleka","mleko → Sūris šalia pieno.",["mleko","mlekiem"]],["Masło jest obok ___.","chleba","chleb → Sviestas šalia duonos.",["chleb","chlebem"]],["Kawa bez ___.","mleka","mleko → Kava be pieno.",["mleko","mlekiem"]],["Mięso jest obok ___.","ryby","ryba → Mėsa šalia žuvies.",["ryba","rybę"]],["Jestem z ___.","Litwy","Litwa → Esu iš Lietuvos.",["Litwa","Litwę"]]]},
{id:"dop2",topic:"dop",from:"l8",t:"Ko? Po neiginio: nie mam",
 r:`<p>Kaip lietuviškai „turiu brolį – neturiu brolio“, po neiginio – kilmininkas:</p><p><i>Mam siostrę → Nie mam siostry.</i> <i>Jest chleb → Nie ma chleba.</i></p><p><b>Nie ma</b> = nėra.</p>`,
 it:[["Nie mam ___.","siostry","siostra → Neturiu sesers.",["siostrę","siostra"]],["Nie mam ___.","brata","brat → Neturiu brolio.",["brat","bratem"]],["Nie ma ___.","chleba","chleb → Nėra duonos.",["chleb","chlebem"]],["Nie mam ___.","psa","pies → Neturiu šuns.",["pies","psem"]],["Nie ma ___.","mleka","mleko → Nėra pieno.",["mleko","mlekiem"]],["Nie mam ___.","córki","córka → Neturiu dukters.",["córkę","córka"]]]},
{id:"dop3",topic:"dop",from:"l14",t:"Ko? Kiekis: dużo czasu, trochę wody",
 r:`<p>Po kiekio žodžių <b>dużo</b> (daug), <b>trochę</b> (truputį) ir po <b>nie mam</b> – kilmininkas: <i>dużo czasu, trochę wody, nie mam czasu</i>.</p>`,
 it:[["Nie mam ___.","czasu","czas → Neturiu laiko.",["czas","czasem"]],["Mam dużo ___.","pracy","praca → Turiu daug darbo.",["praca","pracę"]],["Poproszę trochę ___.","wody","woda → Prašyčiau truputį vandens.",["woda","wodę"]],["W domu nie ma ___.","kawy","kawa → Namie nėra kavos.",["kawa","kawę"]],["Nie mam dużo ___.","czasu","czas → Neturiu daug laiko.",["czas","czasie"]]]},
{id:"dop4",topic:"dop",from:"l16",t:"Į kur? do + ko",
 r:`<p>„Į“ pastatą, miestą ar šalį lenkiškai yra <b>do</b> + kilmininkas:</p><p><i>dom → do domu</i> (namo), <i>Warszawa → do Warszawy</i>, <i>kino → do kina</i>, <i>praca → do pracy</i>.</p>`,
 it:[["Idę do ___.","domu","dom → Einu namo.",["dom","domem"]],["Jadę do ___.","Warszawy","Warszawa → Važiuoju į Varšuvą.",["Warszawa","Warszawie"]],["Idziemy do ___.","kina","kino → Einam į kiną.",["kino","kinie"]],["Jadę do ___.","pracy","praca → Važiuoju į darbą.",["praca","pracę"]],["Jedziemy do ___.","Krakowa","Kraków → Važiuojame į Krakovą.",["Kraków","Krakowie"]]]},
{id:"dop5",topic:"dop",from:"l21",t:"Ieškau ko: szukam + ko",
 r:`<p>Po <b>szukam</b> (ieškau) ir <b>nie lubię</b> – kilmininkas, kaip lietuviškai „ieškau striukės, nemėgstu žiemos“.</p><p>Pas gydytoją: <i>do lekarza</i>.</p>`,
 it:[["Szukam ___.","kurtki","kurtka → Ieškau striukės.",["kurtkę","kurtka"]],["Szukam ___.","apteki","apteka → Ieškau vaistinės.",["apteka","aptekę"]],["Muszę iść do ___.","lekarza","lekarz → Turiu eiti pas gydytoją.",["lekarz","lekarzem"]],["Nie lubię ___.","zimy","zima → Nemėgstu žiemos.",["zimę","zima"]],["Szukam ___.","sukienki","sukienka → Ieškau suknelės.",["sukienkę","sukienka"]],["Szukam ___.","przystanku","przystanek → Ieškau stotelės.",["przystanek","przystankiem"]]]},

{id:"miej1",topic:"miej",from:"l9",t:"Kur? w + -ie: w Wilnie",
 r:`<p>Kur? <b>w</b> + vietininkas. Dažniausia galūnė <b>-ie</b>:</p><p><i>Wilno → w Wilnie</i>, <i>Warszawa → w Warszawie</i>, <i>Kraków → w Krakowie</i>, <i>biuro → w biurze</i>.</p><p>Išimtis, kurią jau moki: <i>w domu</i>.</p>`,
 it:[["Mieszkam w ___.","Warszawie","Warszawa → Gyvenu Varšuvoje.",["Warszawa","Warszawę"]],["Mieszkam w ___.","Wilnie","Wilno → Gyvenu Vilniuje.",["Wilno","Wilna"]],["Mieszkam w ___.","Kownie","Kowno → Gyvenu Kaune.",["Kowno","Kowna"]],["Pracuję w ___.","biurze","biuro → Dirbu biure.",["biuro","biura"]],["Paweł jest w ___.","Krakowie","Kraków → Paulius Krakove.",["Kraków","Krakowa"]],["Jestem w ___.","domu","dom → Esu namie.",["dom","domie"]]]},
{id:"miej2",topic:"miej",from:"l22",t:"Kur? -u ir -ce: w pokoju, w łazience",
 r:`<p>Po <b>k, g, ch</b> ir minkštų priebalsių – <b>-u</b>: <i>w kiosku, w pokoju, na przystanku</i>.</p><p>Žodžiai su <b>-ka</b> virsta <b>-ce</b>: <i>łazienka → w łazience, Polska → w Polsce</i>.</p>`,
 it:[["Kupię bilet w ___.","kiosku","kiosk → Nusipirksiu bilietą kioske.",["kiosk","kioskie"]],["Ręcznik jest w ___.","łazience","łazienka → Rankšluostis vonioje.",["łazienka","łazienkę"]],["Pokój jest na drugim ___.","piętrze","piętro → Kambarys antrame aukšte.",["piętro","piętra"]],["Mieszkam w ___.","Polsce","Polska → Gyvenu Lenkijoje.",["Polska","Polskę"]],["Klucz jest w ___.","pokoju","pokój → Raktas kambaryje.",["pokój","pokoje"]],["Jestem na ___.","przystanku","przystanek → Esu stotelėje.",["przystanek","przystanka"]]]},

{id:"narz1",topic:"narz",from:"l6",t:"Su kuo? z + -em / -ą",
 r:`<p>„Su“ = <b>z</b> + įnagininkas. Dvi galūnės:</p><p>vyr. ir bev. <b>-em</b>: <i>z mlekiem, z cukrem, z serem</i><br>mot. <b>-ą</b>: <i>z rybą, z kawą</i></p>`,
 it:[["Kawa z ___.","mlekiem","mleko → Kava su pienu.",["mleko","mleka"]],["Herbata z ___.","cukrem","cukier → Arbata su cukrumi.",["cukru","cukier"]],["Kawa ___ mlekiem.","z","Kava su pienu.",["bez","i"]],["Chleb z ___.","masłem","masło → Duona su sviestu.",["masło","masła"]],["Chleb z ___.","serem","ser → Duona su sūriu.",["ser","sera"]],["Ziemniaki z ___.","rybą","ryba → Bulvės su žuvimi.",["ryba","rybę"]]]},
{id:"narz2",topic:"narz",from:"l9",t:"Kas esi? jestem + kuo",
 r:`<p>Profesija po <b>jestem</b> – įnagininkas, kaip lietuvių „dirbu vairuotoju“:</p><p><i>kierowca → Jestem kierowcą.</i> <i>nauczyciel → Jestem nauczycielem.</i> <i>studentka → Jestem studentką.</i></p><p>Tos pačios galūnės: <b>-em</b> ir <b>-ą</b>.</p>`,
 it:[["Jestem ___.","kierowcą","kierowca → Esu vairuotojas.",["kierowca","kierowcę"]],["On jest ___.","nauczycielem","nauczyciel (mokytojas) → Jis mokytojas.",["nauczyciel","nauczyciela"]],["Ona jest ___.","nauczycielką","nauczycielka (mokytoja) → Ji mokytoja.",["nauczycielka","nauczycielkę"]],["Mój brat jest ___.","kierowcą","kierowca → Mano brolis vairuotojas.",["kierowca","kierowcy"]],["Jestem ___.","studentem","student → (vyras) Esu studentas.",["student","studenta"]],["Jestem ___.","studentką","studentka → (moteris) Esu studentė.",["studentka","studentkę"]]]},
{id:"narz3",topic:"narz",from:"l16",t:"Kuo važiuoji? autobusem",
 r:`<p>Transportas – įnagininkas, lygiai kaip lietuviškai „autobusu“:</p><p><i>autobus → autobusem</i>, <i>pociąg → pociągiem</i>, <i>samochód → samochodem</i>, <i>tramwaj → tramwajem</i>.</p>`,
 it:[["Jedziemy ___.","autobusem","autobus → Važiuojame autobusu.",["autobus","autobusu"]],["Jadę do Krakowa ___.","pociągiem","pociąg → Važiuoju į Krakovą traukiniu.",["pociąg","pociągu"]],["Jadę do pracy ___.","samochodem","samochód → Važiuoju į darbą automobiliu.",["samochód","samochodu"]],["Jedziesz ___?","tramwajem","tramwaj → Važiuoji tramvajumi?",["tramwaj","tramwaju"]],["Lecę do Polski ___.","samolotem","samolot → Skrendu į Lenkiją lėktuvu.",["samolot","samolotu"]]]},
{id:"narz4",topic:"narz",from:"l17",t:"Su kuo? Patiekalai",
 r:`<p>Kartojame <b>z</b> + <b>-em / -ą</b> su maisto žodžiais: <i>pierogi z mięsem, woda z cytryną, sałatka z kurczakiem</i>.</p><p>Daugiskaitoje <b>-ami</b>: <i>z ziemniakami</i>.</p>`,
 it:[["Pierogi z ___.","mięsem","mięso → Pierogai su mėsa.",["mięso","mięsa"]],["Woda z ___.","cytryną","cytryna → Vanduo su citrina.",["cytryna","cytrynę"]],["Kurczak ___ ziemniakami.","z","Vištiena su bulvėmis.",["bez","o"]],["Sałatka z ___.","kurczakiem","kurczak → Salotos su vištiena.",["kurczak","kurczaka"]],["Zupa z ___.","rybą","ryba → Sriuba su žuvimi.",["ryba","rybę"]],["Pierogi z ___.","serem","ser → Pierogai su sūriu.",["ser","sera"]]]},
{id:"narz5",topic:"narz",from:"l20",t:"Kada? zimą, latem",
 r:`<p>Metų laikai „kada?“ – įnagininkas: <b>zimą</b> (žiemą), <b>wiosną</b> (pavasarį), <b>latem</b> (vasarą), <b>jesienią</b> (rudenį).</p>`,
 it:[["___ jest zimno.","Zimą","zima → Žiemą šalta.",["Zima","Zimę"]],["___ jest gorąco.","Latem","lato → Vasarą karšta.",["Lato","Lata"]],["___ pada deszcz.","Jesienią","jesień → Rudenį lyja.",["Jesień","Jesieni"]],["___ jest ciepło.","Wiosną","wiosna → Pavasarį šilta.",["Wiosna","Wiosnę"]],["Pada śnieg ___.","zimą","zima → Žiemą sninga.",["zima","zimy"]]]},

{id:"modal1",topic:"modal",from:"l14",t:"Noriu, galiu, privalau: formos",
 r:`<p class="conj"><b>chcieć</b>: chcę, chcesz, chce<br><b>móc</b>: mogę, możesz, może<br><b>musieć</b>: muszę, musisz, musi</p><p>Vėl ta pati logika: aš <b>-ę</b>, tu <b>-sz</b>, jis – kaip „tu“ be <b>-sz</b>.</p>`,
 it:[["Ja ___ pić.","chcę","chcieć → Aš noriu gerti.",["chce","chcesz"]],["Czy ___ mi pomóc?","możesz","móc → (tu) Ar gali man padėti?",["mogę","może"]],["Teraz nie ___.","mogę","móc → (aš) Dabar negaliu.",["może","możesz"]],["Ona ___ pracować.","musi","musieć → Ji turi dirbti.",["muszę","musisz"]],["Dzisiaj ___ pracować.","muszę","musieć → (aš) Šiandien turiu dirbti.",["musi","musisz"]],["Co ___ zrobić?","chcesz","chcieć → (tu) Ką nori padaryti?",["chcę","chce"]]]},
{id:"modal2",topic:"modal",from:"l14",t:"Po jų – bendratis (-ć)",
 r:`<p>Po <i>chcę, mogę, muszę</i> antras veiksmažodis lieka bendraties forma su <b>-ć</b> (arba <b>-c</b>):</p><p><i>Chcę kupić.</i> <i>Muszę pracować.</i> <i>Możesz mi pomóc?</i></p>`,
 it:[["Chcę ___ kawę.","kupić","Noriu nupirkti kavos.",["kupię","kupi"]],["Muszę ___.","pracować","Turiu dirbti.",["pracuję","pracuje"]],["Możesz mi ___?","pomóc","Ar gali man padėti?",["pomogę","pomoże"]],["Chcę ___ wodę.","pić","Noriu gerti vandenį.",["piję","pije"]],["Czy mogę ___ po polsku?","mówić","Ar galiu kalbėti lenkiškai?",["mówię","mówi"]]]},

{id:"kiedy1",topic:"kiedy",from:"l10",t:"Kurią dieną? w + diena",
 r:`<p><b>w</b> + diena: <i>w poniedziałek, w piątek</i>. Prieš <i>w-</i> sakome <b>we</b>: <i>we wtorek</i>.</p><p>Moteriškosios dienos keičia <b>-a → -ę</b> (kaip <i>kawę</i>!): <i>w środę, w sobotę, w niedzielę</i>.</p>`,
 it:[["Co robisz w ___?","sobotę","sobota → Ką veiki šeštadienį?",["sobota","soboty"]],["Do zobaczenia w ___.","środę","środa → Iki trečiadienio.",["środa","środy"]],["Do zobaczenia ___ piątek.","w","Iki penktadienio.",["we","na"]],["Do zobaczenia ___ wtorek.","we","Iki antradienio.",["w","na"]],["Do zobaczenia w ___.","niedzielę","niedziela → Iki sekmadienio.",["niedziela","niedzieli"]],["Pracuję ___ poniedziałek.","w","Dirbu pirmadienį.",["we","na"]]]},
{id:"kiedy2",topic:"kiedy",from:"l15",t:"Kelintą valandą? o + -ej",
 r:`<p>Kelinta valanda: <i>Jest ósma.</i> Kada? <b>o</b> + galūnė <b>-ej</b>: <i>o ósmej, o dziewiątej, o siódmej</i>.</p><p><i>Wpół do dziewiątej</i> = pusė devynių (8:30).</p>`,
 it:[["Jest ___.","ósma","8:00 → Aštunta valanda.",["ósmej","osiem"]],["Pociąg jest o ___.","dziewiątej","9:00 → Traukinys devintą.",["dziewiąta","dziewięć"]],["Film jest o ___.","siódmej","7:00 → Filmas septintą.",["siódma","siedem"]],["Jest wpół do ___.","dziewiątej","8:30 → Pusė devynių.",["ósmej","dziewiąta"]],["Autobus jest ___ pięć minut.","za","Autobusas po penkių minučių.",["po","o"]],["Autobus jest o ___.","ósmej","8:00 → Autobusas aštuntą.",["ósma","osiem"]]]},
{id:"kiedy3",topic:"kiedy",from:"l22",t:"Nuo … iki: od … do",
 r:`<p><b>od</b> … <b>do</b> = nuo … iki, po jų – kilmininkas: <i>od siódmej do dziesiątej</i>, <i>od poniedziałku do piątku</i>.</p>`,
 it:[["Śniadanie jest od siódmej ___ dziesiątej.","do","Pusryčiai nuo septintos iki dešimtos.",["od","o"]],["Pracuję ___ ósmej do szesnastej.","od","Dirbu nuo aštuntos iki šešioliktos.",["do","o"]],["Pracuję od ___ do piątku.","poniedziałku","poniedziałek → Dirbu nuo pirmadienio iki penktadienio.",["poniedziałek","poniedziałkiem"]],["Śniadanie jest ___ siódmej do dziesiątej.","od","Pusryčiai nuo septintos iki dešimtos.",["do","o"]],["Pracuję od poniedziałku do ___.","piątku","piątek → Dirbu nuo pirmadienio iki penktadienio.",["piątek","piątkiem"]],["Film jest od siódmej do ___.","dziewiątej","9:00 → Kinas nuo septintos iki devintos.",["dziewiąta","dziewięć"]]]},

{id:"ruch1",topic:"ruch",from:"l7",t:"Į kairę ar kairėje",
 r:`<p><b>w lewo / w prawo</b> – į kairę / į dešinę (kryptis).<br><b>po lewej / po prawej</b> – kairėje / dešinėje (vieta).</p>`,
 it:[["Prosto, potem ___ lewo.","w","Tiesiai, paskui į kairę.",["po","na"]],["Kiosk jest ___ prawej.","po","Kioskas dešinėje.",["w","na"]],["Proszę iść ___ prawo.","w","Eikite į dešinę.",["po","na"]],["Przystanek jest ___ lewej.","po","Stotelė kairėje.",["w","na"]],["Dworzec jest ___ prawej.","po","Stotis dešinėje.",["w","na"]]]},
{id:"ruch2",topic:"ruch",from:"l16",t:"Eiti ar važiuoti: idę, jadę",
 r:`<p><b>iść</b> – eiti pėsčiomis: idę, idziesz, idzie, idziemy, idą.<br><b>jechać</b> – važiuoti: jadę, jedziesz, jedzie, jedziemy, jadą.</p><p>Lietuviškai „einu į darbą“ sakome net važiuodami, o lenkiškai renkamės pagal tai, kaip judame.</p>`,
 it:[["Ja ___ do pracy pieszo.","idę","iść → Einu į darbą pėsčiomis.",["jadę","idzie"]],["Jutro ___ do Krakowa pociągiem.","jadę","jechać → (aš) Rytoj važiuoju į Krakovą traukiniu.",["idę","jedzie"]],["Dokąd ___?","idziesz","iść → (tu, pėsčiomis) Kur eini?",["idę","jedzie"]],["Ola ___ do Warszawy samochodem.","jedzie","jechać → Ola važiuoja į Varšuvą automobiliu.",["idzie","jadę"]],["___ do kina?","Idziemy","iść → (mes, pėsčiomis) Einam į kiną?",["Jedziemy","Idę"]],["Oni ___ autobusem.","jadą","jechać → Jie važiuoja autobusu.",["idą","jedzie"]]]},
{id:"ruch3",topic:"ruch",from:"l23",t:"Į kur? do, na ar nad",
 r:`<p><b>do</b> – į pastatą, miestą: <i>do kina, do Warszawy</i>.<br><b>na</b> – į renginį, atvirą vietą, veiklą: <i>na dworzec, na spacer</i>.<br><b>nad</b> – prie vandens: <i>nad jezioro, nad morze</i>.</p>`,
 it:[["Idę ___ dworzec.","na","Einu į stotį.",["do","nad"]],["Jadę ___ Warszawy.","do","Važiuoju į Varšuvą.",["na","nad"]],["Idziemy ___ kina.","do","Einam į kiną.",["na","nad"]],["Pojechałem ___ jezioro.","nad","Nuvažiavau prie ežero.",["na","do"]],["Idę ___ spacer.","na","Einu pasivaikščioti.",["do","nad"]],["Jedziemy ___ morze.","nad","morze (jūra) → Važiuojame prie jūros.",["na","do"]]]},

{id:"przesz1",topic:"przesz",from:"l19",t:"Buvau: byłem (vyras) / byłam (moteris)",
 r:`<p>Būtajame laike galūnė priklauso nuo to, <b>kas kalba</b>:</p><p>vyras: <b>byłem</b> (buvau), <b>byłeś</b> (buvai)<br>moteris: <b>byłam</b> (buvau), <b>byłaś</b> (buvai)</p><p>Pratybose prie sakinio parašyta, kas kalba.</p>`,
 it:[["Wczoraj ___ w domu.","byłem","(aš, vyras) Vakar buvau namie.",["byłam","był"]],["Wczoraj ___ w kinie.","byłam","(aš, moteris) Vakar buvau kine.",["byłem","była"]],["___ kiedyś w Gdańsku?","Byłeś","(tu, vyrui) Ar kada nors buvai Gdanske?",["Byłaś","Byłem"]],["___ kiedyś w Polsce?","Byłaś","(tu, moteriai) Ar kada nors buvai Lenkijoje?",["Byłeś","Była"]],["Rok temu ___ w Krakowie.","byłem","(aš, vyras) Prieš metus buvau Krakove.",["byłam","był"]],["Rok temu ___ w Warszawie.","byłam","(aš, moteris) Prieš metus buvau Varšuvoje.",["byłem","była"]]]},
{id:"przesz2",topic:"przesz",from:"l19",t:"Buvo: był, była, było",
 r:`<p>Apie kitą: <b>był</b> (jis, vyr. g. daiktas), <b>była</b> (ji, mot. g.), <b>było</b> (bevardė giminė ir „buvo šalta, buvo skanu“).</p><p><i>Film był świetny. Kolacja była dobra. Było zimno.</i></p>`,
 it:[["Ola ___ w Gdańsku.","była","Ola buvo Gdanske.",["był","było"]],["Jonas ___ w pracy.","był","Jonas buvo darbe.",["była","było"]],["To ___ pyszne!","było","Tai buvo labai skanu!",["był","była"]],["Film ___ świetny.","był","Filmas buvo puikus.",["była","było"]],["Kolacja ___ dobra.","była","Vakarienė buvo gera.",["był","było"]],["Wczoraj ___ zimno.","było","Vakar buvo šalta.",["był","była"]]]},
{id:"przesz3",topic:"przesz",from:"l19",t:"Kiti veiksmažodžiai: robiłem, widziałam",
 r:`<p>Bet kuris veiksmažodis: bendratis be <b>-ć</b> + <b>ł</b> + ta pati galūnė kaip <i>był-em / był-am</i>:</p><p><i>robić → robiłem / robiłam</i>, <i>widzieć → widziałem / widziałam</i>, <i>pracować → pracował / pracowała</i>.</p>`,
 it:[["Co ___ wczoraj?","robiłeś","robić → (tu, vyrui) Ką veikei vakar?",["robiłaś","robił"]],["Wczoraj ___ film.","widziałem","widzieć → (aš, vyras) Vakar mačiau filmą.",["widziałam","widział"]],["Wczoraj ___ kolację.","robiłam","robić → (aš, moteris) Vakar gaminau vakarienę.",["robiłem","robiła"]],["Ola ___ w biurze.","pracowała","pracować → Ola dirbo biure.",["pracował","pracowałam"]],["Jonas ___ w Kownie.","mieszkał","mieszkać → Jonas gyveno Kaune.",["mieszkała","mieszkałem"]],["Co ___ wczoraj?","robiłaś","robić → (tu, moteriai) Ką veikei vakar?",["robiłeś","robiła"]]]},
{id:"przesz4",topic:"przesz",from:"l23",t:"Nuėjau, nuvažiavau, susitikau",
 r:`<p>Baigtam veiksmui dažnai naudojamas veiksmažodis su priešdėliu (kaip lietuvių „nuėjau, nuvažiavau“):</p><p><i>pojechałem / pojechałam</i> – nuvažiavau<br><i>spotkałem / spotkałam</i> – susitikau<br>Netaisyklingas: <i>poszedłem</i> (vyras) / <i>poszłam</i> (moteris) – nuėjau</p>`,
 it:[["W sobotę ___ do kina.","poszedłem","(aš, vyras) Šeštadienį nuėjau į kiną.",["poszłam","poszedł"]],["W niedzielę ___ do Krakowa.","pojechałam","(aš, moteris) Sekmadienį nuvažiavau į Krakovą.",["pojechałem","pojechała"]],["Wczoraj Tomek ___ Anię.","spotkał","Vakar Tomekas sutiko Anią.",["spotkała","spotkałem"]],["W sobotę ___ na spacer.","poszłam","(aš, moteris) Šeštadienį nuėjau pasivaikščioti.",["poszedłem","poszła"]],["W weekend ___ nad jezioro.","pojechałem","(aš, vyras) Savaitgalį nuvažiavau prie ežero.",["pojechałam","pojechał"]],["Wczoraj ___ deszcz.","padał","Vakar lijo.",["pada","padała"]]]},

{id:"przysz1",topic:"przysz",from:"l24",t:"Būsiu: będę, będziesz, będzie",
 r:`<p>Ateitis su <b>być</b>: będę, będziesz, będzie, będziemy, będziecie, będą.</p><p>Su kitu veiksmažodžiu: <b>będę + bendratis</b>: <i>będę pracować</i> (dirbsiu).</p>`,
 it:[["Jutro ___ w pracy.","będę","(aš) Rytoj būsiu darbe.",["będzie","byłem"]],["Co ___ robić w sobotę?","będziesz","(tu) Ką veiksi šeštadienį?",["będę","będzie"]],["Jutro Ola ___ w domu.","będzie","Rytoj Ola bus namie.",["będę","była"]],["Wczoraj byłem w domu, a jutro ___ w biurze.","będę","Vakar buvau namie, o rytoj būsiu biure.",["byłem","jestem"]],["W sobotę ___ pracować.","będę","(aš) Šeštadienį dirbsiu.",["będzie","byłem"]],["Jutro ___ ciepło.","będzie","Rytoj bus šilta.",["było","jest"]]]},
{id:"przysz2",topic:"przysz",from:"l24",t:"Padarysiu: zrobię, kupię, pojadę",
 r:`<p>Baigtam veiksmui ateityje – priešdėlinis veiksmažodis esamojo laiko forma, kaip lietuvių „padarysiu“: <i>zrobię, kupię, pojadę, zadzwonię</i>.</p><p>Palygink: <i>robię</i> (darau) – <i>zrobię</i> (padarysiu) – <i>zrobiłem</i> (padariau).</p>`,
 it:[["Jutro ___ do ciebie.","zadzwonię","(aš) Rytoj tau paskambinsiu.",["zadzwonić","zadzwoniłem"]],["Latem ___ nad morze.","pojadę","(aš) Vasarą nuvažiuosiu prie jūros.",["pojechać","pojechałem"]],["Jutro ___ bilet.","kupię","(aš) Rytoj nupirksiu bilietą.",["kupiłem","kupować"]],["Wieczorem ___ kolację.","zrobię","(aš) Vakare pagaminsiu vakarienę.",["zrobić","zrobiłem"]],["Jutro ___ do Krakowa.","pojadę","(aš) Rytoj nuvažiuosiu į Krakovą.",["pojechać","pojechałem"]],["W sobotę ___ nowy telewizor.","kupię","(aš) Šeštadienį nupirksiu naują televizorių.",["kupiłem","kupić"]]]}
];
/* ===== Etapai: po ~2 savaites, 4 pamokos. Nauja pamoka kas ~2 dienas, tarpuose kartojimas. Pereiti – kai pasiekti tikslai ===== */
const PL_STAGES=[
{t:"Garsai ir pirmi žodžiai",focus:"Skaitome lenkiškai, pasisveikiname, prisistatome ir klausiame.",lessons:["l1","l2","l3","l11"],
 say:["Garsiai perskaitau sz, cz, rz, ś, ć, ł, ą, ę žodžiuose ir skamba kaip įraše","Garsiai prisistatau: vardas, iš kur esu, ar kalbu lenkiškai","Užduodu 5 klausimus su kto, co, gdzie, kiedy ir czy"],
 speak:["Pasisveikink garsiai trimis būdais: rytą, vakare ir draugui.","Prisistatyk: Mam na imię…, Jestem z…, Uczę się polskiego.","Paklausk apie nuotrauką: Kto to jest? Gdzie on jest teraz?","Pasakyk: nesuprantu, pakartok, kalbėk lėčiau."]},
{t:"Skaičiai ir pirkiniai",focus:"Skaičiai, kainos, kavinė ir parduotuvė.",lessons:["l4","l12","l5","l6"],
 say:["Garsiai padiktuoju savo telefono numerį ir pasakau amžių","Kavinėje užsisakau gėrimą ir užkandį, paklausiu kainos","Parduotuvėje paklausiu, kur yra prekė ir kiek ji kainuoja"],
 speak:["Padiktuok savo telefono numerį lenkiškai.","Perskaityk garsiai kainas iš savo čekio lenkiškai.","Užsisakyk garsiai: kavą su pienu be cukraus ir pyragaitį.","Įvardink lenkiškai 5 daiktus savo šaldytuve."]},
{t:"Žmonės aplink mane",focus:"Šeima, darbas, kokie daiktai ir ką noriu, galiu, turiu padaryti.",lessons:["l8","l9","l13","l14"],
 say:["Papasakoju apie savo šeimą 4 sakiniais","Papasakoju, kur gyvenu, ką dirbu ir ką mėgstu","Pasakau 3 dalykus, kuriuos noriu, galiu ir turiu šiandien padaryti"],
 speak:["Papasakok apie savo šeimą: Mam…, Nie mam…","Apibūdink savo kambarį 4 būdvardžiais.","Pasakyk, ką šiandien chcesz, możesz ir musisz padaryti.","Papasakok, kur gyveni ir ką dirbi."]},
{t:"Laikas ir judėjimas",focus:"Dienos, valandos, kelias ir transportas.",lessons:["l10","l15","l7","l16"],
 say:["Susitariu susitikti: kurią dieną ir kelintą valandą","Paaiškinu kelią: prosto, w lewo, w prawo","Pasakau, kuo ir kur važiuoju (idę / jadę do…)"],
 speak:["Pasakyk, kelinta dabar valanda, ir savo dienos planą valandomis.","Pakviesk draugą į kiną šeštadienį septintą.","Paaiškink kelią nuo savo namų iki parduotuvės.","Pasakyk, kaip važiuoji į darbą: Jadę do pracy…"]},
{t:"Kasdienės situacijos",focus:"Restoranas, gydytojas, praeitis ir orai.",lessons:["l17","l18","l19","l20"],
 say:["Restorane užsisakau patiekalą ir gėrimą, paprašau sąskaitos","Pasakau gydytojui, kas man skauda ir nuo kada","Papasakoju, ką veikiau vakar (5 sakiniai būtuoju laiku)"],
 speak:["Užsisakyk restorane: Dla mnie…, do picia…","Pasakyk, kaip jautiesi ir kas skauda.","Papasakok, ką veikei vakar: Byłem/Byłam…, Robiłem/Robiłam…","Papasakok, koks šiandien oras ir koks buvo vakar."]},
{t:"Pasakoju ir planuoju",focus:"Apsipirkimas, viešbutis, savaitgalis ir planai.",lessons:["l21","l22","l23","l24"],
 say:["Parduotuvėje paprašau kito dydžio ir pasimatuoju","Viešbutyje užsiregistruoju ir paklausiu apie pusryčius","Papasakoju savo savaitgalį ir kitos savaitės planus"],
 speak:["Apibūdink, ką šiandien vilki: spalvos ir drabužiai.","Užsiregistruok viešbutyje: Mam rezerwację na nazwisko…","Papasakok savo savaitgalį: Pojechałem/Pojechałam…, Spotkałem/Spotkałam…","Papasakok, ką veiksi kitą savaitę: Będę…, Pojadę…"]}
];
