/* ===== Egiptiečių arabų kalba kelionėms (kursas „ar“). Tie patys principai kaip lenkų kurse.
   Žodžiai [transliteracija, liet., arabiškai], dialogas [kas, transliteracija, liet., arabiškai],
   gr – [sakinys su ___, atsakymas, užuomina, [klaidingi variantai], tema, visas sakinys arabiškai].
   Transliteracija: aa, ii, uu, ee, oo – ilgi balsiai; kh – ch; gh – gerklinis r; sh – š; ' – ع arba ء/ق ===== */
const AR_COURSE={
lessons:[
{id:"a1",t:"Pasisveikinimai",d:"Labas, labas rytas, kaip sekasi",
 tip:`<p>Egipte kalbama <b>egiptiečių tarme</b>, ne literatūrine arabų kalba (MSA). Ją supranta beveik visas arabų pasaulis, nes iš Egipto ateina daugiausia filmų ir muzikos.</p>
 <p>Žodžius matysi arabiškai ir lotyniškomis raidėmis. Rašyti užtenka lotyniškai:</p>
 <table class="snd">
 <tr><td><b>aa, ii, uu, ee</b></td><td>ilgi balsiai, kaip lietuvių <i>ą, į, ū</i></td><td data-say="سلام">salaam</td></tr>
 <tr><td><b>kh</b></td><td>kaip lietuvių <i>ch</i></td><td data-say="الخير">il-kheer</td></tr>
 <tr><td><b>gh</b></td><td>gerklinis r, kaip prancūzų <i>r</i></td><td data-say="غالي">ghaali</td></tr>
 <tr><td><b>sh</b></td><td>š</td><td data-say="شكراً">shukran</td></tr>
 <tr><td><b>h</b></td><td>visada tariamas, iškvepiant</td><td data-say="الحمد لله">il-hamdu lillaah</td></tr>
 <tr><td><b>'</b></td><td>gerklės „užsikirtimas“ arba gilus gerklinis garsas (ع)</td><td data-say="مع السلامة">ma'a s-salaama</td></tr>
 <tr><td><b>yy, ss…</b></td><td>dviguba raidė tariama ilgiau</td><td data-say="كويس">kwayyis</td></tr>
 </table>
 <p>Į pasisveikinimą atsakoma „veidrodžiu“: <i>sabaah il-kheer</i> (rytas su gerove) → <i>sabaah in-nuur</i> (rytas su šviesa).</p>
 <p>Daug žodžių keičiasi pagal tai, <b>kam</b> sakai: vyrui <i>izzayyak?</i>, moteriai <i>izzayyik?</i>. Ir pagal tai, <b>kas</b> sako: vyras <i>kwayyis</i>, moteris <i>kwayyisa</i>.</p>
 <p><b>Tunise</b> sveikinasi <i>'asleema</i> (labas), <i>labess?</i> (kaip sekasi?) ir dažnai prancūziškai: <i>bonjour, ça va?</i></p>`,
 words:[["ahlan","labas, sveikas","أهلاً"],["ahlan wa sahlan","sveiki atvykę","أهلاً وسهلاً"],["is-salaamu 'aleekum","sveiki (taika jums)","السلام عليكم"],["wa 'aleekum is-salaam","ir jums taika (atsakymas)","وعليكم السلام"],["sabaah il-kheer","labas rytas","صباح الخير"],["sabaah in-nuur","labas rytas (atsakymas)","صباح النور"],["masaa' il-kheer","labas vakaras","مساء الخير"],["masaa' in-nuur","labas vakaras (atsakymas)","مساء النور"],["izzayyak?","kaip sekasi? (vyrui)","إزيك؟"],["izzayyik?","kaip sekasi? (moteriai)","إزيك؟"],["kwayyis","gerai (sako vyras)","كويس"],["kwayyisa","gerai (sako moteris)","كويسة"],["il-hamdu lillaah","ačiū Dievui (viskas gerai)","الحمد لله"],["ma'a s-salaama","viso gero","مع السلامة"],["tisbah 'ala kheer","labos nakties (vyrui)","تصبح على خير"]],
 dialog:[["Ahmedas","sabaah il-kheer!","Labas rytas!","صباح الخير!"],["Mona","sabaah in-nuur! izzayyak?","Labas rytas! Kaip sekasi?","صباح النور! إزيك؟"],["Ahmedas","kwayyis, il-hamdu lillaah. w inti?","Gerai, ačiū Dievui. O tu?","كويس، الحمد لله. وإنتي؟"],["Mona","kwayyisa, il-hamdu lillaah.","Gerai, ačiū Dievui.","كويسة، الحمد لله."],["Ahmedas","yalla, ma'a s-salaama!","Na, viso gero!","يلا، مع السلامة!"],["Mona","ma'a s-salaama, ya Ahmad!","Viso gero, Ahmedai!","مع السلامة يا أحمد!"]],
 gr:[["sabaah il-kheer! – sabaah ___!","in-nuur","Labas rytas! – Labas rytas! (atsakymas)",["il-hamdu","is-salaam"],"ats","صباح الخير! – صباح النور!"],
     ["masaa' il-kheer! – masaa' ___!","in-nuur","Labas vakaras! – Labas vakaras! (atsakymas)",["il-hamdu","ahlan"],"ats","مساء الخير! – مساء النور!"],
     ["is-salaamu 'aleekum! – wa 'aleekum ___!","is-salaam","Sveiki! – Ir jums taika!",["in-nuur","il-kheer"],"ats","السلام عليكم! – وعليكم السلام!"],
     ["ana ___, il-hamdu lillaah. (sako vyras)","kwayyis","Man gerai, ačiū Dievui.",["kwayyisa","kwayyisiin"],"gim","أنا كويس، الحمد لله."],
     ["ana ___, il-hamdu lillaah. (sako moteris)","kwayyisa","Man gerai, ačiū Dievui.",["kwayyis","kwayyisiin"],"gim","أنا كويسة، الحمد لله."]]},

{id:"a2",t:"Mandagumas",d:"Ačiū, prašau, taip, ne, nesuprantu",
 tip:`<p><b>Min fadlak</b> (vyrui) / <b>min fadlik</b> (moteriai) – prašau, kai ko nors prašai. <b>Law samaht</b> – „būkite malonus“, juo patogu pradėti bet kokį klausimą.</p>
 <p><b>Itfaddal</b> – prašom, kai tau ką nors paduoda ar kviečia užeiti. Jį girdėsi visur.</p>
 <p>Neiginys <b>mish</b> eina prieš žodį: <i>faahim</i> (suprantu) → <i>mish faahim</i> (nesuprantu).</p>
 <p><b>In shaa' allaah</b> (jei Dievas leis) sakoma apie bet kokią ateitį: <i>bukra, in shaa' allaah</i> – rytoj, jei viskas bus gerai. Kartais tai reiškia ir mandagų „gal“.</p>
 <p><b>Tunise:</b> ačiū – <i>ya'tiik is-sahha</i> arba <i>merci</i>, taip – <i>ey</i>, ne – <i>le</i>, gerai – <i>behi</i>.</p>`,
 words:[["shukran","ačiū","شكراً"],["'afwan","prašom (atsakant į ačiū)","عفواً"],["min fadlak","prašau (vyrui)","من فضلك"],["min fadlik","prašau (moteriai)","من فضلك"],["law samaht","atsiprašau, būkite malonus (vyrui)","لو سمحت"],["aywa","taip","أيوه"],["la'","ne","لأ"],["la' shukran","ne, ačiū","لأ شكراً"],["aasif","atsiprašau (sako vyras)","آسف"],["asfa","atsiprašau (sako moteris)","آسفة"],["mish faahim","nesuprantu (sako vyras)","مش فاهم"],["mish fahma","nesuprantu (sako moteris)","مش فاهمة"],["bititkallim ingiliizi?","ar kalbi angliškai? (vyrui)","بتتكلم إنجليزي؟"],["bir-raaha, min fadlak","lėčiau, prašau","بالراحة من فضلك"],["maashi","gerai, sutarta","ماشي"],["tamaam","puiku, viskas gerai","تمام"],["mafiish mushkila","jokių problemų","مفيش مشكلة"],["in shaa' allaah","jei Dievas leis","إن شاء الله"]],
 dialog:[["Turistas","law samaht!","Atsiprašau!","لو سمحت!"],["Praeivis","aywa, itfaddal.","Taip, prašom.","أيوه، اتفضل."],["Turistas","bititkallim ingiliizi?","Ar kalbate angliškai?","بتتكلم إنجليزي؟"],["Praeivis","la', aasif. 'arabi bass.","Ne, atsiprašau. Tik arabiškai.","لأ، آسف. عربي بس."],["Turistas","mish faahim. bir-raaha, min fadlak.","Nesuprantu. Lėčiau, prašau.","مش فاهم. بالراحة من فضلك."],["Praeivis","mafiish mushkila!","Jokių problemų!","مفيش مشكلة!"],["Turistas","shukran!","Ačiū!","شكراً!"],["Praeivis","'afwan.","Prašom.","عفواً."]],
 gr:[["ana ___ faahim.","mish","Aš nesuprantu.",["la'","mafiish"],"neg","أنا مش فاهم."],
     ["ana mish ___. (sako moteris)","fahma","Aš nesuprantu.",["faahim","fahmiin"],"gim","أنا مش فاهمة."],
     ["___ shukran.","la'","Ne, ačiū.",["mish","aywa"],"neg","لأ شكراً."],
     ["bititkallim ingiliizi? – ___, shwayya.","aywa","Ar kalbi angliškai? – Taip, truputį.",["la'","mish"],"neg","بتتكلم إنجليزي؟ – أيوه، شوية."],
     ["shukran! – ___.","'afwan","Ačiū! – Prašom.",["min fadlak","aasif"],"ats","شكراً! – عفواً."],
     ["___, min fadlak. (lėčiau)","bir-raaha","Lėčiau, prašau.",["maashi","tamaam"],"neg","بالراحة، من فضلك."]]},

{id:"a3",t:"Prisistatymas",d:"Vardas, iš kur esi, atostogos",
 tip:`<p><b>Aš, tu:</b> <i>ana</i> – aš, <i>inta</i> – tu (vyrui), <i>inti</i> – tu (moteriai), <i>ihna</i> – mes. „Esu“ arabiškai nesakoma: <i>ana min Lituanya</i> = aš (esu) iš Lietuvos.</p>
 <p><b>Mano, tavo</b> – galūnė prie žodžio: <i>ism</i> (vardas) → <i>ismi</i> (mano vardas), <i>ismak</i> (tavo, vyrui), <i>ismik</i> (tavo, moteriai).</p>
 <p>Klausimo žodis dažnai eina gale: <i>ismak eeh?</i> = tavo vardas – koks? <i>inta mineen?</i> = tu – iš kur?</p>
 <p>Egiptiečiai labai draugiški ir mėgsta paklausti, iš kur esi. Lietuva – <i>Lituanya</i>, lietuvis – <i>lituaani</i>.</p>`,
 words:[["ana","aš","أنا"],["inta","tu (vyrui)","إنت"],["inti","tu (moteriai)","إنتي"],["ismak eeh?","kuo tu vardu? (vyrui)","اسمك إيه؟"],["ismik eeh?","kuo tu vardu? (moteriai)","اسمك إيه؟"],["ismi","mano vardas","اسمي"],["tsharrafna","malonu susipažinti","تشرفنا"],["inta mineen?","iš kur tu? (vyrui)","إنت منين؟"],["inti mineen?","iš kur tu? (moteriai)","إنتي منين؟"],["ana min Lituanya","aš iš Lietuvos","أنا من ليتوانيا"],["agaaza","atostogos","أجازة"],["ana hina fi agaaza","aš čia atostogauju","أنا هنا في أجازة"],["awwil marra","pirmas kartas","أول مرة"],["masr","Egiptas","مصر"],["gamiila","graži (mot. g.)","جميلة"]],
 dialog:[["Ahmedas","ahlan! ismik eeh?","Labas! Kuo tu vardu?","أهلاً! اسمك إيه؟"],["Turistė","ismi Ruuta. w inta?","Mano vardas Rūta. O tu?","اسمي روتا. وإنت؟"],["Ahmedas","ismi Ahmad. tsharrafna!","Mano vardas Ahmedas. Malonu susipažinti!","اسمي أحمد. تشرفنا!"],["Ahmedas","inti mineen?","Iš kur tu?","إنتي منين؟"],["Turistė","ana min Lituanya. ana hina fi agaaza.","Aš iš Lietuvos. Čia atostogauju.","أنا من ليتوانيا. أنا هنا في أجازة."],["Ahmedas","awwil marra fi masr?","Pirmą kartą Egipte?","أول مرة في مصر؟"],["Turistė","aywa! masr gamiila awi.","Taip! Egiptas labai gražus.","أيوه! مصر جميلة أوي."]],
 gr:[["___ eeh? (vyrui)","ismak","Kuo tu vardu?",["ismi","ismik"],"poss","اسمك إيه؟"],
     ["___ eeh? (moteriai)","ismik","Kuo tu vardu?",["ismak","ismi"],"poss","اسمك إيه؟"],
     ["___ Ruuta.","ismi","Mano vardas Rūta.",["ismak","ismik"],"poss","اسمي روتا."],
     ["inti ___? – min Lituanya.","mineen","Iš kur tu? – Iš Lietuvos.",["eeh","feen"],"q","إنتي منين؟ – من ليتوانيا."],
     ["___ mineen? (vyrui)","inta","Iš kur tu?",["inti","ana"],"gim","إنت منين؟"],
     ["___ min Lituanya.","ana","Aš iš Lietuvos.",["inta","inti"],"gim","أنا من ليتوانيا."]]},

{id:"a4",t:"Skaičiai 0–10",d:"Skaičiai ir arabiški skaitmenys",
 tip:`<p>Egipte kainos, autobusų ir namų numeriai dažnai rašomi <b>arabiškais skaitmenimis</b>. Jie paprasti, verta išmokti:</p>
 <table class="snd">
 <tr><td data-say="٠">٠</td><td>0</td><td data-say="٥">٥</td><td>5</td></tr>
 <tr><td data-say="١">١</td><td>1</td><td data-say="٦">٦</td><td>6</td></tr>
 <tr><td data-say="٢">٢</td><td>2</td><td data-say="٧">٧</td><td>7</td></tr>
 <tr><td data-say="٣">٣</td><td>3</td><td data-say="٨">٨</td><td>8</td></tr>
 <tr><td data-say="٤">٤</td><td>4</td><td data-say="٩">٩</td><td>9</td></tr>
 </table>
 <p>Nors arabiškai rašoma iš dešinės į kairę, skaičiai rašomi <b>iš kairės į dešinę</b>: ٢٥ = 25, ١٥٠ = 150. Atsargiai: <b>٥</b> yra 5 (ne 0), o <b>٦</b> – 6 (ne 7).</p>
 <p>Du daiktai dažnai sakomi galūne <b>-een</b>: <i>tazkara</i> (bilietas) → <i>tazkarteen</i> (du bilietai).</p>`,
 words:[["sifr","nulis","صفر"],["waahid","vienas","واحد"],["itneen","du","اتنين"],["talaata","trys","تلاتة"],["arba'a","keturi","أربعة"],["khamsa","penki","خمسة"],["sitta","šeši","ستة"],["sab'a","septyni","سبعة"],["tamanya","aštuoni","تمانية"],["tis'a","devyni","تسعة"],["'ashara","dešimt","عشرة"],["kaam?","kiek?","كام؟"],["raqam","numeris","رقم"],["ihna","mes","إحنا"],["tazkarteen","du bilietai","تذكرتين"]],
 dialog:[["Gidas","ahlan! intu kaam?","Labas! Kiek jūsų?","أهلاً! إنتوا كام؟"],["Turistas","ihna arba'a.","Mūsų keturi.","إحنا أربعة."],["Gidas","arba'a… w il-otobiis raqam khamsa.","Keturi… O autobusas – numeris penki.","أربعة… والأتوبيس رقم خمسة."],["Turistas","raqam khamsa? mish sitta?","Numeris penki? Ne šeši?","رقم خمسة؟ مش ستة؟"],["Gidas","la', khamsa. is-saa'a tamanya.","Ne, penki. Aštuntą valandą.","لأ، خمسة. الساعة تمانية."],["Turistas","maashi, shukran!","Gerai, ačiū!","ماشي، شكراً!"]],
 gr:[["waahid, itneen, ___, arba'a","talaata","1, 2, 3, 4",["tamanya","tis'a"],"num","واحد، اتنين، تلاتة، أربعة"],
     ["khamsa, ___, sab'a","sitta","5, 6, 7",["sifr","'ashara"],"num","خمسة، ستة، سبعة"],
     ["٧ = ___","sab'a","Skaitmuo ٧",["tis'a","sitta"],"num","سبعة"],
     ["٣ = ___","talaata","Skaitmuo ٣",["itneen","khamsa"],"num","تلاتة"],
     ["٥ = ___","khamsa","Skaitmuo ٥",["sifr","waahid"],"num","خمسة"],
     ["١٠ = ___","'ashara","Skaitmenys ١٠",["waahid","sifr"],"num","عشرة"],
     ["ihna ___. (4)","arba'a","Mūsų keturi.",["khamsa","itneen"],"num","إحنا أربعة."]]},

{id:"a5",t:"Kainos",d:"Skaičiai iki 1000, kiek kainuoja",
 tip:`<p><b>11–19</b> baigiasi <b>-aashar</b>: hidaashar (11), itnaashar (12), talattaashar (13), arba'taashar (14), khamastaashar (15)…</p>
 <p><b>Dešimtys</b> baigiasi <b>-iin</b>: 'ishriin (20), talatiin (30), arbi'iin (40), khamsiin (50), sittiin (60), sab'iin (70), tamaniin (80), tis'iin (90).</p>
 <p>Sudėtiniai skaičiai sakomi <b>vienetai pirma</b>, kaip vokiškai: <i>khamsa w 'ishriin</i> = penki ir dvidešimt = 25.</p>
 <p><b>Šimtai:</b> miyya (100), miteen (200), tultumiyya (300), rub'umiyya (400), khumsumiyya (500), alf (1000).</p>
 <p>Pinigai – <b>gineeh</b> (Egipto svaras). Po skaičiaus nuo 11 žodis lieka vienaskaitos: <i>khamsiin gineeh</i>. Kainą su skaičiumi sakome su <b>bi-</b>: <i>da b-'ishriin</i> = tai už dvidešimt.</p>
 <p><b>Tunise</b> pinigai – <i>diinaar</i>, o „kiek kainuoja?“ – <i>bqaddesh?</i> (prancūziškai <i>c'est combien ?</i>).</p>`,
 words:[["hidaashar","vienuolika","حداشر"],["itnaashar","dvylika","اتناشر"],["khamastaashar","penkiolika","خمستاشر"],["'ishriin","dvidešimt","عشرين"],["talatiin","trisdešimt","تلاتين"],["arbi'iin","keturiasdešimt","أربعين"],["khamsiin","penkiasdešimt","خمسين"],["sittiin","šešiasdešimt","ستين"],["tamaniin","aštuoniasdešimt","تمانين"],["miyya","šimtas","مية"],["miteen","du šimtai","ميتين"],["khumsumiyya","penki šimtai","خمسمية"],["alf","tūkstantis","ألف"],["gineeh","svaras (Egipto pinigai)","جنيه"],["bikaam?","kiek kainuoja?","بكام؟"],["da bikaam?","kiek kainuoja šis? (vyr. g.)","ده بكام؟"],["di bikaam?","kiek kainuoja ši? (mot. g.)","دي بكام؟"],["fakka","smulkūs pinigai","فكة"]],
 dialog:[["Turistė","law samaht, da bikaam?","Atsiprašau, kiek tai kainuoja?","لو سمحت، ده بكام؟"],["Pardavėjas","da b-khamsa w talatiin gineeh.","Tai kainuoja trisdešimt penkis svarus.","ده بخمسة وتلاتين جنيه."],["Turistė","w di bikaam?","O ši kiek?","ودي بكام؟"],["Pardavėjas","di b-miyya w 'ishriin.","Ši – šimtas dvidešimt.","دي بمية وعشرين."],["Turistė","tayyib, da bass. itfaddal miteen.","Gerai, tik šitą. Prašom, du šimtai.","طيب، ده بس. اتفضل ميتين."],["Pardavėjas","ma'aaki fakka?","Ar turi smulkių?","معاكي فكة؟"],["Turistė","la', asfa.","Ne, atsiprašau.","لأ، آسفة."]],
 gr:[["khamsa w ___ (25)","'ishriin","25 = penki ir dvidešimt",["talatiin","'ashara"],"num","خمسة وعشرين"],
     ["___ w arbi'iin (42)","itneen","42 = du ir keturiasdešimt",["arba'a","'ashara"],"num","اتنين وأربعين"],
     ["___ (100)","miyya","šimtas",["alf","miteen"],"num","مية"],
     ["٥٠ = ___","khamsiin","Skaitmenys ٥٠",["khamastaashar","khamsa"],"num","خمسين"],
     ["١٢ = ___","itnaashar","Skaitmenys ١٢",["'ishriin","itneen"],"num","اتناشر"],
     ["da ___? – khamsiin gineeh.","bikaam","Kiek tai kainuoja? – 50 svarų.",["kaam","feen"],"q","ده بكام؟ – خمسين جنيه."],
     ["___ bikaam? (ši – mot. g.)","di","Kiek ši kainuoja?",["da","ana"],"gim","دي بكام؟"]]},

{id:"a6",t:"Derybos turguje",d:"Per brangu, paskutinė kaina, tik žiūriu",
 tip:`<p>Turguje (<i>suu'</i>) derėtis įprasta ir net smagu. Pirmoji kaina turistui dažnai būna 2–3 kartus didesnė. Pasiūlyk apie pusę, šypsokis ir neskubėk.</p>
 <p>Jei nenori pirkti, sakyk <i>la' shukran</i> arba <i>ana bass batfarrag</i> (tik žiūriu) ir eik toliau. Dažnai būtent tada kaina nukrenta.</p>
 <p>Pardavėjai kreipiasi <i>ya basha</i> (pone), <i>ya madaam</i> (ponia), <i>ya habiibi</i> (mielasis).</p>
 <p><b>Noriu:</b> vyras sako <i>'aayiz</i>, moteris – <i>'ayza</i>. Daugelis būdvardžių moteriškoje giminėje gauna <b>-a</b>: <i>hilw → hilwa</i> (gražus → graži).</p>
 <p><b>Tunise:</b> <i>ghaali barsha!</i> = labai brangu, <i>barsha</i> = daug, labai.</p>`,
 words:[["itfaddal","prašom (siūlant, kviečiant)","اتفضل"],["ghaali","brangus","غالي"],["ghaali awi!","labai brangu!","غالي أوي!"],["rikhiis","pigus","رخيص"],["awi","labai","أوي"],["a'all","mažiau, pigiau","أقل"],["aakhir kalaam?","paskutinė kaina?","آخر كلام؟"],["hadiilak…","duosiu tau… (vyrui)","هديلك…"],["bass","tik; užtenka","بس"],["ana bass batfarrag","aš tik žiūriu","أنا بس بتفرج"],["tayyib","gerai, na","طيب"],["khalaas","užtenka, sutarta","خلاص"],["hadiyya","dovana","هدية"],["'aayiz","noriu (sako vyras)","عايز"],["'ayza","noriu (sako moteris)","عايزة"],["mish 'aayiz","nenoriu (sako vyras)","مش عايز"]],
 dialog:[["Pardavėjas","ahlan ya basha! itfaddal!","Sveiki, pone! Prašom užeiti!","أهلاً يا باشا! اتفضل!"],["Turistas","shukran. ana bass batfarrag.","Ačiū. Aš tik žiūriu.","شكراً. أنا بس بتفرج."],["Pardavėjas","di hadiyya hilwa. b-miyya w khamsiin bass.","Tai graži dovana. Tik už šimtą penkiasdešimt.","دي هدية حلوة. بمية وخمسين بس."],["Turistas","la', ghaali awi! hadiilak sittiin.","Ne, labai brangu! Duosiu šešiasdešimt.","لأ، غالي أوي! هديلك ستين."],["Pardavėjas","sittiin?! la' ya basha. miyya.","Šešiasdešimt?! Ne, pone. Šimtą.","ستين؟! لأ يا باشا. مية."],["Turistas","tamaniin, aakhir kalaam.","Aštuoniasdešimt, paskutinė kaina.","تمانين، آخر كلام."],["Pardavėjas","khalaas, maashi. itfaddal.","Gerai, sutarta. Prašom.","خلاص، ماشي. اتفضل."]],
 gr:[["ana ___ da. (sako vyras)","'aayiz","Aš noriu šito.",["'ayza","'ayziin"],"ayiz","أنا عايز ده."],
     ["ana ___ di. (sako moteris)","'ayza","Aš noriu šitos.",["'aayiz","'ayziin"],"ayiz","أنا عايزة دي."],
     ["ana ___ 'aayiz, shukran.","mish","Aš nenoriu, ačiū.",["la'","mafiish"],"neg","أنا مش عايز، شكراً."],
     ["ghaali ___!","awi","Labai brangu!",["bass","a'all"],"adj","غالي أوي!"],
     ["di hadiyya ___. (graži)","hilwa","Tai graži dovana.",["hilw","hilwiin"],"adj","دي هدية حلوة."],
     ["___ kalaam?","aakhir","Paskutinė kaina?",["awwil","a'all"],"adj","آخر كلام؟"]]},

{id:"a7",t:"Kioske",d:"Ar yra? Nėra. Vanduo, ledai, kremas nuo saulės",
 tip:`<p><b>Fiih</b> = yra, ar yra? <b>Mafiish</b> = nėra. Tai vieni naudingiausių žodžių: <i>fiih mayya?</i> – ar yra vandens? <i>mafiish</i> – nėra.</p>
 <p>Pasirinkimas „ar… ar…“ – <b>walla</b>: <i>kibiir walla sughayyar?</i> – didelį ar mažą?</p>
 <p>Vanduo (<i>mayya</i>) – moteriškos giminės, todėl <i>mayya kibiira</i>, <i>mayya sa''a</i> (šaltas vanduo).</p>
 <p>Iš čiaupo Egipte geriau negerti: pirk buteliuose (<i>mayya ma'daniyya</i>).</p>
 <p><b>Tunise:</b> yra – <i>famma</i>, nėra – <i>mafammesh</i>.</p>`,
 words:[["fiih","yra; ar yra?","فيه"],["mafiish","nėra","مفيش"],["mayya","vanduo","مية"],["mayya sa''a","šaltas vanduo","مية ساقعة"],["kibiir","didelis","كبير"],["sughayyar","mažas","صغير"],["walla","ar (renkantis)","ولا"],["'asiir","sultys","عصير"],["aays kriim","ledai","آيس كريم"],["kriim shams","kremas nuo saulės","كريم شمس"],["kiis","maišelis","كيس"],["kamaan","dar; taip pat","كمان"],["haaga","daiktas, kažkas","حاجة"],["haaga taanya?","dar ko nors?","حاجة تانية؟"],["kida kaam?","kiek iš viso?","كده كام؟"]],
 dialog:[["Turistė","law samaht, fiih mayya sa''a?","Atsiprašau, ar yra šalto vandens?","لو سمحت، فيه مية ساقعة؟"],["Pardavėjas","aywa, fiih. kibiira walla sughayyara?","Taip, yra. Didelį ar mažą?","أيوه، فيه. كبيرة ولا صغيرة؟"],["Turistė","kibiira, min fadlak. w fiih kriim shams?","Didelį, prašau. O ar yra kremo nuo saulės?","كبيرة من فضلك. وفيه كريم شمس؟"],["Pardavėjas","la', mafiish, aasif. haaga taanya?","Ne, nėra, atsiprašau. Dar ko nors?","لأ، مفيش، آسف. حاجة تانية؟"],["Turistė","aays kriim kamaan. kida kaam?","Dar ledų. Kiek iš viso?","آيس كريم كمان. كده كام؟"],["Pardavėjas","khamsa w arbi'iin gineeh.","Keturiasdešimt penki svarai.","خمسة وأربعين جنيه."]],
 gr:[["___ mayya? – aywa, fiih.","fiih","Ar yra vandens? – Taip, yra.",["mafiish","feen"],"fiih","فيه مية؟ – أيوه، فيه."],
     ["fiih kriim shams? – la', ___.","mafiish","Ar yra kremo nuo saulės? – Ne, nėra.",["mish","fiih"],"fiih","فيه كريم شمس؟ – لأ، مفيش."],
     ["kibiira ___ sughayyara?","walla","Didelį ar mažą?",["w","bass"],"q","كبيرة ولا صغيرة؟"],
     ["mayya ___. (didelis – mot. g.)","kibiira","Didelis (butelis) vandens.",["kibiir","kubaar"],"adj","مية كبيرة."],
     ["haaga ___?","taanya","Dar ko nors?",["taani","bass"],"adj","حاجة تانية؟"]]},

{id:"a8",t:"Laikas",d:"Kelinta valanda, šiandien, rytoj",
 tip:`<p><b>Is-saa'a kaam?</b> – kelinta valanda? Atsakymas: <i>is-saa'a talaata</i> (trečia). Pusė – <b>wi nuss</b>, ketvirtis – <b>wi rub'</b>: <i>is-saa'a sitta wi nuss</i> = 6:30.</p>
 <p>Egipte laiką dažnai sako dienos dalimis: <i>is-subh</i> (ryte), <i>id-duhr</i> (vidurdienį), <i>bil-leel</i> (vakare, naktį).</p>
 <p>Egiptietiškas laikas lankstus: <i>khamas da'aayi'</i> (penkios minutės) gali reikšti ir pusvalandį. Ekskursijoms vis tiek būk laiku!</p>`,
 words:[["is-saa'a kaam?","kelinta valanda?","الساعة كام؟"],["is-saa'a","valanda; laikrodis","الساعة"],["wi nuss","ir pusė (pvz. 3:30)","ونص"],["wi rub'","ir ketvirtis (pvz. 3:15)","وربع"],["dilwa'ti","dabar","دلوقتي"],["innaharda","šiandien","النهارده"],["bukra","rytoj","بكرة"],["imbaarih","vakar","امبارح"],["imta?","kada?","إمتى؟"],["is-subh","ryte","الصبح"],["bil-leel","vakare, naktį","بالليل"],["ba'deen","paskui, vėliau","بعدين"],["di'ii'a","minutė","دقيقة"],["khamas da'aayi'","penkios minutės","خمس دقايق"],["rihla","kelionė, ekskursija","رحلة"],["badri","anksti","بدري"]],
 dialog:[["Turistas","ir-rihla imta?","Kada ekskursija?","الرحلة إمتى؟"],["Gidas","bukra is-subh.","Rytoj ryte.","بكرة الصبح."],["Turistas","is-saa'a kaam?","Kelintą valandą?","الساعة كام؟"],["Gidas","is-saa'a sitta wi nuss. badri!","Pusę septynių. Anksti!","الساعة ستة ونص. بدري!"],["Turistas","w nirga' imta?","O kada grįšim?","ونرجع إمتى؟"],["Gidas","bil-leel, is-saa'a tamanya.","Vakare, aštuntą valandą.","بالليل، الساعة تمانية."],["Turistas","tamaam. ashuufak bukra!","Puiku. Iki rytojaus!","تمام. أشوفك بكرة!"]],
 gr:[["is-saa'a talaata ___ (3:30)","wi nuss","Pusė keturių",["wi rub'","bass"],"time","الساعة تلاتة ونص"],
     ["is-saa'a khamsa ___ (5:15)","wi rub'","Penkios ir ketvirtis",["wi nuss","kamaan"],"time","الساعة خمسة وربع"],
     ["ir-rihla ___? – bukra.","imta","Kada ekskursija? – Rytoj.",["feen","kaam"],"q","الرحلة إمتى؟ – بكرة."],
     ["___ is-subh (rytoj ryte)","bukra","Rytoj ryte",["imbaarih","innaharda"],"time","بكرة الصبح"],
     ["ana hina ___. (šiandien)","innaharda","Aš čia šiandien.",["bukra","imbaarih"],"time","أنا هنا النهارده."]]},

{id:"a9",t:"Kavinėje",d:"Arbata, kava, cukrus",
 tip:`<p>Egipte užsisakoma taip: <b>skaičius + gėrimas</b>: <i>waahid shaay</i> (vieną arbatą), <i>itneen 'ahwa</i> (dvi kavas).</p>
 <p>Turkiška kava (<i>'ahwa</i>) užsisakoma pagal cukrų: <i>saada</i> – be cukraus, <i>mazbuut</i> – vidutiniškai saldi, <i>ziyaada</i> – saldi.</p>
 <p><b>Su</b> – <b>bi-</b>: <i>shaay bi-na'naa'</i> (arbata su mėtomis), <i>bi-laban</i> (su pienu). <b>Be</b> – <b>min gheer</b>: <i>min gheer sukkar</i>.</p>
 <p>Mandagiai „jūs“ – <i>hadritak</i> (vyrui), <i>hadritik</i> (moteriai). Padavėjas atsakys <i>haadir</i> – „bus padaryta“.</p>
 <p><b>Tunise:</b> kava – <i>qahwa</i> arba <i>café</i>, arbata – <i>tey</i> (dažnai su pinijų riešutais).</p>`,
 words:[["'ahwa","kava; kavinė","قهوة"],["shaay","arbata","شاي"],["waahid shaay","vieną arbatą","واحد شاي"],["bi-na'naa'","su mėtomis","بنعناع"],["bi-laban","su pienu","بلبن"],["sukkar","cukrus","سكر"],["min gheer sukkar","be cukraus","من غير سكر"],["shwayya","truputį","شوية"],["mazbuut","vidutiniškai saldi (kava)","مظبوط"],["saada","be cukraus (kava)","سادة"],["'asiir manga","mangų sultys","عصير مانجة"],["'asiir lamuun","citrinų gėrimas","عصير لمون"],["kubbaaya","stiklinė","كوباية"],["tishrab eeh?","ką gersi? (vyrui)","تشرب إيه؟"],["haadir","gerai, bus padaryta","حاضر"]],
 dialog:[["Padavėjas","ahlan wa sahlan! tishrab eeh?","Sveiki atvykę! Ką gersite?","أهلاً وسهلاً! تشرب إيه؟"],["Turistas","waahid shaay bi-na'naa', min fadlak.","Vieną arbatą su mėtomis, prašau.","واحد شاي بنعناع من فضلك."],["Padavėjas","sukkar?","Cukraus?","سكر؟"],["Turistas","aywa, sukkar shwayya.","Taip, truputį cukraus.","أيوه، سكر شوية."],["Padavėjas","w hadritik, ya madaam?","O jūs, ponia?","وحضرتك يا مدام؟"],["Turistė","'ahwa mazbuut, w 'asiir manga.","Vidutiniškai saldžią kavą ir mangų sulčių.","قهوة مظبوط، وعصير مانجة."],["Padavėjas","haadir!","Bus padaryta!","حاضر!"]],
 gr:[["___ shaay, min fadlak. (vieną)","waahid","Vieną arbatą, prašau.",["itneen","ana"],"num","واحد شاي من فضلك."],
     ["___ 'ahwa, min fadlak. (dvi)","itneen","Dvi kavas, prašau.",["waahid","talaata"],"num","اتنين قهوة من فضلك."],
     ["shaay min ___ sukkar","gheer","Arbata be cukraus",["fadlak","bass"],"bi","شاي من غير سكر"],
     ["shaay ___-na'naa'","bi","Arbata su mėtomis",["min","wi"],"bi","شاي بنعناع"],
     ["ana ___ 'ahwa. (sako moteris)","'ayza","Aš noriu kavos.",["'aayiz","mish"],"ayiz","أنا عايزة قهوة."]]},

{id:"a10",t:"Restorane",d:"Staliukas, meniu, sąskaita",
 tip:`<p><b>Il-</b> (arba <i>el-</i>) – artikelis, kaip anglų <i>the</i>: <i>menyu</i> → <i>il-menyu</i>. Prieš kai kurias raides (t, d, s, sh, r, z, n…) jis susilieja: <i>is-sukkar, ish-shaay, ir-rihla</i>. Tai vadinama „saulės raidėmis“.</p>
 <p><b>Mumkin…?</b> – ar galima…? Tai mandagiausias būdas ko nors paprašyti: <i>mumkin il-hisaab?</i> – ar galima sąskaitą?</p>
 <p>Arbatpinigiai (<i>ba'shiish</i>) Egipte įprasti: restorane apie 10%, net jei sąskaitoje jau yra „service“.</p>
 <p><b>Koshari</b> – nacionalinis patiekalas: ryžiai, makaronai, lęšiai, avinžirniai, pomidorų padažas ir keptas svogūnas.</p>`,
 words:[["tarabeeza","staliukas","ترابيزة"],["tarabeeza li-itneen","staliukas dviem","ترابيزة لاتنين"],["il-menyu","meniu","المنيو"],["ti'tirih eeh?","ką rekomenduoji? (vyrui)","تقترح إيه؟"],["il-akl","maistas","الأكل"],["il-hisaab, min fadlak","sąskaitą, prašau","الحساب من فضلك"],["bil-hana wish-shifa","skanaus","بالهنا والشفا"],["laziiz","skanus","لذيذ"],["ana nabaati","aš vegetaras (sako vyras)","أنا نباتي"],["mumkin…?","ar galima…?","ممكن…؟"],["adfa' bil-kart","sumokėti kortele","أدفع بالكارت"],["kaash","grynaisiais","كاش"],["il-baa'i","grąža","الباقي"],["khalli il-baa'i","pasilik grąžą","خلي الباقي"],["ba'shiish","arbatpinigiai","بقشيش"]],
 dialog:[["Turistė","masaa' il-kheer. tarabeeza li-itneen, law samaht.","Labas vakaras. Staliuką dviem, prašau.","مساء الخير. ترابيزة لاتنين لو سمحت."],["Padavėjas","itfaddalu. da il-menyu.","Prašom. Štai meniu.","اتفضلوا. ده المنيو."],["Turistė","ti'tirih eeh?","Ką rekomenduojate?","تقترح إيه؟"],["Padavėjas","il-koshari hina laziiz awi.","Koshari čia labai skanus.","الكشري هنا لذيذ أوي."],["Turistė","tayyib, itneen koshari.","Gerai, du koshari.","طيب، اتنين كشري."],["Padavėjas","bil-hana wish-shifa!","Skanaus!","بالهنا والشفا!"],["Turistė","il-hisaab, min fadlak. mumkin adfa' bil-kart?","Sąskaitą, prašau. Ar galima kortele?","الحساب من فضلك. ممكن أدفع بالكارت؟"],["Padavėjas","la', kaash bass, aasif.","Ne, tik grynaisiais, atsiprašau.","لأ، كاش بس، آسف."]],
 gr:[["___ adfa' bil-kart?","mumkin","Ar galima sumokėti kortele?",["fiih","'aayiz"],"ayiz","ممكن أدفع بالكارت؟"],
     ["il-___, min fadlak.","hisaab","Sąskaitą, prašau.",["menyu","baa'i"],"al","الحساب من فضلك."],
     ["___-shaay (ta arbata)","ish","arbata (su artikeliu)",["il","is"],"al","الشاي"],
     ["___-sukkar (tas cukrus)","is","cukrus (su artikeliu)",["il","ish"],"al","السكر"],
     ["___-menyu (tas meniu)","il","meniu (su artikeliu)",["is","ish"],"al","المنيو"],
     ["tarabeeza ___-itneen","li","Staliukas dviem",["bi","min"],"bi","ترابيزة لاتنين"]]},

{id:"a11",t:"Maistas",d:"Duona, vištiena, žuvis, gatvės maistas",
 tip:`<p>Egipto gatvės maistas pigus ir skanus: <b>fuul</b> (pupelių troškinys), <b>ta'miyya</b> (egiptietiškas falafelis iš pupelių), <b>koshari</b>. Jie dažniausiai įdedami į <i>'eesh baladi</i> – vietinę paplotėlio duoną.</p>
 <p><b>'Eesh</b> reiškia ir „duona“, ir „gyvenimas“ – tiek ji svarbi.</p>
 <p>Būdvardis eina <b>po</b> daiktavardžio: <i>samak mashwi</i> – žuvis ant grotelių. Su moteriškos giminės žodžiu: <i>firaakh mashwiyya</i>.</p>
 <p><b>Tunise</b> paragauk <i>brik</i> (traškus pyragėlis su kiaušiniu), <i>kuskus</i> ir aštraus <i>harissa</i> padažo.</p>`,
 words:[["'eesh","duona","عيش"],["firaakh","vištiena","فراخ"],["samak","žuvis","سمك"],["lahma","mėsa","لحمة"],["ruzz","ryžiai","رز"],["salata","salotos","سلطة"],["shurba","sriuba","شوربة"],["fuul","pupelių troškinys","فول"],["ta'miyya","egiptietiškas falafelis","طعمية"],["koshari","koshari (ryžiai, makaronai, lęšiai)","كشري"],["bataatis","bulvės","بطاطس"],["khudaar","daržovės","خضار"],["fakha","vaisiai","فاكهة"],["beed","kiaušiniai","بيض"],["gibna","sūris","جبنة"],["mashwi","keptas ant grotelių","مشوي"]],
 dialog:[["Pardavėjas","ahlan! 'aayiz eeh?","Labas! Ko norėsi?","أهلاً! عايز إيه؟"],["Turistas","'aayiz sandawitsh fuul w itneen ta'miyya.","Noriu sumuštinio su fuul ir dviejų falafelių.","عايز ساندوتش فول واتنين طعمية."],["Pardavėjas","w beed? w bataatis?","O kiaušinių? O bulvių?","وبيض؟ وبطاطس؟"],["Turistas","bataatis aywa, beed la'.","Bulvių taip, kiaušinių ne.","بطاطس أيوه، بيض لأ."],["Pardavėjas","haadir. salata kamaan?","Gerai. Dar salotų?","حاضر. سلطة كمان؟"],["Turistas","la', kida kifaaya, shukran.","Ne, tiek užtenka, ačiū.","لأ، كده كفاية، شكراً."]],
 gr:[["'aayiz ___? (ko nori?)","eeh","Ko nori?",["feen","kaam"],"q","عايز إيه؟"],
     ["samak ___ (ant grotelių)","mashwi","žuvis ant grotelių",["mashwiyya","laziiza"],"adj","سمك مشوي"],
     ["firaakh ___ (ant grotelių)","mashwiyya","vištiena ant grotelių",["mashwi","mashwiyyiin"],"adj","فراخ مشوية"],
     ["shurba ___ (karšta)","sukhna","karšta sriuba",["sukhn","saa'i'"],"adj","شوربة سخنة"],
     ["'aayiz sandawitsh fuul w ___ ta'miyya. (dvi)","itneen","Noriu sumuštinio su fuul ir dviejų falafelių.",["waahid","'ashara"],"num","عايز ساندوتش فول واتنين طعمية."]]},

{id:"a12",t:"Skonis ir pageidavimai",d:"Aštru, skanu, dar, užtenka",
 tip:`<p><b>Mėgstu</b> – <i>ana bahibb…</i>, <b>nemėgstu</b> – <i>mabahibbish…</i>. Neiginys čia apgaubia žodį: <b>ma-</b>…<b>-sh</b>, kaip prancūzų <i>ne… pas</i>.</p>
 <p>Būsenos keičiasi pagal lytį: vyras – <i>ga'aan</i> (alkanas), moteris – <i>ga'aana</i>; <i>'atshaan / 'atshaana</i> (ištroškęs), <i>shab'aan / shab'aana</i> (sotus).</p>
 <p>Jei nevalgai aštraus, visada sakyk <i>mish haarr, min fadlak</i>. Gatvėje aštrų maistą dažniau vadina <i>harraa'</i>. Pagyrimas virėjui – <i>tislam iidak!</i> (tebūna sveikos tavo rankos).</p>`,
 words:[["haarr","aštrus","حار"],["mish haarr","neaštrus","مش حار"],["hilw","saldus; gražus, geras","حلو"],["maalih","sūrus","مالح"],["sukhn","karštas","سخن"],["saa'i'","šaltas","ساقع"],["ziyaada","daugiau, papildomai","زيادة"],["kifaaya","užtenka","كفاية"],["ga'aan","alkanas (vyras)","جعان"],["'atshaan","ištroškęs (vyras)","عطشان"],["shab'aan","sotus (vyras)","شبعان"],["ana bahibb…","aš mėgstu…","أنا بحب…"],["mabahibbish…","aš nemėgstu…","مبحبش…"],["min gheer basal","be svogūnų","من غير بصل"],["tislam iidak!","auksinės rankos! (pagyrimas virėjui)","تسلم إيدك!"]],
 dialog:[["Turistė","il-akl da haarr?","Ar šis maistas aštrus?","الأكل ده حار؟"],["Padavėjas","shwayya.","Truputį.","شوية."],["Turistė","'ayza mish haarr, min fadlak. w min gheer basal.","Noriu neaštraus, prašau. Ir be svogūnų.","عايزة مش حار من فضلك. ومن غير بصل."],["Padavėjas","haadir. w inta, ya basha?","Gerai. O jūs, pone?","حاضر. وإنت يا باشا؟"],["Turistas","ana ga'aan awi! ana bahibb il-akl il-haarr.","Aš labai alkanas! Mėgstu aštrų maistą.","أنا جعان أوي! أنا بحب الأكل الحار."],["Padavėjas","itfaddal. il-akl 'agabak?","Prašom. Ar patiko maistas?","اتفضل. الأكل عجبك؟"],["Turistas","laziiz awi! tislam iidak!","Labai skanu! Auksinės rankos!","لذيذ أوي! تسلم إيدك!"]],
 gr:[["ana ___ awi. (alkanas, vyras)","ga'aan","Aš labai alkanas.",["'atshaan","shab'aan"],"adj","أنا جعان أوي."],
     ["ana ___. (ištroškusi – moteris)","'atshaana","Aš ištroškusi.",["'atshaan","'atshaniin"],"adj","أنا عطشانة."],
     ["ana ___ il-akl il-haarr.","bahibb","Aš mėgstu aštrų maistą.",["mabahibbish","'aayiz"],"ayiz","أنا بحب الأكل الحار."],
     ["ana ___ il-basal.","mabahibbish","Aš nemėgstu svogūnų.",["bahibb","mish"],"neg","أنا مبحبش البصل."],
     ["il-akl ___ haarr. (neaštrus)","mish","Maistas neaštrus.",["ma","la'"],"neg","الأكل مش حار."]]},

{id:"a13",t:"Taksi",d:"Nuvežk mane, skaitiklis, sustok čia",
 tip:`<p>Prieš sėsdamas į taksi <b>susitark dėl kainos</b> arba paprašyk įjungti skaitiklį (<i>il-'addaad</i>). Kairo ir Hurgados miestuose patogu naudotis „Uber“ ar „Careem“ – kaina žinoma iš anksto.</p>
 <p><b>Waddiini…</b> + vieta: <i>waddiini il-fundu'</i> – nuvežk mane į viešbutį. Prielinksnio „į“ nereikia.</p>
 <p>„Iki“ – <b>li-</b>: <i>bikaam lil-mataar?</i> – kiek iki oro uosto?</p>
 <p><b>Tunise</b> taksistai dažnai kalba prancūziškai: <i>à l'hôtel, s'il vous plaît</i>, <i>c'est combien pour l'aéroport ?</i></p>`,
 words:[["taksi","taksi","تاكسي"],["waddiini…","nuvežk mane… (vyrui)","وديني…"],["il-fundu'","viešbutis","الفندق"],["il-mataar","oro uostas","المطار"],["il-mat-haf","muziejus","المتحف"],["il-bahr","jūra, paplūdimys","البحر"],["il-'addaad","skaitiklis","العداد"],["shaghghal il-'addaad","įjunk skaitiklį","شغل العداد"],["'ala tuul","tiesiai","على طول"],["hina","čia","هنا"],["hinaak","ten","هناك"],["wa''af hina","sustok čia","وقف هنا"],["ba'iid","toli","بعيد"],["'urayyib","arti","قريب"],["bi-shweesh","lėtai, atsargiai","بشويش"],["yalla bina","važiuojam","يلا بينا"]],
 dialog:[["Turistas","is-salaamu 'aleekum. waddiini il-mataar, law samaht.","Sveiki. Nuvežkite mane į oro uostą, prašau.","السلام عليكم. وديني المطار لو سمحت."],["Taksistas","wa 'aleekum is-salaam. itfaddal.","Sveiki. Prašom lipti.","وعليكم السلام. اتفضل."],["Turistas","bikaam lil-mataar?","Kiek kainuos iki oro uosto?","بكام للمطار؟"],["Taksistas","miteen gineeh.","Du šimtai svarų.","ميتين جنيه."],["Turistas","ghaali! shaghghal il-'addaad, min fadlak.","Brangu! Įjunkite skaitiklį, prašau.","غالي! شغل العداد من فضلك."],["Taksistas","il-'addaad mish shaghghaal… khalaas, miyya w khamsiin.","Skaitiklis neveikia… Gerai, šimtas penkiasdešimt.","العداد مش شغال… خلاص، مية وخمسين."],["Turistas","maashi. yalla bina!","Sutarta. Važiuojam!","ماشي. يلا بينا!"]],
 gr:[["waddiini ___-fundu', law samaht.","il","Nuvežk mane į viešbutį, prašau.",["is","ish"],"al","وديني الفندق لو سمحت."],
     ["wa''af ___, min fadlak.","hina","Sustok čia, prašau.",["hinaak","ba'iid"],"dir","وقف هنا من فضلك."],
     ["il-mataar ___? – la', 'urayyib.","ba'iid","Ar oro uostas toli? – Ne, arti.",["'urayyib","hina"],"dir","المطار بعيد؟ – لأ، قريب."],
     ["___ lil-mataar?","bikaam","Kiek kainuos iki oro uosto?",["imta","feen"],"q","بكام للمطار؟"],
     ["shaghghal ___-'addaad.","il","Įjunk skaitiklį.",["ish","li"],"al","شغل العداد."]]},

{id:"a14",t:"Klausiame kelio",d:"Kur yra? Į dešinę, į kairę",
 tip:`<p><b>Feen?</b> (kur?) eina sakinio gale: <i>il-mat-haf feen?</i> – muziejus kur? Labai patogu: pasakyk vietą ir pridėk <i>feen</i>.</p>
 <p>Kryptys: <i>yimiin</i> (dešinėn), <i>shimaal</i> (kairėn), <i>'ala tuul</i> (tiesiai). Vieta: <i>ganb</i> (šalia), <i>'uddaam</i> (priešais), <i>wara</i> (už).</p>
 <p>Vyrui sakoma <i>khud yimiin</i> (suk dešinėn), moteriai – <i>khudi yimiin</i>.</p>
 <p>Egiptiečiai mielai parodo kelią, net jei patys tiksliai nežino. Paklausk dviejų žmonių!</p>`,
 words:[["feen?","kur?","فين؟"],["yimiin","į dešinę; dešinėje","يمين"],["shimaal","į kairę; kairėje","شمال"],["khud yimiin","suk į dešinę (vyrui)","خد يمين"],["imshi","eik","امشي"],["ganb","šalia","جنب"],["'uddaam","priešais","قدام"],["wara","už, gale","ورا"],["ba'd","po, už","بعد"],["shaari'","gatvė","شارع"],["taani shaari'","antra gatvė","تاني شارع"],["il-mahatta","stotis","المحطة"],["il-hammaam feen?","kur tualetas?","الحمام فين؟"],["is-suu'","turgus","السوق"],["masgid","mečetė","مسجد"],["ana tuht","aš pasiklydau","أنا تهت"]],
 dialog:[["Turistas","law samaht, il-mat-haf feen?","Atsiprašau, kur yra muziejus?","لو سمحت، المتحف فين؟"],["Praeivis","imshi 'ala tuul, w ba'deen khud shimaal.","Eikite tiesiai, paskui sukite į kairę.","امشي على طول، وبعدين خد شمال."],["Turistas","ba'iid?","Toli?","بعيد؟"],["Praeivis","la', 'urayyib. khamas da'aayi' mashi.","Ne, arti. Penkios minutės pėsčiomis.","لأ، قريب. خمس دقايق مشي."],["Turistas","w il-mat-haf ganb is-suu'?","O muziejus šalia turgaus?","والمتحف جنب السوق؟"],["Praeivis","aywa, 'uddaam il-masgid il-kibiir.","Taip, priešais didžiąją mečetę.","أيوه، قدام المسجد الكبير."],["Turistas","shukran giddan!","Labai ačiū!","شكراً جداً!"]],
 gr:[["khud ___. (į dešinę)","yimiin","Suk į dešinę.",["shimaal","wara"],"dir","خد يمين."],
     ["il-mahatta ___?","feen","Kur stotis?",["imta","kaam"],"q","المحطة فين؟"],
     ["il-fundu' ___ il-bahr. (šalia)","ganb","Viešbutis šalia jūros.",["'uddaam","wara"],"dir","الفندق جنب البحر."],
     ["imshi ___ tuul.","'ala","Eik tiesiai.",["fi","min"],"dir","امشي على طول."],
     ["___ shaari' yimiin. (antra)","taani","Antra gatvė į dešinę.",["awwil","talaata"],"dir","تاني شارع يمين."]]},

{id:"a15",t:"Viešbutyje",d:"Rezervacija, kambarys, kondicionierius",
 tip:`<p><b>Turiu</b> – <i>'andi</i> (pažodžiui „pas mane“): <i>'andi hagz</i> – turiu rezervaciją, <i>'andi mushkila</i> – turiu problemą. Neturiu – <i>ma'andiish</i>.</p>
 <p>Kas neveikia: <i>mish shaghghaal</i> (vyr. g.: it-takyiif, il-wayfay), <i>mish shaghghaala</i> (mot. g.: il-lamba – lemputė).</p>
 <p>Aukštai: <i>id-door il-awwil</i> (pirmas), <i>it-taani</i> (antras), <i>it-taalit</i> (trečias).</p>`,
 words:[["'andi hagz","turiu rezervaciją","عندي حجز"],["bi-ism…","vardu…","باسم…"],["ooda","kambarys","أوضة"],["muftaah","raktas","مفتاح"],["it-takyiif","kondicionierius","التكييف"],["mish shaghghaal","neveikia (vyr. g.)","مش شغال"],["il-wayfay","bevielis internetas","الواي فاي"],["il-baswerd","slaptažodis","الباسورد"],["il-fitaar","pusryčiai","الفطار"],["fuuta","rankšluostis","فوطة"],["mayya sukhna","karštas vanduo","مية سخنة"],["il-asanseer","liftas","الأسانسير"],["id-door","aukštas","الدور"],["il-hammaam","vonios kambarys, tualetas","الحمام"],["'andi mushkila","turiu problemą","عندي مشكلة"],["mumkin hadd yisallahu?","ar gali kas nors pataisyti?","ممكن حد يصلحه؟"]],
 dialog:[["Turistas","masaa' il-kheer. 'andi hagz bi-ism Jonas.","Labas vakaras. Turiu rezervaciją Jono vardu.","مساء الخير. عندي حجز باسم يوناس."],["Registratorė","ahlan wa sahlan! ooda raqam tultumiyya w khamsa.","Sveiki atvykę! Kambarys numeris 305.","أهلاً وسهلاً! أوضة رقم تلتمية وخمسة."],["Turistas","il-fitaar imta?","Kada pusryčiai?","الفطار إمتى؟"],["Registratorė","min sab'a l-'ashara is-subh.","Nuo septynių iki dešimt ryto.","من سبعة لعشرة الصبح."],["Turistas","w il-baswerd bitaa' il-wayfay?","O koks wifi slaptažodis?","والباسورد بتاع الواي فاي؟"],["Registratorė","maktuub 'ala il-kart.","Užrašytas ant kortelės.","مكتوب على الكارت."],["Turistas","w it-takyiif mish shaghghaal… mumkin hadd yisallahu?","O kondicionierius neveikia… Ar gali kas nors pataisyti?","والتكييف مش شغال… ممكن حد يصلحه؟"],["Registratorė","haadir, dilwa'ti!","Žinoma, tuoj pat!","حاضر، دلوقتي!"]],
 gr:[["___ hagz bi-ism Jonas.","'andi","Turiu rezervaciją Jono vardu.",["ana","mish"],"poss","عندي حجز باسم يوناس."],
     ["it-takyiif ___ shaghghaal.","mish","Kondicionierius neveikia.",["la'","mafiish"],"neg","التكييف مش شغال."],
     ["il-fitaar ___? – is-saa'a sab'a.","imta","Kada pusryčiai? – Septintą.",["feen","bikaam"],"q","الفطار إمتى؟ – الساعة سبعة."],
     ["___ fuuta? (ar yra)","fiih","Ar yra rankšluostis?",["mafiish","'andi"],"fiih","فيه فوطة؟"],
     ["___ mushkila fil-ooda.","'andi","Turiu problemą kambaryje.",["mafiish","ana"],"poss","عندي مشكلة في الأوضة."]]},

{id:"a16",t:"Pagalba ir sveikata",d:"Vaistinė, gydytojas, skauda",
 tip:`<p>Vaistinė Egipte – <b>agzakhaana</b> (arba <i>saydaliyya</i>). Vaistininkai dažnai kalba angliškai ir daug vaistų parduoda be recepto.</p>
 <p><b>Skauda</b>: <i>'andi sudaa'</i> – man skauda galvą (pažodžiui „turiu galvos skausmą“), <i>batni bitiwga'ni</i> – man skauda pilvą.</p>
 <p>Saugokis saulės: <i>darbit shams</i> (saulės smūgis) dažna turistų bėda. Gerk daug vandens.</p>
 <p>Sergančiam linkima <b>salamtak</b> (vyrui) / <b>salamtik</b> (moteriai) – pasveik.</p>
 <p><b>Svarbūs numeriai Egipte:</b> greitoji – 123, turistinė policija – 126.</p>`,
 words:[["il-ha'uuni!","padėkit!","الحقوني!"],["agzakhaana","vaistinė","أجزخانة"],["doktoor","gydytojas","دكتور"],["dawa","vaistai","دوا"],["'ayyaan","sergantis (vyras)","عيان"],["'ayyaana","serganti (moteris)","عيانة"],["'andi sudaa'","man skauda galvą","عندي صداع"],["batni bitiwga'ni","man skauda pilvą","بطني بتوجعني"],["'andi sukhuuniyya","turiu temperatūros","عندي سخونية"],["darbit shams","saulės smūgis","ضربة شمس"],["il-is'aaf","greitoji pagalba","الإسعاف"],["il-buliis","policija","البوليس"],["il-basboor","pasas","الباسبور"],["shantiti","mano krepšys","شنطتي"],["saa'idni, min fadlak","padėk man, prašau (vyrui)","ساعدني من فضلك"],["ba'd il-akl","po valgio","بعد الأكل"]],
 dialog:[["Vaistininkas","ahlan ya madaam. ayy khidma?","Sveiki, ponia. Kuo galiu padėti?","أهلاً يا مدام. أي خدمة؟"],["Turistė","ana 'ayyaana. batni bitiwga'ni.","Sergu. Man skauda pilvą.","أنا عيانة. بطني بتوجعني."],["Vaistininkas","min imta?","Nuo kada?","من إمتى؟"],["Turistė","min imbaarih. w 'andi sukhuuniyya shwayya.","Nuo vakar. Ir truputį temperatūros.","من امبارح. وعندي سخونية شوية."],["Vaistininkas","khudi id-dawa da, talat marraat fil-yoom, ba'd il-akl.","Gerkite šiuos vaistus tris kartus per dieną, po valgio.","خدي الدوا ده، تلات مرات في اليوم، بعد الأكل."],["Turistė","shukran. bikaam?","Ačiū. Kiek kainuoja?","شكراً. بكام؟"],["Vaistininkas","khamsa w sittiin gineeh. salamtik!","Šešiasdešimt penki svarai. Pasveikite!","خمسة وستين جنيه. سلامتك!"]],
 gr:[["ana ___. (serganti – moteris)","'ayyaana","Aš sergu.",["'ayyaan","'ayyaniin"],"adj","أنا عيانة."],
     ["___ sudaa'.","'andi","Man skauda galvą.",["ana","fiih"],"poss","عندي صداع."],
     ["il-agzakhaana ___?","feen","Kur vaistinė?",["imta","eeh"],"q","الأجزخانة فين؟"],
     ["talat marraat fil-yoom, ___ il-akl","ba'd","Tris kartus per dieną, po valgio",["'abl","ganb"],"time","تلات مرات في اليوم، بعد الأكل"],
     ["min ___? – min imbaarih.","imta","Nuo kada? – Nuo vakar.",["feen","kaam"],"q","من إمتى؟ – من امبارح."]]}
],

/* ===== Gramatika ir raidynas. opt – neprivaloma tema (į etapo tikslus neįeina); items – tema turi savas užduotis ===== */
grammar:[
{id:"abc1",t:"Raidynas 1: kaip skaityti",from:"a1",opt:1,
 ex:`<p>Arabiškai rašoma <b>iš dešinės į kairę</b>. Raidžių 28, jos jungiasi viena su kita, todėl žodžio pradžioje, viduryje ir gale atrodo šiek tiek skirtingai.</p>
 <p>Trumpieji balsiai (a, i, u) paprastai <b>nerašomi</b>. Ilgieji rašomi raidėmis: <b>ا</b> – aa, <b>و</b> – uu / oo / w, <b>ي</b> – ii / ee / y.</p>
 <table class="snd">
 <tr><td data-say="ا">ا</td><td>alif</td><td>a, aa</td></tr>
 <tr><td data-say="ب">ب</td><td>baa'</td><td>b</td></tr>
 <tr><td data-say="ت">ت</td><td>taa'</td><td>t</td></tr>
 <tr><td data-say="ن">ن</td><td>nuun</td><td>n</td></tr>
 <tr><td data-say="ي">ي</td><td>yaa'</td><td>y, ii, ee</td></tr>
 <tr><td data-say="و">و</td><td>waaw</td><td>w, uu, oo</td></tr>
 </table>
 <p>Raidės <b>ب ت ن ي</b> turi tą pačią formą ir skiriasi tik taškais: ب – vienas apačioje, ت – du viršuje, ن – vienas viršuje, ي – du apačioje.</p>
 <p>Pavyzdžiai: <span data-say="باب">باب</span> baab (durys), <span data-say="بيت">بيت</span> beet (namas), <span data-say="بنت">بنت</span> bint (mergaitė), <span data-say="نور">نور</span> nuur (šviesa).</p>`,
 items:[["___ = b","ب","Kuri raidė yra b?",["ت","ن"],"abc1","ب"],["___ = t","ت","Kuri raidė yra t?",["ب","ي"],"abc1","ت"],["___ = n","ن","Kuri raidė yra n?",["ب","ت"],"abc1","ن"],["ي = ___","y / ii","Kaip skaitoma ي?",["b","n"],"abc1","ي"],["و = ___","w / uu","Kaip skaitoma و?",["a / aa","t"],"abc1","و"],["باب = ___","baab","durys",["beet","bint"],"abc1","باب"],["بيت = ___","beet","namas",["baab","nuur"],"abc1","بيت"],["بنت = ___","bint","mergaitė",["beet","tuut"],"abc1","بنت"],["نور = ___","nuur","šviesa",["tuut","baab"],"abc1","نور"]]},
{id:"abc2",t:"Raidynas 2: ج ح خ د ر ز",from:"a1",opt:1,
 ex:`<table class="snd">
 <tr><td data-say="ج">ج</td><td>giim</td><td>Egipte <b>g</b> (kitur dž)</td></tr>
 <tr><td data-say="ح">ح</td><td>haa'</td><td>gilus, šnypščiantis h</td></tr>
 <tr><td data-say="خ">خ</td><td>khaa'</td><td>kh, kaip lietuvių ch</td></tr>
 <tr><td data-say="د">د</td><td>daal</td><td>d</td></tr>
 <tr><td data-say="ر">ر</td><td>raa'</td><td>r</td></tr>
 <tr><td data-say="ز">ز</td><td>zeen</td><td>z</td></tr>
 </table>
 <p>ج ح خ – ta pati forma, skiriasi taškas: ج – apačioje, ح – be taško, خ – viršuje. Taip pat ر (r) ir ز (z).</p>
 <p>Raidės <b>ا د ر ز و</b> nesijungia su kita raide kairėje, todėl žodyje atsiranda tarpelis: <span data-say="دار">دار</span>.</p>
 <p>Pavyzdžiai: <span data-say="رز">رز</span> ruzz (ryžiai), <span data-say="حار">حار</span> haarr (aštrus), <span data-say="جبنة">جبنة</span> gibna (sūris), <span data-say="خيار">خيار</span> khiyaar (agurkas).</p>`,
 items:[["___ = g","ج","Kuri raidė Egipte yra g?",["ح","خ"],"abc2","ج"],["___ = kh","خ","Kuri raidė yra kh?",["ج","ح"],"abc2","خ"],["___ = r","ر","Kuri raidė yra r?",["ز","د"],"abc2","ر"],["د = ___","d","Kaip skaitoma د?",["r","z"],"abc2","د"],["رز = ___","ruzz","ryžiai",["haarr","daar"],"abc2","رز"],["حار = ___","haarr","aštrus",["ruzz","khiyaar"],"abc2","حار"],["خيار = ___","khiyaar","agurkas",["haarr","gibna"],"abc2","خيار"]]},
{id:"abc3",t:"Raidynas 3: س ش ص ط ع غ",from:"a1",opt:1,
 ex:`<table class="snd">
 <tr><td data-say="س">س</td><td>siin</td><td>s</td></tr>
 <tr><td data-say="ش">ش</td><td>shiin</td><td>sh (š)</td></tr>
 <tr><td data-say="ص">ص</td><td>saad</td><td>kietas, „storas“ s</td></tr>
 <tr><td data-say="ط">ط</td><td>taa'</td><td>kietas t</td></tr>
 <tr><td data-say="ع">ع</td><td>'een</td><td>gilus gerklinis garsas (transliteracijoje ')</td></tr>
 <tr><td data-say="غ">غ</td><td>gheen</td><td>gh, kaip prancūzų r</td></tr>
 </table>
 <p>س ir ش skiriasi tik trimis taškais viršuje. ع ir غ – tik vienu tašku.</p>
 <p>Pavyzdžiai: <span data-say="شاي">شاي</span> shaay (arbata), <span data-say="سكر">سكر</span> sukkar (cukrus), <span data-say="شمس">شمس</span> shams (saulė), <span data-say="عصير">عصير</span> 'asiir (sultys), <span data-say="غالي">غالي</span> ghaali (brangus).</p>`,
 items:[["___ = sh","ش","Kuri raidė yra sh?",["س","ص"],"abc3","ش"],["___ = s","س","Kuri raidė yra paprastas s?",["ش","ط"],"abc3","س"],["غ = ___","gh","Kaip skaitoma غ?",["'","sh"],"abc3","غ"],["شاي = ___","shaay","arbata",["shams","sukkar"],"abc3","شاي"],["سكر = ___","sukkar","cukrus",["shaay","'asiir"],"abc3","سكر"],["شمس = ___","shams","saulė",["shaay","ghaali"],"abc3","شمس"],["عصير = ___","'asiir","sultys",["sukkar","shams"],"abc3","عصير"]]},
{id:"abc4",t:"Raidynas 4: ف ق ك ل م ه ة ال",from:"a1",opt:1,
 ex:`<table class="snd">
 <tr><td data-say="ف">ف</td><td>faa'</td><td>f</td></tr>
 <tr><td data-say="ق">ق</td><td>'aaf</td><td>Kaire tariamas kaip <b>'</b> (užsikirtimas), kitur q</td></tr>
 <tr><td data-say="ك">ك</td><td>kaaf</td><td>k</td></tr>
 <tr><td data-say="ل">ل</td><td>laam</td><td>l</td></tr>
 <tr><td data-say="م">م</td><td>miim</td><td>m</td></tr>
 <tr><td data-say="ه">ه</td><td>haa'</td><td>h</td></tr>
 <tr><td>ة</td><td>taa' marbuuta</td><td>žodžio gale <b>-a</b> (dažnai moteriška giminė)</td></tr>
 <tr><td data-say="ال">ال</td><td>alif laam</td><td>artikelis il- (el-)</td></tr>
 </table>
 <p>Pavyzdžiai: <span data-say="قهوة">قهوة</span> 'ahwa (kava – ق tariama kaip '), <span data-say="كبير">كبير</span> kibiir (didelis), <span data-say="فول">فول</span> fuul, <span data-say="مفتاح">مفتاح</span> muftaah (raktas), <span data-say="البحر">البحر</span> il-bahr (jūra).</p>
 <p>Dabar jau gali perskaityti daugumą užrašų: <span data-say="مطعم">مطعم</span> mat'am (restoranas), <span data-say="صيدلية">صيدلية</span> saydaliyya (vaistinė).</p>`,
 items:[["___ = m","م","Kuri raidė yra m?",["ل","ك"],"abc4","م"],["___ = l","ل","Kuri raidė yra l?",["م","ف"],"abc4","ل"],["___ = f","ف","Kuri raidė yra f?",["ق","ك"],"abc4","ف"],["قهوة = ___","'ahwa","kava",["kibiir","fuul"],"abc4","قهوة"],["كبير = ___","kibiir","didelis",["'ahwa","muftaah"],"abc4","كبير"],["فول = ___","fuul","pupelių troškinys",["kibiir","il-bahr"],"abc4","فول"],["البحر = ___","il-bahr","jūra",["'ahwa","fuul"],"abc4","البحر"],["مطعم = ___","mat'am","restoranas",["muftaah","saydaliyya"],"abc4","مطعم"]]},
{id:"ats",t:"Pasisveikinimai ir atsakymai",from:"a1",
 ex:`<p>Egiptiečiai į pasisveikinimą atsako „veidrodžiu“ – kartoja pradžią, bet pakeičia antrą žodį į dar gražesnį:</p>
 <table class="snd"><tr><td data-say="صباح الخير">sabaah il-kheer</td><td>→</td><td data-say="صباح النور">sabaah in-nuur</td></tr>
 <tr><td data-say="مساء الخير">masaa' il-kheer</td><td>→</td><td data-say="مساء النور">masaa' in-nuur</td></tr>
 <tr><td data-say="السلام عليكم">is-salaamu 'aleekum</td><td>→</td><td data-say="وعليكم السلام">wa 'aleekum is-salaam</td></tr>
 <tr><td data-say="أهلاً">ahlan</td><td>→</td><td>ahlan biik (vyrui) / ahlan biiki (moteriai)</td></tr>
 <tr><td data-say="شكراً">shukran</td><td>→</td><td data-say="عفواً">'afwan</td></tr></table>
 <p><i>Kheer</i> – gėris, <i>nuur</i> – šviesa. <i>Is-salaamu 'aleekum</i> tinka visur ir visiems, ypač įeinant į parduotuvę ar taksi.</p>`},
{id:"gim",t:"Vyras ar moteris: inta, inti",from:"a1",
 ex:`<p>Arabų kalboje žodis keičiasi pagal tai, <b>su kuo kalbi</b> ir <b>kas kalba</b>. Lietuviui tai pažįstama („esu pavargęs / pavargusi“).</p>
 <table class="snd"><tr><td></td><td>vyrui</td><td>moteriai</td></tr>
 <tr><td>tu</td><td>inta</td><td>inti</td></tr>
 <tr><td>kaip sekasi?</td><td>izzayyak?</td><td>izzayyik?</td></tr>
 <tr><td>prašau</td><td>min fadlak</td><td>min fadlik</td></tr>
 <tr><td>tavo vardas</td><td>ismak</td><td>ismik</td></tr></table>
 <table class="snd"><tr><td></td><td>sako vyras</td><td>sako moteris</td></tr>
 <tr><td>gerai</td><td>kwayyis</td><td>kwayyisa</td></tr>
 <tr><td>noriu</td><td>'aayiz</td><td>'ayza</td></tr>
 <tr><td>nesuprantu</td><td>mish faahim</td><td>mish fahma</td></tr>
 <tr><td>atsiprašau</td><td>aasif</td><td>asfa</td></tr></table>
 <p>Taisyklė paprasta: kreipiantis į moterį dažnai <b>-ak → -ik</b>, o moteris apie save prideda <b>-a</b>.</p>
 <p>Šis, ši: <i>da</i> (vyr. g.), <i>di</i> (mot. g.): <i>da bikaam?</i>, <i>di bikaam?</i></p>`},
{id:"neg",t:"Taip, ne ir neiginys",from:"a2",
 ex:`<p><b>Aywa</b> – taip, <b>la'</b> – ne. Dažnai girdėsi ir <i>la' shukran</i> – ne, ačiū.</p>
 <p><b>Mish</b> eina prieš žodį ir jį paneigia: <i>mish faahim</i> (nesuprantu), <i>mish haarr</i> (neaštrus), <i>mish shaghghaal</i> (neveikia), <i>mish 'aayiz</i> (nenoriu).</p>
 <p>Veiksmažodžiai dažnai neigiami <b>ma-…-sh</b>, kaip prancūzų <i>ne… pas</i>: <i>bahibb</i> (mėgstu) → <i>mabahibbish</i> (nemėgstu), <i>'andi</i> (turiu) → <i>ma'andiish</i> (neturiu), <i>fiih</i> (yra) → <i>mafiish</i> (nėra).</p>
 <p>Turistui užtenka <i>mish</i> ir kelių paruoštų žodžių su <i>ma-…-sh</i>.</p>`},
{id:"poss",t:"Mano, tavo ir „turiu“",from:"a3",
 ex:`<p>„Mano, tavo“ – tai galūnė, pridedama prie žodžio:</p>
 <table class="snd"><tr><td><b>-i</b></td><td>mano</td><td>ismi (mano vardas), shantiti (mano krepšys)</td></tr>
 <tr><td><b>-ak</b></td><td>tavo (vyrui)</td><td>ismak</td></tr>
 <tr><td><b>-ik</b></td><td>tavo (moteriai)</td><td>ismik</td></tr>
 <tr><td><b>-u</b></td><td>jo</td><td>ismu</td></tr>
 <tr><td><b>-ha</b></td><td>jos</td><td>ismaha</td></tr></table>
 <p>Žodžiai su <b>-a</b> gale (<i>shanta</i> – krepšys, <i>ooda</i> – kambarys) gauna <b>t</b>: <i>shantiti</i>, <i>ooditi</i>.</p>
 <p><b>Turiu</b> – <i>'andi</i> (pažodžiui „pas mane“): <i>'andi hagz</i> (turiu rezervaciją), <i>'andi sudaa'</i> (man skauda galvą). <i>'andak?</i> – ar turi? (vyrui).</p>`},
{id:"q",t:"Klausiamieji žodžiai",from:"a3",
 ex:`<p>Egipte klausiamasis žodis dažniausiai eina <b>sakinio gale</b>:</p>
 <table class="snd"><tr><td><b>eeh?</b></td><td>kas? ką?</td><td>ismak eeh? 'aayiz eeh?</td></tr>
 <tr><td><b>feen?</b></td><td>kur?</td><td>il-hammaam feen?</td></tr>
 <tr><td><b>mineen?</b></td><td>iš kur?</td><td>inta mineen?</td></tr>
 <tr><td><b>imta?</b></td><td>kada?</td><td>ir-rihla imta?</td></tr>
 <tr><td><b>kaam?</b></td><td>kiek?</td><td>is-saa'a kaam?</td></tr>
 <tr><td><b>bikaam?</b></td><td>kiek kainuoja?</td><td>da bikaam?</td></tr>
 <tr><td><b>izzaay?</b></td><td>kaip?</td><td>izzayyak? (kaip tu?)</td></tr>
 <tr><td><b>walla</b></td><td>ar (renkantis)</td><td>shaay walla 'ahwa?</td></tr></table>
 <p>Klausimas „taip / ne“ – tas pats sakinys su klausiama intonacija: <i>fiih mayya?</i> – ar yra vandens?</p>`},
{id:"num",t:"Skaičiai ir arabiški skaitmenys",from:"a4",
 ex:`<table class="snd"><tr><td>٠ sifr</td><td>١ waahid</td><td>٢ itneen</td><td>٣ talaata</td></tr>
 <tr><td>٤ arba'a</td><td>٥ khamsa</td><td>٦ sitta</td><td>٧ sab'a</td></tr>
 <tr><td>٨ tamanya</td><td>٩ tis'a</td><td>١٠ 'ashara</td><td>١٠٠ miyya</td></tr></table>
 <p><b>11–19:</b> -aashar (hidaashar, itnaashar, talattaashar…). <b>Dešimtys:</b> -iin ('ishriin, talatiin, arbi'iin…).</p>
 <p><b>Vienetai pirma:</b> <i>khamsa w talatiin</i> = 35, <i>miyya w 'ishriin</i> = 120.</p>
 <p>Užsakant <b>skaičius eina pirma</b>: <i>waahid shaay</i>, <i>itneen 'ahwa</i>, <i>talaata koshari</i>.</p>
 <p>Du daiktai – galūnė <b>-een</b>: <i>tazkarteen</i> (du bilietai). Nuo 11 žodis vienaskaitos: <i>khamsiin gineeh</i>.</p>`},
{id:"adj",t:"Būdvardžiai: giminė ir „labai“",from:"a6",
 ex:`<p>Būdvardis eina <b>po</b> daiktavardžio ir derinasi su gimine. Moteriškoji giminė – galūnė <b>-a</b>:</p>
 <table class="snd"><tr><td>kibiir → kibiira</td><td>didelis → didelė</td></tr><tr><td>hilw → hilwa</td><td>gražus → graži</td></tr><tr><td>mashwi → mashwiyya</td><td>keptas ant grotelių</td></tr><tr><td>ga'aan → ga'aana</td><td>alkanas → alkana</td></tr></table>
 <p>Moteriškos giminės žodžiai dažnai baigiasi <b>-a</b>: <i>hadiyya, mayya, shurba, ooda</i>. Daiktų daugiskaita (<i>firaakh</i>) irgi derinama kaip moteriškoji.</p>
 <p><b>Labai</b> – <i>awi</i>, eina po būdvardžio: <i>ghaali awi</i> (labai brangu), <i>laziiz awi</i> (labai skanu).</p>
 <p><b>Taani / taanya</b> – kitas, kita: <i>haaga taanya?</i> – dar kas nors?</p>`},
{id:"ayiz",t:"Noriu, galima, mėgstu",from:"a6",
 ex:`<p>Trys žodžiai, su kuriais pasakysi beveik viską:</p>
 <table class="snd"><tr><td><b>'aayiz / 'ayza</b></td><td>noriu (vyras / moteris)</td><td>'aayiz shaay. 'ayza 'ahwa.</td></tr>
 <tr><td><b>mumkin…?</b></td><td>ar galima…?</td><td>mumkin il-hisaab? mumkin adfa' bil-kart?</td></tr>
 <tr><td><b>bahibb</b></td><td>mėgstu</td><td>ana bahibb il-akl il-masri.</td></tr></table>
 <p><i>Mumkin</i> skamba mandagiau nei <i>'aayiz</i>. Paprasčiausia: <i>mumkin</i> + daiktas: <i>mumkin mayya?</i> – ar galima vandens?</p>
 <p>Neigiamai: <i>mish 'aayiz</i> (nenoriu), <i>mabahibbish</i> (nemėgstu). Paskutinė kaina turguje – <i>aakhir kalaam?</i> (pažodžiui „paskutinis žodis?“).</p>`},
{id:"fiih",t:"Yra ir nėra: fiih, mafiish",from:"a7",
 ex:`<p><b>Fiih</b> – yra. Su klausiama intonacija – ar yra? <b>Mafiish</b> – nėra.</p>
 <table class="snd"><tr><td>fiih mayya?</td><td>ar yra vandens?</td></tr><tr><td>aywa, fiih.</td><td>taip, yra.</td></tr><tr><td>la', mafiish.</td><td>ne, nėra.</td></tr><tr><td>mafiish mushkila</td><td>jokių problemų (nėra problemos)</td></tr></table>
 <p>Nereikia jokių linksnių: <i>fiih</i> + daiktas. Taip paklausi apie viską: <i>fiih wayfay? fiih fuuta? fiih taksi hina?</i></p>`},
{id:"time",t:"Laikas: valandos ir dienos",from:"a8",
 ex:`<p><b>Is-saa'a kaam?</b> – kelinta valanda? <i>Is-saa'a</i> + skaičius: <i>is-saa'a khamsa</i> (penkta).</p>
 <table class="snd"><tr><td>wi rub'</td><td>ir ketvirtis</td><td>is-saa'a talaata wi rub' (3:15)</td></tr><tr><td>wi nuss</td><td>ir pusė</td><td>is-saa'a talaata wi nuss (3:30)</td></tr><tr><td>illa rub'</td><td>be ketvirčio</td><td>is-saa'a arba'a illa rub' (3:45)</td></tr></table>
 <p><i>imbaarih</i> (vakar) – <i>innaharda</i> (šiandien) – <i>bukra</i> (rytoj). <i>Is-subh</i> (ryte), <i>bil-leel</i> (vakare).</p>
 <p>Po, prieš: <i>ba'd il-akl</i> (po valgio), <i>'abl il-akl</i> (prieš valgį). Nuo… iki: <i>min sab'a l-'ashara</i>.</p>`},
{id:"bi",t:"Su ir be: bi-, min gheer",from:"a9",
 ex:`<p><b>Bi-</b> (su) prisijungia prie žodžio: <i>shaay bi-na'naa'</i> (su mėtomis), <i>'ahwa bi-laban</i> (su pienu), <i>bil-kart</i> (kortele).</p>
 <p><b>Min gheer</b> – be: <i>min gheer sukkar</i>, <i>min gheer basal</i>, <i>min gheer talg</i> (be ledo).</p>
 <p><b>Li-</b> – kam, iki: <i>tarabeeza li-itneen</i> (staliukas dviem), <i>bikaam lil-mataar?</i> (kiek iki oro uosto?).</p>
 <p>Kaina: <i>bi-</i> + skaičius: <i>da b-'ishriin</i> – tai už dvidešimt.</p>`},
{id:"al",t:"Artikelis il- ir saulės raidės",from:"a10",
 ex:`<p><b>Il-</b> (dar rašoma <i>el-</i>, arabiškai <b>ال</b>) – kaip anglų <i>the</i>: <i>fundu'</i> (viešbutis) → <i>il-fundu'</i> (tas viešbutis).</p>
 <p>Prieš „saulės raides“ <b>l</b> susilieja su kita raide, ir ji tariama dvigubai:</p>
 <table class="snd"><tr><td>sh</td><td>ish-shaay, ish-shams</td></tr><tr><td>s</td><td>is-sukkar, is-saa'a, is-suu'</td></tr><tr><td>t</td><td>it-takyiif</td></tr><tr><td>d</td><td>id-dawa, id-door</td></tr><tr><td>r</td><td>ir-rihla</td></tr><tr><td>n</td><td>in-nuur</td></tr></table>
 <p>Kitos („mėnulio“) raidės nesikeičia: <i>il-bahr, il-menyu, il-mataar, il-hisaab, il-'addaad</i>.</p>
 <p>Rašant arabiškai <b>ال</b> visada vienodas: الشاي (ish-shaay), البحر (il-bahr).</p>`},
{id:"dir",t:"Kur? Kryptys ir vieta",from:"a13",
 ex:`<table class="snd"><tr><td><b>hina / hinaak</b></td><td>čia / ten</td></tr><tr><td><b>'ala tuul</b></td><td>tiesiai</td></tr><tr><td><b>yimiin / shimaal</b></td><td>dešinėn / kairėn</td></tr><tr><td><b>'urayyib / ba'iid</b></td><td>arti / toli</td></tr><tr><td><b>ganb</b></td><td>šalia</td></tr><tr><td><b>'uddaam / wara</b></td><td>priešais / už</td></tr><tr><td><b>ba'd</b></td><td>po, už (ba'd il-kubri – už tilto)</td></tr></table>
 <p>Paliepimai vyrui ir moteriai dažnai skiriasi: <i>khud / khudi</i> (imk, suk), <i>wa''af / wa''afi</i> (sustok). <i>Imshi</i> (eik) abiem vienodas.</p>
 <p>Kelias pėsčiomis – <i>mashi</i>: <i>khamas da'aayi' mashi</i> – penkios minutės pėsčiomis.</p>`}
],

/* ===== Etapai: 4 po 4 pamokas. Tikslai – ką galiu padaryti kelionėje ===== */
stages:[
{t:"Pirmi žodžiai",focus:"Pasisveikiname, padėkojame, prisistatome ir skaičiuojame iki 10.",lessons:["a1","a2","a3","a4"],
 say:["Pasisveikinu rytą ir vakare ir teisingai atsakau į pasisveikinimą","Prisistatau: vardas, iš kur esu, kad čia atostogauju","Suskaičiuoju nuo 0 iki 10 ir atpažįstu arabiškus skaitmenis ٠–٩"],
 speak:["Pasisveikink garsiai: sabaah il-kheer, masaa' il-kheer, is-salaamu 'aleekum.","Prisistatyk: ismi…, ana min Lituanya, ana hina fi agaaza.","Pasakyk: nesuprantu, lėčiau prašau, ar kalbate angliškai?","Suskaičiuok garsiai nuo 10 iki 0 ir perskaityk skaitmenis ant savo telefono klaviatūros."],
 read:{id:"r1",t:"Rūta prisistato",
  text:[["ahlan! ismi Ruuta.","Labas! Mano vardas Rūta.","أهلاً! اسمي روتا."],["ana min Lituanya, min Vilnyus.","Esu iš Lietuvos, iš Vilniaus.","أنا من ليتوانيا، من فيلنيوس."],["ana hina fi agaaza. awwil marra fi masr!","Čia atostogauju. Pirmą kartą Egipte!","أنا هنا في أجازة. أول مرة في مصر!"],["ihna talaata: ana, Jonas w Tomas.","Mūsų trys: aš, Jonas ir Tomas.","إحنا تلاتة: أنا ويوناس وتوماس."],["masr gamiila awi!","Egiptas labai gražus!","مصر جميلة أوي!"],["il-'arabi sa'b, bass ana bat'allim.","Arabų kalba sunki, bet aš mokausi.","العربي صعب، بس أنا بتعلم."],["kull yoom ba'uul: shukran, min fadlak w ma'a s-salaama.","Kasdien sakau: ačiū, prašau ir viso gero.","كل يوم بقول: شكراً، من فضلك ومع السلامة."]],
  gl:[["il-'arabi","arabų kalba","العربي"],["sa'b","sunkus","صعب"],["bat'allim","mokausi","بتعلم"],["kull yoom","kasdien","كل يوم"],["ba'uul","sakau","بقول"]],
  q:[["Iš kur Rūta?","Iš Vilniaus",["Iš Asuano","Iš Kauno"],1],["Ką Rūta veikia Egipte?","Atostogauja",["Dirba","Mokosi universitete"],2],["Kiek jų keliauja?","Trys",["Du","Keturi"],3],["Ką Rūta sako apie arabų kalbą?","Kad ji sunki, bet ji mokosi",["Kad ją jau gerai moka","Kad jos nesimokys"],5],["Kokius žodžius Rūta sako kasdien?","Ačiū, prašau ir viso gero",["Labas rytas ir labanakt","Nesuprantu ir lėčiau"],6]]},
 listen:{id:"k1",t:"Pažintis vakare",
  lines:[["Ahmedas","masaa' il-kheer!","Labas vakaras!","مساء الخير!"],["Turistė","masaa' in-nuur!","Labas vakaras!","مساء النور!"],["Ahmedas","inti mineen? min Almanya?","Iš kur tu? Iš Vokietijos?","إنتي منين؟ من ألمانيا؟"],["Turistė","la', ana min Lituanya.","Ne, aš iš Lietuvos.","لأ، أنا من ليتوانيا."],["Ahmedas","ahlan wa sahlan! ana ismi Ahmad. ismik eeh?","Sveiki atvykę! Mano vardas Ahmedas. Kuo tu vardu?","أهلاً وسهلاً! أنا اسمي أحمد. اسمك إيه؟"],["Turistė","ismi Ruuta. tsharrafna.","Mano vardas Rūta. Malonu susipažinti.","اسمي روتا. تشرفنا."],["Ahmedas","awwil marra fi masr?","Pirmą kartą Egipte?","أول مرة في مصر؟"],["Turistė","la', taani marra.","Ne, antrą kartą.","لأ، تاني مرة."],["Ahmedas","tamaam! w hina kaam yoom?","Puiku! O kiek dienų būsi čia?","تمام! وهنا كام يوم؟"],["Turistė","'ashara ayyaam.","Dešimt dienų.","عشرة أيام."],["Ahmedas","yalla, agaaza sa'iida!","Na, smagių atostogų!","يلا، أجازة سعيدة!"]],
  gl:[["Almanya","Vokietija","ألمانيا"],["taani marra","antras kartas","تاني مرة"],["yoom","diena","يوم"],["ayyaam","dienos","أيام"],["sa'iida","laiminga, smagi","سعيدة"]],
  q:[["Kuriuo paros metu jie kalbasi?","Vakare",["Ryte","Naktį"],0],["Iš kur, Ahmedo manymu, yra turistė?","Iš Vokietijos",["Iš Lietuvos","Iš Egipto"],2],["Kelintą kartą Rūta Egipte?","Antrą",["Pirmą","Trečią"],7],["Kiek dienų ji bus Egipte?","Dešimt",["Dvi","Šešias"],9],["Ko Ahmedas palinki pabaigoje?","Smagių atostogų",["Labos nakties","Skanaus"],10]]}},
{t:"Pinigai ir turgus",focus:"Kainos, derybos, kioskas ir laikas.",lessons:["a5","a6","a7","a8"],
 say:["Paklausiu kainos ir suprantu atsakymą iki 1000 svarų","Turguje derėdamasis pasakau, kad per brangu, ir pasiūlau savo kainą","Paklausiu, ar yra prekė, ir paklausiu, kelinta valanda"],
 speak:["Perskaityk garsiai 5 kainas iš savo čekių arabiškai (pvz. khamsa w 'ishriin gineeh).","Suvaidink derybas: paklausk kainos, pasakyk ghaali awi ir pasiūlyk pusę.","Paklausk kioske: fiih mayya sa''a? fiih kriim shams?","Pasakyk, kelinta dabar valanda, ir kada rytoj keliesi."],
 read:{id:"r2",t:"Skelbimas viešbutyje",
  text:[["rihla lil-ahraam!","Ekskursija prie piramidžių!","رحلة للأهرام!"],["bukra is-subh, is-saa'a sab'a wi nuss.","Rytoj ryte, pusę aštuonių.","بكرة الصبح، الساعة سبعة ونص."],["il-otobiis raqam itneen.","Autobusas numeris du.","الأتوبيس رقم اتنين."],["is-si'r: miteen w khamsiin gineeh.","Kaina: du šimtai penkiasdešimt svarų.","السعر: ميتين وخمسين جنيه."],["lil-atfaal: miyya w 'ishriin bass.","Vaikams – tik šimtas dvidešimt.","للأطفال: مية وعشرين بس."],["nirga' is-saa'a arba'a ba'd id-duhr.","Grįžtam ketvirtą po pietų.","نرجع الساعة أربعة بعد الضهر."],["haatu mayya w kriim shams!","Atsineškite vandens ir kremo nuo saulės!","هاتوا مية وكريم شمس!"]],
  gl:[["il-ahraam","piramidės","الأهرام"],["is-si'r","kaina","السعر"],["lil-atfaal","vaikams","للأطفال"],["nirga'","grįžtame","نرجع"],["ba'd id-duhr","po pietų","بعد الضهر"],["haatu","atsineškite","هاتوا"]],
  q:[["Kur vyks ekskursija?","Prie piramidžių",["Į turgų","Į muziejų"],0],["Kada išvyksta autobusas?","Rytoj 7:30 ryto",["Šiandien 7:30 vakaro","Rytoj 4:00 po pietų"],1],["Kiek ekskursija kainuoja suaugusiajam?","250 svarų",["120 svarų","200 svarų"],3],["Kada grįš?","Ketvirtą po pietų",["Pusę aštuonių","Aštuntą vakaro"],5],["Ką reikia pasiimti?","Vandens ir kremo nuo saulės",["Pasą ir pinigų","Ledų"],6]]},
 listen:{id:"k2",t:"Skara turguje",
  lines:[["Turistė","law samaht, ish-shaal da bikaam?","Atsiprašau, kiek kainuoja ši skara?","لو سمحت، الشال ده بكام؟"],["Pardavėjas","da b-tamaniin gineeh.","Aštuoniasdešimt svarų.","ده بتمانين جنيه."],["Turistė","tamaniin? ghaali awi!","Aštuoniasdešimt? Labai brangu!","تمانين؟ غالي أوي!"],["Pardavėjas","tayyib, sab'iin.","Gerai, septyniasdešimt.","طيب، سبعين."],["Turistė","hadiilak khamsiin.","Duosiu penkiasdešimt.","هديلك خمسين."],["Pardavėjas","la'… sittiin, aakhir kalaam.","Ne… šešiasdešimt, paskutinė kaina.","لأ… ستين، آخر كلام."],["Turistė","maashi. w fiih shaal azra'?","Gerai. O ar yra mėlyna skara?","ماشي. وفيه شال أزرق؟"],["Pardavėjas","la', mafiish dilwa'ti. ta'aali bukra is-saa'a 'ashara.","Ne, dabar nėra. Ateik rytoj dešimtą.","لأ، مفيش دلوقتي. تعالي بكرة الساعة عشرة."],["Turistė","in shaa' allaah. shukran!","Jei Dievas leis. Ačiū!","إن شاء الله. شكراً!"]],
  gl:[["ish-shaal","skara","الشال"],["sab'iin","septyniasdešimt","سبعين"],["azra'","mėlynas","أزرق"],["ta'aali","ateik (moteriai)","تعالي"]],
  q:[["Kiek iš pradžių prašo pardavėjas?","80 svarų",["70 svarų","50 svarų"],1],["Kiek pasiūlo turistė?","50 svarų",["60 svarų","80 svarų"],4],["Už kiek jie galiausiai sutaria?","60 svarų",["50 svarų","70 svarų"],5],["Kokios skaros dar ieško turistė?","Mėlynos",["Raudonos","Didelės"],6],["Kada pardavėjas siūlo ateiti?","Rytoj dešimtą",["Šiandien vakare","Rytoj aštuntą ryto"],7]]}},
{t:"Maistas ir gėrimai",focus:"Kavinė, restoranas, gatvės maistas ir skoniai.",lessons:["a9","a10","a11","a12"],
 say:["Užsisakau gėrimą: kiek, su kuo ir kiek cukraus","Restorane paprašau staliuko, rekomendacijos ir sąskaitos","Pasakau, ko nenoriu (neaštraus, be svogūnų) ir ką mėgstu"],
 speak:["Užsisakyk garsiai: waahid shaay bi-na'naa' w itneen 'ahwa mazbuut.","Paprašyk staliuko dviem ir sąskaitos.","Įvardink arabiškai 6 patiekalus, kuriuos norėtum paragauti.","Pasakyk, ką mėgsti ir ko nemėgsti: ana bahibb…, mabahibbish…"],
 read:{id:"r3",t:"Meniu",
  text:[["mat'am Abu Ali","Restoranas „Abu Ali“","مطعم أبو علي"],["koshari: talatiin gineeh","Koshari: trisdešimt svarų","كشري: تلاتين جنيه"],["ta'miyya w fuul: 'ishriin gineeh","Falafeliai ir fuul: dvidešimt svarų","طعمية وفول: عشرين جنيه"],["firaakh mashwiyya bi-ruzz: miyya w khamsiin gineeh","Ant grotelių kepta vištiena su ryžiais: šimtas penkiasdešimt svarų","فراخ مشوية برز: مية وخمسين جنيه"],["samak mashwi: miteen gineeh","Ant grotelių kepta žuvis: du šimtai svarų","سمك مشوي: ميتين جنيه"],["shurbit 'ads: khamsa w 'ishriin gineeh","Lęšių sriuba: dvidešimt penki svarai","شوربة عدس: خمسة وعشرين جنيه"],["mashruubaat: shaay, 'ahwa, 'asiir manga","Gėrimai: arbata, kava, mangų sultys","مشروبات: شاي، قهوة، عصير مانجة"],["kull il-akl mish haarr. il-filfil 'ala it-tarabeeza.","Visas maistas neaštrus. Aitriosios paprikos – ant staliuko.","كل الأكل مش حار. الفلفل على الترابيزة."]],
  gl:[["mat'am","restoranas","مطعم"],["mashwiyya","kepta ant grotelių (mot. g.)","مشوية"],["'ads","lęšiai","عدس"],["mashruubaat","gėrimai","مشروبات"],["kull","visas, kiekvienas","كل"],["il-filfil","aitrioji paprika","الفلفل"]],
  q:[["Kuris patiekalas pigiausias?","Falafeliai ir fuul",["Koshari","Lęšių sriuba"],2],["Su kuo patiekiama vištiena?","Su ryžiais",["Su bulvėmis","Su duona"],3],["Kiek kainuoja žuvis?","200 svarų",["150 svarų","30 svarų"],4],["Kokia sriuba yra meniu?","Lęšių",["Vištienos","Žuvies"],5],["Ką daryti, jei nori aštriau?","Pasiimti aitriųjų paprikų nuo staliuko",["Paprašyti kito patiekalo","Nieko, čia viskas aštru"],7]]},
 listen:{id:"k3",t:"Užsakymas kavinėje",
  lines:[["Padavėjas","masaa' il-kheer! tishrabu eeh?","Labas vakaras! Ką gersite?","مساء الخير! تشربوا إيه؟"],["Turistas","itneen 'ahwa, min fadlak: waahid mazbuut w waahid saada.","Dvi kavas, prašau: vieną vidutiniškai saldžią ir vieną be cukraus.","اتنين قهوة من فضلك: واحد مظبوط وواحد سادة."],["Padavėjas","haadir. w taklu eeh?","Gerai. O ką valgysite?","حاضر. وتاكلوا إيه؟"],["Turistė","fiih ta'miyya?","Ar yra falafelių?","فيه طعمية؟"],["Padavėjas","la', khalaas, mafiish dilwa'ti. fiih fuul w 'eesh.","Ne, jau baigėsi. Yra fuul ir duonos.","لأ، خلاص، مفيش دلوقتي. فيه فول وعيش."],["Turistė","tayyib, fuul, bass mish haarr, min fadlak.","Gerai, fuul, tik neaštrų, prašau.","طيب، فول، بس مش حار من فضلك."],["Turistas","w ana 'aayiz 'asiir lamuun kamaan.","O aš dar noriu citrinų gėrimo.","وأنا عايز عصير لمون كمان."],["Padavėjas","bi-sukkar?","Su cukrumi?","بسكر؟"],["Turistas","aywa, bass sukkar shwayya.","Taip, bet tik truputį cukraus.","أيوه، بس سكر شوية."]],
  gl:[["tishrabu","gersite (jūs)","تشربوا"],["taklu","valgysite (jūs)","تاكلوا"],["khalaas","(čia) baigėsi","خلاص"]],
  q:[["Kiek kavų užsako turistas?","Dvi",["Vieną","Tris"],1],["Kokias kavas jis užsako?","Vieną vidutiniškai saldžią, kitą be cukraus",["Abi be cukraus","Abi su pienu"],1],["Kodėl turistė negauna falafelių?","Jų jau nebeliko",["Jie per aštrūs","Jie per brangūs"],4],["Kokio fuul nori turistė?","Neaštraus",["Aštraus","Su svogūnais"],5],["Kiek cukraus nori turistas citrinų gėrime?","Truputį",["Daug","Visai nenori"],8]]}},
{t:"Keliaujame",focus:"Taksi, kelio klausimas, viešbutis ir pagalba.",lessons:["a13","a14","a15","a16"],
 say:["Pasakau taksistui, kur nuvežti, ir susitariu dėl kainos","Paklausiu kelio ir suprantu: tiesiai, dešinėn, kairėn","Viešbutyje užsiregistruoju ir pasakau, kas neveikia","Vaistinėje pasakau, kas skauda"],
 speak:["Pasakyk taksistui: waddiini il-fundu', bikaam?","Paaiškink kelią nuo savo namų iki parduotuvės arabiškai.","Užsiregistruok viešbutyje: 'andi hagz bi-ism…","Pasakyk, kas tau skauda, ir paprašyk pagalbos."],
 read:{id:"r4",t:"Viešbučio kortelė",
  text:[["ahlan wa sahlan fi fundu' in-Niil!","Sveiki atvykę į viešbutį „Nilas“!","أهلاً وسهلاً في فندق النيل!"],["il-fitaar min sab'a l-'ashara is-subh, fid-door il-awwil.","Pusryčiai nuo septynių iki dešimt ryto, pirmame aukšte.","الفطار من سبعة لعشرة الصبح، في الدور الأول."],["il-wayfay bi-balaash.","Wifi nemokamas.","الواي فاي ببلاش."],["il-bisiin 'ala is-sat-h, min tamanya is-subh li-tamanya bil-leel.","Baseinas ant stogo, nuo aštuonių ryto iki aštuonių vakaro.","البسين على السطح، من تمانية الصبح لتمانية بالليل."],["il-mataar ba'iid: nuss saa'a bit-taksi.","Oro uostas toli: pusvalandis taksi.","المطار بعيد: نص ساعة بالتاكسي."],["il-mat-haf 'urayyib: khamas da'aayi' mashi.","Muziejus arti: penkios minutės pėsčiomis.","المتحف قريب: خمس دقايق مشي."],["law 'andak mushkila, kallim ir-risebshan: raqam tis'a.","Jei turi problemą, skambink į registratūrą: numeris devyni.","لو عندك مشكلة، كلم الريسبشن: رقم تسعة."]],
  gl:[["fundu'","viešbutis","فندق"],["in-Niil","Nilas","النيل"],["il-awwil","pirmas","الأول"],["bi-balaash","nemokamai","ببلاش"],["il-bisiin","baseinas","البسين"],["is-sat-h","stogas","السطح"],["nuss saa'a","pusvalandis","نص ساعة"],["law","jei","لو"],["kallim","paskambink, pakalbėk (vyrui)","كلم"],["ir-risebshan","registratūra","الريسبشن"]],
  q:[["Kur patiekiami pusryčiai?","Pirmame aukšte",["Ant stogo","Kambaryje"],1],["Kiek kainuoja wifi?","Nieko, jis nemokamas",["50 svarų","Mokama tik kortele"],2],["Iki kada veikia baseinas?","Iki aštuonių vakaro",["Iki dešimt ryto","Visą naktį"],3],["Kaip toli oro uostas?","Pusvalandis taksi",["Penkios minutės pėsčiomis","Labai arti"],4],["Kokiu numeriu skambinti, jei kyla problema?","Devyni",["Šeši","Penki"],6]]},
 listen:{id:"k4",t:"Taksi į muziejų",
  lines:[["Turistė","law samaht, waddiini il-mat-haf il-masri.","Atsiprašau, nuvežkite mane į Egipto muziejų.","لو سمحت، وديني المتحف المصري."],["Taksistas","itfaddali. bass fiih zahma kitiir dilwa'ti.","Prašom lipti. Tik dabar didelės spūstys.","اتفضلي. بس فيه زحمة كتير دلوقتي."],["Turistė","bikaam?","Kiek kainuos?","بكام؟"],["Taksistas","miyya w 'ishriin.","Šimtas dvidešimt.","مية وعشرين."],["Turistė","la', shaghghal il-'addaad, min fadlak.","Ne, įjunkite skaitiklį, prašau.","لأ، شغل العداد من فضلك."],["Taksistas","haadir, ya madaam.","Gerai, ponia.","حاضر يا مدام."],["Taksistas","wasalna! il-mat-haf hinaak, 'ala il-yimiin.","Atvažiavom! Muziejus ten, dešinėje.","وصلنا! المتحف هناك، على اليمين."],["Turistė","il-'addaad bikaam?","Kiek rodo skaitiklis?","العداد بكام؟"],["Taksistas","tamaniin gineeh.","Aštuoniasdešimt svarų.","تمانين جنيه."],["Turistė","itfaddal miyya. khalli il-baa'i.","Prašom, šimtas. Grąžą pasilikite.","اتفضل مية. خلي الباقي."]],
  gl:[["il-mat-haf il-masri","Egipto muziejus","المتحف المصري"],["itfaddali","prašom (moteriai)","اتفضلي"],["zahma","spūstis","زحمة"],["kitiir","daug","كتير"],["wasalna","atvažiavome","وصلنا"],["'ala il-yimiin","dešinėje","على اليمين"]],
  q:[["Kur nori nuvažiuoti turistė?","Į Egipto muziejų",["Į oro uostą","Į viešbutį"],0],["Ką taksistas sako apie kelią?","Dabar didelės spūstys",["Kad labai toli","Kad kelias uždarytas"],1],["Kiek taksistas iš pradžių prašo?","120 svarų",["80 svarų","100 svarų"],3],["Kurioje pusėje muziejus?","Dešinėje",["Kairėje","Tiesiai priekyje"],6],["Kiek galiausiai sumoka turistė?","100 svarų, grąža – arbatpinigiai",["Tiksliai 80 svarų","120 svarų"],9]]}}
],

spk:{Ahmedas:'m',Mona:'f',Turistas:'m',Turistė:'f',Praeivis:'m',Gidas:'m',Pardavėjas:'m',Padavėjas:'m',Taksistas:'m',Registratorė:'f',Vaistininkas:'m'},

text:{key:'arabu-kalba-v1',title:'Arabų kalba (Egiptas)',tts:'ar-EG',voiceRe:/^ar/i,inLang:'arabiškai',
  praise:['Super!','Tamaam!','Mumtaaz!','Teisingai!'],praiseRv:['Tamaam!','Mumtaaz!','Teisingai!'],e90:'Mumtaaz! 🎉',e70:'Kwayyis! 👍',rvDone:'Khalaas! ✓',great:'Mumtaaz!',
  almost:'Beveik! Palygink rašybą.',almostSent:'Beveik! Palygink rašybą.',almostRv:'Palygink rašybą: ilgieji balsiai (aa, ii, uu) ir dvigubos raidės.',
  noVoice:'Telefone nerastas arabiškas balsas. Kaip įdiegti, rasi skiltyje „Daugiau“.',gramTab:'Raidynas ir gramatika',
  finish:'<b>Visi etapai baigti!</b> Dabar gali susikalbėti Egipte: turguje, kavinėje, taksi ir viešbutyje. Toliau kartok korteles, žiūrėk egiptietiškus filmus ar YouTube su subtitrais ir drąsiai kalbėk su vietiniais.',
  mNames:'Ahmedas, padavėjas…',fNames:'Mona, turistė…',sampleM:'أهلاً، اسمي أحمد.',sampleF:'أهلاً، اسمي منى.',sample:'أهلاً وسهلاً! إزيك؟ اسمي منى.',
  oneVoice:'Telefone yra tik vienas arabiškas balsas, todėl vyras ir moteris skiriasi tik tonu.',
  voiceHelp:'<p style="margin-top:6px">Egiptietiškas balsas (ar-EG) yra ne visuose telefonuose. Tinka ir bet kuris arabiškas: jis skaito arabišką raštą, tik su literatūriniu akcentu.</p><p><b>iPhone:</b> Nustatymai → Pritaikymas neįgaliesiems → Ištarti turinį → Balsai → Arabų (pvz. Majed).</p><p><b>Android:</b> Nustatymai → Sistema → Kalbos → Teksto į kalbą išvestis → Google → ⚙ → Įdiegti balso duomenis → Arabų (العربية).</p><p><b>Kompiuteryje</b> Edge naršyklė turi egiptietiškus balsus (Salma, Shakir).</p>',
  noVoiceHelp:'<b>Arabiškas balsas nerastas.</b><p>Android: Nustatymai → Sistema → Kalbos → Teksto į kalbą išvestis → Google variklis → ⚙ → Įdiegti balso duomenis → Arabų (العربية).</p><p>iPhone: Nustatymai → Pritaikymas neįgaliesiems → Ištarti turinį → Balsai → Arabų.</p><p>Tada iš naujo atidaryk programėlę.</p>',
  resources:'<p><a href="https://forvo.com/languages/arz/" target="_blank" rel="noopener">Forvo</a>: kaip žodžius taria egiptiečiai.</p><p><a href="https://www.italki.com/" target="_blank" rel="noopener">italki</a>: pamokos su mokytoju iš Egipto ar Tuniso, geriausia kalbėjimo praktika.</p><p><a href="https://www.kaleela.com/" target="_blank" rel="noopener">Kaleela</a> ir <a href="https://www.pimsleur.com/" target="_blank" rel="noopener">Pimsleur</a> (Egyptian Arabic): programėlės klausymui.</p><p><a href="https://www.lingualism.com/" target="_blank" rel="noopener">Lingualism</a>: egiptiečių tarmės knygos su įrašais.</p>',
  customEx:"shukran giddan = labai ačiū&#10;fiih taksi? = ar yra taksi?"}
};
