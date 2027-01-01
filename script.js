 //Hello! most of this code is mine, some is from StackOverflow and other helpful websites
 var swipeXx = 0;
 var swipeInterval = true;
 var isSharing = false;
 var is1 = false;
 var lst = [];
 const tempURL = "xo5TvNrhmZY";

 function ssmd(event) {
     if (swipeInterval) {
         swipeInterval = false;
         swipeXx = event.clientX
     }
     setTimeout(function() {
         swipeInterval = true;
     }, 1000)
 }

 function ssmu(event) {
     var swipeX2 = event.x;
     var swd = swipeX2 - swipeXx;
     console.log([event.x, swd]);
     if (Math.abs(swd) > 5) {
         if (swd < 0) {
             nextSaved();
         } else {
             backSaved();
         }
     }
 }

 function sskd(event) {
     if (swipeInterval) {
         swipeInterval = false;
         if (event.keyCode == 39) {
             nextSaved();
         }
         if (event.keyCode == 37) {
             backSaved();
         }
     }
     setTimeout(function() {
         swipeInterval = true;
     }, 1000)
 }

 function ssts(event) {
     if (swipeInterval) {
         swipeInterval = false;
         swipeXx = event.x;
         console.log(event.x)
     }
     setTimeout(function() {
         swipeInterval = true;
     }, 1000)
 }

 function ssw(event) {
     if (swipeInterval) {
         swipeInterval = false;

         const deltaY = Math.sign(event.deltaY);
         const deltaX = Math.sign(event.deltaX);
         if (deltaY > 0 || deltaX > 0) {
             nextSaved();
         } else {
             backSaved();
         }
     }
     setTimeout(function() {
         swipeInterval = true;
     }, 1000)
 }

 function setSavedSwipe() {
     document.body.addEventListener('mousedown', ssmd);
     document.body.addEventListener('pointerup', ssmu);
     document.body.addEventListener('keydown', sskd);
     document.body.addEventListener('pointerdown', ssts);
     document.body.addEventListener("wheel", ssw);
 }

 function endSavedSwipe() {
     document.body.removeEventListener('mousedown', ssmd);
     document.body.removeEventListener('pointerup', ssmu);
     document.body.removeEventListener('keydown', sskd);
     document.body.removeEventListener('pointerdown', ssts);
     document.body.removeEventListener("wheel", ssw);
 }

 function isPWA() {
     const displayModes = ["fullscreen", "standalone", "minimal-ui"];

     // Check modern browsers (Chrome, Edge, Firefox, modern Safari on iOS)
     if (window.matchMedia) {
         const anyMatch = displayModes.some((mode) => window.matchMedia(`(display-mode: ${mode})`).matches);
         if (anyMatch) {
             return true;
         }
     }
     // Fallback for older iOS Safari before matchMedia support was reliable
     // navigator.standalone is an iOS-specific property
     if (('standalone' in navigator) && (navigator.standalone)) {
         return true;
     }

     // If none of the above are true, it's likely a normal browser tab
     return false;
 }
 try {
     if (isPWA()) {
         document.querySelector("#nstFs").remove();
     }
 } catch (e) {}



 var DNR = [];
 var clearItInterval = setInterval(function() {
     try {
         if (!navigator.onLine) {
             words[navLang][15] = "------"
         }
     } catch (e) {}
     try {
         if (!document.querySelector('#touchOverlay').checkVisibility() || document.querySelector("#swipeScreen").style.opacity != 0 || parseInt(document.querySelector('#allHold').style.width) < 90) {
             player.pauseVideo();
         }
     } catch (e) {
         console.log(e);
     }
     try {
         if (true) {
             try {
                 var TE = document.querySelector('#textEnter');
                 if (TE.innerHTML.includes("null")) {
                     var TEQ = "";
                     try {
                         TEQ = TE.querySelector('input').value;
                     } catch (e) {

                     }
                     TE.innerHTML = TE.innerHTML.replace(/null/g, '');
                     try {
                         TE.querySelector('input').value = TEQ;
                     } catch (e) {}
                 }
                 try {
                     for (var iy of TE.querySelectorAll('button')) {
                         if (document.querySelectorAll('#' + iy.getAttribute('id')).length > 1) {
                             //   iy.remove();
                         }
                     }
                 } catch (e) {

                 }
                 for (var iIi of document.querySelector('#textEnter').children) {
                     if (iIi.innerText.includes('null')) {
                         iIi.remove()
                     }
                 }
             } catch (e) {}
             if ((document.querySelector('.teFlexx').querySelector('input') && document.querySelector('.teFlexx').querySelector('input').checkVisibility()) && !document.querySelector('.teFlexx').querySelector('#teClear')) {
                 var teClear = document.createElement('div');
                 teClear.setAttribute('id', 'teClear');
                 teClear.innerText = "X";
                 teClear.setAttribute('onclick', 'this.parentNode.querySelector("input").value=""; this.parentNode.querySelector("input").focus()');
                 document.body.append(teClear);
                 document.querySelector('.teFlexx').insertBefore(teClear, document.querySelector('.teFlexx').querySelector('input'));
             }
             if ((!document.querySelector('.teFlexx').querySelector('input') || !document.querySelector('.teFlexx').querySelector('input').checkVisibility()) && document.querySelector('.teFlexx').querySelector('#teClear')) {
                 document.querySelector('.teFlexx').querySelector('#teClear').remove();
             }
         }
     } catch (e) {

     }
     if (document.querySelector('#playground').checkVisibility()) {
         for (var i of document.querySelectorAll('.pgButtonHold')) {
             try {
                 i.children[1].remove();
             } catch (e) {
                 newConsoleLog(e);
             }
         }
     }

 }, 500)
 DNR.push(clearItInterval);

 function newConsoleLog(message) {
     console.log('old' + message)
 }
 var allowAd = true;
 var rateLimit = true;
 var tetVar = false;
 var words = {
     "en": [
         "by", //0
         "nostalgiaWave", //1
         "peiLamed", //2
         "what should i call you? <br><span class='nstlower'>hit enter afterwards ☺️</span>", //3
         "--->", //4
         "user", //5
         "nostalgia", //6
         "what time period are you nostalgic for?<br><span class='nstlower'>(ex 2022, summer 2023, or mar 2014 - spring 2023)</span>", //7
         "what creator?<br><span class='nstlower'>(optional, skip with &quot;-->&quot; button)</span>", //8
         "what topic?<br><span class='nstlower'>(optional, skip with &quot;-->&quot; button)</span>", //9
         "'s ", //10
         "", //11
         "", //12
         "if you wanna save your nostalgia for later, name it here", //13
         "or not, thats ok", //14
         "fishing out your videos", //15
         "a whole lot of 'em", //16
         "player", //17
         "ts plays videos", //18
         "loading...", //19
         "", //20
         "choose this one", //21
         "delete this one", //22
         "view saved nostalgias", //23
         "next one", //24
         "options", //25
         "➢", //26
         "more of ts", //27
         "search again", //28
         "open video", //29
         "change name", //30
         "unseen vids only", //31
         "what's good, ", //32
         "a-qrzf-ub-kmlpwhdvoc>y", //33
         "abcd_efghijklmn_opqrstudvwxyz_", //34
         "0,2,3,4,5,7,8,10,11,12,13,14,15,16,17,18,19,21", //35
         "nevermind", //36
         "last time you used nostalgiaWave", //37
         "drag me to the option you want", //38
         "spring", //39
         "summer", //40
         "fall", //41
         "winter", //42
         "early", //43
         "mid", //44
         "late", //45
         "jan", //46
         "feb", //47
         "mar", //48
         "apr", //49
         "may", //50
         "jun", //51
         "jul", //52
         "aug", //53
         "sep", //54
         "oct", //55
         "nov", //56
         "dec", //57
         "january", //58
         "february", //59
         "march", //60
         "april", //61
         "may", //62
         "june", //63
         "july", //64
         "august", //65
         "september", //66
         "october", //67
         "november", //68
         "december", //69
         "past 2014 plzz", //70
         "earlier, please :)", //71
         "between 2014 - now plzz", //72
         "sorry, try again plzz", //73
         "tysm btw ☺", //74
         "oopsie!", //75
         `something didn't work<br>try searching again, maybe try making your search less specific /nbr`, //76
         "all watched", //77
         "you watched all the videos for this search", //78
         "still loading", //79
         "more videos will arrive soon, try scrolling to see them", //80
         "✅ -> ❌", //81
         "❌ -> ✅", //82
         "hold again to toggle 2x speed", //83
         "advertisement", //84
         "product of 🇸🇱", //85
         "go fullscreen", //86
         "exit this menu", //87
         "credits", //88
         "or click the '𐄛' menu --> 'install app'", //89
         "or click the '𐄛' menu --> 'apps' --> 'install this site as an app'", //90
         "or click the '𐄛' menu --> 'cast, save, and share' --> 'install app'", //91
         "or click the share menu --> 'add to dock'", //92
         "or click the share menu --> 'install app' or 'add to home screen' ", //93
         "click the share menu --> add to home screen", //94
         "i'm not exactly sure how to do it on your browser <br> but look for an 'add to homescreen'-esque or 'install app'-esque button in the share menu or browser menu and click that", //95
         "click 'install nostalgiaWave'<br>", //96
         "hit this button <br> <button id='nstfirefoxfullscreen'>「 」</button>", //97 
         "made by ddyson bang-ura (aka peiLamed / פילמד) <br><br> help from stack overflow & a little bit of ai debugging <br><br> designed by peiLamed <br><br> product of sierra leone 🇸🇱 <br><br> 🇵🇸🇸🇩🇨🇩🇭🇹🇵🇬", //98
         "see directions", //99
         "「」 | 『』 | fullscreen available", //100
         "use me instead :)", //101
         "share video", //102
         "your video is loading", //103
         "thx btw :)", //104
         "copied, thx 4 sharing :)", //105
         "enjoy this blast from the past", //106
         "sharing doesn't work on your browser <br> use 'open video' and then share from there", //107
         "search similar", //108
         "search history", //109
         "search again", //110
         "searching...", //111
         "sharing didn't work", //112
         "select this link and copy it :)", //113
         "btw these will go away if u (___). <br> to save your data permanently, hit the &quot;export&quot; button and read the filename :)", //114
         "delete this app", //115
         "clear your browsing data", //116
         "export", //117
         "copy the data within this text file and paste it in the name entry bar", //118
         "when you clear your browsing data or install/reinstall nostalgiaWave, copy the data of the file that just downloaded (including the word &quot;nostalgiaWave&quot;) and paste in in the input box when it asks your name<br>", //119
         "got it", //120
         "export nostalgiaWave", //121
         "for permanent saving", //122
         "storage full :(", //123
         "try deleting some saved nostalgias to free up space.", //124
         "year:", //125
         "creator:", //126
         "topic:", //127
         "swipe this box to cycle thru saves", //128
         "changed!", //129
         "hey!", //130
         "welcome to nostalgiaWave, an app i built for all those times you've ever wanted to go back", //131
         "below is where you tell me what time period you miss (you can be specific or not!), but first, who are you?", //132
         "(click to skip the name question)" //133
     ],
     "ru": ["от", //0
         "nostalgiaWave", //1
         "peiLamed", //2
         "как мне к вам обращаться? <br><span class='nstlower'>после ввода нажмите enter ☺️</span>", //3
         "--->", //4
         "пользователь", //5
         "ностальгия", //6
         "по какому периоду вы ностальгируете?<br><span class='nstlower'>(например: 2022 год, лето 2023 года или март 2014 — весна 2023 года)</span>", //7
         "какой автор?<br><span class='nstlower'>(необязательно, можно пропустить, нажав кнопку «-->»)</span>", //8
         "какая тема?<br><span class='nstlower'>(необязательно, можно пропустить, нажав кнопку «-->»)</span>", //9
         " — ", //10
         "", //11
         "", //12
         "если хотите сохранить эту ностальгию на потом, дайте ей название", //13
         "а можно и не называть — тоже нормально", //14
         "ищем ваши видео", //15
         "их тут целая куча", //16
         "плеер", //17
         "воспроизведение видео", //18
         "загрузка...", //19
         "", //20
         "выбрать это", //21
         "удалить это", //22
         "посмотреть сохраненные подборки", //23
         "следующее", //24
         "настройки", //25
         "➢", //26
         "еще от ts", //27
         "поиск заново", //28
         "открыть видео", //29
         "изменить название", //30
         "только непросмотренные видео", //31
         "привет, ", //32
         "a-qrzf-ub-kmlpwhdvoc>y", //33
         "abcd_efghijklmn_opqrstudvwxyz_", //34 "0,2,3,4,5,7,8,10,11,12,13,14,15,16,17,18,19,21", //35
         "неважно", //36
         "когда вы в последний раз использовали nostalgiaWave", //37
         "перетащите меня к нужному варианту", //38
         "весна", //39
         "лето", //40
         "осень", //41
         "зима", //42
         "начало", //43
         "середина", //44
         "конец", //45
         "янв", //46
         "фев", //47
         "мар", //48
         "апр", //49
         "май", //50
         "июн", //51
         "июл", //52
         "авг", //53
         "сен", //54
         "окт", //55
         "ноя", //56
         "дек", //57
         "январь", //58
         "февраль", //59
         "март", //60
         "апрель", //61
         "май", //62
         "июнь", //63
         "июль", //64
         "август", //65
         "сентябрь", //66
         "октябрь", //67
         "ноябрь", //68
         "декабрь", //69
         "пожалуйста, после 2014 года", //70
         "пожалуйста, пораньше :)", //71
         "пожалуйста, в промежутке с 2014 года по настоящее время", //72
         "извините, попробуйте еще раз", //73
         "большое спасибо! ☺", //74
         "ой!", //75
         `что-то пошло не так<br>попробуйте поискать снова; возможно, стоит сделать запрос менее конкретным`, //76
         "всё просмотрено", //77
         "вы посмотрели все видео по этому запросу", //78
         "загрузка...", //79
         "скоро появятся новые видео, попробуйте прокрутить страницу", //80
         "✅ -> ❌", //81
         "❌ -> ✅", //82
         "удерживайте снова, чтобы включить/выключить двойную скорость", //83
         "реклама", //84
         "продукт из 🇸🇱", //85
         "развернуть на весь экран", //86
         "выйти из этого меню", //87
         "авторы", //88
         "или откройте меню «𐄛» --> «установить приложение»", //89
         "или откройте меню «𐄛» --> «приложения» --> «установить этот сайт как приложение»", //90
         "или откройте меню «𐄛» --> «трансляция, сохранение и обмен» --> «установить приложение»", //91
         "или откройте меню «поделиться» --> «добавить в панель dock»", //92
         "или откройте меню «поделиться» --> «установить приложение» или «добавить на главный экран»", //93
         "откройте меню «поделиться» --> «добавить на главный экран»", //94
         "не уверен, как именно это делается в вашем браузере, <br> но поищите в меню «поделиться» или в меню браузера кнопку вроде «добавить на главный экран» или «установить приложение» и нажмите её", //95
         "нажмите «установить nostalgiaWave»<br>", //96
         "нажмите эту кнопку <br> <button id='nstfirefoxfullscreen'>「 」</button>", //97
         "создано ddyson bang-ura (также известным как peiLamed / פילמד) <br><br> помощь от stack overflow и немного отладки с помощью ии <br><br> дизайн: peiLamed <br><br> продукт из сьерра-леоне 🇸🇱 <br><br> 🇵🇸🇸🇩🇨🇩🇭🇹🇵🇬",
         "посмотреть инструкцию",
         "「」 | 『』 | доступен полноэкранный режим",
         "используйте меня :)",
         "поделиться видео",
         "ваше видео загружается",
         "спасибо :)", "скопировано, спасибо, что поделились :)",
         "наслаждайтесь этим приветом из прошлого",
         "функция «поделиться» не работает в вашем браузере <br> выберите «открыть видео» и воспользуйтесь функцией «поделиться» оттуда",
         "найти похожее",
         "история поиска",
         "искать снова",
         "поиск...",
         "не удалось поделиться",
         "выделите эту ссылку и скопируйте её :)",
         "кстати, эти данные исчезнут, если вы (___). <br> чтобы сохранить их навсегда, нажмите кнопку «экспорт» и запомните название файла :)",
         "удалить приложение",
         "очистить данные браузера",
         "экспорт",
         "скопируйте содержимое этого текстового файла и вставьте его в поле для ввода имени",
         "если вы очистите данные браузера или установите (переустановите) nostalgiaWave, скопируйте содержимое скачанного файла (включая слово «nostalgiaWave») и вставьте его в поле ввода, когда приложение спросит ваше имя<br>",
         "понятно",
         "экспорт nostalgiaWave",
         "для постоянного сохранения",
         "память переполнена :(",
         "попробуйте удалить некоторые сохранённые «ностальгии», чтобы освободить место.",
         "год:",
         "автор:",
         "тема:",
         "смахните это поле, чтобы переключаться между сохранениями",
         "изменено!",
         "привет!",
         "добро пожаловать в nostalgiaWave — приложение, которое я создал для тех моментов, когда вам хотелось вернуться в прошлое",
         "ниже вы можете указать, по какому периоду времени вы скучаете (можно конкретно, а можно и в общих чертах!), но для начала — как вас зовут?",
         "(нажмите, чтобы пропустить ввод имени)"
     ],
     "ja": ["by", //0
         "nostalgiaWave", //1
         "peiLamed", //2
         "なんてお呼びすればいいですか？ <br><span class='nstlower'>入力後、enterキーを押してください ☺️</span>", //3
         "--->", //4
         "ユーザー", //5
         "ノスタルジー", //6
         "どの時期を懐かしく感じますか？<br><span class='nstlower'>(例: 2022年、2023年の夏、あるいは2014年3月〜2023年春など)</span>", //7
         "どのクリエイターですか？<br><span class='nstlower'>(任意。スキップする場合は「-->」ボタンを押してください)</span>", //8
         "どんなトピックですか？<br><span class='nstlower'>(任意。スキップする場合は「-->」ボタンを押してください)</span>", //9
         "の", //10
         "", //11
         "", //12
         "このノスタルジーを後で見返せるように保存しておくなら、名前を付けてください", //13
         "名前を付けなくても大丈夫です", //14
         "動画を探しています…", //15
         "たくさん見つかりました", //16
         "プレイヤー", //17
         "動画再生中", //18
         "読み込み中…", //19
         "", //20
         "これを選ぶ", //21
         "これを削除する", //22
         "保存したノスタルジーを見る", //23
         "次へ", //24
         "オプション", //25
         "➢", //26
         "もっと見る", //27
         "再検索", //28
         "動画を開く", //29
         "名前を変更する", //30
         "未視聴の動画のみ", //31
         "こんにちは、", //32
         "a-qrzf-ub-kmlpwhdvoc>y", //33
         "abcd_efghijklmn_opqrstudvwxyz_", //34 "0,2,3,4,5,7,8,10,11,12,13,14,15,16,17,18,19,21", //35
         "やっぱりやめる", //36
         "最後にnostalgiaWaveを使ったのはいつ？", //37
         "希望する選択肢までドラッグしてね", //38
         "春", //39
         "夏", //40
         "秋", //41
         "冬", //42
         "初旬", //43
         "中旬", //44
         "下旬", //45
         "1月", //46
         "2月", //47
         "3月", //48
         "4月", //49
         "5月", //50
         "6月", //51
         "7月", //52
         "8月", //53
         "9月", //54
         "10月", //55
         "11月", //56
         "12月", //57
         "1月", //58
         "2月", //59
         "3月", //60
         "4月", //61
         "5月", //62
         "6月", //63
         "7月", //64
         "8月", //65
         "9月", //66
         "10月", //67
         "11月", //68
         "12月", //69
         "2014年より後でお願い！", //70
         "もっと前の時期でお願い！ :)", //71
         "2014年から現在までの間でお願い！", //72
         "ごめんね、もう一度試してみて！", //73
         "ありがとう！ ☺", //74
         "おっと！", //75
         `うまくいかなかったみたい。<br>もう一度検索してみてね。検索条件を少し広げてみるといいかも！`, //76
         "すべて視聴済み", //77
         "この検索条件の動画はすべて視聴済みだよ", //78
         "読み込み中…", //79
         "動画は順次追加されます。スクロールして確認してみてください", //80
         "✅ -> ❌", //81
         "❌ -> ✅", //82
         "長押しで2倍速の切り替え", //83
         "広告", //84
         "シエラレオネ製 🇸🇱", //85
         "全画面表示にする", //86
         "メニューを閉じる", //87
         "クレジット", //88
         "または「𐄛」メニューから「アプリをインストール」を選択", //89
         "または「𐄛」メニューから「アプリ」→「このサイトをアプリとしてインストール」を選択", //90
         "または「𐄛」メニューから「キャスト、保存、共有」→「アプリをインストール」を選択", //91
         "または共有メニューから「dockに追加」を選択", //92
         "または共有メニューから「アプリをインストール」または「ホーム画面に追加」を選択", //93
         "共有メニューから「ホーム画面に追加」を選択", //94
         "お使いのブラウザでの具体的な操作方法は分かりませんが、<br>共有メニューやブラウザのメニュー内に「ホーム画面に追加」や「アプリをインストール」といった項目がないか探してみてください", //95
         "「nostalgiaWaveをインストール」をクリック<br>", //96
         "このボタンを押してください <br> <button id='nstfirefoxfullscreen'>「 」</button>", //97
         "制作: ddyson bang-ura (別名: peiLamed / פילמד) <br><br> stack overflowの助けと、aiによるデバッグを活用 <br><br> デザイン: peiLamed <br><br> シエラレオネ製 🇸🇱 <br><br> 🇵🇸🇸🇩🇨🇩🇭🇹🇵🇬",
         "手順を見る",
         "「」 | 『』 | 全画面表示対応",
         "こちらを使ってください :)",
         "動画を共有",
         "動画を読み込んでいます",
         "ありがとうございます :)", "コピーしました。シェアしてくれてありがとう！ :)",
         "懐かしいコンテンツをどうぞ！",
         "お使いのブラウザではシェア機能が使えません。<br>「動画を開く」を選択してから、そちらの画面でシェアしてください。",
         "似たものを検索",
         "検索履歴",
         "再検索",
         "検索中...",
         "シェアできませんでした",
         "このリンクを選択してコピーしてください :)",
         "ちなみに、(___) を行うと、これらは消えてしまいます。<br>データを永続的に保存するには、「エクスポート」ボタンを押して、ファイル名を確認してください :)",
         "このアプリを削除する",
         "ブラウザのデータを消去する",
         "エクスポート",
         "このテキストファイル内のデータをコピーして、名前入力欄に貼り付けてください",
         "ブラウザのデータを消去したり、nostalgiaWaveをインストール（または再インストール）したりした場合は、ダウンロードされたファイル内のデータ（「nostalgiaWave」という文字列を含みます）をコピーし、名前の入力欄に貼り付けてください。<br>",
         "了解！",
         "nostalgiaWaveをエクスポート",
         "データを永続的に保存するために",
         "ストレージがいっぱいです :(",
         "保存済みのデータをいくつか削除して、空き容量を確保してください。",
         "年:",
         "作成者:",
         "トピック:",
         "このボックスをスワイプして、保存データを切り替えられます",
         "変更しました！",
         "やあ！",
         "nostalgiaWaveへようこそ。このアプリは、「あの頃に戻りたい」と思ったことのあるすべての人のために作りました。",
         "あなたが懐かしいと感じる時代を教えてください（ざっくりでも、具体的でもokです！）。その前に、まずはあなたのお名前を教えていただけますか？",
         "(クリックして名前の入力をスキップ)"
     ],
     "ar": ["بواسطة", //0
         "nostalgiaWave", //1
         "peiLamed", //2
         "ما الاسم الذي تود أن أناديك به؟ <br><span class='nstlower'>اضغط على مفتاح الإدخال (enter) بعد الكتابة ☺️</span>", //3
         "--->", //4
         "مستخدم", //5
         "حنين (nostalgia)", //6
         "ما هي الفترة الزمنية التي تشعر بالحنين إليها؟<br><span class='nstlower'>(مثال: 2022، صيف 2023، أو من مارس 2014 إلى ربيع 2023)</span>", //7
         "أي صانع محتوى؟<br><span class='nstlower'>(اختياري، يمكنك التخطي باستخدام زر &quot;-->&quot;)</span>", //8
         "أي موضوع؟<br><span class='nstlower'>(اختياري، يمكنك التخطي باستخدام زر &quot;-->&quot;)</span>", //9
         " الخاص بـ ", //10
         "", //11
         "", //12
         "إذا أردت حفظ ذكرياتك (nostalgia) لوقت لاحق، امنحها اسماً هنا", //13
         "أو لا تفعل، لا بأس بذلك", //14
         "جاري استخراج مقاطع الفيديو الخاصة بك", //15
         "الكثير منها", //16
         "مشغل", //17
         "مشغل مقاطع الفيديو", //18
         "جاري التحميل...", //19
         "", //20
         "اختر هذا", //21
         "احذف هذا", //22
         "عرض الذكريات المحفوظة", //23
         "التالي", //24
         "خيارات", //25
         "➢", //26
         "المزيد من nostalgiaWave", //27
         "ابحث مجدداً", //28
         "فتح الفيديو", //29
         "تغيير الاسم", //30
         "المقاطع غير المشاهدة فقط", //31
         "أهلاً، ", //32
         "a-qrzf-ub-kmlpwhdvoc>y", //33
         "abcd_efghijklmn_opqrstudvwxyz_", //34 "0,2,3,4,5,7,8,10,11,12,13,14,15,16,17,18,19,21", //35
         "لا يهم", //36
         "آخر مرة استخدمت فيها nostalgiaWave", //37
         "اسحبني إلى الخيار الذي تريده", //38
         "الربيع", //39
         "الصيف", //40
         "الخريف", //41
         "الشتاء", //42
         "بداية", //43
         "منتصف", //44
         "نهاية", //45
         "يناير", //46
         "فبراير", //47
         "مارس", //48
         "أبريل", //49
         "مايو", //50
         "يونيو", //51
         "يوليو", //52
         "أغسطس", //53
         "سبتمبر", //54
         "أكتوبر", //55
         "نوفمبر", //56
         "ديسمبر", //57
         "يناير", //58
         "فبراير", //59
         "مارس", //60
         "أبريل", //61
         "مايو", //62
         "يونيو", //63
         "يوليو", //64
         "أغسطس", //65
         "سبتمبر", //66
         "أكتوبر", //67
         "نوفمبر", //68
         "ديسمبر", //69
         "بعد عام 2014 من فضلك", //70
         "قبل ذلك، من فضلك :)", //71
         "بين عام 2014 والآن، من فضلك", //72
         "عذراً، حاول مجدداً من فضلك", //73
         "شكراً جزيلاً! ☺", //74
         "أوه!", //75
         `حدث خطأ ما<br>حاول البحث مجدداً، ربما يمكنك جعل بحثك أقل تحديداً`, //76
         "تمت المشاهدة بالكامل", //77
         "لقد شاهدت جميع الفيديوهات المتعلقة بهذا البحث", //78
         "جارٍ التحميل...", //79
         "ستتوفر المزيد من الفيديوهات قريباً، جرب التمرير لرؤيتها", //80
         "✅ -> ❌", //81
         "❌ -> ✅", //82
         "اضغط مطولاً مجدداً للتبديل إلى سرعة مضاعفة (2x)", //83
         "إعلان", //84
         "منتج من 🇸🇱", //85
         "عرض بملء الشاشة", //86
         "خروج من هذه القائمة", //87
         "حقوق العمل", //88
         "أو اضغط على قائمة '𐄛' ثم اختر 'تثبيت التطبيق'", //89
         "أو اضغط على قائمة '𐄛' ثم اختر 'التطبيقات' (apps) ثم 'تثبيت هذا الموقع كتطبيق'", //90
         "أو اضغط على قائمة '𐄛' ثم اختر 'بث، حفظ، ومشاركة' (cast, save, and share) ثم 'تثبيت التطبيق'", //91
         "أو اضغط على قائمة المشاركة ثم اختر 'إضافة إلى الشريط السفلي' (add to dock)", //92
         "أو اضغط على قائمة المشاركة ثم اختر 'تثبيت التطبيق' أو 'إضافة إلى الشاشة الرئيسية'", //93
         "اضغط على قائمة المشاركة ثم اختر 'إضافة إلى الشاشة الرئيسية'", //94
         "لست متأكداً تماماً من كيفية القيام بذلك في متصفحك، <br> لكن ابحث عن خيار مثل 'إضافة إلى الشاشة الرئيسية' أو 'تثبيت التطبيق' ضمن قائمة المشاركة أو قائمة المتصفح واضغط عليه", //95
         "اضغط على 'تثبيت nostalgiaWave'<br>", //96
         "اضغط على هذا الزر <br> <button id='nstfirefoxfullscreen'>「 」</button>", //97
         "صُنع بواسطة ddyson bang-ura (المعروف أيضاً بـ peiLamed / פילמד) <br><br> بمساعدة من stack overflow وقليل من التصحيح البرمجي بمساعدة الذكاء الاصطناعي <br><br> تصميم: peiLamed <br><br> منتج من سيراليون 🇸🇱 <br><br> 🇵🇸🇸🇩🇨🇩🇭🇹🇵🇬",
         "عرض التعليمات",
         "「」 | 『』 | متاح وضع ملء الشاشة",
         "استخدمني بدلاً من ذلك :)",
         "مشاركة الفيديو",
         "جاري تحميل الفيديو الخاص بك",
         "شكراً لك :)", "تم النسخ، شكراً للمشاركة :)",
         "استمتع بهذه الرحلة إلى الماضي",
         "المشاركة لا تعمل في متصفحك <br> استخدم خيار 'فتح الفيديو' (open video) ثم شارك من هناك",
         "البحث عن عناصر مشابهة",
         "سجل البحث",
         "البحث مجدداً",
         "جاري البحث...",
         "تعذرت المشاركة",
         "حدد هذا الرابط وانسخه :)",
         "ملاحظة: ستختفي هذه البيانات إذا قمت بـ (___). <br> لحفظ بياناتك بشكل دائم، اضغط على زر 'تصدير' (export) واطلع على اسم الملف :)",
         "حذف هذا التطبيق",
         "مسح بيانات التصفح",
         "تصدير",
         "انسخ البيانات الموجودة داخل هذا الملف النصي وألصقها في خانة إدخال الاسم",
         "عند مسح بيانات التصفح أو تثبيت/إعادة تثبيت تطبيق nostalgiaWave، انسخ بيانات الملف الذي تم تنزيله (بما في ذلك كلمة 'nostalgiaWave') وألصقها في خانة الإدخال عند طلب اسمك<br>",
         "فهمت",
         "تصدير بيانات nostalgiaWave",
         "للحفظ الدائم",
         "مساحة التخزين ممتلئة :(",
         "حاول حذف بعض الذكريات المحفوظة لتوفير مساحة.",
         "السنة:",
         "المُنشئ:",
         "الموضوع:",
         "اسحب هذا المربع للتنقل بين العناصر المحفوظة",
         "تم التغيير!",
         "مرحباً!",
         "أهلاً بك في nostalgiaWave، تطبيق صممتُه لتلك اللحظات التي تمنيتَ فيها العودة بالزمن إلى الوراء",
         "أخبرني أدناه عن الفترة الزمنية التي تفتقدها (يمكنك تحديدها بدقة أو بشكل عام!)، ولكن قبل ذلك، من أنت؟",
         "(انقر لتخطي سؤال الاسم)"
     ],
     "es": ["por", //0
         "nostalgiaWave", //1
         "peiLamed", //2
         "¿cómo debería llamarte? <br><span class='nstlower'>pulsa enter después ☺️</span>", //3
         "--->", //4
         "usuario", //5
         "nostalgia", //6
         "¿por qué época sientes nostalgia?<br><span class='nstlower'>(ej. 2022, verano de 2023, o marzo de 2014 - primavera de 2023)</span>", //7
         "¿qué creador?<br><span class='nstlower'>(opcional, omite con el botón &quot;-->&quot;)</span>", //8
         "¿qué tema?<br><span class='nstlower'>(opcional, omite con el botón &quot;-->&quot;)</span>", //9
         "'s ", //10
         "", //11
         "", //12
         "si quieres guardar tu nostalgia para más tarde, ponle un nombre aquí", //13
         "o no, no pasa nada", //14
         "buscando tus videos", //15
         "un montón de ellos", //16
         "reproductor", //17
         "ts reproduce videos", //18
         "cargando...", //19
         "", //20
         "elegir este", //21
         "eliminar este", //22
         "ver nostalgias guardadas", //23
         "siguiente", //24
         "opciones", //25
         "➢", //26
         "más de ts", //27
         "buscar de nuevo", //28
         "abrir video", //29
         "cambiar nombre", //30
         "solo videos no vistos", //31
         "¿qué tal, ", //32
         "a-qrzf-ub-kmlpwhdvoc>y", //33
         "abcd_efghijklmn_opqrstudvwxyz_", //34 "0,2,3,4,5,7,8,10,11,12,13,14,15,16,17,18,19,21", //35
         "olvídalo", //36
         "última vez que usaste nostalgiaWave", //37
         "arrástrame hasta la opción que quieras", //38
         "primavera", //39
         "verano", //40
         "otoño", //41
         "invierno", //42
         "principios de", //43
         "mediados de", //44
         "finales de", //45
         "ene", //46
         "feb", //47
         "mar", //48
         "abr", //49
         "may", //50
         "jun", //51
         "jul", //52
         "ago", //53
         "sep", //54
         "oct", //55
         "nov", //56
         "dic", //57
         "enero", //58
         "febrero", //59
         "marzo", //60
         "abril", //61
         "mayo", //62
         "junio", //63
         "julio", //64
         "agosto", //65
         "septiembre", //66
         "octubre", //67
         "noviembre", //68
         "diciembre", //69
         "después de 2014, porfa", //70
         "antes, por favor :)", //71
         "entre 2014 y ahora, porfa", //72
         "lo siento, intenta de nuevo, porfa", //73
         "¡muchas gracias! ☺", //74
         "¡ups!", //75
         `algo no ha funcionado<br>prueba a buscar de nuevo; quizás intenta que tu búsqueda sea menos específica`, //76
         "todo visto", //77
         "has visto todos los vídeos para esta búsqueda", //78
         "cargando...", //79
         "pronto habrá más videos; intenta desplazarte para verlos", //80
         "✅ -> ❌", //81
         "❌ -> ✅", //82
         "mantén presionado de nuevo para alternar la velocidad 2x", //83
         "anuncio", //84
         "producto de 🇸🇱", //85
         "pantalla completa", //86
         "salir de este menú", //87
         "créditos", //88
         "o haz clic en el menú '𐄛' --> 'instalar aplicación'", //89
         "o haz clic en el menú '𐄛' --> 'aplicaciones' --> 'instalar este sitio como aplicación'", //90
         "o haz clic en el menú '𐄛' --> 'transmitir, guardar y compartir' --> 'instalar aplicación'", //91
         "o haz clic en el menú de compartir --> 'añadir al dock'", //92
         "o haz clic en el menú de compartir --> 'instalar aplicación' o 'añadir a la pantalla de inicio'", //93
         "haz clic en el menú de compartir --> añadir a la pantalla de inicio", //94
         "no estoy seguro de cómo hacerlo exactamente en tu navegador, <br> pero busca un botón tipo 'añadir a la pantalla de inicio' o 'instalar aplicación' en el menú de compartir o en el menú del navegador y haz clic en él", //95
         "haz clic en 'instalar nostalgiaWave'<br>", //96
         "pulsa este botón <br> <button id='nstfirefoxfullscreen'>「 」</button>", //97
         "creado por ddyson bang-ura (también conocido como peiLamed / פילמד) <br><br> con ayuda de stack overflow y un poco de depuración mediante ia <br><br> diseñado por peiLamed <br><br> producto de sierra leona 🇸🇱 <br><br> 🇵🇸🇸🇩🇨🇩🇭🇹🇵🇬",
         "ver instrucciones",
         "「」 | 『』 | pantalla completa disponible",
         "úsame a mí en su lugar :)",
         "compartir video",
         "tu video se está cargando",
         "¡gracias! :)", "¡copiado, gracias por compartir! :)",
         "disfruta de este viaje al pasado",
         "la función de compartir no funciona en tu navegador; <br> usa «abrir video» y comparte desde ahí",
         "buscar algo similar",
         "historial de búsqueda",
         "buscar de nuevo",
         "buscando...",
         "no se pudo compartir",
         "selecciona este enlace y cópialo :)",
         "por cierto, esto desaparecerá si tú (___). <br> para guardar tus datos de forma permanente, pulsa el botón «exportar» y fíjate en el nombre del archivo :)",
         "eliminar esta aplicación",
         "borrar tus datos de navegación",
         "exportar",
         "copia los datos que contiene este archivo de texto y pégalos en el campo donde se introduce el nombre",
         "cuando borres tus datos de navegación o instales/reinstales nostalgiaWave, copia los datos del archivo que se acaba de descargar (incluida la palabra «nostalgiaWave») y pégalos en el cuadro de entrada cuando se te pida tu nombre<br>",
         "entendido",
         "exportar nostalgiaWave",
         "para guardar de forma permanente",
         "almacenamiento lleno :(",
         "prueba a eliminar algunos recuerdos guardados para liberar espacio.",
         "año:",
         "creador:",
         "tema:",
         "desliza este cuadro para ver los elementos guardados",
         "¡cambiado!",
         "¡hola!",
         "bienvenido a nostalgiaWave, una aplicación que he creado para todas esas veces en las que has deseado volver atrás",
         "aquí abajo puedes indicarme qué época echas de menos (¡puedes ser tan específico como quieras!), pero antes, ¿cómo te llamas?",
         "(haz clic para saltarte la pregunta sobre el nombre)"
     ],
     "fr": ["par", //0
         "nostalgiaWave", //1
         "peiLamed", //2
         "comment dois-je t'appeler ? <br><span class='nstlower'>appuie sur entrée ensuite ☺️</span>", //3
         "--->", //4
         "utilisateur", //5
         "nostalgie", //6
         "quelle période regrettes-tu ?<br><span class='nstlower'>(ex : 2022, été 2023, ou mars 2014 – printemps 2023)</span>", //7
         "quel créateur ?<br><span class='nstlower'>(facultatif, passe cette étape avec le bouton « --> »)</span>", //8
         "quel sujet ?<br><span class='nstlower'>(facultatif, passe cette étape avec le bouton « --> »)</span>", //9
         " de ", //10
         "", //11
         "", //12
         "si tu veux sauvegarder ta nostalgie pour plus tard, donne-lui un nom ici", //13
         "ou pas, aucun problème", //14
         "recherche de tes vidéos", //15
         "il y en a un paquet", //16
         "lecteur", //17
         "lit les vidéos", //18
         "chargement...", //19
         "", //20
         "choisir celle-ci", //21
         "supprimer celle-ci", //22
         "voir les nostalgies sauvegardées", //23
         "suivante", //24
         "options", //25
         "➢", //26
         "plus de vidéos", //27
         "rechercher à nouveau", //28
         "ouvrir la vidéo", //29
         "changer le nom", //30
         "vidéos non vues uniquement", //31
         "salut, ", //32
         "a-qrzf-ub-kmlpwhdvoc>y", //33
         "abcd_efghijklmn_opqrstudvwxyz_", //34 "0,2,3,4,5,7,8,10,11,12,13,14,15,16,17,18,19,21", //35
         "laisser tomber", //36
         "dernière utilisation de nostalgiaWave", //37
         "faites glisser vers l'option souhaitée", //38
         "printemps", //39
         "été", //40
         "automne", //41
         "hiver", //42
         "début", //43
         "milieu", //44
         "fin", //45
         "janv.", //46
         "févr.", //47
         "mars", //48
         "avr.", //49
         "mai", //50
         "juin", //51
         "juil.", //52
         "août", //53
         "sept.", //54
         "oct.", //55
         "nov.", //56
         "déc.", //57
         "janvier", //58
         "février", //59
         "mars", //60
         "avril", //61
         "mai", //62
         "juin", //63
         "juillet", //64
         "août", //65
         "septembre", //66
         "octobre", //67
         "novembre", //68
         "décembre", //69
         "après 2014, s'il vous plaît", //70
         "plus tôt, s'il vous plaît :)", //71
         "entre 2014 et aujourd'hui, s'il vous plaît", //72
         "désolé, réessayez s'il vous plaît", //73
         "merci beaucoup ! ☺", //74
         "oups !", //75
         `un problème est survenu<br>réessayez votre recherche, peut-être en la rendant moins spécifique`, //76
         "tout a été visionné", //77
         "vous avez visionné toutes les vidéos correspondant à cette recherche", //78
         "chargement en cours", //79
         "d'autres vidéos arrivent bientôt, essayez de faire défiler pour les voir", //80
         "✅ -> ❌", //81
         "❌ -> ✅", //82
         "maintenez à nouveau pour activer/désactiver la vitesse x2", //83
         "publicité", //84
         "créé en 🇸🇱", //85
         "passer en plein écran", //86
         "quitter ce menu", //87
         "crédits", //88
         "ou cliquez sur le menu « 𐄛 » --> « installer l'application »", //89
         "ou cliquez sur le menu « 𐄛 » --> « applications » --> « installer ce site comme application »", //90
         "ou cliquez sur le menu « 𐄛 » --> « diffuser, enregistrer et partager » --> « installer l'application »", //91
         "ou cliquez sur le menu de partage --> « ajouter au dock »", //92
         "ou cliquez sur le menu de partage --> « installer l'application » ou « ajouter à l'écran d'accueil »", //93
         "cliquez sur le menu de partage --> ajouter à l'écran d'accueil", //94
         "je ne sais pas exactement comment faire sur votre navigateur, <br> mais cherchez une option du type « ajouter à l'écran d'accueil » ou « installer l'application » dans le menu de partage ou le menu du navigateur, puis cliquez dessus", //95
         "cliquez sur « installer nostalgiaWave »<br>", //96
         "appuyez sur ce bouton <br> <button id='nstfirefoxfullscreen'>「 」</button>", //97
         "créé par ddyson bang-ura (alias peiLamed / פילמד) <br><br> avec l'aide de stack overflow et un peu de débogage assisté par ia <br><br> conçu par peiLamed <br><br> créé en sierra leone 🇸🇱 <br><br> 🇵🇸🇸🇩🇨🇩🇭🇹🇵🇬",
         "voir les instructions",
         "「」 | 『』 | plein écran disponible",
         "utilisez-moi plutôt :)",
         "partager la vidéo",
         "votre vidéo est en cours de chargement",
         "merci :)", "copié, merci du partage :)",
         "profitez de ce petit voyage dans le passé",
         "le partage ne fonctionne pas sur votre navigateur <br> utilisez « ouvrir la vidéo », puis partagez depuis cet écran",
         "rechercher des éléments similaires",
         "historique des recherches",
         "rechercher à nouveau",
         "recherche en cours...",
         "le partage a échoué",
         "sélectionnez ce lien et copiez-le :)",
         "au fait, ces données disparaîtront si vous (___). <br> pour les conserver de manière permanente, cliquez sur le bouton « exporter » et notez le nom du fichier :)",
         "supprimer cette application",
         "effacer vos données de navigation",
         "exporter",
         "copiez le contenu de ce fichier texte et collez-le dans la zone de saisie du nom",
         "lorsque vous effacez vos données de navigation ou que vous installez/réinstallez nostalgiaWave, copiez les données du fichier qui vient d'être téléchargé (y compris le mot « nostalgiaWave ») et collez-les dans la zone de saisie lorsque votre nom vous est demandé<br>",
         "compris",
         "exporter nostalgiaWave",
         "pour une sauvegarde permanente",
         "stockage plein :(",
         "essayez de supprimer certains éléments sauvegardés pour libérer de l'espace.",
         "année :",
         "créateur :",
         "sujet :",
         "faites glisser cette zone pour parcourir vos sauvegardes",
         "modifié !",
         "hé !", //130
         "bienvenue sur nostalgiaWave, une application que j'ai créée pour tous ces moments où vous avez eu envie de revenir en arrière", //131
         "indiquez ci-dessous l'époque qui vous manque (vous pouvez être précis ou non !), mais d'abord, qui êtes-vous ?", //132
         "(cliquez pour passer l'étape du nom)"
     ],
     "de": ["von", //0
         "nostalgiaWave", //1
         "peiLamed", //2
         "wie soll ich dich nennen? <br><span class='nstlower'>drücke danach die eingabetaste ☺️</span>", //3
         "--->", //4
         "nutzer", //5
         "nostalgie", //6
         "an welche zeitspanne hast du nostalgische erinnerungen?<br><span class='nstlower'>(z. b. 2022, sommer 2023 oder märz 2014 – frühjahr 2023)</span>", //7
         "welcher ersteller?<br><span class='nstlower'>(optional, überspringen mit der „-->“-schaltfläche)</span>", //8
         "welches thema?<br><span class='nstlower'>(optional, überspringen mit der „-->“-schaltfläche)</span>", //9
         "s ", //10
         "", //11
         "", //12
         "wenn du deine nostalgie für später speichern möchtest, gib ihr hier einen namen", //13
         "oder auch nicht – das ist völlig in ordnung", //14
         "suche deine videos heraus", //15
         "eine ganze menge davon", //16
         "player", //17
         "spielt videos ab", //18
         "wird geladen...", //19
         "", //20
         "dieses auswählen", //21
         "dieses löschen", //22
         "gespeicherte nostalgien ansehen", //23
         "nächstes", //24
         "optionen", //25
         "➢", //26
         "mehr davon", //27
         "erneut suchen", //28
         "video öffnen", //29
         "name ändern", //30
         "nur ungesehene videos", //31
         "na, alles klar, ", //32
         "a-qrzf-ub-kmlpwhdvoc>y", //33
         "abcd_efghijklmn_opqrstudvwxyz_", //34 "0,2,3,4,5,7,8,10,11,12,13,14,15,16,17,18,19,21", //35
         "ach, vergiss es", //36
         "wann hast du nostalgiaWave zuletzt benutzt?", //37
         "zieh mich auf die option, die du möchtest", //38
         "frühling", //39
         "sommer", //40
         "herbst", //41
         "winter", //42
         "anfang", //43
         "mitte", //44
         "ende", //45
         "jan.", //46
         "feb.", //47
         "mär.", //48
         "apr.", //49
         "mai", //50
         "jun.", //51
         "jul.", //52
         "aug.", //53
         "sep.", //54
         "okt.", //55
         "nov.", //56
         "dez.", //57
         "januar", //58
         "februar", //59
         "märz", //60
         "april", //61
         "mai", //62
         "juni", //63
         "juli", //64
         "august", //65
         "september", //66
         "oktober", //67
         "november", //68
         "dezember", //69
         "bitte nach 2014", //70
         "bitte früher :)", //71
         "bitte zwischen 2014 und heute", //72
         "tut mir leid, bitte versuch es noch einmal", //73
         "übrigens, vielen lieben dank! ☺", //74
         "hoppla!", //75
         `etwas hat nicht funktioniert<br>versuch es bitte noch einmal – vielleicht kannst du deine suche etwas allgemeiner halten`, //76
         "alles angesehen", //77
         "du hast alle videos für diese suche angesehen", //78
         "lädt noch", //79
         "weitere videos folgen in kürze – scrolle einfach nach unten, um sie zu sehen", //80
         "✅ -> ❌", //81
         "❌ -> ✅", //82
         "erneut gedrückt halten, um die 2-fache geschwindigkeit ein-/auszuschalten", //83
         "werbung", //84
         "ein produkt aus 🇸🇱", //85
         "vollbildmodus", //86
         "menü schließen", //87
         "credits", //88
         "oder klicke auf das menü „𐄛“ --> „app installieren“", //89
         "oder klicke auf das menü „𐄛“ --> „apps“ --> „diese website als app installieren“", //90
         "oder klicke auf das menü „𐄛“ --> „übertragen, speichern und teilen“ --> „app installieren“", //91
         "oder klicke auf das teilen-menü --> „zum dock hinzufügen“", //92
         "oder klicke auf das teilen-menü --> „app installieren“ oder „zum startbildschirm hinzufügen“", //93
         "klicke auf das teilen-menü --> „zum startbildschirm hinzufügen“", //94
         "ich bin mir nicht ganz sicher, wie das in deinem browser funktioniert, <br> aber suche im teilen- oder browsermenü nach einer option wie „zum startbildschirm hinzufügen“ oder „app installieren“ und klicke darauf", //95
         "klicke auf „nostalgiaWave installieren“<br>", //96
         "drücke diesen button <br> <button id='nstfirefoxfullscreen'>「 」</button>", //97
         "erstellt von ddyson bang-ura (alias peiLamed / פילמד) <br><br> mit unterstützung von stack overflow & ein wenig ki-debugging <br><br> gestaltet von peiLamed <br><br> ein produkt aus sierra leone 🇸🇱 <br><br> 🇵🇸🇸🇩🇨🇩🇭🇹🇵🇬",
         "anleitung anzeigen",
         "「」 | 『』 | vollbildmodus verfügbar",
         "verwende lieber mich :)",
         "video teilen",
         "dein video wird geladen",
         "danke :)", "kopiert, danke fürs teilen :)",
         "viel spaß mit dieser zeitreise in die vergangenheit",
         "das teilen funktioniert in deinem browser nicht <br> wähle „video öffnen“ und teile es von dort aus",
         "ähnliches suchen",
         "suchverlauf",
         "erneut suchen",
         "suche...",
         "teilen fehlgeschlagen",
         "markiere diesen link und kopiere ihn :)",
         "übrigens: diese daten gehen verloren, wenn du (___). <br> um deine daten dauerhaft zu speichern, klicke auf die schaltfläche „exportieren“ und notiere dir den dateinamen :)",
         "app löschen",
         "browserdaten löschen",
         "exportieren",
         "kopiere den inhalt dieser textdatei und füge ihn in das eingabefeld für den namen ein",
         "wenn du deine browserdaten löschst oder nostalgiaWave (neu) installierst, kopiere den inhalt der datei, die gerade heruntergeladen wurde (einschließlich des wortes „nostalgiaWave“), und füge ihn in das eingabefeld ein, wenn nach deinem namen gefragt wird<br>",
         "verstanden",
         "nostalgiaWave exportieren",
         "zur dauerhaften speicherung",
         "speicher voll :(",
         "versuche, einige gespeicherte „nostalgien“ zu löschen, um platz zu schaffen.",
         "jahr:",
         "ersteller:",
         "thema:",
         "wische über dieses feld, um durch deine gespeicherten einträge zu blättern",
         "geändert!",
         "hey!",
         "willkommen bei nostalgiaWave – einer app, die ich für all die momente entwickelt habe, in denen du dir gewünscht hast, in die vergangenheit zurückzukehren",
         "unten kannst du angeben, welche zeitspanne du vermisst (du kannst dabei so genau sein, wie du möchtest!) – aber sag mir zuerst: wer bist du?",
         "(klicken, um die namensabfrage zu überspringen)"
     ],
     "pt": ["por", //0
         "nostalgiaWave", //1
         "peiLamed", //2
         "como devo te chamar? <br><span class='nstlower'>pressione enter depois ☺️</span>", //3
         "--->", //4
         "usuário", //5
         "nostalgia", //6
         "de qual período você sente nostalgia?<br><span class='nstlower'>(ex.: 2022, verão de 2023, ou mar. de 2014 – primavera de 2023)</span>", //7
         "qual criador?<br><span class='nstlower'>(opcional; pule usando o botão &quot;-->&quot;)</span>", //8
         "qual assunto?<br><span class='nstlower'>(opcional; pule usando o botão &quot;-->&quot;)</span>", //9
         " de ", //10
         "", //11
         "", //12
         "se quiser salvar sua nostalgia para mais tarde, dê um nome a ela aqui", //13
         "ou não, tudo bem também", //14
         "buscando seus vídeos", //15
         "um monte deles", //16
         "player", //17
         "reproduz vídeos", //18
         "carregando...", //19
         "", //20
         "escolher este", //21
         "excluir este", //22
         "ver nostalgias salvas", //23
         "próximo", //24
         "opções", //25
         "➢", //26
         "mais conteúdos", //27
         "pesquisar novamente", //28
         "abrir vídeo", //29
         "mudar nome", //30
         "apenas vídeos não vistos", //31
         "e aí, ", //32
         "a-qrzf-ub-kmlpwhdvoc>y", //33
         "abcd_efghijklmn_opqrstudvwxyz_", //34 "0,2,3,4,5,7,8,10,11,12,13,14,15,16,17,18,19,21", //35
         "deixa pra lá", //36
         "última vez que você usou o nostalgiaWave", //37
         "arraste até a opção que você deseja", //38
         "primavera", //39
         "verão", //40
         "outono", //41
         "inverno", //42
         "início", //43
         "meio", //44
         "fim", //45
         "jan", //46
         "fev", //47
         "mar", //48
         "abr", //49
         "mai", //50
         "jun", //51
         "jul", //52
         "ago", //53
         "set", //54
         "out", //55
         "nov", //56
         "dez", //57
         "janeiro", //58
         "fevereiro", //59
         "março", //60
         "abril", //61
         "maio", //62
         "junho", //63
         "julho", //64
         "agosto", //65
         "setembro", //66
         "outubro", //67
         "novembro", //68
         "dezembro", //69
         "depois de 2014, por favor", //70
         "antes disso, por favor :)", //71
         "entre 2014 e hoje, por favor", //72
         "desculpe, tente novamente, por favor", //73
         "muito obrigado(a)!", //74
         "ops!", //75
         `algo não funcionou<br>tente pesquisar novamente; talvez seja melhor deixar sua busca menos específica`, //76
         "tudo assistido", //77
         "você assistiu a todos os vídeos desta busca", //78
         "ainda carregando", //79
         "mais vídeos chegarão em breve; tente rolar a tela para vê-los", //80
         "✅ -> ❌", //81
         "❌ -> ✅", //82
         "mantenha pressionado novamente para alternar a velocidade 2x", //83
         "anúncio", //84
         "produto de 🇸🇱", //85
         "tela cheia", //86
         "sair deste menu", //87
         "créditos", //88
         "ou clique no menu '𐄛' --> 'instalar aplicativo'", //89
         "ou clique no menu '𐄛' --> 'aplicativos' --> 'instalar este site como um aplicativo'", //90
         "ou clique no menu '𐄛' --> 'transmitir, salvar e compartilhar' --> 'instalar aplicativo'", //91
         "ou clique no menu de compartilhamento --> 'adicionar ao dock'", //92
         "ou clique no menu de compartilhamento --> 'instalar aplicativo' ou 'adicionar à tela inicial'", //93
         "clique no menu de compartilhamento --> adicionar à tela inicial", //94
         "não tenho certeza de como fazer isso no seu navegador, <br> mas procure por um botão como 'adicionar à tela inicial' ou 'instalar aplicativo' no menu de compartilhamento ou no menu do navegador e clique nele", //95
         "clique em 'instalar nostalgiaWave'<br>", //96
         "clique neste botão <br> <button id='nstfirefoxfullscreen'>「 」</button>", //97
         "criado por ddyson bang-ura (também conhecido como peiLamed / פילמד) <br><br> com a ajuda do stack overflow e um pouco de depuração por ia <br><br> design por peiLamed <br><br> produto de serra leoa 🇸🇱 <br><br> 🇵🇸🇸🇩🇨🇩🇭🇹🇵🇬",
         "ver instruções",
         "「」 | 『』 | tela cheia disponível",
         "use-me em vez disso :)",
         "compartilhar vídeo",
         "seu vídeo está carregando",
         "obrigado :)", "copiado, obrigado por compartilhar :)",
         "aproveite esta viagem ao passado",
         "o compartilhamento não funciona no seu navegador <br> use 'abrir vídeo' e compartilhe a partir de lá",
         "buscar itens semelhantes",
         "histórico de buscas",
         "buscar novamente",
         "buscando...",
         "o compartilhamento não funcionou",
         "selecione este link e copie-o :)",
         "ah, e lembre-se: estes dados serão perdidos se você (___). <br> para salvar seus dados permanentemente, clique no botão &quot;exportar&quot; e verifique o nome do arquivo :)",
         "excluir este aplicativo",
         "limpar seus dados de navegação",
         "exportar",
         "copie os dados contidos neste arquivo de texto e cole-os no campo de entrada de nome",
         "ao limpar seus dados de navegação ou instalar/reinstalar o nostalgiaWave, copie os dados do arquivo que acabou de ser baixado (incluindo a palavra &quot;nostalgiaWave&quot;) e cole-os no campo de entrada quando for solicitado o seu nome<br>",
         "entendido",
         "exportar nostalgiaWave",
         "para salvar permanentemente",
         "armazenamento cheio :(",
         "tente excluir algumas recordações salvas para liberar espaço.",
         "ano:",
         "criador:",
         "tema:",
         "deslize esta caixa para alternar entre os itens salvos",
         "alterado!",
         "ei!",
         "bem-vindo ao nostalgiaWave, um aplicativo que criei para todos aqueles momentos em que você desejou voltar no tempo",
         "abaixo, diga-me de qual período você sente falta (pode ser algo específico ou não!), mas antes... quem é você?",
         "(clique para pular a pergunta sobre o nome)"
     ],
     "zh": ["by", //0
         "nostalgiaWave", //1
         "peiLamed", //2
         "我该怎么称呼你？<br><span class='nstlower'>输入后请按回车键 ☺️</span>", //3
         "--->", //4
         "用户", //5
         "怀旧", //6
         "你怀念的是哪个时期？<br><span class='nstlower'>（例如：2022年、2023年夏季，或2014年3月至2023年春季）</span>", //7
         "哪位创作者？<br><span class='nstlower'>（可选，点击“-->”按钮可跳过）</span>", //8
         "什么主题？<br><span class='nstlower'>（可选，点击“-->”按钮可跳过）</span>", //9
         "的", //10
         "", //11
         "", //12
         "如果你想保存这份“怀旧”以便日后查看，请在此处命名", //13
         "不命名也没关系", //14
         "正在搜寻你的视频……", //15
         "找到了好多！", //16
         "播放器", //17
         "播放视频", //18
         "加载中……", //19
         "", //20
         "选择这个", //21
         "删除这个", //22
         "查看已保存的“怀旧”内容", //23
         "下一个", //24
         "选项", //25
         "➢", //26
         "更多内容", //27
         "重新搜索", //28
         "打开视频", //29
         "修改名称", //30
         "仅显示未观看视频", //31
         "你好，", //32
         "a-qrzf-ub-kmlpwhdvoc>y", //33
         "abcd_efghijklmn_opqrstudvwxyz_", //34 "0,2,3,4,5,7,8,10,11,12,13,14,15,16,17,18,19,21", //35
         "算了", //36
         "上次使用 nostalgiaWave 的时间", //37
         "将我拖到你想要的选项上", //38
         "春季", //39
         "夏季", //40
         "秋季", //41
         "冬季", //42
         "初", //43
         "中", //44
         "末", //45
         "1月", //46
         "2月", //47
         "3月", //48
         "4月", //49
         "5月", //50
         "6月", //51
         "7月", //52
         "8月", //53
         "9月", //54
         "10月", //55
         "11月", //56
         "12月", //57
         "一月", //58
         "二月", //59
         "三月", //60
         "四月", //61
         "五月", //62
         "六月", //63
         "七月", //64
         "八月", //65
         "九月", //66
         "十月", //67
         "十一月", //68
         "十二月", //69
         "2014年之后，拜托啦", //70
         "再早一点，拜托啦 :)", //71
         "2014年至今，拜托啦", //72
         "抱歉，请再试一次", //73
         "顺便说一句，非常感谢！☺", //74
         "哎呀！", //75
         `出错了<br>请重新搜索，或者尝试放宽搜索条件`, //76
         "全部看完", //77
         "你已经看完了本次搜索结果中的所有视频", //78
         "加载中", //79
         "更多视频即将呈现，试着向下滚动查看", //80
         "✅ -> ❌", //81
         "❌ -> ✅", //82
         "再次长按可切换至 2 倍速", //83
         "广告", //84
         "来自 🇸🇱（塞拉利昂）", //85
         "进入全屏", //86
         "退出此菜单", //87
         "制作人员", //88
         "或点击“𐄛”菜单 --> “安装应用”", //89
         "或点击“𐄛”菜单 --> “应用” --> “将此网站安装为应用”", //90
         "或点击“𐄛”菜单 --> “投屏、保存与分享” --> “安装应用”", //91
         "或点击分享菜单 --> “添加到程序坞 (dock)”", //92
         "或点击分享菜单 --> “安装应用”或“添加到主屏幕”", //93
         "点击分享菜单 --> “添加到主屏幕”", //94
         "我不确定您所用浏览器的具体操作方式，<br>但请在分享菜单或浏览器菜单中寻找类似“添加到主屏幕”或“安装应用”的选项并点击它。", //95
         "点击“安装 nostalgiaWave”<br>", //96
         "点击此按钮 <br> <button id='nstfirefoxfullscreen'>「 」</button>", //97
         "由 ddyson bang-ura（又名 peiLamed / פילמד）制作 <br><br> 感谢 stack overflow 提供的帮助，以及 ai 辅助调试 <br><br> 由 peiLamed 设计 <br><br> 来自塞拉利昂 🇸🇱 <br><br> 🇵🇸🇸🇩🇨🇩🇭🇹🇵🇬",
         "查看指引",
         "「」 | 『』 | 支持全屏",
         "试试用我吧 :)",
         "分享视频",
         "视频正在加载",
         "谢谢 :)", "已复制，感谢分享 :)",
         "重温这段旧时光吧",
         "您的浏览器不支持分享功能 <br> 请选择“打开视频”，然后从那里进行分享",
         "搜索相似内容",
         "搜索历史",
         "再次搜索",
         "正在搜索...",
         "分享失败",
         "选中此链接并复制 :)",
         "顺便提一下，如果您 (___)，这些内容将会消失。 <br> 若要永久保存数据，请点击“导出”按钮并查看文件名 :)",
         "删除此应用",
         "清除浏览数据",
         "导出",
         "复制此文本文件中的数据，并将其粘贴到名称输入栏中",
         "当您清除浏览数据，或安装/重新安装 nostalgiaWave 时，请复制刚才下载的文件中的数据（包含“nostalgiaWave”字样），并在系统询问您的名称时将其粘贴到输入框中<br>",
         "明白了",
         "导出 nostalgiaWave",
         "用于永久保存",
         "存储空间已满 :(",
         "尝试删除一些已保存的内容以释放空间。",
         "年份：",
         "创作者：",
         "主题：",
         "滑动此框以切换已保存的内容",
         "已更改！",
         "嘿！",
         "欢迎来到 nostalgiaWave —— 这是我开发的一款应用，专为您那些想要“穿越回过去”的时刻而打造",
         "请在下方告诉我您怀念的是哪个时期（具体一点或模糊一点都可以！），不过在此之前，请问您怎么称呼？",
         "（点击此处跳过名称询问）"
     ],
     "hi": ["द्वारा", //0
         "नॉस्टेल्जियावेव", //1
         "पेइलामेड", //2
         "मैं आपको क्या कहकर बुलाऊँ? <br><span class='nstlower'>इसके बाद एंटर दबाएँ ☺️</span>", //3
         "--->", //4
         "यूज़र", //5
         "नॉस्टेल्जिया", //6
         "आप किस समय की यादों (नॉस्टेल्जिया) में खोना चाहते हैं?<br><span class='nstlower'>(जैसे 2022, गर्मियों का 2023, या मार्च 2014 - वसंत 2023)</span>", //7
         "कौन सा क्रिएटर?<br><span class='nstlower'>(वैकल्पिक, '-->' बटन से छोड़ें)</span>", //8
         "कौन सा विषय?<br><span class='nstlower'>(वैकल्पिक, '-->' बटन से छोड़ें)</span>", //9
         " का ", //10
         "", //11
         "", //12
         "अगर आप अपनी यादों (नॉस्टेल्जिया) को बाद के लिए सहेजना चाहते हैं, तो यहाँ कोई नाम दें", //13
         "या न भी दें, तो कोई बात नहीं", //14
         "आपके वीडियो ढूँढ रहे हैं", //15
         "इनमें से बहुत सारे", //16
         "प्लेयर", //17
         "यहाँ वीडियो चलते हैं", //18
         "लोड हो रहा है...", //19
         "", //20
         "इसे चुनें", //21
         "इसे हटाएँ", //22
         "सहेजी गई यादें (नॉस्टेल्जिया) देखें", //23
         "अगला", //24
         "विकल्प", //25
         "➢", //26
         "और भी बहुत कुछ", //27
         "फिर से खोजें", //28
         "वीडियो खोलें", //29
         "नाम बदलें", //30
         "केवल न देखे गए वीडियो", //31
         "क्या हाल है, ", //32
         "a-qrzf-ub-kmlpwhdvoc>y", //33
         "abcd_efghijklmn_opqrstudvwxyz_", //34 "0,2,3,4,5,7,8,10,11,12,13,14,15,16,17,18,19,21", //35
         "रहने दो", //36
         "पिछली बार जब आपने नॉस्टेल्जियावेव (nostalgiaWave) का इस्तेमाल किया था", //37
         "मुझे उस विकल्प पर ले जाएं जो आप चाहते हैं", //38
         "वसंत", //39
         "गर्मी", //40
         "पतझड़", //41
         "सर्दी", //42
         "शुरुआत", //43
         "बीच", //44
         "आखिर", //45
         "जनवरी", //46
         "फरवरी", //47
         "मार्च", //48
         "अप्रैल", //49
         "मई", //50
         "जून", //51
         "जुलाई", //52
         "अगस्त", //53
         "सितंबर", //54
         "अक्टूबर", //55
         "नवंबर", //56
         "दिसंबर", //57
         "जनवरी", //58
         "फरवरी", //59
         "मार्च", //60
         "अप्रैल", //61
         "मई", //62
         "जून", //63
         "जुलाई", //64
         "अगस्त", //65
         "सितंबर", //66
         "अक्टूबर", //67
         "नवंबर", //68
         "दिसंबर", //69
         "2014 के बाद, प्लीज़", //70
         "पहले का, प्लीज़ :)", //71
         "2014 से अब तक के बीच, प्लीज़", //72
         "माफ़ करना, फिर से कोशिश करें", //73
         "बहुत-बहुत धन्यवाद! ☺", //74
         "ओह!", //75
         `कुछ काम नहीं कर रहा है<br>फिर से खोजने की कोशिश करें, शायद अपनी खोज को थोड़ा और सामान्य (less specific) बनाएं`, //76
         "सब देख लिया", //77
         "आपने इस खोज के लिए सभी वीडियो देख लिए हैं", //78
         "अभी भी लोड हो रहा है", //79
         "और वीडियो जल्द ही आएंगे, उन्हें देखने के लिए स्क्रॉल करें", //80
         "✅ -> ❌", //81
         "❌ -> ✅", //82
         "2x स्पीड टॉगल करने के लिए फिर से दबाकर रखें", //83
         "विज्ञापन", //84
         "🇸🇱 का प्रोडक्ट", //85
         "फुलस्क्रीन करें", //86
         "इस मेनू से बाहर निकलें", //87
         "क्रेडिट्स", //88
         "या '𐄛' मेनू पर क्लिक करें --> 'ऐप इंस्टॉल करें'", //89
         "या '𐄛' मेनू पर क्लिक करें --> 'ऐप्स' --> 'इस साइट को ऐप की तरह इंस्टॉल करें'", //90
         "या '𐄛' मेनू पर क्लिक करें --> 'कास्ट, सेव और शेयर करें' --> 'ऐप इंस्टॉल करें'", //91
         "या शेयर मेनू पर क्लिक करें --> 'डॉक में जोड़ें'", //92
         "या शेयर मेनू पर क्लिक करें --> 'ऐप इंस्टॉल करें' या 'होम स्क्रीन पर जोड़ें'", //93
         "शेयर मेनू पर क्लिक करें --> होम स्क्रीन पर जोड़ें", //94
         "मुझे ठीक से नहीं पता कि आपके ब्राउज़र में यह कैसे होगा <br> लेकिन शेयर मेनू या ब्राउज़र मेनू में 'होम स्क्रीन पर जोड़ें' या 'ऐप इंस्टॉल करें' जैसा कोई बटन खोजें और उस पर क्लिक करें", //95
         "'nostalgiaWave इंस्टॉल करें' पर क्लिक करें <br>", //96
         "इस बटन को दबाएं <br> <button id='nstfirefoxfullscreen'>「 」</button>", //97
         "ddyson bang-ura (उर्फ peiLamed / פילמד) द्वारा बनाया गया <br><br> स्टैक ओवरफ्लो (stack overflow) से मदद और थोड़ी ai डिबगिंग <br><br> peiLamed द्वारा डिज़ाइन किया गया <br><br> सिएरा लियोन 🇸🇱 का प्रोडक्ट <br><br> 🇵🇸🇸🇩🇨🇩🇭🇹🇵🇬",
         "निर्देश देखें",
         "「」 | 『』 | फुलस्क्रीन उपलब्ध है",
         "इसके बजाय मेरा उपयोग करें :)",
         "वीडियो शेयर करें",
         "आपका वीडियो लोड हो रहा है",
         "धन्यवाद :)", "कॉपी कर लिया, शेयर करने के लिए धन्यवाद :)",
         "पुरानी यादों के इस सफर का मज़ा लें",
         "आपके ब्राउज़र पर शेयर करने का विकल्प काम नहीं कर रहा है <br> 'ओपन वीडियो' (वीडियो खोलें) का इस्तेमाल करें और फिर वहाँ से शेयर करें",
         "ऐसा ही कुछ और खोजें",
         "खोज का इतिहास (सर्च हिस्ट्री)",
         "फिर से खोजें",
         "खोजा जा रहा है...",
         "शेयर नहीं हो पाया",
         "इस लिंक को चुनें और कॉपी करें :)",
         "वैसे, अगर आप (___) करते हैं, तो ये हट जाएँगे। <br> अपने डेटा को हमेशा के लिए सुरक्षित रखने के लिए, 'एक्सपोर्ट' बटन दबाएँ और फ़ाइल का नाम देख लें :)",
         "इस ऐप को हटाएँ (डिलीट करें)",
         "अपना ब्राउज़िंग डेटा साफ़ करें",
         "एक्सपोर्ट करें",
         "इस टेक्स्ट फ़ाइल के अंदर मौजूद डेटा को कॉपी करें और नाम डालने वाली जगह (नेम एंट्री बार) में पेस्ट करें",
         "जब आप अपना ब्राउज़िंग डेटा साफ़ करते हैं या 'नॉस्टेल्जियावेव' (nostalgiaWave) को इंस्टॉल/रीइंस्टॉल करते हैं, तो अभी डाउनलोड हुई फ़ाइल का डेटा कॉपी करें (जिसमें 'nostalgiaWave' शब्द भी शामिल है) और जब ऐप आपसे आपका नाम पूछे, तो उसे इनपुट बॉक्स में पेस्ट कर दें<br>",
         "समझ गया",
         "'नॉस्टेल्जियावेव' (nostalgiaWave) को एक्सपोर्ट करें",
         "हमेशा के लिए सुरक्षित रखने के लिए",
         "स्टोरेज भर गया है :(",
         "जगह खाली करने के लिए, कुछ पुरानी यादों (nostalgias) को हटाकर देखें।",
         "साल:",
         "बनाने वाला:",
         "विषय:",
         "पुरानी यादों को देखने के लिए इस बॉक्स को स्वाइप करें",
         "बदल गया!",
         "अरे!",
         "'नॉस्टेल्जियावेव' (nostalgiaWave) में आपका स्वागत है! यह ऐप मैंने उन पलों के लिए बनाया है, जब आप वापस बीते समय में जाना चाहते हैं",
         "नीचे आप मुझे बता सकते हैं कि आपको किस समय की याद आती है (आप चाहें तो कोई खास समय बता सकते हैं, या बस ऐसे ही बता सकते हैं!), लेकिन सबसे पहले, आप कौन हैं?",
         "(नाम बताने वाला सवाल छोड़ने के लिए यहाँ क्लिक करें)"
     ],
     "am": ["በ", //0
         "nostalgiaWave", //1
         "peiLamed", //2
         "ምን ብዬ ልጥራህ/ልጥራሽ? <br><span class='nstlower'>ከጻፉ በኋላ 'enter'ን ይጫኑ ☺️</span>", //3
         "--->", //4
         "ተጠቃሚ", //5
         "ናፍቆት (nostalgia)", //6
         "የትኛውን ጊዜ ነው የሚናፍቁት?<br><span class='nstlower'>(ለምሳሌ፦ 2022፣ የበጋው 2023፣ ወይም ከመጋቢት 2014 - እስከ ጸደይ 2023)</span>", //7
         "የትኛው ፈጣሪ (creator)?<br><span class='nstlower'>(አማራጭ ነው፤ በ&quot;-->&quot; ቁልፍ መዝለል ይቻላል)</span>", //8
         "የትኛው ርዕስ?<br><span class='nstlower'>(አማራጭ ነው፤ በ&quot;-->&quot; ቁልፍ መዝለል ይቻላል)</span>", //9
         " የ", //10
         "", //11
         "", //12
         "ናፍቆትዎን ለሌላ ጊዜ ማስቀመጥ ከፈለጉ፣ እዚህ ስም ይስጡት", //13
         "ካልፈለጉም ችግር የለውም", //14
         "ቪዲዮዎችዎን በመፈለግ ላይ...", //15
         "በርካታ ቪዲዮዎች አሉ", //16
         "ማጫወቻ", //17
         "ቪዲዮዎችን ያጫውታል", //18
         "በመጫን ላይ...", //19
         "", //20
         "ይህንን ይምረጡ", //21
         "ይህንን ይሰርዙ", //22
         "የተቀመጡ ናፍቆቶችን ይመልከቱ", //23
         "ቀጣዩ", //24
         "አማራጮች", //25
         "➢", //26
         "ተጨማሪ", //27
         "እንደገና ይፈልጉ", //28
         "ቪዲዮውን ይክፈቱ", //29
         "ስም ይቀይሩ", //30
         "ያልታዩ ቪዲዮዎች ብቻ", //31
         "እንዴት ነህ/ነሽ፣ ", //32
         "a-qrzf-ub-kmlpwhdvoc>y", //33
         "abcd_efghijklmn_opqrstudvwxyz_", //34 "0,2,3,4,5,7,8,10,11,12,13,14,15,16,17,18,19,21", //35
         "አይሁን/ተወው", //36
         "nostalgiaWaveን ለመጨረሻ ጊዜ የተጠቀምክበት ጊዜ", //37
         "ወደፈለግከው አማራጭ ጎትተህ ውሰደኝ", //38
         "ጸደይ", //39
         "በጋ", //40
         "መፀው", //41
         "ክረምት", //42
         "መጀመሪያ አካባቢ", //43
         "መሃል አካባቢ", //44
         "መጨረሻ አካባቢ", //45
         "ጃን", //46
         "ፌብ", //47
         "ማር", //48
         "ኤፕ", //49
         "ሜይ", //50
         "ጁን", //51
         "ጁል", //52
         "ኦገ", //53
         "ሴፕ", //54
         "ኦክ", //55
         "ኖቬ", //56
         "ዲሴ", //57
         "ጃንዋሪ", //58
         "ፌብሩዋሪ", //59
         "ማርች", //60
         "ኤፕሪል", //61
         "ሜይ", //62
         "ጁን", //63
         "ጁላይ", //64
         "ኦገስት", //65
         "ሴፕቴምበር", //66
         "ኦክቶበር", //67
         "ኖቬምበር", //68
         "ዲሴምበር", //69
         "ከ2014 በኋላ፣ እባክህ", //70
         "ከዚህ ቀደም፣ እባክህ :)", //71
         "በ2014 እና በአሁን ጊዜ መካከል፣ እባክህ", //72
         "ይቅርታ፣ እንደገና ሞክር፣ እባክህ", //73
         "በጣም አመሰግናለሁ ☺", //74
         "ወይኔ!", //75
         `አንድ ነገር በትክክል አልሰራም<br>እንደገና ለመፈለግ ሞክር፤ ምናልባት የፍለጋ መስፈርትህን ትንሽ ሰፋ ማድረግ (አጠቃላይ ማድረግ) ትችል ይሆናል`, //76
         "ሁሉም ታይተዋል", //77
         "ለዚህ ፍለጋ የሚሆኑ ቪዲዮዎችን በሙሉ ተመልክተሃል", //78
         "አሁንም በመጫን ላይ", //79
         "ተጨማሪ ቪዲዮዎች በቅርቡ ይመጣሉ፤ ለማየት ወደ ታች ይሸብልሉ", //80
         "✅ -> ❌", //81
         "❌ -> ✅", //82
         "የቪዲዮ ፍጥነትን በእጥፍ (2x) ለማድረግ ወይም ለመመለስ እንደገና ተጭነው ይያዙ", //83
         "ማስታወቂያ", //84
         "ከሴራሊዮን 🇸🇱 የመጣ", //85
         "ሙሉ ስክሪን ያድርጉ", //86
         "ከዚህ ምናሌ ይውጡ", //87
         "ክሬዲቶች (አዘጋጆች)", //88
         "ወይም የ'𐄛' ምናሌን ተጭነው --> 'መተግበሪያን ጫን' (install app) የሚለውን ይምረጡ", //89
         "ወይም የ'𐄛' ምናሌን ተጭነው --> 'መተግበሪያዎች' (apps) --> 'ይህንን ድረ-ገጽ እንደ መተግበሪያ ጫን' የሚለውን ይምረጡ", //90
         "ወይም የ'𐄛' ምናሌን ተጭነው --> 'cast, save, and share' --> 'መተግበሪያን ጫን' የሚለውን ይምረጡ", //91
         "ወይም የማጋሪያ (share) ምናሌውን ተጭነው --> 'ወደ መተግበሪያ አሞሌ (dock) አክል' የሚለውን ይምረጡ", //92
         "ወይም የማጋሪያ (share) ምናሌውን ተጭነው --> 'መተግበሪያን ጫን' ወይም 'ወደ መነሻ ስክሪን አክል' የሚለውን ይምረጡ", //93
         "የማጋሪያ (share) ምናሌውን ተጭነው --> 'ወደ መነሻ ስክሪን አክል' የሚለውን ይምረጡ", //94
         "በእርስዎ የኢንተርኔት መተግበሪያ (browser) ላይ እንዴት እንደሚደረግ በትክክል እርግጠኛ አይደለሁም፤ <br> ነገር ግን በማጋሪያ ምናሌው ወይም በብሮውዘር ምናሌው ውስጥ 'ወደ መነሻ ስክሪን አክል' (add to homescreen) ወይም 'መተግበሪያን ጫን' (install app) የሚል አማራጭ ይፈልጉና ይጫኑት", //95
         "'install nostalgiaWave' የሚለውን ይጫኑ <br>", //96
         "ይህንን ቁልፍ ይጫኑ <br> <button id='nstfirefoxfullscreen'>「 」</button>", //97
         "በ ddyson bang-ura (ወይም peiLamed / פילמד) የተሰራ <br><br> ከ stack overflow የተገኘ እገዛ እና በ ai (አርቲፊሻል ኢንተለጀንስ) የታገዘ የስህተት ማስተካከያ <br><br> በ peiLamed የተነደፈ <br><br> ከሴራሊዮን 🇸🇱 የመጣ <br><br> 🇵🇸🇸🇩🇨🇩🇭🇹🇵🇬",
         "መመሪያዎችን ይመልከቱ",
         "「」 | 『』 | ሙሉ ስክሪን ይቻላል",
         "በምትኩ እኔን ይጠቀሙ :)",
         "ቪዲዮውን ያጋሩ",
         "ቪዲዮዎ እየተጫነ ነው",
         "አመሰግናለሁ :)", "ተገለበጠ፣ ስላጋራኸን አመሰግናለሁ :)",
         "ይህንን የድሮ ትዝታ ይደሰቱበት",
         "በእርስዎ የኢንተርኔት መተግበሪያ (browser) ላይ ማጋራት አልተቻለም፤ <br> 'ቪዲዮውን ክፈት' (open video) የሚለውን ተጠቅመው ከዚያ ማጋራት ይችላሉ",
         "ተመሳሳይ ይፈልጉ",
         "የፍለጋ ታሪክ",
         "እንደገና ይፈልጉ",
         "በመፈለግ ላይ...",
         "ማጋራት አልተሳካም",
         "ይህንን ሊንክ ይምረጡና ይቅዱት :)",
         "በነገራችን ላይ፣ (___) ካደረጉ እነዚህ ይጠፋሉ። <br> መረጃዎን በቋሚነት ለማስቀመጥ፣ &quot;export&quot; (ወደ ውጭ ላክ) የሚለውን ቁልፍ ይጫኑና የፋይሉን ስም ይመልከቱ :)",
         "ይህንን መተግበሪያ ይሰርዙ",
         "የኢንተርኔት አጠቃቀም መረጃዎን (browsing data) ያጽዱ",
         "ወደ ውጭ ላክ (export)",
         "በዚህ የጽሁፍ ፋይል ውስጥ ያለውን መረጃ ይቅዱና ስም በሚያስገቡበት ቦታ ላይ ይለጥፉት",
         "የኢንተርኔት አጠቃቀም መረጃዎን ሲያጸዱ ወይም nostalgiaWaveን ሲጭኑ (ወይም እንደገና ሲጭኑ)፣ አሁን የወረደውን ፋይል መረጃ ይቅዱ (&quot;nostalgiaWave&quot; የሚለውን ቃል ጨምሮ)፤ ከዚያም ስምዎን ሲጠይቅዎት በተዘጋጀው ሳጥን ውስጥ ይለጥፉት<br>",
         "ገባኝ",
         "nostalgiaWaveን ወደ ውጭ ላክ (export)",
         "በቋሚነት ለማስቀመጥ",
         "ማከማቻው ሞልቷል :(",
         "ቦታ ለማስለቀቅ፣ ያስቀመጧቸውን አንዳንድ ትዝታዎች (nostalgias) ለመሰረዝ ይሞክሩ።",
         "ዓመት:",
         "ፈጣሪ:",
         "ርዕስ:",
         "ያስቀመጧቸውን ነገሮች ለማየት ይህንን ሳጥን ወደ ጎን ይጎትቱ (swipe)",
         "ተቀይሯል!",
         "ሄይ!", //130
         "ወደ nostalgiaWave እንኳን በደህና መጡ፤ ይህ መተግበሪያ የተፈጠረው ወደ ኋላ መመለስ ለሚፈልጉባቸው ጊዜያት ሁሉ ታስቦ ነው", //131
         "ከታች ባለው ቦታ ላይ፣ ናፍቆት የሚሰማዎትን የጊዜ ወቅት ይንገሩኝ (በዝርዝር ወይም በአጠቃላይ መግለጽ ይችላሉ!)፤ ነገር ግን ከዚያ በፊት፣ እርስዎ ማን ነዎት?", //132
         "(ስምዎን የሚጠይቀውን ክፍል ለመዝለል እዚህ ይጫኑ)"
     ],
     "zgh": ["ⵙⵖⵓⵔ", //0. 
         "ⴰⵃⵔⵉⵛ ⵏ ⵜⵎⴻⵖⵔⴰ", //1. 
         "ⴱⵉⵍⴰⵎⴻⴷ", //2. 
         "ⵎⴰⵛⴰ ⴰⴷ ⴰⴽ ⵙⵙⵉⵖⵖ? <ⴱⵔ><span class='nstlower'>ⵙⴽⵔ ⴻⵏⵜⴻⵔ ⴷⴼⴼⵉⵔ ☺️</span>", //3. 
         "--->", //4. 
         "ⴰⵙⴻⵇⴷⴰⵛ", //5. 
         "ⴰⵃⵓⵍⴼⵓ", //6. 
         "ⴷ ⴰⵛⵓ ⵏ ⵜⴰⵍⵍⵉⵜ ⵏ ⵡⴰⴽⵓⴷ ⵉ ⵜⵃⴻⵎⵎⵍⴻⴹ? ",
         "ⴷ ⴰⵛⵓ ⵏ ⵓⵙⵏⵓⵍⴼⵓ?<ⴱⵔ><span ⵛⵍⴰⵙⵙ='nstlower'>(ⴷ ⴰⵢⴻⵏ ⵉⵅⵓⵚⵚⴻⵏ, ⵣⴻⵍ ⵙ &quot;-->&quot; ⵜⵇⴼⵉⵍⵜ)</span>", //8. 
         "ⴷ ⴰⵛⵓ ⵏ ⵓⵙⴻⵏⵜⴻⵍ?<ⴱⵔ><span class='nstlower'>(ⴷ ⴰⵢⴻⵏ ⵉⵅⵓⵚⵚⴻⵏ, ⵣⵣⴻⵍ ⵙ &quot;-->&quot; ⵜⵇⴼⵉⵍⵜ)</span>", //9. 
         "ⵏ", //10 
         "", //11 
         "", //12 
         "ⵎⴰ ⵜⴻⴱⵖⵉⴹ ⴰⴷ ⵜⴻⵙⵙⴻⵍⴽⴻⴹ ⵍⵃⵉⵔⵉⴽ ⵉ ⵙⴷⴰⵜ, ⵙⴻⵎⵎⵉⵜⵜ ⴷⴰⴳⵉ", //13 
         "ⵏⴻⵖ ⴰⵍⴰ, ⴷ ⴰⵢⴻⵏ ⵢⴻⵍⵀⴰⵏ", //14 
         "ⴰⵙⴼⴻⴹ ⵏ yividyutenik", //15 
         "ⴰⵟⴰⵙ ⵏ 'ⴻⵎ", //16 
         "ⴰⵎⵢⵓⵔⴰⵔ", //17 
         "ⵜⵙ ⵢⴻⵜⵜⵓⵔⴰⵔ tividyutin", //18 
         "ⴰⵄⴻⴱⴱⵓⴹ...", //19 
         "", //20 
         "ⴼⵔⴻⵏⴷ ⵡⵉⵏⵏⴰ", //21 
         "ⴽⴽⴻⵙⴷ ⵡⵉⵏⵏⴰ", //22 
         "ⵥⴻⵔ ⵍⵃⵉⵔ ⵢⴻⵜⵜⵡⴰⵙⴻⵍⴽⴻⵏ", //23 
         "ⵡⵉⵏ ⵉ ⴷⵉⵜⴻⴷⴷⵓⵏ", //24 
         "ⵉⴹⵔⵉⵙⴻⵏ", //25 
         "➢", //26 
         "ⵓⴳⴰⵔ ⵏ ⵜⵙ", //27 
         "ⵏⴰⴷⵉ ⵜⵉⴽⴽⴻⵍⵜ ⵏⵏⵉⴹⴻⵏ", //28 
         "ⵍⴷⵉ vidyu", //29 
         "ⴱⴻⴷⴷⴻⵍ ⵉⵙⴻⵎ", //30 
         "vids ⵓⵔ ⵏⴻⵜⵜⵡⴰⵥⴻⵔ ⴰⵔⴰ ⴽⴰⵏ", //31 
         "ⴷ ⴰⵛⵓ ⵢⴻⵍⵀⴰⵏ, ", //32 
         "ⴰ-ⵇⵔⵣⴼ-ⵓⴱ-ⴽⵎⵍⵒⵡⵀⴷⵧⵛ>ⵢ", //33 
         "ⴰⴱⵛⴷ_ⴻⴼⵖⵉⵊⴽⵍⵎⵏ_ⵓⴱⵇⵔⵙⵜⵓⴷⵡⵅⵢⵣ_", //34 
         "0,2,3,4,5,7,8,10,11,12,13,14,15,16,17,18,19,21", //35 
         "ⵓⵔ ⵜⵃⴻⵇⵇⴻⴹ ⴰⵔⴰ", //36 
         "ⵜⵉⴽⴽⴻⵍⵜ ⵜⴰⵏⴻⴳⴳⴰⵔⵓⵜ ⵉⴷⴻⴳ ⵜⴻⵙⵇⴻⴷⵛⴻⴹ nostalgiaWave", //37 
         "ⵊⴻⵔⵔⴻⴹⵉⵢⵉ ⵖⴻⵔ ⵜⴼⴻⵔⵏⵉⵜ ⵉ ⵜⴻⴱⵖⵉⴹ", //38 
         "ⵜⴰⴼⵙⵓⵜ", //39 
         "ⴰⵏⴻⴱⴷⵓ", //40 
         "ⴰⵖⴻⵍⵍⵓⴳ", //41 
         "ⵜⴰⴳⵔⴻⵙⵜ", //42 
         "ⴰⵡⴰⵍ", //43 
         "ⵜⴰⵍⴻⵎⵎⴰⵙⵜ", //44 
         "ⴰⵄⴻⵟⵟⴰⵔ", //45 
         "ⵢⴻⵏⵏⴰⵢⴻⵔ", //46 
         "ⴼⵓⵕⴰⵕ", //47 
         "ⵎⴰⵔ", //48 
         "ⴰⴱⵔⵉⵔ", //49 
         "ⵢⴻⵣⵎⴻⵔ", //50 
         "ⵢⵓⵏⵢⵓ", //51 
         "ⵢⵓⵍⵢⵓ", //52 
         "ⵖⵓⵛⵜ", //53 
         "ⴰⵙⴻⴱⵜⴻⵔ", //54 
         "ⵜⵓⴱⴻⵔ", //55 
         "ⵏⵡⴻⵎⴱⴻⵕ", //56 
         "ⴷⵓⵊⴻⵎⴱⴻⵔ", //57 
         "ⵢⴻⵏⵏⴰⵢⴻⵔ", //58 
         "ⴼⵓⵔⴰⵔ", //59 
         "ⵎⴻⵖⵔⴻⵙ", //60 
         "ⵢⴻⴱⵔⵉⵔ", //61 
         "ⵢⴻⵣⵎⴻⵔ", //62 
         "ⵢⵓⵏⵢⵓ", //63 
         "ⵢⵓⵍⵢⵓ", //64 
         "ⵖⵓⵛⵜ", //65 
         "ⵛⵜⴻⵎⴱⴻⵔ", //66 
         "ⵜⵓⴱⴻⵔ", //67 
         "ⵏⵡⴻⵎⴱⴻⵕ", //68 
         "ⴷⵓⵊⴻⵎⴱⴻⵕ", //69 
         "2014 ⵢⴻⵣⵔⵉⵏ ⵙ ⵍⵅⵉⵔ", //70 
         "ⵣⵉⴽ, ⵄⴰⴼⴰⴽ :)", //71 
         "ⴳⴰⵔ 2014 - ⵜⵓⵔⴰ ⵙ ⵍⵅⵉⵔ", //72 
         "ⵙⵙⵓⵔⴻⴼⵉⵢⵉ, ⵄⵔⴻⴹ ⵜⵉⴽⴽⴻⵍⵜ ⵏⵏⵉⴹⴻⵏ ⵙ ⵍⵅⵉⵔ", //73 
         "ⵜⵢⵙⵎ ⴱⵜⵡ ☺", //74 
         "ⴰⵀ!", //75 
         `ⴽⵔⴰ ⵓⵔ ⵉⵅⴻⴷⴷⴻⵎ ⴰⵔⴰ<ⴱⵔ>ⵄⵔⴻⴹ ⴰⵏⴰⴷⵉ ⵜⵉⴽⴽⴻⵍⵜ ⵏⵏⵉⴹⴻⵏ, ⴰⵀⴰⵜ ⵄⵔⴻⴹ ⴰⴷ ⵜⵉⴷⵜⴻⵔⵔⴻⴹ ⴷ ⴰⵏⴰⴷⵉⵉⵏⴻⴽ /ⵏⴱⵔ`, //76 
         "ⴰⴽⴽ ⵜⵜⵡⴰⵍⵉⵏ", //77 
         "ⵜⵡⴰⵍⴰⴹ ⴰⴽⴽ tividyutin ⵏ ⵓⵏⴰⴷⵉⴰ", //78 
         "ⵎⴰⵣⴰⵍ ⵢⴻⵜⵜⵡⴰⵛⴰⵔⵔⴻⴳ", //79 
         "ⴰⴷ ⴷⴰⵡⴹⴻⵏ ⵓⴳⴰⵔ ⵏ yividyuten ⵓⵔ ⵜⵜⵄⴻⵟⵟⵉⵍⴻⵏ ⴰⵔⴰ, ⵄⵔⴻⴹ ⴰⴷ ⵜⵜⴻⴹⴼⴻⵕⴻⴹ ⴰⴽⴽⴻⵏ ⴰⴷ ⵜⴻⵏⵜⵡⴰⵍⵉⴹ", //80 
         "✅ -> ❌", //81 
         "❌ -> ✅", //82 
         "ⵟⵟⴻⴼ ⵜⵉⴽⴽⴻⵍⵜ ⵏⵏⵉⴹⴻⵏ ⴰⴽⴽⴻⵏ ⴰⴷ ⵜⴱⴻⴷⴷⴻⵍⴻⴹ ⵜⴰⵣⵣⵍⴰ ⵏ 2x", //83 
         "ⴰⵙⵎⴻⵍ", //84 
         "ⴰⴼⴰⵔⵉⵙ ⵏ 🇸🇱", //85 
         "ⵔⵓⵃ ⵙ ⵍⴻⴽⵎⴰⵍⵉⵙ", //86 
         "ⴼⴼⴻⵖ ⵙⴻⴳ ⵓⵎⴻⵏⵏⵓⵖⴰ", //87 
         "ⵜⵉⵡⵙⵉⵡⵉⵏ", //88 
         "ⵏⴻⵖ ⵜⵜⴻⴽⵙⴻⴹ ⵖⴻⴼ ⵓⵎⴻⵏⵏⵓⵖ 'm' --> 'ⵙⴱⴻⴷⴷ ⴰⵀⵉⵍ'", //89 
         "ⵏⴻⵖ ⵜⵜⴻⴽⵙⴻⴹ ⵖⴻⴼ ⵓⵎⴻⵏⵏⵓⵖ '' --> 'apps' --> 'ⵙⴱⴻⴷⴷ ⴰⴷⴻⴳⴰ ⴷ ⴰⵙⴻⵍⴽⵉⵎ'", //90 
         "ⵏⴻⵖ ⵜⵜⴻⴽⵙⴻⴹ ⵖⴻⴼ ⵓⵎⴻⵏⵏⵓⵖ '𐄛' --> 'ⵙⴱⴻⴷⴷ, ⵃⵔⴻⵣ, ⵓ ⴱⴹⵓ' --> 'ⵙⴱⴻⴷⴷ ⴰⵀⵉⵍ'", //91 
         "ⵏⴻⵖ ⵜⵜⴻⴽⵙⴻⴹ ⵖⴻⴼ ⵓⵎⵓⵖ ⵏ ⵓⴱⴹⵓ --> 'ⵔⵏⵓ ⵖⴻⵔ ⵓⵙⵎⴻⵍ'", //92 
         "ⵏⴻⵖ ⵜⵜⴻⴽⵙⴻⴹ ⵖⴻⴼ ⵓⵎⴻⵏⵏⵓⵖ ⵏ ⵓⴱⴹⵓ --> 'ⵙⴱⴻⴷⴷ ⴰⵀⵉⵍ' ⵏⴻⵖ 'ⵔⵏⵓ ⵖⴻⵔ ⵓⵙⵎⴻⵍ ⵏ ⵓⵅⵅⴰⵎ' ", //93 
         "ⴽⵏⴻⴷ ⵖⴻⴼ ⵓⵎⴻⵏⵏⵓⵖ ⵏ ⵓⴱⴹⵓ --> ⵔⵏⵓ ⵖⴻⵔ ⵓⵙⵎⴻⵍ ⵏ ⵓⵅⵅⴰⵎ", //94 
         "ⵓⵔ ⵥⵔⵉⵖ ⴰⵔⴰ ⴰⴽⴽⴻⵏ ⵉⵡⴰⵜⴰ ⴰⵎⴻⴽ ⴰⵔⴰ ⵜⵅⴻⴷⵎⴻⴹ ⴷⴻⴳ ⵓⵙⴻⵍⴽⵉⵎⵉⴽ <ⴱⵔ> ⵎⴰⵛⴰ ⵏⴰⴷⵉ ⵖⴻⴼ ⵜⵎⴻⵥⴷⵉⵜ 'ⴰⴷⴷ to homescreen'-ⴻⵙⵇⵓⴻ ⵏⴻⵖ 'ⵙⴱⴻⴷⴷ app'-ⴻⵙⵇⵓⴻ ⴷⴻⴳ ⵓⵎⵓⵖ ⵏ ⵜⴱⴰⴹⵏⵉⵜ ⵏⴻⵖ ⴰⵎⵓⵖ ⵏ ⵓⵙⴻⵍⴽⵉⵎ ⵓ ⵜⵜⴻⴽⵙⴻⴹ ⵖⴻⴼ ⵡⴰⵢⴰ", //95 
         "ⴽⵏⴻⴷ 'ⵙⴱⴻⴷⴷ ⵜⵉⵡⴰⵛⵓⵍⵜ ⵏ ⵓⵙⵎⴻⴽⵜⵉ'<ⴱⵔ>", //96 
         "ⵟⵟⴻⴼ ⵜⴰⵖⴻⵛⵜⴰ <ⴱⵔ> <ⵉⴷ ⵏ ⵜⵖⴻⵛⵜ='ⵏⵙⵜfirefoxasekkilakemmali'>「 」</ⵜⴰⵖⴻⵛⵜ>", //97 
         "ⵢⴻⵅⴷⴻⵎⵉⵜⵉⴷ ⴷⴷⵢⵙⵓⵏ ⴱⴰⵏⴳⵓⵔⴰ (ⴰⴽⴰ peiLamed / פילמד) <ⴱⵔ><ⴱⵔ> ⵜⴰⵍⵍⴻⵍⵜ ⵙⴻⴳ ⵓⵙⴼⵓⴳⴻⵍ ⵏ ⵜⵎⴻⵥⴷⵉⵜ ⴷ ⵛⵡⵉⵟ ⵏ ⵓⵙⵏⴻⴼⵍⵉ ⵏ ⴰⵉ <ⴱⵔ><ⴱⵔ> ⵉ ⴷⵢⴻⵙⵏⵓⵍⴼⴰ peiLamed <ⴱⵔ><ⴱⵔ> ⴰⴼⴰⵔⵉⵙⴻⵏ ⵏ sierra leone 🇸🇱 <ⴱⵔ><ⴱⵔ> 🇵🇸🇸🇩🇨🇩🇭🇹🇵🇬",
         "ⵥⴻⵔ ⵜⵉⵡⵡⵓⵔⴰ",
         "「」 | 『』 | ⴰⵙⴻⴽⴽⵉⵍ ⴰⴽⴽ ⵢⴻⵍⵍⴰ",
         "ⵙⵙⴻⵇⴷⴻⵛⵉⵢⵉ ⴷⴻⴳ ⵓⵎⴹⵉⵇⵉⵙ :)",
         "ⴱⴹⵓ vidyu",
         "ⴰⴹⵔⵉⵙⵉⴽ ⵢⴻⵜⵜⵡⴰⴽⴽⴻⵙ",
         "ⵜⴰⵏⴻⵎⵎⵉⵔⵜ :)",
         "ⵢⴻⵙⵏⵓⵍⴼⴰⴷ ⵜⵀⵅ 4 ⵏ ⵜⴱⴰⴹⵏⵉⵜ :)",
         "ⵃⴻⵎⵎⴻⵍ ⵍⴱⵓⵎⴱⴰⵜⴰ ⵙⴻⴳ ⵡⴰⵢⴻⵏ ⵢⴻⵣⵔⵉⵏ",
         "ⴰⵙⴻⵎⵔⴻⵙ ⵓⵔ ⵉⵅⴻⴷⴷⴻⵎ ⴰⵔⴰ ⴷⴻⴳ ⵓⵙⴻⵍⴽⵉⵎⵉⴽ <ⴱⵔ> ⵙⵙⴻⵇⴷⴻⵛ 'vidyu ⵢⴻⵍⴷⵉⵏ' ⵙⵢⴻⵏ ⴱⴹⵓ ⵙⴻⴳ ⴷⵉⵏ",
         "ⴰⵏⴰⴷⵉ ⵢⴻⵜⵜⴻⵎⵛⴰⴱⵉⵏ",
         "ⴰⵎⴻⵣⵔⵓⵢ ⵏ ⵓⵏⴰⴷⵉ",
         "ⵏⴰⴷⵉ ⵜⵉⴽⴽⴻⵍⵜ ⵏⵏⵉⴹⴻⵏ",
         "ⴰⵏⴰⴷⵉ...",
         "ⴰⵃⵔⵉⵛ ⵓⵔ ⵉⵅⴻⴷⴷⴻⵎ ⴰⵔⴰ",
         "ⴼⵔⴻⵏ ⴰⵙⴻⵏⵇⴻⴷⴰ ⵓ ⵙⵏⵓⵍⴼⵓⵜ :)",
         "ⴱⵜⵡ ⵡⵉⴳⵉ ⴰⴷ ⴼⴼⵖⴻⵏ ⵎⴰ ⵢⴻⵍⵍⴰ ⵓ (___). <ⴱⵔ> ⴰⴽⴽⴻⵏ ⴰⴷ ⵜⴻⵙⵙⴻⴽⵍⴻⵙⴹ ⵉⵙⴻⴼⴽⴰⵉⵏⴻⴽ ⵉ ⵍⴻⴱⴷⴰ, ⵟⵟⴻⴼ ⵜⴰⵖⴻⵛⵜ &quot;ⴰⵙⴻⴽⵛⴻⵎ&quot; ⵓ ⵖⴻⵔ ⵉⵙⴻⵎ ⵏ ⵓⴼⴰⵢⵍⵓ :)",
         "ⴽⴽⴻⵙ ⴰⵀⵉⵍⴰ",
         "ⵙⴼⴻⴹ ⵉⵙⴻⴼⴽⴰⵉⵏⴻⴽ ⵏ ⵓⴼⴻⵔⴷⵉⵙ",
         "ⴰⵙⵙⵉⴼⵉⴹⴻⵏ",
         "ⵙⵏⵓⵍⴼⵓⴷ ⵉⵙⴻⴼⴽⴰ ⵢⴻⵍⵍⴰⵏ ⴷⴰⵅⴻⵍ ⵏ ⵓⴼⴰⵢⵍⵓⴰⴳⵉ ⵏ ⵓⴹⵔⵉⵙ ⵓ ⴹⴻⴳⴳⴻⵔⵉⵜⴻⵏ ⴷⴻⴳ ⵜⴼⴻⵍⵡⵉⵜ ⵏ ⵓⵙⴻⴽⵛⴻⵎ ⵏ ⵢⵉⵙⴻⵎ",
         "ⵎⵉ ⴰⵔⴰ ⵜⴻⵙⴼⴻⴹ ⵉⵙⴻⴼⴽⴰⵉⵏⴻⴽ ⵏ ⵓⴼⴻⵔⴷⵉⵙ ⵏⴻⵖ ⴰⴷ ⵜⴻⵙⴱⴻⴷⴷⴻⴹ/ⴰⴷ ⵜⴻⵙⴱⴻⴷⴷⴻⴹ nostalgiaWave, ⵙⵏⵓⵍⴼⵓⴷ ⵉⵙⴻⴼⴽⴰ ⵏ ⵓⴼⴰⵢⵍⵓ ⵉ ⴷⵢⴻⴼⴼⵖⴻⵏ ⵜⵓⵔⴰ ⴽⴰⵏ (ⴷⴻⴳⵙⴻⵏ ⴰⵡⴰⵍ &quot;nostalgiaWave&quot;) ⵓ ⴹⴻⴳⴳⴻⵔⵉⵜⴻⵏ ⴷⴻⴳ ⵜⴼⴻⵍⵡⵉⵜ ⵏ ⵓⵙⵎⴻⵍ ⵎⵉ ⴰⵔⴰ ⴷⵢⴻⵙⵜⴻⵇⵙⵉ ⵉⵙⴻⵎⵉⴽ<ⴱⵔ>",
         "ⵥⵔⵉⵖⵯⵜ",
         "ⴰⵙⵓⴼⴻⵖ ⵏ nostaljiawave",
         "ⵉ ⵓⵙⴻⴳⴳⴻⵎ ⵏ ⵍⴻⴱⴷⴰ",
         "ⴰⵃⴻⵣⵣⴻⴱ ⵢⴻⵞⵞⵓⵔ :(",
         "ⵄⵔⴻⴹ ⴰⴷ ⵜⴻⴽⴽⵙⴻⴹ ⴽⵔⴰ ⵏ ⵜⵎⵓⵖⵍⵉⵡⵉⵏ ⵢⴻⵜⵜⵡⴰⵃⴻⵔⵣⴻⵏ ⴰⴽⴽⴻⵏ ⴰⴷ ⵜⴻⵙⵙⵓⴼⵖⴻⴹ ⴰⵎⴹⵉⵇ.",
         "ⴰⵙⴻⴳⴳⴰⵙ:",
         "ⴰⵙⵏⵓⵍⴼⵓ:",
         "ⴰⵙⴻⵏⵜⴻⵍ:",
         "ⵙⵙⵓⴼⴻⵖ ⵜⴰⴼⴻⵍⵡⵉⵜⴰ ⴰⴽⴽⴻⵏ ⴰⴷ ⵜⵜⴻⴷⴷⵓⴹ ⵙ ⵓⵙⴻⵍⵍⴻⴽ",
         "ⵉⴱⴻⴷⴷⴻⵍ!",
         "ⴰⵣⵓⵍ!", //130
         "ⴰⵣⵓⵍ ⴼⴻⵍⵍⴰⴽ ⴷⴻⴳ nostalgiaWave, ⴷ app ⵉ ⴱⵏⵉⵖ ⵉ ⵡⴰⴽⴽ ⵜⵉⴽⴽⴰⵍⵏⵏⵉ ⴰⵢⴷⴻⴳ ⵜⴻⴱⵖⵉⴹ ⴰⴷ ⵜⵓⵖⴰⵍⴻⴹ", //131
         "ⴷⴷⴰⵡ ⴷ ⴰⵏⴷⴰ ⴰⵔⴰ ⵢⵉⴷ-ⵜⵉⵏⵉⴹ ⴷ ⴰⵛⵓ ⵏ ⵜⴰⵍⵍⵉⵜ ⵏ ⵡⴰⴽⵓⴷ ⵉ ⵜⴻⵙⵄⴻⴷⴷⴰⴹ (ⵜⵣⴻⵎⵔⴻⴹ ⴰⴷ ⵜⵉⵍⵉⴹ ⴷ ⴰⵃⵔⵉⵛ ⵏⴻⵖ ⴰⵍⴰ!), ⵎⴰⵛⴰ ⴷⴻⴳ ⵜⴰⵣⵡⴰⵔⴰ, ⴰⵏⵡⴰ ⵉ ⵜⴻⵍⵍⵉⴹ?", //132
         "(ⴽⵏⴻⴷ ⵉⵡⴰⴽⴽⴻⵏ ⴰⴷ ⵜⴻⵙⵄⴻⴷⴷⵉⴹ ⴰⵙⵜⴻⵇⵙⵉ ⵏ ⵢⵉⵙⴻⵎ)"
     ],
     "kri": ["bay", //0 
         "nostaljiawev", //1 
         "peiLamed", //2 
         "wetin a fɔ kɔl yu? <br><span class='nstlower'>hit ɛnta afta dat ☺️</span>", //3 
         "--->", //4 
         "yuzman", //5 
         "nɔstaljia", //6 
         "wetin tɛm yu de nostaljik fɔ?<br><span class='nstlower'>(ex 2022, sɔma 2023, ɔ mar 2014 - spring 2023)</span>", //7 
         "wetin krieta?<br><span klas='nstlower'>(opshɔnal, skip wit &quot;-->&quot; bɔtin)</span>", //8 
         "wetin tɔpik?<br><span klas='nstlower'>(opshɔnal, skip wit &quot;-->&quot; bɔtin)</span>", //9 
         "'s ", //10 
         "", //11 
         "", //12 
         "if yu wan sev yu nostaljia fo leta, nem am ya", //13 
         "ɔ nɔto, dats ok", //14 
         "fishin out yu vidio dem", //15 
         "wan ol lot of 'em", //16 
         "plɛya", //17 
         "ts de ple vidio", //18 
         "we de lod...", //19 
         "", //20 
         "chuz dis wan", //21 
         "dilit dis wan", //22 
         "luk sev nostaljia", //23 
         "nɛks wan", //24 
         "opshɔn dɛn", //25 
         "➢", //26 
         "mɔ pan ts", //27 
         "sɔch bak", //28 
         "opin vidio", //29 
         "chenj nem", //30 
         "vids we nɔ de si nɔmɔ", //31 
         "wetin gud, ", //32 
         "a-qrzf-ub-kmlpwhdvoc>y", //33 
         "abcd_efghijklmn_opqrstudvwxyz_", //34 
         "0,2,3,4,5,7,8,10,11,12,13,14,15,16,17,18,19,21", //35 
         "nɔ ɛva tink", //36 
         "las tɛm we yu yuz nostalgiaWave", //37 
         "drag mi to di opshɔn we yu want", //38 
         "spring", //39 
         "sɔm", //40 
         "fɔdɔm", //41 
         "winta", //42 
         "ali", //43 
         "mid", //44 
         "let", //45 
         "jan", //46 
         "feb", //47 
         "mar", //48 
         "apr", //49 we de tɔk bɔt 
         "may", //50 
         "jun", //51 
         "jul", //52 
         "ɔg", //53 
         "sɛp", //54 
         "ɔkt", //55 
         "nɔv", //56 
         "dɛk", //57 
         "janwari", //58 
         "februari", //59 
         "mach", //60 
         "epril", //61 
         "may", //62 
         "jun", //63 
         "julay", //64 
         "ɔgɔst", //65 
         "sɛptɛmba", //66 
         "ɔktoba", //67 
         "nɔvemba", //68 
         "disɛmba", //69 
         "pas 2014 plzz", //70 
         "bifo, duya :)", //71 
         "bitwin 2014 - naw plzz", //72 
         "sɔri, tray bak plzz", //73 
         "tysm btw ☺", //74 we de sho aw fɔ du am 
         "oopsie!", //75 we de tɔk bɔt 
         `sɔntin nɔ bin wok<br>tray fɔ fɛn bak, sɔntɛm tray fɔ mek yu sɔch nɔ spɛsifi k /nbr`, //76 
         "ɔl dɛn bin de wach", //77 
         "yu wach ol di vidio dem fo dis sach", //78 
         "stil de lod", //79 
         "mɔ vidio dɛn go kam jisnɔ, tray fɔ skrol fɔ si dɛn", //80 
         "✅ -> ❌", //81 
         "❌ -> ✅", //82 
         "hold bak fɔ toggle 2x spid", //83 
         "advatayzmɛnt", //84 
         "prɔdakt fɔ 🇸🇱", //85 
         "go fulskrin", //86 
         "kɔmɔt na dis mɛnyu", //87 
         "krɛdit dɛn", //88 
         "ɔ klik di '𐄛' mɛnyu --> 'instɔl ap'", //89 
         "ɔ klik di '𐄛' mɛnyu --> 'apps' --> 'instɔl dis sayt as ap'", //90 
         "ɔ klik di '𐄛' mɛnyu --> 'kas, sev, ɛn sheb' --> 'instɔl ap'", //91 
         "ɔ klik di sheri mɛnyu --> 'ad to dock'", //92 
         "ɔ klik di sheri mɛnyu --> 'instɔl ap' ɔ 'ad to hom skrin' ", //93 
         "klik di sheri mɛnyu --> ad to hom skrin", //94 
         "a nɔ rili shɔ aw fɔ du am na yu brawza <br> bɔt luk fɔ wan 'add to homescreen'-esque ɔ 'install app'-esque bɔtin na di sheri mɛnyu ɔ brawza mɛnyu ɛn klik dat", //95 
         "klik 'instɔl nostaljiawev'<br>", //96 
         "hit dis bɔtin <br> <bɔtin id='nstfirefoxfullscreen'>「 」</bɔtin>", //97 
         "we ddyson bang-ura (aka peiLamed / פילמד) mek am <br><br> ɛp frɔm stak ɔvaflɔ & smɔl bit fɔ ai dibɔg <br><br> we peiLamed disayn am <br><br> prodakt fɔ siera liɔn 🇸🇱 <br><br> 🇵🇸🇸🇩🇨🇩🇭🇹🇵🇬",
         "luk di dairekshɔn dɛn",
         "「」 | 『』 | fulskrin de",
         "yuz mi insted :)",
         "shɛri vidio",
         "yu vidio de lod",
         "tɛnki :)",
         "kɔpi thx 4 sheb :)",
         "ɛnjɔy dis blast frɔm di past",
         "shɛrin nɔ de wok na yu brawza <br> yuz 'open video' ɛn afta dat sheri frɔm de",
         "sɔch di sem tin",
         "sech istri",
         "suk bak",
         "we de luk fɔ...",
         "sharing nɔ bin wok",
         "sɛlekt dis link ɛn kɔpi am :)",
         "btw dis go go if u (___). <br> fɔ sev yu data fɔ ɔltɛm, hit di &quot;ɛkspɔt&quot; bɔtin ɛn rid di fayl nem :)",
         "dilit dis ap",
         "klia yu browsing data",
         "sɛn",
         "kɔpi di data insay dis tɛks fayl ɛn pas am na di nem ɛntrɛ bar",
         "we yu klia yu brawzin data ɔ instɔl/riinstɔl nostalgiaWave, kɔpi di data fɔ di fayl we yu jɔs dawnlod (inklud di wɔd &quot;nostalgiaWave&quot;) ɛn pas insay di input bɔks we i aks yu nem<br>",
         "dɔn gɛt am",
         "ɛkspɔt nostaljiawev",
         "fɔ sev fɔ ɔltɛm",
         "stɔrɔj ful :(",
         "tray fɔ dilit sɔm nostaljia dɛn we dɛn dɔn sev fɔ fri ples.",
         "ia:",
         "di wan we mek am:",
         "tɔpik:",
         "swipe dis bɔks fɔ saykl thru sev",
         "chenj!", "dɛn dɔn chenj!",
         "hey!", //130 we de tɔk bɔt am
         "welkam to nostalgiaWave, wan ap we a bil fo ol dem taim yu don eva wan go bak", //131
         "dɔŋ ya na usay yu tɛl mi us tɛm piɔyud yu mis (yu kin bi spɛshal ɔ nɔ spɛshal!), bɔt fɔs, udat na yu?", //132
         "(klik fɔ skip di nem kwɛstyɔn)"
     ],
     "ko": ["by", //0
         "nostalgiaWave", //1
         "peiLamed", //2
         "어떻게 불러드릴까요? <br><span class='nstlower'>입력 후 엔터키를 눌러주세요 ☺️</span>", //3
         "--->", //4
         "사용자", //5
         "향수(nostalgia)", //6
         "어떤 시기를 그리워하시나요?<br><span class='nstlower'>(예: 2022년, 2023년 여름, 또는 2014년 3월 ~ 2023년 봄)</span>", //7
         "어떤 크리에이터인가요?<br><span class='nstlower'>(선택 사항, '-->' 버튼으로 건너뛰기 가능)</span>", //8
         "어떤 주제인가요?<br><span class='nstlower'>(선택 사항, '-->' 버튼으로 건너뛰기 가능)</span>", //9
         "'s ", //10
         "", //11
         "", //12
         "나중에 다시 보고 싶다면, 이 향수에 이름을 붙여주세요", //13
         "이름을 짓지 않아도 괜찮아요", //14
         "관련 영상들을 찾는 중...", //15
         "꽤 많은 영상이 있네요", //16
         "플레이어", //17
         "영상 재생 중", //18
         "불러오는 중...", //19
         "", //20
         "이거 선택하기", //21
         "이거 삭제하기", //22
         "저장된 향수 목록 보기", //23
         "다음 영상", //24
         "옵션", //25
         "➢", //26
         "더 보기", //27
         "다시 검색하기", //28
         "영상 열기", //29
         "이름 변경", //30
         "보지 않은 영상만 보기", //31
         "반가워요, ", //32
         "a-qrzf-ub-kmlpwhdvoc>y", //33
         "abcd_efghijklmn_opqrstudvwxyz_", //34 "0,2,3,4,5,7,8,10,11,12,13,14,15,16,17,18,19,21", //35
         "아니에요", //36
         "마지막으로 nostalgiaWave를 사용하신 시기", //37
         "원하는 항목으로 드래그하세요", //38
         "봄", //39
         "여름", //40
         "가을", //41
         "겨울", //42
         "초", //43
         "중", //44
         "말", //45
         "1월", //46
         "2월", //47
         "3월", //48
         "4월", //49
         "5월", //50
         "6월", //51
         "7월", //52
         "8월", //53
         "9월", //54
         "10월", //55
         "11월", //56
         "12월", //57
         "1월", //58
         "2월", //59
         "3월", //60
         "4월", //61
         "5월", //62
         "6월", //63
         "7월", //64
         "8월", //65
         "9월", //66
         "10월", //67
         "11월", //68
         "12월", //69
         "2014년 이후로 부탁해요", //70
         "더 이전 시기로 부탁해요 :)", //71
         "2014년부터 현재 사이로 부탁해요", //72
         "죄송해요, 다시 시도해 주세요", //73
         "정말 감사합니다! ☺", //74
         "앗!", //75
         `문제가 발생했어요.<br>다시 검색해 보시거나, 검색 조건을 조금 더 포괄적으로 설정해 보세요.`, //76
         "모두 시청함", //77
         "이 검색 결과에 해당하는 모든 영상을 시청하셨습니다", //78
         "불러오는 중", //79
         "곧 더 많은 영상이 추가될 예정입니다. 아래로 스크롤하여 확인해 보세요.", //80
         "✅ -> ❌", //81
         "❌ -> ✅", //82
         "길게 누르면 2배속으로 전환됩니다.", //83
         "광고", //84
         "시에라리온(🇸🇱)에서 제작됨", //85
         "전체 화면으로 보기", //86
         "메뉴 닫기", //87
         "제작진", //88
         "또는 '𐄛' 메뉴를 클릭한 후 '앱 설치(install app)'를 선택하세요.", //89
         "또는 '𐄛' 메뉴를 클릭한 후 '앱(apps)' -> '이 사이트를 앱으로 설치'를 선택하세요.", //90
         "또는 '𐄛' 메뉴를 클릭한 후 '전송, 저장 및 공유(cast, save, and share)' -> '앱 설치(install app)'를 선택하세요.", //91
         "또는 공유 메뉴를 클릭한 후 'dock에 추가(add to dock)'를 선택하세요.", //92
         "또는 공유 메뉴를 클릭한 후 '앱 설치(install app)' 또는 '홈 화면에 추가(add to home screen)'를 선택하세요.", //93
         "공유 메뉴를 클릭한 후 '홈 화면에 추가(add to home screen)'를 선택하세요.", //94
         "사용 중인 브라우저에서 정확히 어떻게 설정하는지는 확실하지 않지만, <br> 공유 메뉴나 브라우저 메뉴에서 '홈 화면에 추가' 또는 '앱 설치'와 비슷한 항목을 찾아 클릭해 보세요.", //95
         "'nostalgiaWave 설치(install nostalgiaWave)'를 클릭하세요.<br>", //96
         "이 버튼을 누르세요 <br> <button id='nstfirefoxfullscreen'>「 」</button>", //97
         "제작: ddyson bang-ura (별칭: peiLamed / פילמד) <br><br> 도움: stack overflow 및 ai 디버깅 <br><br> 디자인: peiLamed <br><br> 시에라리온(sierra leone)에서 제작됨 🇸🇱 <br><br> 🇵🇸🇸🇩🇨🇩🇭🇹🇵🇬",
         "방법 보기",
         "「」 | 『』 | 전체 화면 지원",
         "대신 이걸 사용해 보세요 :)",
         "영상 공유",
         "영상을 불러오는 중입니다.",
         "감사합니다 :)", "복사 완료, 공유해주셔서 감사합니다 :)",
         "과거의 추억 속으로 떠나보세요",
         "현재 브라우저에서는 공유 기능을 사용할 수 없습니다. <br> '동영상 열기(open video)'를 선택한 후, 거기서 공유 기능을 이용해주세요.",
         "비슷한 항목 검색",
         "검색 기록",
         "다시 검색",
         "검색 중...",
         "공유 실패",
         "이 링크를 선택해서 복사하세요 :)",
         "참고로, (___)를 수행하면 이 데이터는 사라질 수 있습니다. <br> 데이터를 영구적으로 보관하려면 '내보내기(export)' 버튼을 누르고 파일 이름을 확인하세요 :)",
         "앱 삭제",
         "브라우징 데이터 삭제",
         "내보내기",
         "텍스트 파일 안의 데이터를 복사하여 이름 입력란에 붙여넣으세요",
         "브라우징 데이터를 삭제하거나 nostalgiaWave를 설치/재설치할 경우, 새로 다운로드된 파일의 데이터('nostalgiaWave'라는 단어 포함)를 복사하여, 이름을 묻는 입력창에 붙여넣으세요.<br>",
         "알겠습니다",
         "nostalgiaWave 내보내기",
         "영구 보관을 위해",
         "저장 공간 부족 :(",
         "저장된 항목을 일부 삭제하여 공간을 확보해보세요.",
         "연도:",
         "제작자:",
         "주제:",
         "이 상자를 밀어서 저장된 항목들을 확인해보세요",
         "변경 완료!",
         "안녕하세요!",
         "nostalgiaWave에 오신 것을 환영합니다. 과거로 돌아가고 싶었던 순간들을 위해 만든 앱이에요.",
         "어떤 시절이 그리우신가요? (구체적으로 적어주셔도 좋고, 간단히 적어주셔도 돼요!) 그전에, 성함이 어떻게 되시나요?",
         "(클릭하면 이름 입력 단계를 건너뜁니다)"
     ],
     "he": ["מאת", //0
         "nostalgiaWave", //1
         "peiLamed", //2
         "איך לקרוא לך? <br><span class='nstlower'>לחץ על enter לאחר מכן ☺️</span>", //3
         "--->", //4
         "משתמש", //5
         "נוסטלגיה", //6
         "לאיזו תקופה אתה מתגעגע?<br><span class='nstlower'>(למשל: 2022, קיץ 2023, או מרץ 2014 - אביב 2023)</span>", //7
         "איזה יוצר?<br><span class='nstlower'>(אופציונלי, ניתן לדלג באמצעות הכפתור &quot;-->&quot;)</span>", //8
         "איזה נושא?<br><span class='nstlower'>(אופציונלי, ניתן לדלג באמצעות הכפתור &quot;-->&quot;)</span>", //9
         " של ", //10
         "", //11
         "", //12
         "אם תרצה לשמור את הנוסטלגיה הזו לאחר כך, תן לה שם כאן", //13
         "או שלא – זה גם בסדר", //14
         "שולף את הסרטונים שלך", //15
         "יש לא מעט כאלה", //16
         "נגן", //17
         "ts מנגן סרטונים", //18
         "טוען...", //19
         "", //20
         "בחר בזה", //21
         "מחק את זה", //22
         "צפה בנוסטלגיות שמורות", //23
         "הבא", //24
         "אפשרויות", //25
         "➢", //26
         "עוד מ-ts", //27
         "חפש שוב", //28
         "פתח סרטון", //29
         "שנה שם", //30
         "רק סרטונים שלא נצפו", //31
         "מה קורה, ", //32
         "a-qrzf-ub-kmlpwhdvoc>y", //33
         "abcd_efghijklmn_opqrstudvwxyz_", //34 "0,2,3,4,5,7,8,10,11,12,13,14,15,16,17,18,19,21", //35
         "עזבו, לא משנה", //36
         "הפעם האחרונה שהשתמשת ב-nostalgiaWave", //37
         "גררו אותי לאפשרות הרצויה", //38
         "אביב", //39
         "קיץ", //40
         "סתיו", //41
         "חורף", //42
         "תחילת", //43
         "אמצע", //44
         "סוף", //45
         "ינו'", //46
         "פבר'", //47
         "מרץ", //48
         "אפר'", //49
         "מאי", //50
         "יוני", //51
         "יולי", //52
         "אוג'", //53
         "ספט'", //54
         "אוק'", //55
         "נוב'", //56
         "דצמ'", //57
         "ינואר", //58
         "פברואר", //59
         "מרץ", //60
         "אפריל", //61
         "מאי", //62
         "יוני", //63
         "יולי", //64
         "אוגוסט", //65
         "ספטמבר", //66
         "אוקטובר", //67
         "נובמבר", //68
         "דצמבר", //69
         "אחרי 2014 בבקשה", //70
         "מוקדם יותר, בבקשה :)", //71
         "בין 2014 להיום, בבקשה", //72
         "מצטערים, נסו שוב בבקשה", //73
         "תודה רבה אגב ☺", //74
         "אופס!", //75
         `משהו לא עבד<br>נסו לחפש שוב, אולי כדאי להפוך את החיפוש לפחות ספציפי`, //76
         "הכל נצפה", //77
         "צפיתם בכל הסרטונים עבור חיפוש זה", //78
         "עדיין בטעינה", //79
         "סרטונים נוספים יגיעו בקרוב, נסו לגלול כדי לראות אותם", //80
         "✅ -> ❌", //81
         "❌ -> ✅", //82
         "לחצו והחזיקו שוב כדי להפעיל/לבטל מהירות כפולה (2x)", //83
         "פרסומת", //84
         "תוצרת 🇸🇱", //85
         "מעבר למסך מלא", //86
         "יציאה מתפריט זה", //87
         "קרדיטים", //88
         "או לחצו על תפריט ה-'𐄛' --> 'התקנת אפליקציה'", //89
         "או לחצו על תפריט ה-'𐄛' --> 'אפליקציות' --> 'התקנת אתר זה כאפליקציה'", //90
         "או לחצו על תפריט ה-'𐄛' --> 'הקרנה, שמירה ושיתוף' --> 'התקנת אפליקציה'", //91
         "או לחצו על תפריט השיתוף --> 'הוספה ל-dock' (שורת היישומים)", //92
         "או לחצו על תפריט השיתוף --> 'התקנת אפליקציה' או 'הוספה למסך הבית'", //93
         "לחצו על תפריט השיתוף --> הוספה למסך הבית", //94
         "אני לא בטוח בדיוק איך עושים את זה בדפדפן שלך, <br> אבל חפשו כפתור בסגנון 'הוספה למסך הבית' או 'התקנת אפליקציה' בתוך תפריט השיתוף או תפריט הדפדפן, ולחצו עליו", //95
         "לחצו על 'התקנת nostalgiaWave' (install nostalgiaWave)<br>", //96
         "לחצו על כפתור זה <br> <button id='nstfirefoxfullscreen'>「 」</button>", //97
         "נוצר על ידי ddyson bang-ura (הידוע גם בשם peiLamed / פילמד) <br><br> עזרה מ-stack overflow ומעט ניפוי שגיאות (debugging) בעזרת בינה מלאכותית <br><br> עיצוב על ידי peiLamed <br><br> תוצרת סיירה לאון 🇸🇱 <br><br> 🇵🇸🇸🇩🇨🇩🇭🇹🇵🇬",
         "צפייה בהוראות",
         "「」 | 『』 | אפשרות למסך מלא",
         "השתמשו בי במקום :)",
         "שיתוף סרטון",
         "הסרטון שלך בטעינה",
         "תודה :)", "הועתק, תודה על השיתוף :)",
         "תהנו מהמסע הזה אל העבר",
         "השיתוף לא עובד בדפדפן שלך <br> השתמשו באפשרות 'פתח סרטון' (open video) ושתפו משם",
         "חפש דומים",
         "היסטוריית חיפוש",
         "חפש שוב",
         "מחפש...",
         "השיתוף נכשל",
         "סמנו את הקישור הזה והעתיקו אותו :)",
         "אגב, הנתונים האלה יימחקו אם תבצעו (___). <br> כדי לשמור את הנתונים לצמיתות, לחצו על כפתור ה-&quot;ייצוא&quot; (export) ושימו לב לשם הקובץ :)",
         "מחק את האפליקציה הזו",
         "נקה את נתוני הגלישה",
         "ייצוא",
         "העתיקו את התוכן שבתוך קובץ הטקסט הזה והדביקו אותו בשדה הזנת השם",
         "כאשר תנקו את נתוני הגלישה או תתקינו/תתקינו מחדש את nostalgiaWave, העתיקו את תוכן הקובץ שהורדתם (כולל המילה &quot;nostalgiaWave&quot;) והדביקו אותו בתיבת הקלט כשתתבקשו להזין את שמכם<br>",
         "הבנתי",
         "ייצוא nostalgiaWave",
         "לשמירה לצמיתות",
         "האחסון מלא :(",
         "נסו למחוק פריטים שמורים כדי לפנות מקום.",
         "שנה:",
         "יוצר:",
         "נושא:",
         "החליקו את התיבה הזו כדי לעבור בין הפריטים השמורים",
         "שונה!",
         "היי!",
         "ברוכים הבאים ל-nostalgiaWave, אפליקציה שבניתי עבור כל אותם רגעים שבהם רציתם לחזור אחורה בזמן",
         "כאן למטה תוכלו לציין איזו תקופה חסרה לכם (אפשר להיות ספציפיים או כלליים!), אבל קודם כל – מי אתם?",
         "(לחצו כדי לדלג על שאלת השם)"
     ],
     "sw": ["na", //0
         "nostalgiaWave", //1
         "peiLamed", //2
         "nikuiteje? <br><span class='nstlower'>bonyeza 'enter' baada ya kuandika ☺️</span>", //3
         "--->", //4
         "mtumiaji", //5
         "nostalgia", //6
         "ni kipindi gani unachokikumbuka kwa hisia?<br><span class='nstlower'>(mfano: 2022, majira ya joto 2023, au machi 2014 - majira ya kuchipua 2023)</span>", //7
         "ni muundaji yupi?<br><span class='nstlower'>(hiari, unaweza kuruka kwa kutumia kitufe cha &quot;-->&quot;)</span>", //8
         "ni mada gani?<br><span class='nstlower'>(hiari, unaweza kuruka kwa kutumia kitufe cha &quot;-->&quot;)</span>", //9
         " ya ", //10
         "", //11
         "", //12
         "kama unataka kuhifadhi kumbukumbu hii kwa ajili ya baadaye, ipe jina hapa", //13
         "au usipe, ni sawa tu", //14
         "natafuta video zako", //15
         "zipo nyingi sana", //16
         "kichezaji", //17
         "ts hucheza video", //18
         "inapakia...", //19
         "", //20
         "chagua hii", //21
         "futa hii", //22
         "tazama kumbukumbu zilizohifadhiwa", //23
         "inayofuata", //24
         "chaguo", //25
         "➢", //26
         "zaidi kutoka ts", //27
         "tafuta tena", //28
         "fungua video", //29
         "badilisha jina", //30
         "video ambazo hazijaonekana pekee", //31
         "mambo vipi, ", //32
         "a-qrzf-ub-kmlpwhdvoc>y", //33
         "abcd_efghijklmn_opqrstudvwxyz_", //34 "0,2,3,4,5,7,8,10,11,12,13,14,15,16,17,18,19,21", //35
         "sahau tu", //36
         "mara ya mwisho ulipotumia nostalgiaWave", //37
         "niburuze kwenye chaguo unalotaka", //38
         "chemchemi", //39
         "kiangazi", //40
         "vuli", //41
         "baridi", //42
         "mwanzoni", //43
         "katikati", //44
         "mwishoni", //45
         "jan", //46
         "feb", //47
         "machi", //48
         "apr", //49
         "mei", //50
         "jun", //51
         "jul", //52
         "ago", //53
         "sep", //54
         "okt", //55
         "nov", //56
         "des", //57
         "januari", //58
         "februari", //59
         "machi", //60
         "aprili", //61
         "mei", //62
         "juni", //63
         "julai", //64
         "agosti", //65
         "septemba", //66
         "oktoba", //67
         "novemba", //68
         "desemba", //69
         "baada ya 2014 tafadhali", //70
         "mapema zaidi, tafadhali :)", //71
         "kati ya 2014 - sasa tafadhali", //72
         "samahani, jaribu tena tafadhali", //73
         "ahsante sana ☺", //74
         "oops!", //75
         `kuna kitu hakikufanya kazi<br>jaribu kutafuta tena, labda jaribu kufanya utafutaji wako usiwe mahususi sana`, //76
         "zote zimetazamwa", //77
         "umetazama video zote kwa utafutaji huu", //78
         "bado inapakia", //79
         "video zaidi zitakuja hivi karibuni, jaribu kusogeza ili kuziona", //80
         "✅ -> ❌", //81
         "❌ -> ✅", //82
         "bonyeza na ushikilie tena ili kubadilisha kasi kuwa mara 2", //83
         "tangazo", //84
         "bidhaa kutoka 🇸🇱", //85
         "weka kwenye skrini nzima", //86
         "ondoka kwenye menyu hii", //87
         "watengenezaji/washiriki", //88
         "au bofya menyu ya '𐄛' --> 'sakinisha programu'", //89
         "au bofya menyu ya '𐄛' --> 'programu' --> 'sakinisha tovuti hii kama programu'", //90
         "au bofya menyu ya '𐄛' --> 'tuma kwenye kifaa, hifadhi, na ushiriki' --> 'sakinisha programu'", //91
         "au bofya menyu ya kushiriki --> 'ongeza kwenye mwambaa wa programu (dock)'", //92
         "au bofya menyu ya kushiriki --> 'sakinisha programu' au 'ongeza kwenye skrini ya nyumbani'", //93
         "bofya menyu ya kushiriki --> ongeza kwenye skrini ya nyumbani", //94
         "sina uhakika kabisa jinsi ya kufanya hivyo kwenye kivinjari chako <br> lakini tafuta kitufe kinachofanana na 'ongeza kwenye skrini ya nyumbani' au 'sakinisha programu' ndani ya menyu ya kushiriki au menyu ya kivinjari, kisha ukibofye", //95
         "bofya 'sakinisha nostalgiaWave'<br>", //96
         "bonyeza kitufe hiki <br> <button id='nstfirefoxfullscreen'>「 」</button>", //97
         "imetengenezwa na ddyson bang-ura (anayejulikana pia kama peiLamed / פילמד) <br><br> msaada kutoka stack overflow na marekebisho madogo ya hitilafu kwa kutumia ai <br><br> iliyoundwa na peiLamed <br><br> bidhaa kutoka sierra leone 🇸🇱 <br><br> 🇵🇸🇸🇩🇨🇩🇭🇹🇵🇬",
         "tazama maelekezo",
         "「」 | 『』 | skrini nzima inapatikana",
         "nitumie mimi badala yake :)",
         "shiriki video",
         "video yako inapakia",
         "ahsante :)",
         "nakala imechukuliwa, asante kwa kushiriki :)",
         "furahia safari hii ya kurudi nyuma katika kumbukumbu",
         "kipengele cha kushiriki hakifanyi kazi kwenye kivinjari chako <br> tumia 'fungua video' (open video) kisha ushiriki kutoka hapo",
         "tafuta vitu vinavyofanana",
         "historia ya utafutaji",
         "tafuta tena",
         "inatafuta...",
         "kushiriki hakukufanikiwa",
         "chagua kiungo hiki na ukinakili :)",
         "kumbuka: haya yatapotea ukifanya (___). <br> ili kuhifadhi data zako kabisa, bonyeza kitufe cha &quot;export&quot; (hamisha/hifadhi nje) na uangalie jina la faili :)",
         "futa programu hii",
         "futa data zako za kuvinjari",
         "hamisha/hifadhi nje (export)",
         "nakili data zilizomo kwenye faili hili la maandishi na uziweke (paste) kwenye sehemu ya kuingiza jina",
         "unapofuta data zako za kuvinjari au kusakinisha/kusakinisha upya nostalgiaWave, nakili data kutoka kwenye faili lililopakuliwa (ikiwemo neno &quot;nostalgiaWave&quot;) na uziweke kwenye sehemu ya kuingiza data wakati unaulizwa jina lako<br>",
         "sawa, nimeelewa",
         "hifadhi nje (export) nostalgiaWave",
         "kwa ajili ya kuhifadhi kabisa",
         "nafasi ya kuhifadhi imejaa :(",
         "jaribu kufuta baadhi ya kumbukumbu zilizohifadhiwa ili kupata nafasi zaidi.",
         "mwaka:",
         "muundaji:",
         "mada:",
         "telezesha kisanduku hiki ili kuona kumbukumbu zilizohifadhiwa",
         "imebadilishwa!",
         "habari!", //130
         "karibu nostalgiaWave, programu niliyotengeneza kwa ajili ya nyakati zote ambazo umewahi kutamani kurudi nyuma", //131
         "hapa chini ni mahali pa kuniambia ni kipindi gani unachokikumbuka (unaweza kuwa mahususi au la!), lakini kwanza, wewe ni nani?", //132
         "(bofya ili kuruka swali la jina)"
     ]

 };
 for (var WORDKEY of Object.keys(words)) {
     words[WORDKEY][4] = "--->";
 }
 words['en'].push("check your network")
 words['en'].push("your internet might be slow or disconnected. u can try refershing the page & using the " + words['en'][23] + " button to quickly search this again!")
 words['ru'].push("проверьте свою сеть"),
     words['ru'].push("bозможно, у вас медленное или отключенное интернет-соединение. Попробуйте обновить страницу и использовать кнопку ".toLowerCase() + words['ru'][23] + " для быстрого повторного поиска!")
 words['ja'].push("ネットワークを確認してください")
 words['ja'].push("インターネット接続が遅いか、切断されている可能性があります。ページを更新して、".toLowerCase() + words['ja'][23] + " ボタンを使用して、すばやく再度検索してみてください。")
 words['ar'].push("تحقق من شبكتك")
 words['ar'].push("قد يكون اتصالك بالإنترنت بطيئًا أو غير متصل. يمكنك محاولة تحديث الصفحة واستخدام زر " + words['ar'][23] + " للبحث عن هذا مرة أخرى بسرعة!")
 words['es'].push("comprueba tu red")
 words['es'].push("tu conexión a internet podría estar lenta o desconectada. puedes intentar actualizar la página y usar el botón " + words['es'][23] + " para buscar rápidamente de nuevo.")
 words['pt'].push("verifique sua rede")
 words['pt'].push("sua internet pode estar lenta ou desconectada. você pode tentar atualizar a página e usar o botão " + words['pt'][23] + " para pesquisar novamente rapidamente!")
 words['fr'].push("vérifiez votre réseau")
 words['fr'].push("votre connexion internet est peut-être lente ou interrompue. vous pouvez essayer d'actualiser la page et d'utiliser le bouton " + words['fr'][23] + " pour effectuer une nouvelle recherche rapide")
 words['de'].push("Überprüfen Sie Ihr Netzwerk".toLowerCase())
 words['de'].push("Ihre Internetverbindung ist möglicherweise langsam oder unterbrochen. Versuchen Sie, die Seite neu zu laden und die Schaltfläche ".toLowerCase() + words['de'][23] + " zu verwenden, um erneut schnell danach zu suchen!".toLowerCase())
 words['zh'].push("检查您的网络")
 words['zh'].push("您的网络可能速度较慢或已断开连接。您可以尝试刷新页面，然后使用 " + words['zh'][23] + " 按钮快速再次搜索！")
 words['am'].push("አውታረ መረብዎን ይፈትሹ")
 words['am'].push("ኢንተርኔትዎ ቀርፋፋ ወይም ተቋርጦ ሊሆን ይችላል። ገጹን ለማደስ እና " + words['am'][23] + " የሚለውን ቁልፍ በመጠቀም እንደገና በፍጥነት ለመፈለግ መሞከር ይችላሉ!")
 words['zgh'].push("ⵙⴻⴼⵇⴻⴷ ⴰⵥⴻⴹⴹⴰⵉⵏⴻⴽ.")
 words['zgh'].push("ⵉⵏⵜⴻⵔⵏⴻⵜⵉⴽ ⵢⴻⵣⵎⴻⵔ ⴰⴷ ⵢⵉⵍⵉ ⴷ ⴰⵥⵉⴹⴰⵏ ⵏⴻⵖ ⴷ ⴰⵢⴻⵏ ⵉⵅⵓⵚⵚⴻⵏ. ⵓ ⵜⵣⴻⵎⵔⴻⴹ ⴰⴷ ⵜⵄⴻⵔⴹⴻⴹ ⴰⴷ ⵜⴻⵙⵏⴻⴼⵍⵉⴹ ⴰⵙⴻⴱⵜⴻⵔ & ⴰⴷ ⵜⵜⴹⴻⴳⴳⵔⴻⴹ " + words['zgh'][23] + " ⴰⴽⴽⴻⵏ ⴰⴷ ⵜⵏⴰⴷⵉⴹ ⵙ ⵜⵖⴰⵡⵍⴰ ⴰⵢⴰ ⵜⵉⴽⴽⴻⵍⵜ ⵏⵏⵉⴹⴻⵏ!")
 words['kri'].push("chek yu netwok")
 words['kri'].push("yu intanet kin slo ɔ yu nɔ gɛt kɔnekshɔn. u kin tray fɔ rifresh di pej & klik di " + words['kri'][23] + " bɔtin fɔ fɛn dis kwik kwik wan bak!")
 words['ko'].push("네트워크 상태를 확인하세요")
 words['ko'].push("인터넷 속도가 느리거나 연결이 끊어졌을 수 있습니다. 페이지를 새로고침하고 " + words['ko'][23] + " 버튼을 클릭하여 다시 빠르게 검색해 보세요!")
 words['he'].push("בדוק את הרשת שלך")
 words['he'].push("ייתכן שהאינטרנט שלך איטי או מנותק. אתה יכול לנסות לרענן את הדף וללחוץ על כפתור " + words['he'][23] + " כדי לחפש שוב במהירות!")
 words['hi'].push("अपना नेटवर्क चेक करें।")
 words['hi'].push("आपका इंटरनेट धीमा हो सकता है या डिस्कनेक्ट हो सकता है। आप पेज को रिफ्रेश करके और इसे फिर से जल्दी से सर्च करने के लिए " + words['hi'][23] + " बटन पर क्लिक करके देख सकते हैं!")
 words['sw'].push("angalia mtandao wako");
 words['sw'].push("huenda intaneti yako ikawa polepole au imekatika. unaweza kujaribu kuonyesha upya ukurasa na kutumia kitufe cha " + words['sw'][23] + " ili kutafuta tena kwa haraka!");
 words['en'].push("these videos probably suck huh 😕")
 words['en'].push("in the topic field, you can use a '-' and then type what you dont want to see, eg. '-ai'.")
 words['ru'].push("Эти видео, наверное, отстой, да 😕".toLowerCase())
 words['ru'].push("b поле темы вы можете использовать '-', а затем ввести то, что вы не хотите видеть, например, '-ai'.")
 words['ar'].push("ربما تكون مقاطع الفيديو هذه سيئة هاه 😕")
 words['ar'].push("في حقل الموضوع، يمكنك استخدام '-' ثم كتابة ما لا تريد رؤيته، على سبيل المثال. '-ai'.")
 words['ja'].push("この動画、たぶん最悪だね 😕")
 words['ja'].push("トピックフィールドでは、'-' を使用し、見たくない項目（例: '-ai'）を入力できます。")
 words['hi'].push("ये वीडियो शायद बेकार हैं हुह 😕")
 words['hi'].push("विषय क्षेत्र में, आप '-' का उपयोग कर सकते हैं और फिर वह टाइप कर सकते हैं जिसे आप देखना नहीं चाहते हैं, उदाहरण के लिए। '-ai'।")
 words['es'].push("estos vídeos probablemente apestan, ¿eh? 😕")
 words['es'].push("en el campo del tema, puedes usar un '-' y luego escribir lo que no quieres ver, por ejemplo, '-ai'.")
 words['fr'].push("ces vidéos sont probablement nulles hein 😕")
 words['fr'].push("dans le champ thématique, vous pouvez utiliser un '-', puis taper ce que vous ne voulez pas voir, par exemple '-ai'.")
 words['de'].push("Diese Videos sind wahrscheinlich scheiße, hm 😕".toLowerCase())
 words['de'].push("Im Themenfeld können Sie ein '-' verwenden und dann eingeben, was Sie nicht sehen möchten, z.B. '-ai'.".toLowerCase())
 words['pt'].push("esses vídeos provavelmente são uma droga hein 😕")
 words['pt'].push("no campo do tópico, você pode usar um '-' e depois digitar o que não quer ver, por exemplo, '-ai'.")
 words['zh'].push("这些视频可能很糟糕，呵呵😕")
 words['zh'].push("在主题字段中，您可以使用'-'，然后输入您不想看到的内容，例如'-ai'。")
 words['ko'].push("이 영상들 아마 별로네 😕")
 words['ko'].push("주제 필드에 '-'를 입력한 다음, 보고 싶지 않은 항목을 입력할 수 있습니다. 예를 들어 '-ai'.")
 words['am'].push("እነዚህ ቪዲዮዎች ምናልባት አሰልቺ ናቸው አይደል? 😕")
 words['am'].push("በ ርዕስ መስኩ ላይ '-' ምልክትን በመጠቀም ማየት የማይፈልጉትን ነገር መጻፍ ይችላሉ፤ ለምሳሌ፡ '-ai'።")
 words['zgh'].push("ⵉvidyutenagi ⴰⵀⴰⵜ ⵙⵙⵓⵙⵙⵓⴼⴻⵏ ⵀⵓⵀ 😕")
 words['zgh'].push("ⴷⴻⴳ ⵓⵏⵏⴰⵔ ⵏ ⵓⵙⴻⵏⵜⴻⵍ, ⵜⵣⴻⵎⵔⴻⴹ ⴰⴷ ⵜⴻⵙⵇⴻⴷⵛⴻⴹ '-' ⵙⵢⴻⵏ ⴰⴷ ⵜⴰⵔⵓⴹ ⴰⵢⴻⵏ ⵓⵔ ⵜⴻⴱⵖⵉⴹ ⴰⵔⴰ ⴰⴷ ⵜⵜⵡⴰⵍⵉⴹ, ⴰⵎⴻⴷⵢⴰ. '-ⴰⵉ'.")
 words['kri'].push("dis vidio dem probabli sok huh 😕")
 words['kri'].push("insay di tɔpik fil, yu kin yuz wan '-' ɛn afta dat yu kin tayp wetin yu nɔ want fɔ si, ɛgz. '-ai'.")
 words['sw'].push("video hizi labda hazifai, sivyo? 😕");
 words["en"].push("quick tip!");
 words["en"].push("pausing locks scrolling, play the video if you want to scroll :)");
 for (var WORDX of Object.keys(words)) {
     words[WORDX][25] = words[WORDX][25] + " + 🔎";
 }
 var navLang = "en";
 //var navLang = navigator.language;
 /*if(words[navLang] == undefined){
     try{
         navLang = navLang.split('-')[0];
          if(navLang == "ber"){
             navLang = "zgh";
         }
         if(words[navLang] == undefined){
             navLang = "en";
         }
     }catch(e){
         navLang = "en";
     }
     }
     */
 var savePerm = false;
 try {
     var nstsp = localStorage.getItem('nst_sp');
     if (!nstsp || nstsp !== 'nstStop') {
         savePerm = true;
     }
 } catch (e) {
     savePerm = true;
 }
 try {
     // Source - https://stackoverflow.com/a/43116397
     // Posted by dmoo
     // Retrieved 2026-07-10, License - CC BY-SA 3.0
     //Additions by peiLamed
     var numberR = Math.random();
     try {
         localStorage.setItem(numberR, "Hello World!"); //saves to the database, "key", "value"
     } catch (e) {
         if (e == QUOTA_EXCEEDED_ERR) {
             howToFullscreen(true, [123, 124]);
             localStorage.setItem('nostalgiaTokOldVideos', '');
         }
     }
     localStorage.removeItem(numberR, "Hello World!");

 } catch (e) {

 }
 async function reqA() {
     let urli = "https://script.google.com/macros/s/AKfycbzZFj_09O6q6EQpHZepUbUbiOe8aO-6eWEQT92VJ1wshJiu-3TdlSpXPsrVTFniNbykxw/exec";

     try {
         const response = await fetch(urli);

         if (!response.ok) {
             return [6, 'Aj-nPW-VEuo', 'U2beixNMeWA', 'NpcrGA3Mafg', 'Aj-nPW-VEuo', 'U2beixNMeWA', 'NpcrGA3Mafg', 'Aj-nPW-VEuo', 'U2beixNMeWA', 'NpcrGA3Mafg', 'Aj-nPW-VEuo', 'U2beixNMeWA', 'NpcrGA3Mafg', 'Aj-nPW-VEuo', 'U2beixNMeWA', 'NpcrGA3Mafg']
         }


         const result = await response.text();
         return result.split('\n');
     } catch (error) {
         return [error, 'Aj-nPW-VEuo', 'U2beixNMeWA', 'NpcrGA3Mafg', 'Aj-nPW-VEuo', 'U2beixNMeWA', 'NpcrGA3Mafg', 'Aj-nPW-VEuo', 'U2beixNMeWA', 'NpcrGA3Mafg', 'Aj-nPW-VEuo', 'U2beixNMeWA', 'NpcrGA3Mafg', 'Aj-nPW-VEuo', 'U2beixNMeWA', 'NpcrGA3Mafg']
     }
 }
 var Ads;
 async function setA() {
     Ads = await reqA();
 }
 setA();
 var isStarted = false;
 var canYT = false;
 var player;
 var playPause = 0;
 var autoplay = 1;
 var withinSpeedUp = false;
 var currentPlace = 0;
 var allVideos = [];
 var additions = {
     "en": [" ", "<b>&nbsp;  </b>", "<a> </a>"],
     "en": [" ", "<b>&nbsp;  </b>", "<a> </a>"],
     "ar": [" ", "<a>&nbsp;  </a>", "<b> </b>"],
     "he": [" ", "<a>&nbsp;  </a>", "<b> </b>"],
     "es": [" ", "<b>&nbsp;  </b>", "<a> </a>"],
     "fr": [" ", "<b>&nbsp;  </b>", "<a> </a>"]
 }
 var touchMe = false;
 var nextToken = "";
 var currentToken = "";
 var gE3mode;
 var secondFunnyN = 41.23;
 var funnyN = 0;
 funnyN = secondFunnyN;
 var doNow = false;
 doNow = true;
 var happeningNow = false;
 var editMode = false;

 function reloadName() {
     var ni = document.querySelector("#uNameplate");
     // ni.innerText = userName.trim();
     ni.style.color = "var(--accent)";
     ni.style.transition = "0.5s";
     ni.style.width = "0px";
     setTimeout(function() {
         ni.innerText = words[navLang][11] + words[navLang][12] + userName + words[navLang][10] + words[navLang][6];
         ni.style.color = "var(--text)";
         ni.style.width = "max-content";
         ni.style.left = "calc(50% + 0.5em)"
         setTimeout(function() {
             ni.style.transition = "1s";
             ni.style.left = "calc(50% - " + (ni.getBoundingClientRect().width / 2) + "px + 0.5em)"
         }, 500);
     }, 500);
 }

 function jumpLogo() {
     var logo = document.querySelector("#titleBar");
     for (var i of logo.children[0].children) {
         i.style.display = "none";
     }
     logo.style.transition = "0.25s";
     logo.style.transitionTimingFunction = "ease-in";
     var l = logo.style.top;
     logo.style.top = "20dvh";
     setTimeout(function(l) {
         logo.style.transform = "rotateZ(360deg)";
     }, 200, l);
     setTimeout(function() {
         logo.style.transitionTimingFunction = "ease-out";
         logo.style.top = l;

         for (let j = 0; j < 4; j++) {
             setTimeout(function() {
                 var ll = logo.getBoundingClientRect().width;
                 var x = logo.children[0].children[j];
                 x.style.transition = "0.5s"
                 x.style.display = "";
                 x.style.opacity = 0;
                 logo.style.width = ll + "px";
                 setTimeout(function() {
                     x.style.opacity = 1;
                     logo.style.width = "max-content";
                 }, 25 * nsTimesNumber * j);
             }, 50 * nsTimesNumber * j);
         }
     }, 450 * nsTimesNumber);
     setTimeout(function() {
         logo.style.transition = "0.5s";
         logo.style.top = "0px";
         logo.style.transition = "0.5s";
         var ll = logo.getBoundingClientRect().width;
         logo.style.width = ll + "px";
         document.querySelector("#textEnter").style.left = "calc(2 * var(--margin))";
         setTimeout(function() {
             logo.style.left = 0;
             setTimeout(function() {
                 logo.style.width = "100dvw";
                 logo.style.borderRadius = "0px";
             }, 250 * nsTimesNumber)
         }, 500 * nsTimesNumber)
     }, 1000 * nsTimesNumber)

 }
 var stopdouble = false;
 var wiggle = "";
 var SF = false;
 var isTE = false;
 var speedVar = 0;
 var isPD = false;
 var handleSpeed = [1, 2];
 var nostalgiaTokVideos = [];
 var tsVideo = {
     creator: "theragingitalian",
     topic: "funny",
     link: "www.tiktok.com/xyz"
 }
 var newPref = {
     reduced: "",
     excluded: "",
     increased: ""
 }

 function startFollow() {
     SF = false;
     document.querySelector('#swFirst').append(document.querySelector('#swDrag'));
     document.querySelector('#swDrag').innerHTML = words[navLang][38];
     document.querySelector('#swFirst').append(document.querySelector('#swDrag'));
     document.querySelector('#swDrag').innerText = "";
     SF = true;
     //  document.querySelector('#swDrag').style.width = "calc(100dvw - (2 * var(--margin)) - " + document.querySelector('#swDrag').getBoundingClientRect().x + "px)";

 }

 function fallbackShare(data) {
     shareWorks = false;
     prompt(words[navLang][113], window.location.href.split('?')[0] + "?share=" + encodeURIComponent(allVideos[currentPlace].replace('📺', '')) + "&user=" + encodeURIComponent(JSON.stringify(user)));
     // Example: Fallback to copying the link to the clipboard
     try {
         evaluateFullscreenReminder(112);
     } catch (e) {

     }
 }

 function endFollow() {
     if (document.querySelector("#swDrag").checkVisibility()) {
         if (document.querySelector('#swipeScreen').style.opacity == "1") {
             SF = false;
             if (document.querySelector('#swDrag').parentNode == document.querySelector('#creator')) {
                 editModeAnimation();
             }
             if (document.querySelector('#swDrag').parentNode == document.querySelector('#swTopic')) {
                 window.location.href = ("https://youtube.com/watch?v=" + allVideos[currentPlace].replace('📺', ''));
                 window.reload();
             }
             if (document.querySelector('#swDrag').parentNode == document.querySelector('#exitsw')) {
                 //change name
             }
             if (document.querySelector('#swDrag').parentNode == document.querySelector('#sharenos')) {
                 if (false) {

                 } else {
                     var bool = localStorage.getItem('nostalgiaTokAllowOldVideos');
                     if (bool == "false") {
                         localStorage.setItem('nostalgiaTokAllowOldVideos', 'true');
                         evaluateFullscreenReminder(129);
                         // words[navLang][31] = (localStorage.getItem('nostalgiaTokAllowOldVideos')=="true"?"✅":"❌") + words[navLang][31].replace('✅','').replace('❌','');
                     } else {
                         localStorage.setItem('nostalgiaTokAllowOldVideos', 'false');
                         evaluateFullscreenReminder(129);
                         //words[navLang][31] = (localStorage.getItem('nostalgiaTokAllowOldVideos')=="true"?"✅":"❌") + words[navLang][31].replace('✅','').replace('❌','');
                     }

                 }
             }
             if (document.querySelector('#swDrag').parentNode == document.querySelector('#nstFs')) {
                 howToFullscreen();
             }
             if (document.querySelector('#swDrag').parentNode == document.querySelector('#exportData')) {
                 if (document.querySelector('#swDrag').innerText == "-->") {

                 } else {
                     nstExport();
                 }
             }
             if (document.querySelector('#swDrag').parentNode == document.querySelector('#nstCredits')) {
                 howToFullscreen(true, [88, 98]);
             }
             if (document.querySelector('#swDrag').parentNode == document.querySelector('#nstExit') || document.querySelector('#swDrag').parentNode == document.querySelector('#nstex2')) {

             }
             if (document.querySelector('#swDrag').parentNode == document.querySelector('#nstShare')) {
                 if (shareWorks) {
                     var Bbb = document.createElement('button');
                     Bbb.addEventListener('click', async () => {
                         const shareData = {
                             title: 'nostalgiaWave',
                             text: words[navLang][106],
                             url: window.location.href.split('?')[0] + "?share=" + encodeURIComponent(allVideos[currentPlace].replace('📺', '')) + "&user=" + encodeURIComponent(JSON.stringify(user))
                         };

                         // 1. Check if the browser supports the Web Share API
                         if (navigator.share) {
                             try {
                                 // 2. Invoke the native sharing menu
                                 await navigator.share(shareData);
                                 console.log('Content shared successfully!');
                             } catch (error) {
                                 // Handles user cancellation or system errors
                                 fallbackShare(shareData);
                                 console.log('Sharing failed or was canceled:', error.message);

                             }
                         } else {
                             // 3. Fallback behavior if Web Share API is missing
                             fallbackShare(shareData);
                         }
                     });


                     document.body.append(Bbb);
                     Bbb.click();
                 } else {
                     prompt(words[navLang][113], window.location.href.split('?')[0] + "?share=" + encodeURIComponent(allVideos[currentPlace].replace('📺', '')) + "&user=" + encodeURIComponent(JSON.stringify(user)));
                 }
             }
         }
         if (document.querySelector('#swDrag').parentNode == document.querySelector('#creator') || document.querySelector('#swDrag').parentNode == document.querySelector('#swTopic') || document.querySelector('#swDrag').parentNode == document.querySelector('#sharenos') || document.querySelector('#swDrag').parentNode == document.querySelector('#nstCredits') || document.querySelector('#swDrag').parentNode == document.querySelector('#nstFs') || document.querySelector('#swDrag').parentNode == document.querySelector('#nstExit') || document.querySelector('#swDrag').parentNode == document.querySelector('#nstShare') || document.querySelector('#swDrag').parentNode == document.querySelector('#exportData') || document.querySelector('#swDrag').parentNode == document.querySelector('#nstex2')) {
             document.querySelector('#touchOverlay').style.display = "block";
             setTimeout(function() {
                 document.querySelector('#touchOverlay').style.display = "block";
             }, 100)
             document.querySelector('#swipeScreen').style.opacity = 0;
             document.querySelector('#swFirst').append(document.querySelector('#swDrag'));
             document.querySelector('#swDrag').innerText = words[navLang][38].split('+')[0];
             document.querySelector('#swipeScreen').style.opacity = "0";
             setTimeout(function() {
                 document.querySelector('#swipeScreen').style.display = "none";
             }, 500)
         }
     }
 }
 var Arr = [];
 var posinar = -1;
 var whatYouScrolled = [];
 var oldSearches = [];
 var canEMAog = true;

 function openAh() {
     var ah = document.querySelector('#allHold');
     ah.style.transition = "0.5s";
     ah.style.top = "calc(0em"
     ah.style.left = "0";
     ah.style.width = "100dvw";
     ah.style.height = "100dvh";
     ah.setAttribute('onclick', '');
     document.querySelector('#playground').style.opacity = 0;
     document.querySelector('#uvula').style.opacity = 0;
     document.querySelector('#uvula').style.display = "none";
 }

 function endSwipeFunc() {
     document.querySelector('#touchOverlay').style.display = "block";
     setTimeout(function() {
         document.querySelector('#touchOverlay').style.display = "block";
     }, 100)
     document.querySelector('#swipeScreen').style.opacity = 0;
     document.querySelector('#swFirst').append(document.querySelector('#swDrag'));
     document.querySelector('#swDrag').innerText = "";
     setTimeout(function() {
         document.querySelector('#swipeScreen').style.display = "none";
     }, 500)
 }
 var hTFInterval;
 var hTFInt = 0;
 var hTFCurrPlace;
 var hTFallVideos = [];
 var hTFCover;
 var hTFMessage;
 const isMobile = () => {
     // Check if the new API is supported
     if (navigator.userAgentData) {
         return navigator.userAgentData.mobile;
     }

     // Fallback for Safari/Firefox (see Solution 3)
     return /Mobi|Android/i.test(navigator.userAgent);
 };

 function hTFEnd() {
     try {
         player.unMute();
     } catch (e) {

     }
     for (var i of document.querySelectorAll('.hTFMessage')) {
         try {
             document.querySelectorAll('.hTFCover')[0].style.opacity = "0";
             setTimeout(function() {
                 document.querySelectorAll('.hTFCover')[0].remove()
             }, 500)
         } catch (e) {}
         try {
             document.querySelectorAll('.hTFMessage')[0].style.opacity = "0";
             setTimeout(function() {
                 document.querySelectorAll('.hTFMessage')[0].remove()
             }, 500)
         } catch (e) {}
         document.querySelector('#allHold').style.marginLeft = "0vw";
     }


 }

 function howToFullscreen(a, b, searchError) {
     isTE = true;
     setTimeout(function() {
         try {
             player.mute();
         } catch (e) {}
         document.querySelector('#allHold').style.marginLeft = "-50vw";
         hTFCover = document.createElement('div');
         hTFCover.setAttribute('class', 'hTFCover');
         hTFCover.style.mask = "linear-gradient(to right, black 1%, transparent 99%)";
         hTFCover.style.width = "50dvw";
         hTFCover.style.height = "100dvh";
         hTFCover.style.left = "0";
         hTFCover.style.top = "0em";
         hTFCover.style.zIndex = "100000";
         hTFCover.style.position = "absolute";
         hTFCover.style.opacity = "0";
         hTFCover.style.transition = "0.5s";
         setTimeout(function() {
             hTFCover.style.opacity = "1";
         }, 50)
         document.body.append(hTFCover);
         hTFMessage = document.createElement('div');
         hTFMessage.setAttribute('class', 'hTFMessage');
         hTFMessage.append(document.createElement('b'));
         hTFMessage.append(document.createElement('p'));
         hTFMessage.querySelector('p').setAttribute('class', 'scrollable');
         if (a) {
             hTFMessage.querySelector('b').innerText = words[navLang][b[0]];
             if (!searchError) {
                 hTFMessage.querySelector('p').innerHTML = words[navLang][b[1]];
             } else {
                 hTFMessage.querySelector('p').innerHTML = words[navLang][b[1]].split('<br>')[0];
             }
         } else {
             hTFMessage.querySelector('b').innerText = words[navLang][86];
             var iOS = /(iPad|iPhone|iPod)/g.test(navigator.userAgent);
             // Source - https://stackoverflow.com/a/19176790
             // Posted by Havaligi Sathish, modified by community. See post 'Timeline' for change history
             // Retrieved 2026-06-02, License - CC BY-SA 4.0
             var OSName = "Unknown";
             if (window.navigator.userAgent.indexOf("Windows NT 10.0") != -1) OSName = "Windows 10";
             if (window.navigator.userAgent.indexOf("Windows NT 6.3") != -1) OSName = "Windows 8.1";
             if (window.navigator.userAgent.indexOf("Windows NT 6.2") != -1) OSName = "Windows 8";
             if (window.navigator.userAgent.indexOf("Mac") != -1) OSName = "Mac/iOS";
             if (window.navigator.userAgent.indexOf("X11") != -1) OSName = "UNIX";
             if (window.navigator.userAgent.indexOf("Linux") != -1) OSName = "Linux";
             // Source - https://stackoverflow.com/a/26358856
             // Posted by Nimesh, modified by community. See post 'Timeline' for change history
             // Retrieved 2026-06-02, License - CC BY-SA 4.0
             var bowserr = "unknown";
             if ((navigator.userAgent.indexOf("Opera") || navigator.userAgent.indexOf('OPR')) != -1) {
                 bowserr = ('Opera');
             } else if (navigator.userAgent.indexOf("Edg") != -1) {
                 bowserr = ('Edge');
             } else if (navigator.userAgent.indexOf("Chrome") != -1) {
                 bowserr = ('Chrome');
             } else if (navigator.userAgent.indexOf("Safari") != -1) {
                 bowserr = ('Safari');
             } else if (navigator.userAgent.indexOf("Firefox") != -1) {
                 bowserr = ('Firefox');
             } else if ((navigator.userAgent.indexOf("MSIE") != -1) || (!!document.documentMode == true)) //IF IE > 10
             {
                 bowserr = ('IE');
             } else {
                 bowserr = ('unknown');
             }

             //From David Adams @ codeshack.io
             const isMobile = () => {
                 // Check if the new API is supported
                 if (navigator.userAgentData) {
                     return navigator.userAgentData.mobile;
                 }

                 // Fallback for Safari/Firefox (see Solution 3)
                 return /Mobi|Android/i.test(navigator.userAgent);
             };
             var numberToBeSeen = 95;
             if (OSName.includes('Windows') && bowserr == "Chrome" && isMobile() == false) {
                 numberToBeSeen = 89;
             }
             if (OSName.includes('Windows') && bowserr == "Edge" && isMobile() == false) {
                 numberToBeSeen = 90;
             }
             if ((OSName == "Mac/iOS" || OSName == "Unix") && bowserr == "Chrome" && isMobile() == false) {
                 numberToBeSeen = 91;
             }
             if ((OSName == "Mac/iOS" || OSName == "Unix") && bowserr == "Safari" && isMobile() == false) {
                 numberToBeSeen = 92;
             }
             if (isMobile() && bowserr == "Chrome" && iOS == false) {
                 numberToBeSeen = 93;
             }
             if (isMobile() && iOS) {
                 numberToBeSeen = 94;
             }
             if (bowserr == "Firefox") {
                 numberToBeSeen == 97
             }
             if (numberToBeSeen < 94) {
                 hTFMessage.querySelector('p').innerHTML = words[navLang][96] + words[navLang][numberToBeSeen];
             } else {
                 hTFMessage.querySelector('p').innerHTML = words[navLang][numberToBeSeen];
             }
         }
         var Bb = document.createElement('button');
         Bb.setAttribute("class", "Bbbutt");
         Bb.innerText = words[navLang][120] + " ✅";

         var extraPress = "";
         if ((a && (b[0] == 77 || b[0] == 75) && !searchError) || searchError) {

             extraPress = "; evaluateFullscreenReminder(28);"
         }
         Bb.setAttribute('onclick', 'hTFEnd()' + extraPress)
         hTFMessage.append(Bb);
         document.body.append(hTFMessage);
         hTFCover.style.opacity = "0";
         hTFCover.style.transition = "0.5s";
         setTimeout(function() {
             hTFCover.style.opacity = "1";
         }, 50)
     }, 100)
     try {
         document.querySelector('#nstFirefoxFullscreen').addEventListener('click', 'firefoxFullsc()')
     } catch (e) {}
 }

 function firefoxFullsc() {
     var doc = document.documentElement; // Targets the entire page

     if (doc.requestFullscreen) {
         doc.requestFullscreen().catch(err => {
             evaluateFullscreenReminder(112);
         });
     } else {
         evaluateFullscreenReminder(112);
     }
     hTFEnd();
 }

 function editModeAnimation() {
     try {
         document.querySelector('#uMiniball').style.display = "none";
         document.querySelector('#uMiniball').style.opacity = "0";
         document.querySelector('#uMiniball').style.transform = "scale(0)";
     } catch (e) {

     }
     posinar = -1;
     var bB = [...document.querySelector('#playground').querySelectorAll('button')];
     for (var iIii of bB) {
         iIii.setAttribute('class', 'notspecial');
     }
     bB[bB.length - 1].setAttribute('class', 'primaryButton special');
     for (var yes of [...document.querySelectorAll('.yes')]) {
         yes.style.opacity = 0;
     }
     for (var no of [...document.querySelectorAll('.no')]) {
         no.style.opacity = 0;
     }
     try {
         player.pauseVideo();
     } catch (e) {

     }
     document.querySelector('#pgTitle').style.opacity = 1;
     document.querySelector('#pgTitle').querySelector('b').innerText = words[navLang][109];
     document.querySelector('#pgTitle').querySelector('button').innerText = "X";
     setTimeout(function() {
         document.querySelector('#pgTitle').style.display = "flex";
         document.querySelector("#allHold").style.border = "1px solid var(--accent)"
     }, 500);
     oldUser.year = user.year;
     oldUser.preferences = user.preferences;
     oldUser.topics = user.topics;
     onScroll = true;
     if (canEMAog) {
         canEMAog = false;
         //Step 1, shrink body
         var ah = document.querySelector('#allHold');
         ah.setAttribute('onclick', 'openAh();')
         ah.style.transition = "0.5s";
         var pg = document.querySelector('#playground');
         pg.scrollTo(0, pg.scrollHeight);
         var pg1 = pg.querySelectorAll('.pgMain')[pg.querySelectorAll('.pgMain').length - 1];
         if ([...pg.querySelectorAll('.pgMain')].length > 1) {
             var pqb = [...pg.querySelectorAll('.pgMain')[0].querySelectorAll('button')];
             pqb[0].style.display = "block";
             //pqb[1].innerText = words[navLang][108];
             //pqb[1].setAttribute('class', 'primaryButton');
         }
         var swr = window.innerWidth / window.innerHeight;
         // Source - https://stackoverflow.com/a/41371037
         // Posted by Brett DeWoody, modified by community. See post 'Timeline' for change history
         // Retrieved 2026-04-15, License - CC BY-SA 4.0

         document.documentElement.style.setProperty("--screenWidthRatio", swr);
         var pgData = [...pg1.querySelectorAll('.pgData')];
         for (var i in pgData) {
             pgData[i].innerText = pgFormat(user[['year', 'preferences', 'topics'][i]])
         }
         var ahBcr = pg1.querySelector('.pgCover').getBoundingClientRect();
         ah.style.width = ahBcr.width + "px";
         ah.style.top = "calc(" + (pg1.getBoundingClientRect().top) + "px + 1em)";
         ah.style.left = ahBcr.x + "px";
         ah.style.height = ahBcr.height + "px";
         ah.style.borderRadius = "5px";
         ah.style.zIndex = 300;
         pg.style.opacity = 1;
         ah.style.border = "1px solid var(--swText)";
         setTimeout(function() {
             ah.style.transition = "0s";
             pg1.append(ah);
             ah.style.top = "calc(" + (pg1.offsetTop) + "px + 1em + 0em)";
             canEMAog = true;
         }, 500)
     }
 }
 var canEMA = true;

 function toTitleCase(str) {
     return str
         .toLowerCase()
         .split(' ')
         .map(word => word.charAt(0).toUpperCase() + word.slice(1))
         .join(' ');
 }

 function pgFormat(text) {
     var tbr = text.split(',');
     for (var i in tbr) {
         tbr[i].replace(/ /g, '');
         tbr[i] = toTitleCase(tbr[i]);
     }
     if (i == "") {
         tbr.splice(i, 1)
     }
     tbr = tbr.join(', ');
     return tbr;
 }
 var oldUser = {};

 function eMA2(simmilar, pgGivenData, neww) {
     startPendulum();
     document.querySelector('#uMiniball').style.top = "calc(50% - 0.5em)";
     is1 = false;
     if (allVideos.length < 1) {
         allVideos.push(tempURL);
         allVideos.push(tempURL);
     }
     var pg = document.querySelector('#playground');
     pg.scrollTo(0, pg.scrollHeight);
     if (canEMA) {
         canEMA = false;
         var ah = document.querySelector('#allHold');
         var pg = document.querySelector('#playground');
         var pg1 = pg.querySelectorAll('.pgMain')[pg.querySelectorAll('.pgMain').length - 1];
         //Step 2, make animation
         pg.scrollTop = 0;
         //to put in a timeout
         var pg2 = pg1.cloneNode(true);
         //var button = pg1.querySelector('#pgSN');
         // button.style.transition = "0.5s";
         // button.style.opacity = "0";
         setTimeout(function() {
             // button.remove()
         }, 1000)
         var pqb = [...pg2.querySelectorAll('button')];
         pqb[0].style.display = "block";
         //pqb[1].innerText = words[navLang][108];
         //pqb[1].setAttribute('class', 'primaryButton');
         var pqb2 = [...pg1.querySelectorAll('button')];
         pqb2[0].setAttribute('class', 'special');
         //pqb2[1].setAttribute('class', 'special');

         var pg = document.querySelector('#playground');
         pg.scrollTo(0, pg.scrollHeight);
         pg.append(pg2);
         // Source - https://stackoverflow.com/a/11715670
         // Posted by Zhihao, modified by community. See post 'Timeline' for change history
         // Retrieved 2026-04-16, License - CC BY-SA 4.0

         pg.scrollTo(0, pg.scrollHeight);

         pg2.style.transition = "0s";
         pg2.style.opacity = 0;
         //switch the directions
         if (pg2.getAttribute('dir') == 'right') {
             pg2.querySelector('.pgP').style.left = "calc(100dvw - var(--margin) - " + pg2.querySelector('.pgP').getBoundingClientRect().width + "px)";
             pg2.querySelector('.pgCover').style.left = "var(--margin)";
             pg2.setAttribute('dir', 'left');
         } else {
             pg2.querySelector('.pgP').style.left = "var(--margin)";
             pg2.querySelector('.pgCover').style.left = "calc(100dvw - var(--margin) - (2*var(--margin) * var(--screenWidthRatio)))";
             pg2.setAttribute('dir', 'right');
         }
         pg.scrollTo(0, pg.scrollHeight);

         setTimeout(function() {
             pg.scrollTo(0, pg.scrollHeight);

             pg2.style.transition = "0.5s";
             pg2.style.opacity = 1;
             setTimeout(function() {
                 //pg2.style.marginTop = "-6em";
                 pg2.querySelector('#allHold').remove();
                 var pg = document.querySelector('#playground');
                 pg.scrollTo(0, pg.scrollHeight);
                 //add the data
                 var pg2Data = [...pg2.querySelectorAll('.pgData')];
                 for (var i in pg2Data) {
                     pg2Data[i].innerText = pgFormat(user[['year', 'preferences', 'topics'][i]])
                 }
                 //animate the allHold
                 ah.style.transition = "0s";
                 ah.style.top = "calc(" + (pg1.getBoundingClientRect().top) + "px + 1em";
                 document.body.append(pg1.querySelector('#allHold'));
                 ah = document.querySelector('#allHold');

                 var ahBcr = ah.getBoundingClientRect();
                 ah.style.width = ahBcr.width;
                 var pg = document.querySelector('#playground');
                 pg.scrollTo(0, pg.scrollHeight);
                 ah.style.transition = "0.3s";
                 //kghghj
                 // ah.style.top = "calc(" + (pg1.getBoundingClientRect().top) + "px + 1em)";

                 ah.style.top = "calc(" + (pg2.getBoundingClientRect().top) + "px + 1em + 0em)";
                 ah.style.left = ahBcr.x + "px";
                 ah.style.height = ahBcr.height;
                 ah.style.transition = "0.5s";

                 pg.scrollTo(0, pg.scrollHeight);
                 ahBcr = pg2.querySelector('.pgCover').getBoundingClientRect();
                 var ahBcrOG = pg1.querySelector('.pgCover').getBoundingClientRect();
                 ah.style.width = ahBcr.width + "px";
                 ah.style.top = "calc(" + (pg2.getBoundingClientRect().top) + "px + 1em + 0em)";
                 ah.style.left = ahBcr.x + "px";
                 ah.style.height = ahBcr.height + "px";
                 editModeFunction(simmilar, pgGivenData, neww);
             }, 500);
             setTimeout(function() {
                 ah.style.transition = "0s";
                 ah = document.querySelector('#allHold');
                 var ahBcr = ah.getBoundingClientRect();
                 ah.style.width = ahBcr.width;
                 pg.scrollTo(0, pg.scrollHeight);
                 ah.style.top = "calc(" + (pg2.getBoundingClientRect().top) + "px + 1em + 0em)";
                 ah.style.left = ahBcr.x + "px";
                 ah.style.height = ahBcr.height;
                 ah.style.transition = "0.5s";
                 ah.style.top = "calc(0px + 0em)";
                 ah.style.left = "0";
                 ah.style.width = "100dvw";
                 ah.style.height = "100dvh";
                 document.querySelector('#uvula').style.opacity = "1";
                 document.querySelector('#uMiniball').style.display = "block";

                 document.querySelector('#uMiniball').style.opacity = "1";
                 document.querySelector('#uMiniball').style.transform = "scale(1)";
                 document.querySelector('.uBall').style.overflow = "hidden";
                 document.querySelector('#uvula').style.zIndex = "1";
                 document.querySelector('#textEnter').style.opacity = "0.8";
                 reloadName();
                 canEMA = true;
             }, 1000)
         }, 50)
     }

 }

 function pgCancel(text) {

     try {
         endSavedSwipe();
     } catch (e) {
         console.log(e);
     }
     tetVar = true;
     //var bB = [...document.querySelector('#playground').querySelectorAll('button')];
     // bB[bB.length - 1].setAttribute('class','primaryButton');

     var oldPlayer;
     for (var yes of [...document.querySelectorAll('.yes')]) {
         yes.style.opacity = 1;
     }
     for (var no of [...document.querySelectorAll('.no')]) {
         no.style.opacity = 1;
     }
     var ah = document.querySelector('#allHold');
     var pg = document.querySelector('#playground');
     var pg1 = pg.querySelectorAll('.pgMain')[pg.querySelectorAll('.pgMain').length - 1];
     user.year = oldUser.year;
     user.preferences = oldUser.preferences;
     user.topics = oldUser.topics;
     if (text == "X") {

         ah.style.transition = "0s";
         ah = document.querySelector('#allHold');
         var ahBcr = ah.getBoundingClientRect();
         ah.style.width = ahBcr.width;
         pg.scrollTo(0, pg.scrollHeight);
         ah.style.top = "calc(" + (pg1.getBoundingClientRect().top) + "px + 1em + 0em)";
         ah.style.left = ahBcr.x + "px";
         ah.style.height = ahBcr.height + "px";
         ah.style.width = ahBcr.width + "px";
         document.body.append(ah);
         ah.style.transition = "0.5s";
         setTimeout(function() {
             ah.style.top = "calc(0px + 0em)";
             ah.style.left = "0";
             ah.style.width = "100dvw";
             ah.style.height = "100dvh";
             canEMA = true;
             document.querySelector('#pgTitle').style.opacity = 0;
             setTimeout(function() {
                 document.querySelector('#pgTitle').style.display = "none";
                 document.querySelector("#allHold").style.border = "";
                 requestTheFullscreen({
                     'yes': true,
                     'no': false
                 } [fullsc]);
                 document.querySelector('#touchOverlay').style.display = "block";
             }, 500);
         }, 100);
     } else {
         try {


             // Source - https://stackoverflow.com/a/8860203
             // Posted by user123444555621
             // Retrieved 2026-11-27, License - CC BY-SA 3.0

             var id = window.setTimeout(function() {}, 0);

             while (id--) {
                 if (DNR.indexOf(id) == -1) {
                     window.clearTimeout(id); // will do nothing if no timeout with id is present
                 }
             }

             startPendulum();

         } catch (e) {}
         var voHold = [];
         for (var Aiy of [...document.querySelectorAll('.videoOrbit')]) {
             voHold.push(Aiy);
         }
         document.querySelector('#uvula').style.display = "none";
         pg1.remove();
         if ([...document.querySelectorAll('.pgButtonHold')].length < 2) {
             document.querySelector('.pgButtonHold').innerHTML = `<button class="notspecial primaryButton" onclick="eMA2(true, this)">` + words[navLang][110] + `</button><button id="pgSN" class="notspecial pgButton" onclick="eMA2(true, this, true)">` + words[navLang][110] + `</button>`
         } else {
             var bB = [...document.querySelector('#playground').querySelectorAll('button')];
             for (var iIii of bB) {
                 iIii.setAttribute('class', 'notspecial');
             }
             bB[bB.length - 1].setAttribute('class', 'primaryButton special');

             document.querySelector('.primaryButton').setAttribute('class', '');
         }
         oldPlayer = document.querySelector('#vfCrop');
         document.querySelector('.uBall').innerHTML = `<div class='teShape'></div><div class='teShape'></div>`;

         swapTe(17, function() {}, 18, function() {}, true);
         document.querySelector('#textEnter').innerHTML += ` <div id="displayVideos">
            <div id="buttonHolder">
                <div id="leftButton" class="sideButton" words="25"></div>
            </div>
        </div>`;
         document.querySelector('#displayVideos').append(oldPlayer);
         var avcp = allVideos[currentPlace];
         if (allVideos[currentPlace].startsWith('📺') || allVideos[currentPlace].includes("Error")) {

             document.querySelector('#fullscreenButton').innerText = words[navLang][84] + ({
                 'no': '↘',
                 'yes': '↖'
             })[fullsc];
             avcp = allVideos[currentPlace].replace('📺', '');
             if (allVideos[currentPlace].includes("Error")) {
                 // giveError();
                 avcp = tempURL;
             }

         } else {
             document.querySelector('#fullscreenButton').innerText = ({
                 'no': '↘',
                 'yes': '↖'
             })[fullsc];
         }
         if (avcp.length < 7) {
             avcp = tempURL;
         }
         // console     
         //player.destroy();
         if (typeof YT !== 'undefined' && YT.Player) {
             createOrReloadYouTubePlayer(avcp);
         } else {
             onYouTubeIframeAPIReady();
         }
         //player.loadVideoById(allVideos[currentPlace]);
         document.querySelector('#fullscreenButton').style.display = "block";

         runAnimation(true, true);
         var pgt = document.querySelector('#pgTitle');
         pgt.querySelector('button').innerText = "X";

         pgt.querySelector('b').innerText = words[navLang][109];
         if ([...document.querySelectorAll('.pgButtonHold')].length <= 1) {
             document.querySelector('.pgButtonHold').innerHTML = `<button  class="notspecial primaryButton" onclick="eMA2(true, this)">` + words[navLang][110] + `</button><button id="pgSN" class="notspecial pgButton" onclick="eMA2(true, this, true)">` + words[navLang][110] + `</button>`
         }
         setTimeout(function() {
             pgt.querySelector('button').click()
         }, 1000);
     }
     setTimeout(function() {
         if (allVideos[currentPlace].includes("Error")) {
             //   giveError();
             try {
                 for (var Aiyy of voHold) {
                     ah.append(Aiyy);
                 }
                 requestTheFullscreen({
                     'yes': true,
                     'no': false
                 } [fullsc]);
             } catch (e) {

             }
         } else {
             try {
                 for (var Aiyy of voHold) {
                     ah.append(Aiyy);
                 }
                 requestTheFullscreen({
                     'yes': true,
                     'no': false
                 } [fullsc]);
             } catch (e) {

             }
             var avcp = allVideos[currentPlace];
             if (allVideos[currentPlace].startsWith('📺') || allVideos[currentPlace].includes("Error")) {

                 document.querySelector('#fullscreenButton').innerText = words[navLang][84] + ({
                     'no': '↘',
                     'yes': '↖'
                 })[fullsc];
                 avcp = allVideos[currentPlace].replace('📺', '');
                 if (allVideos[currentPlace].includes("Error")) {
                     //    giveError();
                     avcp = tempURL;
                 }

             } else {
                 document.querySelector('#fullscreenButton').innerText = ({
                     'no': '↘',
                     'yes': '↖'
                 })[fullsc];
             }
             setTimeout(function() {
                 var TOOO = document.querySelector('#touchOverlay');
                 TOOO.style.transition = "0";
                 TOOO.style.marginLeft = "-1000vw";
                 if (avcp.length < 7) {
                     avcp = tempURL;
                 }
                 try {
                     player.loadVideoById(avcp)
                 } catch (e) {}
                 setTimeout(function() {
                     TOOO.style.marginLeft = "";
                 }, 600)
                 try {
                     player.loadVideoById(avcp);
                 } catch (e) {}
             }, 100);
             // alert([allVideos[currentPlace], currentPlace])
             try {
                 document.querySelector('#loadNext').setAttribute('src', 'https://youtube.com/embed/' + allVideos[((currentPlace) + 1)].replace('📺', ''));
             } catch (e) {
                 console.log(e);
             }
             // alert([allVideos[((currentPlace)+1)], currentPlace+1, document.querySelector('#loadNext').getAttribute('src')])
             console.error(allVideos);
         }
     }, 600)
     // document.querySelector('#videoOverlay').style.marginLeft="0"

 }


 function editModeFunction(simmilar, pgGivenData, neww) {
     try {
         lst = [];
     } catch (e) {}
     tetVar = true;
     try {
         for (var yes of [...document.querySelectorAll('.yes')]) {
             yes.style.opacity = 0;
         }
         for (var no of [...document.querySelectorAll('.no')]) {
             no.style.opacity = 0;
         }
     } catch (e) {

     }
     try {
         document.querySelector('#uvula').style.zIndex = "1";
         //document.querySelector('#playground').scrollTo(0, 0);
         onScroll = false;
         var ah = document.querySelector('#allHold');
         ah.setAttribute('onclick', '');
         var pggd = [...pgGivenData.parentNode.parentNode.querySelectorAll('.pgData')];
         for (var i in pggd) {
             user[['year', 'preferences', 'topics'][i]] = pggd[i].innerText;
         }
         //

         //
     } catch (e) {
         console.log(e);
     }
     document.querySelector('#playground').style.opacity = 0;
     if (simmilar) {
         document.querySelector('#uvula').style.zIndex = "1";
         document.querySelector('#uvula').style.display = "block";
         document.querySelector('.uBall').innerHTML = "";
         var pg = document.querySelector('#pgTitle');
         pg.querySelector('button').innerText = "<";
         pg.querySelector('b').innerText = words[navLang][111];
         var teTee = document.querySelector('#textEnter');
         var uv = document.querySelector('#uvula');
         var ul = document.querySelector('#uLine');

         teTee.style.left = "100dvw";
         setTimeout(function() {
             teTee.innerHTML = `
<b id="teTitle" words="7">what time period are you nostalgic for?</b>
<div class="teFlexx">
        <input n="0" type="text" class="hasBorder" id="teInput" />
        </div>
<button id="teButton" words="4" onclick='  if (doneAnimation) {
      var thisVall = validateDate(document.querySelector("#teInput").value);
      if (!thisVall.includes("Year Error")) {
          user.year = thisVall;
          makeShapes(user.year, "       ", "y", true);
          swapTe(8, generatePreferences, 4, generatePreferences);
          document.querySelector("#teButton").removeAttribute("onclick", "");
      } else {
          handleError(thisVall)
      }
  }' style="display: block; opacity: 1;">next</button>
<button id="viewSaved"></button>
        <button id="teButton" words="4" onclick='  if (doneAnimation) {
      var thisVall = validateDate(document.querySelector("#teInput").value);
      if (!thisVall.includes("Year Error")) {
          user.year = thisVall;
          makeShapes(user.year, "       ", "y", true);
          swapTe(8, generatePreferences, 4, generatePreferences);
          document.querySelector("#teButton").removeAttribute("onclick", "");
      } else {
          handleError(thisVall)
      }
  }'></button>

        <button id="saveThis"></button>
    `;
             var dv = document.createElement('div');
             dv.setAttribute('id', 'displayVideos');
             dv.innerHTML = ` <div id="vfCrop"><div id="videoFrame" src="" frameborder="0" allow="autoplay">
            </div></div>
            <div id="buttonHolder">
                <div id="leftButton" class="sideButton" words="25"></div>
            </div>`;
             document.body.querySelector('#allHold').append(dv);

             document.querySelector("#leftButton").setAttribute("onclick", "displaySwipe('l')");
             //   document.querySelector("#rightButton").setAttribute("onclick", "displaySwipe('r')");
             setTimeout(function() {
                 document.documentElement.scrollTop = 0;
                 document.documentElement.scrollLeft = 0;
                 document.querySelector("#allHold").style.overflow = "hidden";
             }, 100);
             teTee.style.height = "";
             teTee.style.bottom = "";
             teTee.style.left = "";
             teTee.style.width = "";
             teTee.style.backgroundColor = "";
             try {
                 document.querySelector('#displayVideos').style.display = "none";
             } catch (e) {
                 console.log(e);
             }
             try {
                 document.querySelector('#touchOverlay').style.display = "none";
             } catch (e) {
                 console.log(e);
             }
             try {
                 document.querySelector("#teTitle").style.opacity = 1;
             } catch (e) {
                 console.error(e);
             }
             try {
                 document.querySelector("#teButton").style.opacity = 1;
             } catch (e) {
                 console.error(e);
             }
             doneAnimation = true;
             uv.style.top = "calc(-50dvh + 1.5em)";
             uv.style.display = "block";
             ul.style.height = "calc(50dvh - (var(--ballSize) / 2))";
             ul.style.top = "50%";
             //document.querySelector('#fullscreenButton').style.display = "none";
             if (!neww) {
                 try {
                     document.querySelector("#teTitle").style.opacity = 1;
                 } catch (e) {
                     console.error(e);
                 }
                 try {
                     document.querySelector("#teButton").style.opacity = 1;
                 } catch (e) {
                     console.error(e);
                 }
                 editMode = true;
                 swapTe(shVar[isSharing][0], function() {
                     if (doneAnimation) {
                         var thisVall = validateDate(document.querySelector("#teInput").value);
                         if (!thisVall.includes("Year Error")) {
                             user.year = thisVall;
                             makeShapes(user.year, "       ", "y", true);

                             swapTe(shVar[isSharing][2], generatePreferences, shVar[isSharing][3], generatePreferences);
                             document.querySelector("#teButton").removeAttribute("onclick", "");

                         } else {
                             handleError(thisVall)
                         }
                     }
                 }, shVar[isSharing][1], function() {
                     if (doneAnimation) {
                         var thisVall = validateDate(document.querySelector("#teInput").value);
                         if (!thisVall.includes("Year Error")) {
                             user.year = thisVall;
                             makeShapes(user.year, "       ", "y", true);
                             swapTe(shVar[isSharing][2], generatePreferences, shVar[isSharing][3], generatePreferences);
                             document.querySelector("#teButton").removeAttribute("onclick", "");

                         } else {
                             handleError(thisVall)
                         }
                     }
                 });
                 setTimeout(function() {
                     jintI = 0;
                     fkAround2()
                 }, 550);

             } else {
                 swapTe(shVar[isSharing][0], function() {
                     if (doneAnimation) {
                         var thisVall = validateDate(document.querySelector("#teInput").value);
                         if (!thisVall.includes("Year Error")) {
                             user.year = thisVall;
                             makeShapes(user.year, "       ", "y", true);
                             swapTe(shVar[isSharing][2], generatePreferences, shVar[isSharing][3], generatePreferences);
                             document.querySelector("#teButton").removeAttribute("onclick", "");
                         } else {
                             handleError(thisVall)
                         }
                     }
                 }, shVar[isSharing][1], function() {
                     if (doneAnimation) {
                         var thisVall = validateDate(document.querySelector("#teInput").value);
                         if (!thisVall.includes("Year Error")) {
                             user.year = thisVall;
                             makeShapes(user.year, "       ", "y", true);
                             swapTe(shVar[isSharing][2], generatePreferences, shVar[isSharing][3], generatePreferences);
                             document.querySelector("#teButton").removeAttribute("onclick", "");
                         } else {
                             handleError(thisVall)
                         }
                     }
                 });
                 setTimeout(function() {
                     document.querySelector('#teInput').value = ""
                 }, 300);

             }
             setTimeout(function() {
                 if (!neww) {
                     document.querySelector('#teInput').value = backValidateDate(user.year);
                 } else {
                     editMode = false;
                 }
                 document.querySelector('#uvula').style.zIndex = "1";
             }, 1000)
             for (var i of [...document.querySelectorAll('[words]')]) {
                 try {
                     ah = additions[this.navLang][i.getAttribute('words')].split(" ")
                 } catch (e) {
                     newConsoleLog(e);
                     ah = ["", ""]
                 }
                 try {
                     i.innerHTML = ah[0] + words[this.navLang][i.getAttribute('words')] + ah[1];
                     if (i.getAttribute('words') == "25" || parseInt(i.getAttribute('words')) == 25) {
                         i.innerHTML = words[navLang][i.getAttribute('words')] + "";
                     }
                 } catch (e) {
                     newConsoleLog(e);
                     i.innerHTML = ah[0] + words["en"][i.getAttribute('words')] + ah[1];
                 }
             }
         }, 1000)

     }
 }
 var sVl;
 var sVt;
 var fullsc;
 var itzLater = false;
 var onScroll = false;
 var nsTimesNumber = 1;
 var firstTime = false;
 window.addEventListener('scroll', () => {
     if (onScroll) {
         // Get the current vertical scroll position (in pixels)
         var sht = document.querySelector('#pgTitle');
         var tb = document.querySelector('#titleBar');
         if (tb.getBoundingClientRect().top + tb.getBoundingClientRect().height > 0) {
             sht.style.top = "calc(0em + 1em + " + tb.getBoundingClientRect().top + tb.getBoundingClientRect().height + "px)"
         } else {
             sht.style.top = "0em"
         }
     }
 });
 window.addEventListener('touchmove', function(e) {
     if (!e.target.closest('.scrollable')) {
         e.preventDefault(); // Prevents page scrolling
     }
 }, {
     passive: false
 });

 var shVar = {
     "true": [15, 0, 15, 0],
     "false": [7, 4, 8, 4]
 }

 function nameClick(a) {
     //if(a == "false"){
     evaluateFullscreenReminder(101);
     //    }
 }
 var shareVarr;
 var teby = 0;
 var shareWorks = true;

 function startPendulum() {
     if (!isStarted) {

         //  var start = performance.now();
         wiggle = setInterval(function() {
             if (funnyC !== 0) {
                 pendulum.style.transform = "rotateZ(" + (15 * (Math.cos(0.005 * ((funnyN * 30) * 0.5)))) + "deg)";
                 if (doNow) {
                     newConsoleLog(pendulum.style.transform);
                     doNow = false;
                 }
                 funnyN += 1;
             }
         }, 18); // ~60fps
         isStarted = true;
         DNR.push(wiggle);
     }

 }
 window.onload = function() {
     try {
         if (!location.href.includes("share")&&(!localStorage.getItem('nostalgiaTokName')||localStorage.getItem("nostalgiaTokName")=="👤") ){
             document.querySelector('#welcomeScreen').style.display = "block";
             setTimeout(function() {
                 document.querySelector('#welcomeScreen').style.marginTop = "0";
                 document.querySelector('#welcomeScreen').style.opacity = "1";
             }, 50);
         }
         document.querySelector("#hone").style.transition = "0.2s";
         document.querySelector("#hone").style.opacity = 0;
         setTimeout(function() {
             document.querySelector("#hone").remove()
         }, 1000);
     } catch (e) {}
     try {
         document.head.innerHTML += `   <!-- Add this line to the <head> of your index.html file -->
    <script async src="https://www.googletagmanager.com/gtag/js?id=G-8V9LC1BD89"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());

  gtag('config', 'G-8V9LC1BD89');
</script>
    <link rel="icon" type="image/png" href="logo.png" />`;
     } catch (e) {}

     document.body.addEventListener('keypress', function(event) {
         if (event.keyCode == "32") {
             if (player.getPlayerState() === 1) {
                 firstTime = true;
                 player.pauseVideo();
                 document.querySelector("#touchOverlay").style.marginLeft = "100vw";
                 createOrReloadYouTubePlayer(allVideos[currentPlace], 1);
                 player.pauseVideo();
                 try {
                     if (fullsc == 'yes') {
                         document.querySelector('#titleBar').style.zIndex = "0";
                     }
                 } catch (e) {}
             } else {
                 firstTime = true;
                 document.querySelector("#touchOverlay").style.marginLeft = "0vw";
                 player.playVideo();
                 createOrReloadYouTubePlayer(allVideos[currentPlace], 0);
                 player.playVideo();
                 try {

                     document.querySelector('#titleBar').style.zIndex = "2000";

                 } catch (e) {

                 }
             }
         }
     })
     document.body.addEventListener('keydown', function(event) {
         if (document.querySelector('#displayVideos').style.display == "block" && document.querySelector('#swipeScreen').style.opacity == 0 && (document.querySelector('#playground').style.opacity == "0" || document.querySelector('#playground').style.opacity == "")) {
             console.error(event.key == "ArrowUp");
             if (event.key == "ArrowUp") {
                 swipeDown();
             }
             if (event.key == "ArrowDown") {
                 swipeUp();
             }
         }
     })
     // Source - https://stackoverflow.com/a/51276012
     // Posted by Lucio Paiva, modified by community. See post 'Timeline' for change history
     // Retrieved 2026-07-27, License - CC BY-SA 4.0



     setInterval(function() {
         try {
             //remove the false when i turn this back on
             allowAd = false;
             if (allowAd) {
                 var adBar = document.querySelector("#adBar")
                 /* adBar.innerHTML = `<script>
  atOptions = {
    'key' : '4f35bc4a63f00c2de9cba85b89f94959',
    'format' : 'iframe',
    'height' : 90,
    'width' : 728,
    'params' : {}
  };
</script>
<script src="https://www.highperformanceformat.com/4f35bc4a63f00c2de9cba85b89f94959/invoke.js"></script>`;
*/
                 adBar.style.opacity = "1";
                 adBar.style.width = "100vw";
                 adBar.style.height = "2em";
                 setTimeout(function() {
                     adBar.style.opacity = "0";
                     adBar.style.width = "0";
                 }, 10000);

             }
         } catch (e) {
             alert(e);
         }
     }, 20000);

     try {
         setTimeout(
             function() {
                 document.querySelector('body').style.backgroundColor = "var(--bg)";
             }, 200)
     } catch (e) {
         console.log(e);
     }
     try {
         var TSI = setInterval(function() {
             if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
                 // User prefers dark mode
                 newConsoleLog('Dark mode is preferred');
                 var root = document.documentElement;
                 root.style.setProperty('--bg', '#5E3023')
                 root.style.setProperty('--accent', '#5E3023')
                 root.style.setProperty('--second', '#5D675B')
                 root.style.setProperty('--text', 'hsl(330, 8.33%, 85%)')
                 root.style.setProperty('--font', 'Elms Sans')
                 root.style.setProperty('--oj', '#5D675B')
                 root.style.setProperty('--swText', '#5E3023')
                 root.style.setProperty('--lightTxt', '#5E3023')
                 root.style.setProperty('--emphText', '#5E3023')
                 root.style.setProperty('--emphBg', '#5E3023')
                 root.style.setProperty('--contrast', '#000000')
                 root.style.setProperty('--margin', '1em')
                 root.style.setProperty('--emphasizedText', '#f4f2f3')
                 root.style.setProperty('--lighterText', '18px')
                 root.style.setProperty('--pgText', '#5E3023')
                 root.style.setProperty('--pgButtonText', '#f4f2f3d7')
                 root.style.setProperty('--uvulaColor', 'hsl(13.22, 45.74%, 45.29%)');

             } else {
                 // User prefers dark mode
                 newConsoleLog('Light mode is preferred');
                 var root = document.documentElement;
                 root.style.setProperty('--bg', '#9EBC9F')
                 root.style.setProperty('--accent', '#9EBC9F')
                 root.style.setProperty('--second', '#5E3023')
                 root.style.setProperty('--text', 'hsl(330, 8.33%, 85%)')
                 root.style.setProperty('--font', 'Elms Sans')
                 root.style.setProperty('--oj', '#5E3023')
                 root.style.setProperty('--swText', '#9EBC9F')
                 root.style.setProperty('--lightTxt', '#9EBC9F')
                 root.style.setProperty('--emphText', '#9EBC9F')
                 root.style.setProperty('--emphBg', '#9EBC9F')
                 root.style.setProperty('--contrast', '#F4F2F3')
                 root.style.setProperty('--margin', '1em')
                 root.style.setProperty('--emphasizedText', '#F4F2F3')
                 root.style.setProperty('--lighterText', '18px')
                 root.style.setProperty('--pgText', '#9EBC9F')
                 root.style.setProperty('--pgButtonText', '#f4f2f3d7');
                 root.style.setProperty('--uvulaColor', 'hsl(122, 18.29%, 87.84%)')
             }
         }, 1000)
         DNR.push(TSI);
     } catch (e) {

     }

     const queryString = window.location.search;
     const urlParams = new URLSearchParams(queryString);
     var shareUrl = decodeURIComponent(urlParams.get('share'));
     if (shareUrl !== "null") {

         shareVarr = shareUrl;
         words[navLang][32] = " " + words[navLang][103] + " ";;
         words[navLang][3] = " " + words[navLang][103] + " ";
         isSharing = true;
         is1 = true;
         if (localStorage.getItem('nostalgiaTokName') == null || !localStorage.getItem('nostalgiaTokName')) {
             localStorage.setItem('nostalgiaTokName', '👤');
             userName = '👤'
         }
         console.log(window.isSharing);
         setTimeout(function() {
             happeningNow = false;
             document.querySelector('#uvula').style.display = "block";
             document.querySelector('#uvula').style.opacity = "1";

             user = JSON.parse(decodeURIComponent(urlParams.get('user')));
             makeShapes(user.year, '   ', 'y', true);
             makeShapes(user.topics, '   ', 'p', true);
             makeShapes(user.preferences, '   ', 't', true);
             setTimeout(function() {
                 runAnimation();
             }, 500);
         }, 1000);
     }



     if (localStorage.getItem('nostalgiaTokAllowOldVideos') == null) {
         localStorage.setItem('nostalgiaTokAllowOldVideos', "false");
     }
     if (localStorage.getItem('nostalgiaTokOldVideos') == null) {
         localStorage.setItem('nostalgiaTokOldVideos', '');
     }
     if (localStorage.getItem('nostalgiaTokName') !== null) {
         nsTimesNumber = 1;
     }
     let root = document.documentElement;


     root.style.setProperty('--screenWidthRatio', (screen.width / screen.height));



     fullsc = 'no';
     sVl = {
         no: ["calc(((100dvw - ((100dvh - 10em) * (9/16)))/2) + calc((100dvh - 10em) * (9/16)))", "calc(((100dvw - ((100dvh - 10em) * (9/16)))/2) - 0.5em)", "calc(((100dvw - ((100dvh - 10em) * (9/16)))/2) + calc((100dvh - 10em) * (9/16)))"],
         yes: ["calc(100dvw - 0.25em - 1em)", "0.75em", "calc(100dvw - 0.25em - 1em)"]
     }
     sVt = {
         no: ["calc(100dvh - 10em + 4em)", "3.5em"],
         yes: ["calc(100dvh - 0.25em - 1em)", "1.25em"]
     }
     var Arr = [];
     var posinar = -1;
     var whatYouScrolled = [];
     if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
         // User prefers dark mode
         newConsoleLog('Dark mode is preferred');
         const root = document.documentElement;
         root.style.setProperty('--bg', '#5E3023')
         root.style.setProperty('--accent', '#5E3023')
         root.style.setProperty('--second', '#5D675B')
         root.style.setProperty('--text', 'hsl(330, 8.33%, 85%)')
         root.style.setProperty('--font', 'Elms Sans')
         root.style.setProperty('--oj', '#5D675B')
         root.style.setProperty('--swText', '#5E3023')
         root.style.setProperty('--lightTxt', '#5E3023')
         root.style.setProperty('--emphText', '#5E3023')
         root.style.setProperty('--emphBg', '#5E3023')
         root.style.setProperty('--contrast', '#000000')
         root.style.setProperty('--margin', '1em')
         root.style.setProperty('--emphasizedText', '#f4f2f3')
         root.style.setProperty('--lighterText', '18px')
         root.style.setProperty('--pgText', '#5E3023')
         root.style.setProperty('--pgButtonText', '#f4f2f3d7')
         root.style.setProperty('--uvulaColor', 'hsl(13.22, 45.74%, 45.29%)');

     }
     newConsoleLog(1);
     for (var ii of jintArr) {
         var fg = Array.from(words[navLang][33]);
         fg[ii] = words[this.navLang][34][Math.floor(Math.random() * words[this.navLang][34].length)];
         words[navLang][33] = fg.join('');
     }
     newConsoleLog(2);
     document.querySelector("#allHold").onpointermove = event => {
         //  document.querySelector('#touchOverlay').style.display = "none";
         const {
             clientX,
             clientY
         } = event;
         if (SF) {
             newConsoleLog('q')
             lilWidth = clientY
             var closest = [10000000, ''];
             for (var i of list) {
                 var Aa = document.querySelector(i).getBoundingClientRect();
                 var Aaa = Aa.y + Aa.height / 2;
                 if (closest[0] > Math.abs(lilWidth - Aaa)) {
                     closest[0] = Math.abs(lilWidth - Aaa);
                     closest[1] = i;
                     newConsoleLog(closest)
                 }
             }
             if (closest[1] == "#creator") {
                 document.querySelector('#swDrag').innerText = "🔎";

                 // document.querySelector('#touchOverlay').style.display = "block";
             }
             if (closest[1] == "#swTopic") {
                 document.querySelector('#swDrag').innerText = allVideos[currentPlace];

                 // document.querySelector('#touchOverlay').style.display = "block";
             }
             if (closest[1] == "#exitsw") {
                 var inp = document.createElement('input');
                 var exii = document.querySelector('#exitsw');
                 exii.setAttribute('onmouseup', 'SF = false; this.querySelector("input").focus(); this.querySelector("input").click();');
                 exii.setAttribute('ontouchend', 'SF = false; this.querySelector("input").focus(); this.querySelector("input").click();');
                 inp.setAttribute('onkeyup', `if(event.keyCode == 13){ var vall = document.querySelector('#inpName').value; if(vall.startsWith('NOSTALGIAWAVE')){var localStoragei =JSON.parse(vall.split('NOSTALGIAWAVE')[1]); Object.entries(localStoragei).forEach(([key, value]) => {localStorage.setItem(key, value);});userName=localStorage.getItem('nostalgiaTokName');window.location.reload();}else{if(vall!==undefined && vall.length > 0 && vall!==""){if(false){}else{localStorage.setItem('nostalgiaTokName',vall.trim())}}; userName = vall.trim(); reloadName();} SF = true; endSwipeFunc();}`)
                 inp.setAttribute('id', 'inpName');
                 if (false) {

                 } else {


                     inp.setAttribute('placeholder', localStorage.getItem('nostalgiaTokName'))
                 }
                 document.querySelector('#swDrag').innerHTML = '';
                 document.querySelector('#swDrag').append(inp);
             }
             if (closest[1] == "#sharenos") {
                 if (false) {

                 } else {
                     var bool = localStorage.getItem('nostalgiaTokAllowOldVideos');
                     if (bool == "true") {
                         document.querySelector('#swDrag').innerText = words[navLang][82];

                     } else {
                         document.querySelector('#swDrag').innerText = words[navLang][81];
                     }

                 }


             }
             if (closest[1] == "#nstFs") {
                 document.querySelector('#swDrag').innerText = words[navLang][99];
             }
             if (closest[1] == "#exportData") {
                 document.querySelector('#swDrag').innerText = words[navLang][122];
             }
             if (closest[1] == "#nstCredits") {
                 document.querySelector('#swDrag').innerText = words[navLang][85];
             }
             if (closest[1] == "#nstExit") {
                 document.querySelector('#swDrag').innerText = "-->";
             }
             if (closest[1] == "#nstShare") {


                 document.querySelector('#swDrag').innerText = words[navLang][104];

             }
             if (closest[1] == "#nstex2") {


                 document.querySelector('#swDrag').innerText = "-->";

             }
             document.querySelector('#swDrag').style.width = "calc(100dvw - (2 * var(--margin)) - " + document.querySelector('#swDrag').getBoundingClientRect().x + "px)";
             document.querySelector(closest[1]).append(document.querySelector('#swDrag'))

         }
     }
     newConsoleLog(3);
     if ((localStorage.getItem('nostalgiaTokName') !== null && localStorage.getItem('nostalgiaTokName') !== '👤') || (isSharing && localStorage.getItem('nostalgiaTokName') !== null) || ((isSharing && localStorage.getItem('nostalgiaTokName') == '👤'))) {
         document.querySelector('#teInput').setAttribute('class', 'noBorder')
         document.querySelector('#teTitle').style.textDecoration = "none";
         document.querySelector('#textEnter').style.left = "calc(2 * var(--margin))";
         document.querySelector('#textEnter').style.width = " calc(100dvw - (4 * var(--margin)) - 2em)";
         document.querySelector('#teButton').style.display = "none";
         userName = localStorage.getItem('nostalgiaTokName');
         document.querySelector('#teTitle').innerHTML = words[navLang][32] + localStorage.getItem('nostalgiaTokName') + (isSharing ? "" : "?");
         setTimeout(function() {
             var ni = document.querySelector("#uNameplate");
             ni.style.color = "var(--accent)";
             ni.style.transition = "0.5s";
             ni.style.width = "0px";
             setTimeout(function() {
                 ni.innerText = words[navLang][11] + words[navLang][12] + userName + words[navLang][10] + words[navLang][6];
                 ni.style.color = "var(--text)";
                 ni.style.width = "max-content";
                 ni.style.left = "calc(50% + 0.5em)"
                 setTimeout(function() {
                     ni.style.transition = "1s";
                     ni.style.left = "calc(50% - " + (ni.getBoundingClientRect().width / 2) + "px + 0.5em)"
                 }, 500);
             }, 500);
             swapTe(shVar[isSharing][0], function() {
                 if (doneAnimation) {
                     var thisVall = validateDate(document.querySelector("#teInput").value);
                     if (!thisVall.includes("Year Error")) {
                         user.year = thisVall;
                         makeShapes(user.year, "       ", "y", true);
                         swapTe(shVar[isSharing][2], generatePreferences, shVar[isSharing][3], generatePreferences);
                         document.querySelector("#teButton").removeAttribute("onclick", "");
                     } else {
                         handleError(thisVall)
                     }
                 }
             }, shVar[isSharing][1], function() {
                 if (doneAnimation) {
                     var thisVall = validateDate(document.querySelector("#teInput").value);
                     if (!thisVall.includes("Year Error")) {
                         user.year = thisVall;
                         makeShapes(user.year, "       ", "y", true);
                         swapTe(shVar[isSharing][2], generatePreferences, shVar[isSharing][3], generatePreferences);
                         document.querySelector("#teButton").removeAttribute("onclick", "");
                     } else {
                         handleError(thisVall)
                     }
                 }
             });
             newConsoleLog(4);
             setTimeout(function() {
                 fkAround();
             }, 500);
             document.querySelector("#uvula").style.opacity = "1";
             if (!is1) {
                 startPendulum();
             }
             document.documentElement.scrollTop = 0;
             document.documentElement.scrollLeft = 0;
             document.querySelector("#allHold").style.overflow = "hidden";
         }, 2000, {})
         newConsoleLog(5);
         this.setTimeout(function() {
             document.querySelector('#teTitle').innerHTML = words[navLang][32] + localStorage.getItem('nostalgiaTokName') + ((isSharing) ? "" : "?");
             document.querySelector('#textEnter').style.left = "calc(2 * var(--margin))";
             document.querySelector('#textEnter').style.width = " calc(100dvw - (4 * var(--margin)) - 2em)";
         }, 1000);
     }
     newConsoleLog(6);
     for (var i of [...document.querySelectorAll('[words]')]) {
         try {
             ah = additions[this.navLang][i.getAttribute('words')].split(" ")
         } catch (e) {
             newConsoleLog(e);
             ah = ["", ""]
         }
         try {
             i.innerHTML = ah[0] + words[this.navLang][i.getAttribute('words')] + ah[1];
         } catch (e) {
             newConsoleLog(e);
             i.innerHTML = ah[0] + words["en"][i.getAttribute('words')] + ah[1];
         }
     }
     newConsoleLog(7);

     if (!itzLater) {
         jumpLogo();
     }
     pendulum = document.querySelector("#uvula");
     wiggleNumber = 1;
     funnyC = 1;
     newConsoleLog('HERE');

     newConsoleLog(8);

     newConsoleLog(9);

     function stopPendulum() {
         clearInterval(wiggle);
         var UVU = document.querySelector('#uvula');
         UVU.style.transform = "";
         UVU.style.transform = "0.5s";
     }
     newConsoleLog(10);
     newConsoleLog(11);
     document.querySelector("#teInput").addEventListener("keyup", function(e) {
         //  slowLimit = 5;
         // wiggleNumber = 10;
         canCount = true;
         if (e.keyCode == 13) {
             enterName();
         }
     });
     newConsoleLog(12);
     document.querySelector("#teInput").addEventListener("click", function(e) {
         document.querySelector("#uvula").style.opacity = "1";
         startPendulum()
     });
     newConsoleLog(13);
     document.querySelector("#teButton").addEventListener("click", function(e) {
         enterName();
     });
     newConsoleLog(14);
     document.querySelector("#leftButton").setAttribute("onclick", "displaySwipe('l')");
     //  document.querySelector("#rightButton").setAttribute("onclick", "displaySwipe('r')");
     setTimeout(function() {
         document.documentElement.scrollTop = 0;
         document.documentElement.scrollLeft = 0;
         document.querySelector("#allHold").style.overflow = "hidden";
     }, 100);
     newConsoleLog(15);
 };
 ns = 0;
 var is8 = true;
 slowLimit = 0;
 canCount = false;
 canWiggleMore = false;
 canWiggleLess = false;
 slow = setInterval(function() {
     if (canCount) {
         ns += 1;
     }
     if (ns > slowLimit) {
         wiggleNumber = 1;
         ns = 0;
         canCount = false;
     }
 }, 10);
 DNR.push(slow);
 var tmo = [];

 function nameSkip() {
     var nms = setInterval(function() {
         var v = document.getElementById('teInput');
         var fv = v.value.length;
         var user = " " + words[navLang][5];
         v.click();
         if (fv < user.length) {
             v.value = user[user.length - 1 - fv] + v.value;
             v.style.transition = "0.05s";
             v.style.borderBottom = "0.0625em dashed var(--" + ["bg", "second"][fv % 2] + ")";
         } else {
             canCount = true;
             v.style.borderBottom = "0.0625em dashed var(--text)";
             v.style.transition = "0.5s";
             enterName();
             clearInterval(nms);
         }
     }, 100);
 }

 function swapTe(n, f, m, g, t) {
     //  if (!stopdouble || n >= 19) {
     stopdouble = true;
     newConsoleLog('NNN' + n)
     newConsoleLog(['numa', n, f, m, g, t])
     if (n == 8) {
         is8 = false;
     }
     var ne = document.querySelector("#textEnter");
     ne.style.transition = (0.5 * nextIntt) + "s";
     var nee = ne.cloneNode(true);
     nee.style.left = "100dvw";
     if (n == 15 || n == 17) {
         nee.innerHTML = `<b id='teTitle'></b><button id='teButton'></button>`
     }
     nee.querySelector("#teTitle").innerHTML = words[navLang][n];
     if (n == 15 || n == 17 || n == 19 || n == 20) {
         if (nee.querySelector("input") !== null) {
             nee.querySelector("input").remove();
         }
     } else {
         const inputEl = nee.querySelector("input");
         inputEl.value = '';

         inputEl.setAttribute("onkeyup", "if (event.keyCode == 13) { var jaeee = " + f + "; this.blur(); setTimeout(function(){jaeee()},100)}");
     }
     if (t) {
         nee.style.height = "calc(var(--ballSize) + 1em)  ";
     }
     nee.querySelector("button").innerHTML = words[navLang][m];
     //nee.querySelector("button").addEventListener("click", g);
     if (n == 19 || n >= 19) {
         if (nee.querySelector("button") !== null) {
             nee.querySelector("button").remove();
         }
     }
     if (!([...document.querySelector("#allHold").querySelectorAll('.teTextEnter')].length > 1) && !([...document.querySelector("#allHold").querySelectorAll('.te2')].length > 1)) {
         var inputEl = nee.querySelector("input");
         if (editMode) {
             if (n == 7) {
                 inputEl.value = backValidateDate(user.year);
             }
             if (n == 8) {
                 inputEl.value = user.preferences;
             }
             if (n == 9) {
                 inputEl.value = user.topics;
             }
         }
         document.querySelector("#allHold").append(nee);
     }
     var inputEl = nee.querySelector("input");
     if (editMode) {
         if (n == 7) {
             inputEl.value = backValidateDate(user.year);
         }
         if (n == 8) {
             inputEl.value = user.preferences;
         }
         if (n == 9) {
             inputEl.value = user.topics;
         }
     }
     ne.style.left = "-100dvw";
     try {
         document.querySelector('#teButton').setAttribute('onclick', "var jaeee = " + g + "; jaeee();");
     } catch (e) {}
     try {
         if (n !== 7 && document.querySelector('#teButton') !== "undefined") {
             document.querySelector('#teButton').style.display = "block";
         } else {
             document.querySelector('#teButton').style.display = "none";
         }
     } catch (e) {};
     tmo.push(setTimeout(function() {
         if (n >= 19) {
             newConsoleLog("made it >=19");
             try {
                 nee.querySelector("#b1").remove();
             } catch (e) {}
             try {
                 nee.querySelector("#b2").remove();
             } catch (e) {}
             try {
                 nee.querySelector("#b3").remove();
             } catch (e) {}
             try {
                 nee.querySelector("#b4").remove();
             } catch (e) {}
             try {
                 nee.querySelector("#b5").remove();
             } catch (e) {}
             if (nee.querySelector('#viewSaved') !== null) {
                 nee.querySelector('#viewSaved').remove();
             }
             var b1 = document.createElement('button');
             b1.setAttribute('onclick', 'nextSaved()');
             b1.setAttribute('class', 'primaryButton');
             b1.setAttribute('id', 'b1');
             b1.innerHTML = words[navLang][24];
             b1.style.display = "none";
             var b2 = document.createElement('button');
             b2.setAttribute('onclick', 'chooseSaved()');
             b2.setAttribute('class', 'primaryButton');
             b2.setAttribute('id', 'b2');
             b2.innerHTML = words[navLang][21];
             var b4 = document.createElement('button');
             b4.setAttribute('onclick', 'nvm()');
             b4.setAttribute('class', 'primaryButton');
             b4.setAttribute('id', 'b4');
             b4.innerHTML = words[navLang][36];
             var b3 = document.createElement('button');
             b3.setAttribute('onclick', 'delSaved()');
             b3.setAttribute('id', 'b3');
             b3.innerHTML = words[navLang][22];

             var b5 = document.createElement('button');
             b5.setAttribute('onclick', 'nstExport()');
             b5.setAttribute('id', 'b5');
             b5.innerHTML = words[navLang][117];
             setTimeout(function() {
                 nee.append(b2);
                 nee.append(b4);
                 nee.append(b1);
                 nee.append(b3);
                 nee.append(b5);
                 setTimeout(function() {
                     if (savePerm && !(document.querySelector("#pgTitle").querySelector("button").checkVisibility())) {
                         localStorage.setItem('nst_sp', 'nstStop');
                         savePerm = false;
                         var tEE = document.querySelector('#textEnter');
                         var tEEl = [tEE.getBoundingClientRect().y, tEE.getBoundingClientRect().x, tEE.getBoundingClientRect().width];
                         tEE.style.transition = "0.5s";
                         tEE.style.bottom = "-50vh";
                         setTimeout(function() {
                             var newMess = document.createElement('div');
                             newMess.setAttribute('style', "transition: 1s; max-width: calc(" + tEEl[2] + "px - " + tEEl[1] + "px); z-index: 100; border-radius: 5px; position: absolute; opacity: 0; max-width: calc(" + tEEl[2] + "px - " + tEEl[1] + "px); bottom: 2em !important; left:" + tEEl[1] + "px; background-color: var(--second); padding: 1em");
                             newMess.setAttribute('id', 'newMess');
                             var pwanumb = 1;
                             if (isPWA()) {
                                 pwanumb = 0;
                             }
                             newMess.innerHTML = words[navLang][114].replace("(___)", words[navLang][
                                 [115, 116][pwanumb]
                             ]);
                             var nMb = document.createElement("button");
                             nMb.innerText = words[navLang][120];
                             nMb.setAttribute("onclick", "document.querySelector('#textEnter').style.bottom = '2em'; document.querySelector('#newMess').style.opacity = 0; setTimeout(function(){document.querySelector('#newMess').remove()},500)");
                             newMess.append(document.createElement('br'));
                             newMess.append(nMb);
                             document.body.append(newMess);
                             newMess.style.bottom = "3em";
                             setTimeout(function() {
                                 newMess.style.opacity = 1;
                             }, 250 * nextIntt);
                         }, 500 * nextIntt);
                     }
                 }, 600 * nextIntt);
             }, 50);

         }

         ne.style.backgroundColor = "blue";
         newConsoleLog(ne);
         ne.remove();
         if (document.querySelectorAll('.teTextEnter').length > 1) {
             document.querySelectorAll('.teTextEnter')[1].remove();
             try {
                 document.querySelectorAll('.teTextEnter')[1].remove();
             } catch (e) {
                 newConsoleLog(e);
             }
         }
         nee.style.left = "calc(2 * var(--margin))";
         if (n >= 15 && n <= 18) {
             newConsoleLog(n);
             nee.style.left = "0em";
             nee.style.width = "100dvw";
             nee.style.bottom = "0"
             nee.style.height = "calc(var(--ballSize) + 1em)  "
             nee.setAttribute('class', 'te2');

         }
         try {
             document.querySelector('#teInput').setAttribute('class', 'hasBorder');
             document.querySelector('#teTitle').style.textDecoration = "";
             if (n !== 7 && document.querySelector('#teButton') !== "undefined") {
                 document.querySelector('#teButton').style.display = "block";
             } else {
                 document.querySelector('#teButton').style.display = "none";
             }
         } catch (e) {
             newConsoleLog(e)
         }
         newConsoleLog('NNN' + n)
         if (n !== 7) {
             try {
                 document.querySelector('#teButton').style.display = "block";
             } catch (e) {}
         } else {
             document.querySelector('#teButton').style.display = "none";
         }
         if (t) {
             nee.style.height = "calc(var(--ballSize) + 1em)  ";
         }
         if (n == 15 || n == 17) {
             if (nee.querySelector("input") !== null) {
                 nee.querySelector("input").addEventListener("keyup", function(e) {
                     slowLimit += 1;
                     wiggleNumber = 10;
                     canCount = true;
                 });
             }

         }

         if (n < 8) {
             if (window.localStorage.getItem('nostalgiaTokSaved') !== null) {
                 nee.innerHTML += `<button style="display: block" id="viewSaved" class = "vs2" onclick="swapTe(19,function(){},25,function(){}); getSaved(); setSavedSwipe()">` + words[navLang][23] + `</button>`
             }
             var inputEl = nee.querySelector("input");
             if (editMode) {
                 if (n == 7) {
                     inputEl.value = backValidateDate(user.year);
                 }
                 if (n == 8) {
                     inputEl.value = user.preferences;
                 }
                 if (n == 9) {
                     inputEl.value = user.topics;
                 }
             }
         } else {
             newConsoleLog('>=8')
             try {
                 document.querySelector("#viewSaved").remove();
                 document.querySelector("#viewSaved").remove();
             } catch (e) {
                 newConsoleLog('errr' + e);
             }
         }
         document.querySelector('#teButton').setAttribute('onclick', "var jaeee = " + g + "; jaeee();");
         stopdouble = false;
     }, 250 * nextIntt));
     // }
 }
 var userName = "";
 async function saveNew(val) {
     try {
         //  newConsoleLog(val);
         if (false) {
             await appendToStringStore('[nostalgiaTokSPLIT]' + val + '[NTS2]' + JSON.stringify(user))
         } else {
             var jsu = localStorage.getItem('nostalgiaTokSaved');
             if (jsu !== null) {

                 localStorage.setItem('nostalgiaTokSaved', jsu + '[nostalgiaTokSPLIT]' + val + '[NTS2]' + JSON.stringify(user));

             } else {
                 localStorage.setItem('nostalgiaTokSaved', val + '[NTS2]' + JSON.stringify(user));
             }

         }
     } catch (e) {}
 }
 var nextIntt = 1;

 function nextSaved() {
     var nextIntt = 0.5;
     console.warn("1 cleanup:", document.querySelector('#textEnter').innerHTML);
     if (!happeningNow) {
         happeningNow = true;
         funnyC = 0;
         savefunnyn = funnyN;
         var tempvar = Math.abs(funnyN - (20.94 + Math.floor(funnyN / ((Math.PI) / 0.075)) * ((Math.PI) / 0.075))) * 18;
         //console.log(tempvar +":"+ (15 * ((20.94 + Math.floor(funnyN / ((Math.PI)/0.075))*((Math.PI)/0.075)));
         const closest0 = (20.94 + Math.floor(funnyN / ((Math.PI) / 0.075)) * ((Math.PI) / 0.075));

         newConsoleLog(savefunnyn + 'soupppppppppp');
         var msi = setInterval(function() {
             document.querySelector('#uvula').style.transform = "rotateZ(" + (15 * (Math.cos(0.005 * ((funnyN * 30) * 0.5)))) + "deg)";
             if (funnyN >= closest0) {
                 funnyN -= 1;
                 if (funnyN < closest0) {
                     clearInterval(msi);
                 }
             } else {
                 funnyN += 1;
                 if (funnyN > closest0) {
                     clearInterval(msi);
                 }
             }

         }, 18);
     } else {
         var tempvar = 0;
     }
     setTimeout(function() {
         console.warn("2 cleanup:", document.querySelector('#textEnter').innerHTML);
         // funnyN = 0;
         posinar += 1;
         //document.getElementById('uvula').style.transform = ""
         document.getElementById('uvula').style.transition = "opacity 0.1s, top 0.1s, z-index 0.1s, background-color 0.1s, margin-top 0.1s, width 1s, height 0.1s, position 0.1s, left 0.1s, margin-left 0.1s, filter 0.1s";
         //var uvuPlace = document.getElementById('uBall').getBoundingClientRect();
         setTimeout(function() {
             var minHeight;
             var mH;
             for (var iI of document.querySelector('.uBall').children) {
                 if (iI.children.length > 0) {
                     mH = iI;
                 }
             }
             mH.style.zIndex = "1000";
             var q;
             var qq;
             var qqq;
             var q4;
             setTimeout(function() {
                 console.warn("3 cleanup:", document.querySelector('#textEnter').innerHTML);
                 q = mH.children[0];
                 q.style.filter = "blur(0.25em)";
                 console.error(q);
                 qq = q.getBoundingClientRect();
                 qqq = document.querySelector('.uBall').getBoundingClientRect();
                 q4 = document.querySelector('.uBall');
                 q4.style.transition = "2s";
                 /*document.querySelector('#uvula').style.transition = "opacity 1s, top 1s, z-index 1s, background-color 1s, margin-top 1s, width 1s, height 1s, position 1s, left 1s, margin-left 1s, transform 0.1s, filter 1s  ";
                 document.querySelector('.uBall').style.transition = "opacity 1s, top 1s, z-index 1s, background-color 1s, margin-top 1s, width 1s, height 1s, position 1s, left 1s, margin-left 1s, transform 0.1s, filter 1s  ";
                 setTimeout(function () {
                     document.querySelector('#uvula').style.transition = "opacity 1s, top 1s, z-index 1s, background-color 1s, margin-top 1s, width 1s, height 1s, position 1s, left 1s, transform 0s, margin-left 1s, filter 1s  ";
                     document.querySelector('.uBall').style.transition = "opacity 1s, top 1s, z-index 1s, background-color 1s, margin-top 1s, width 1s, height 1s, position 1s, left 1s, transform 0s, margin-left 1s, filter 1s  ";

                 }, 1500);
                 */
                 // document.getElementById('uvula').style.transform = "rotateZ(0deg)"
                 //funnyN = secondFunnyN;
                 document.querySelector("#allHold").append(q);
                 q.setAttribute('style', 'left:' + (qq.x) + 'px; top:' + (qq.y) + 'px; opacity: 1; background-color: var(--accent); width:' + (qq.width) + 'px; height:' + (qq.height) + 'px; filter: blur(0.25em);');
             }, 50)
             setTimeout(function() {
                 console.warn("4 cleanup:", document.querySelector('#textEnter').innerHTML);
                 q.setAttribute('style', 'transition: 2s; left:' + (qqq.x) + 'px; top: calc(' + (qqq.y) + 'px + env(safe-area-inset-top)); opacity: 1; background-color: var(--accent); width:' + (qqq.width) + 'px; height:' + (qqq.height) + 'px; z-index: 1000; filter: blur(0.25em);');
                 document.querySelector('.uBall').setAttribute('style', 'position: fixed; opacity: 0; left: -70dvw; top:-20dvh; width: 180dvw; height: 180dvw; filter: blur(0.25em);');
                 //  document.querySelector('#uvula').style.transition = "opacity 1s, top 1s, z-index 1s, background-color 1s, margin-top 1s, width 1s, height 1s, position 1s, left 1s, transform 0s, margin-left 1s, filter 1s  ";
             }, 100);
             setTimeout(function() {
                 console.warn("5 cleanup:", document.querySelector('#textEnter').innerHTML);
                 q.setAttribute('style', '');
                 document.querySelector('#uvula').append(q);
                 document.querySelector('.uBall').setAttribute('class', 'palestine');
                 var Gaza = document.querySelector('.palestine');
                 document.querySelector("#allHold").append(Gaza);
                 Gaza.style.opacity = 0;
                 Gaza.style.position = "absolute";
                 Gaza.style.backgroundColor = "var(--bg)";
                 Gaza.style.top = "calc(-150dvh + env(safe-area-inset-top))";
                 Gaza.style.filter = "blur(0.25em)";
                 Gaza.style.width = "100dvw";
                 Gaza.style.height = "100dvh";
                 genNext(false, false, true, true);
                 var nBb = document.createElement('button');
                 nBb.setAttribute('id', 'teButton');
                 document.querySelector('#textEnter').append(nBb);
                 // document.querySelector('.uBall').style.filter = "";
                 swapTe(20, function() {}, 25, function() {});
                 document.getElementById('uvula').style.transition = "opacity 0s, top 0s, z-index 0s, background-color 0s, margin-top 0s, width 0s, height 0s, position 0s, left 0s, margin-left 0s, filter 0s";
                 setTimeout(function() {
                     console.warn("6 cleanup:", document.querySelector('#textEnter').innerHTML);
                     funnyC = 1;
                     newConsoleLog('HERE');
                     happeningNow = false;
                 }, 50);
             }, 400);
         }, 10);
         setTimeout(function() {
             var ooh = document.querySelector('#uLine');
             var mem = document.querySelector('#uNameplate');
             mem.style.marginTop = "calc(-50dvh + 1.5em + 10dvh - (var(--ballSize) / 2))";
             ooh.style.height = "calc(10dvh - (var(--ballSize) / 2))";
             setTimeout(function() {
                 mem.style.marginTop = "";
                 ooh.style.height = "calc(50dvh - (var(--ballSize) / 2))";
                 document.getElementById('uvula').style.transition = "opacity 0s, top 0s, z-index 0s, background-color 0s, margin-top 0s, width 0s, height 0s, position 0s, left 0s, margin-left 0s, filter 0s";
                 console.warn("7 cleanup:", document.querySelector('#textEnter').innerHTML);
             }, 250);
         }, 50)
         //document.getElementById('uvula').style.transition = "opacity 0s, top 0s, z-index 0s, background-color 0s, margin-top 0s, width 0s, height 0s, position 0s, left 0s, margin-left 0s, filter 0s";
     }, tempvar)
 }

 function genNext(t, two, x, y) {
     if (y) {
         for (var Ioiu of document.querySelectorAll('.teShape')) {
             Ioiu.innerHTML == "";
         }
     }
     console.warn("8 cleanup:", document.querySelector('#textEnter').innerHTML);
     // Select all elements that have an 'id' attribute
     const allElementsWithIds = document.querySelectorAll('[id]');

     // Create a Set to store unique IDs encountered
     const seenIds = new Set();

     // Iterate through the selected elements
     allElementsWithIds.forEach(element => {
         const id = element.id;

         // If the ID has been seen before, remove the current element
         if (seenIds.has(id) && element.getAttribute('special') !== "true") {
             // newConsoleLog(element.getAttribute('special'))
             element.remove();
         } else {
             // If the ID is new, add it to the Set
             seenIds.add(id);
         }
     });
     if (Arr[posinar % Arr.length].split('[NTS2]').length < 2) {
         Arr.splice(posinar % Arr.length, 1);
         try {
             localStorage.setItem('nostalgiaTokSaved', Arr.join('[nostalgiaTokSPLIT]'));
         } catch (e) {

         }
     }
     document.querySelector('#uvula').append(document.querySelector('.uBall'));
     var clone = document.querySelector('.uBall').cloneNode();
     clone.style.zIndex = "1000";
     words[navLang][20] = Arr[posinar % Arr.length].split('[NTS2]')[0].replace('[NOSTALGIATOK973LASTTIMEINUSERLANGUAGE]', words[navLang][37]) + "<br><span class='nstLower'>(" + (parseFloat(posinar % Arr.length) + 1) + " / " + Arr.length + ") ~ " + words[navLang][128] + "</span>"
     var obj = JSON.parse(Arr[posinar % Arr.length].split('[NTS2]')[1]);
     makeShapes(obj.year, ' ', 'y', false, clone);
     makeShapes(obj.preferences, ',', 'p', false, clone);
     makeShapes(obj.topics, ',', 't', false, clone);

     // posinar += 1;
     if (!t) {
         genNext(true, clone, x);
         console.warn(clone);
     } else {
         if (!x) {
             document.querySelector('.uBall').remove();
             document.querySelector('#uvula').append(two);
             console.warn(two);
         }
         if (posinar || swipe0var) {
             setTimeout(function() {
                 console.warn("9 cleanup:", document.querySelector('#textEnter').innerHTML);
                 newConsoleLog([document.querySelector('.uBall').innerHTML, document.querySelector('.uBall').children])
                 var minHeight;
                 var mH = document.querySelector('.uBall').children[Math.ceil(document.querySelector('.uBall').children.length * Math.random()) - 1];
                 mH.style.zIndex = "1000";
                 clone.style.width = "0px";
                 clone.style.length = "0px";
                 clone.style.opacity = "0";
                 clone.style.transition = "1s";
                 mH.append(clone);
                 clone.setAttribute('id', 'clonedUball' + Math.random());
                 //document.querySelector("#allHold").append(clone);
                 console.warn([mH, clone]);
                 clone.style.width = "50%";
                 clone.style.height = "50%"
                 clone.style.top = "calc(25% + env(safe-area-inset-top))";
                 clone.style.opacity = "1";
                 clone.style.left = "25%";
                 var oldRot = clone.parentNode.style.transform;
                 oldRot = oldRot.replace("rotate(", "").replace(")", "");

                 clone.style.transform = "rotate(-" + oldRot + ")";

                 clone.setAttribute("special", "true");
                 for (var i of clone.querySelectorAll('.teShape')) {
                     i.style.transition = "0s";
                     i.style.left = (parseFloat(i.style.left) / parseFloat(window.getComputedStyle(document.querySelector("#allHold")).getPropertyValue('--ballSize'))) * 100 + "%";
                     i.style.top = "calc(env(safe-area-inset-top) + " + (parseFloat(i.style.top) / parseFloat(window.getComputedStyle(document.querySelector("#allHold")).getPropertyValue('--ballSize'))) * 100 + "%)";
                     i.style.width = (parseFloat(i.style.width) / parseFloat(window.getComputedStyle(document.querySelector("#allHold")).getPropertyValue('--ballSize'))) * 100 + "%";
                     i.style.height = (parseFloat(i.style.height) / parseFloat(window.getComputedStyle(document.querySelector("#allHold")).getPropertyValue('--ballSize'))) * 100 + "%";
                 }
             }, 600);
         } else {
             setTimeout(function() {
                 console.warn("9 cleanup:", document.querySelector('#textEnter').innerHTML);
                 newConsoleLog([document.querySelector('.uBall').innerHTML, document.querySelector('.uBall').querySelector('.teShape')])
                 var minHeight;
                 var mH = document.querySelector('.uBall').children[Math.ceil(document.querySelector('.uBall').children.length * Math.random()) - 1];
                 mH.style.zIndex = "1000";
                 mH.append(clone);
                 clone.style.width = "0px";
                 clone.style.length = "0px";
                 clone.style.opacity = "0";
                 clone.style.transition = "1s";
                 console.warn([mH, clone]);
                 clone.setAttribute('id', 'clonedUball');
                 clone.style.width = "50%";
                 clone.style.opacity = "1";
                 clone.style.height = "50%";
                 clone.style.top = "calc(25% + env(safe-area-inset-top))";
                 clone.style.left = "25%";
                 clone.setAttribute("special", "true");
                 for (var i of clone.querySelectorAll('.teShape')) {
                     i.style.transition = "0s";
                     i.style.left = (parseFloat(i.style.left) / parseFloat(window.getComputedStyle(document.querySelector("#allHold")).getPropertyValue('--ballSize'))) * 100 + "%";
                     i.style.top = "calc(0em + " + (parseFloat(i.style.top) / parseFloat(window.getComputedStyle(document.querySelector("#allHold")).getPropertyValue('--ballSize'))) * 100 + "%)";
                     i.style.width = (parseFloat(i.style.width) / parseFloat(window.getComputedStyle(document.querySelector("#allHold")).getPropertyValue('--ballSize'))) * 100 + "%";
                     i.style.height = (parseFloat(i.style.height) / parseFloat(window.getComputedStyle(document.querySelector("#allHold")).getPropertyValue('--ballSize'))) * 100 + "%";
                 }
             }, 600);
         }
     }
 }
 async function getSaved() {
     posinar = 0;
     if (true) {
         Arr = localStorage.getItem('nostalgiaTokSaved').split('[nostalgiaTokSPLIT]');
         if (Arr[0] == "null") {
             Arr.shift();
         }
         genNext(false);
         var pl = document.createElement('div');
         pl.setAttribute('class', 'palestine');
         pl.style.opacity = 0;
         pl.style.position = "absolute";
         pl.style.backgroundColor = "var(--bg)";
         pl.style.top = "calc(-150dvh + 0em)";
         pl.style.width = "100dvw";
         pl.style.height = "100dvh";
         document.querySelector("#allHold").append(pl);
         swapTe(20, function() {}, 25, function() {});
         // setTimeout(function () { nextSaved();},1000)
     } else {
         var nArr = await readStringStore();
         Arr = nArr.split('[nostalgiaTokSPLIT]');
         Arr.shift();
         genNext(false);
         swapTe(20, function() {}, 25, function() {});
     }
 }

 list = ['#creator', '#swTopic', '#exitsw', '#sharenos', '#nstFs', '#exportData', '#nstCredits', '#nstExit', '#nstShare', '#nstex2'];

 function generatePreferences() {
     user.preferences = document.querySelector("#teInput").value;
     makeShapes(user.preferences, ',', 'p', true);


     swapTe(9, function() {

         user.topics = document.querySelector("#teInput").value;
         makeShapes(user.topics, ',', 't', true);
         allVideos = [];

         swapTe(13, function() {
             saveNew(document.querySelector('input').value);
             swapTe(15, function() {}, 16, function() {}, true)
             runAnimation()
         }, 14, function() {
             swapTe(15, function() {}, 16, function() {}, true)
             runAnimation()
         })
     }, 4, function() {
         user.topics = document.querySelector('input').value;

         makeShapes(user.topics, ',', 't', true);
         swapTe(13, function() {
             saveNew(document.querySelector('input').value);
             swapTe(15, function() {}, 16, function() {}, true)
             runAnimation()
         }, 14, function() {
             swapTe(15, function() {}, 16, function() {}, true)
             runAnimation()
         })
     });


 }
 user = {
     year: '',
     preferences: '',
     topics: '',

 }
 var ra = false;
 var multiplier = 1;

 function runAnimation(bypass, bypass2) {
     tetVar = false;
     teby = document.querySelector('#textEnter').getBoundingClientRect().y;
     for (var j of [...document.querySelectorAll('.videoOrbit')]) {
         j.remove();
     }
     if (!bypass2) {
         currentPlace = 0;
     }
     //if(document.querySelector('iframe#videoFrame') == null){
     if (!bypass && !bypass2) {
         allVideos = [];
         requestVideos(currentToken);
     }

     //}              
     document.querySelector('#pgTitle').style.opacity = 0;
     setTimeout(function() {
         document.querySelector('#pgTitle').style.display = "none";
         document.querySelector("#allHold").style.border = ""
     }, 500);

     if (bypass) {
         multiplier = 0.75;
     }
     if (bypass || bypass2) {
         multiplier = 0.75;
     }
     if (false) {
         //  await appendToStringStore('[nostalgiaTokSPLIT][NOSTALGIATOK973LASTTIMEINUSERLANGUAGE][NTS2]' + JSON.stringify(user))
     } else {
         if (localStorage.getItem('nostalgiaTokSaved')) {
             if (localStorage.getItem('nostalgiaTokSaved').split('[nostalgiaTokSPLIT]') !== undefined) {
                 var totalNST = localStorage.getItem('nostalgiaTokSaved').split('[nostalgiaTokSPLIT]');
             } else {
                 var totalNST = "";
             }
             if (totalNST[0].includes('[NOSTALGIATOK973LASTTIMEINUSERLANGUAGE]')) {
                 totalNST[0] = '[NOSTALGIATOK973LASTTIMEINUSERLANGUAGE][NTS2]' + JSON.stringify(user)
             } else {
                 totalNST.unshift('[NOSTALGIATOK973LASTTIMEINUSERLANGUAGE][NTS2]' + JSON.stringify(user))
             }
             try {
                 localStorage.setItem('nostalgiaTokSaved', totalNST.join('[nostalgiaTokSPLIT]'));
             } catch (e) {}
         } else {
             localStorage.setItem('nostalgiaTokSaved', '""');
             if (localStorage.getItem('nostalgiaTokSaved').split('[nostalgiaTokSPLIT]') !== undefined) {
                 var totalNST = localStorage.getItem('nostalgiaTokSaved').split('[nostalgiaTokSPLIT]');
             } else {
                 var totalNST = "";
             }
             if (totalNST[0].includes('[NOSTALGIATOK973LASTTIMEINUSERLANGUAGE]')) {
                 totalNST[0] = '[NOSTALGIATOK973LASTTIMEINUSERLANGUAGE][NTS2]' + JSON.stringify(user)
             } else {
                 totalNST.unshift('[NOSTALGIATOK973LASTTIMEINUSERLANGUAGE][NTS2]' + JSON.stringify(user))
             }
             try {
                 localStorage.setItem('nostalgiaTokSaved', totalNST.join('[nostalgiaTokSPLIT]'));
             } catch (e) {}
         }
     }
     ra = true;
     setTimeout(function() {
         try {
             if (!happeningNow) {
                 happeningNow = true;
                 funnyC = 0;
                 savefunnyn = funnyN;
                 var tempvar = Math.abs(funnyN - (20.94 + Math.floor(funnyN / ((Math.PI) / 0.075)) * ((Math.PI) / 0.075))) * 18;
                 //console.log(tempvar +":"+ (15 * ((20.94 + Math.floor(funnyN / ((Math.PI)/0.075))*((Math.PI)/0.075)));
                 const closest0 = (20.94 + Math.floor(funnyN / ((Math.PI) / 0.075)) * ((Math.PI) / 0.075));
                 newConsoleLog(savefunnyn + 'soupppppppppp');
                 var msi = setInterval(function() {
                     document.querySelector('#uvula').style.transform = "rotateZ(" + (15 * (Math.cos(0.005 * ((funnyN * 30) * 0.5)))) + "deg)";
                     if (funnyN >= closest0) {
                         funnyN -= 1;
                         if (funnyN < closest0) {
                             clearInterval(msi);
                         }
                     } else {
                         funnyN += 1;
                         if (funnyN > closest0) {
                             clearInterval(msi);
                         }
                     }



                 }, 18);

                 DNR.push(msi);
             } else {
                 var tempvar = 0;
             }
         } catch (e) {
             //alert(e);
             newConsoleLog(e);
         }
         var q = document.querySelector('#uvula');
         //   document.querySelector('#uvula').style.transition = "opacity 1s, top 1s, z-index 1s, background-color 1s, margin-top 1s, width 1s, height 1s, position 1s, left 1s, margin-left 1s, transform 1s, filter 1s";
         //  document.querySelector('.uBall').style.transition = "opacity 1s, top 1s, z-index 1s, background-color 1s, margin-top 1s, width 1s, height 1s, position 1s, left 1s, margin-left 1s, transform 1s, filter 1s";
         setTimeout(function() {
             //document.querySelector('#uvula').style.transition = "opacity 1s, top 1s, z-index 1s, background-color 1s, margin-top 1s, width 1s, height 1s, position 1s, left 1s, margin-left 1s, transform: 0s, filter 1s";
             //document.querySelector('.uBall').style.transition = "opacity 1s, top 1s, z-index 1s, background-color 1s, margin-top 1s, width 1s, height 1s, position 1s, left 1s, margin-left 1s, transform: 0s, filter 1s";

         }, tempvar);
         //document.querySelector('#uvula').style.transform = "rotateZ(0deg)";
         var ooh = document.querySelector('#uLine');
         var mem = document.querySelector('#uMiniball');
         setTimeout(function() {
             q.style.top = "calc(1em + 0em)";
             ooh.style.height = "calc(20dvh - (var(--ballSize) / 2))";
             ooh.style.top = "calc(50% + 0em + 30dvh - (var(--ballSize) / 2))";
             mem.style.top = "calc(50% + 0em - var(--margin) + 20dvh)";
             funnyC = 0;
             setTimeout(function() {

                 //funnyN = 0;


                 //document.querySelector('#uvula').style.transform = "rotateZ(0deg)";

                 setTimeout(function() {
                     q.style.top = "calc(-50dvh + 0em + 4em)";
                     ooh.style.height = "calc(50dvh - (var(--ballSize) / 2))";
                     ooh.style.top = "calc(50% + 0em)"
                     mem.style.top = "calc(50% - 0.5em + 0em)";

                     // document.querySelector('#uvula').style.transform = "rotateZ(0deg)";
                     var n = document.querySelectorAll(".teShape");
                     var nn = n[Math.floor(Math.random() * [...n].length)]
                     nn.style.backgroundColor = "var(--oj)";
                     nn.style.opacity = "1";
                     // nn.style.filter = "";
                     setTimeout(function() {
                         q.style.top = "calc(1em + 0em)";
                         ooh.style.height = "calc(20dvh - (var(--ballSize) / 2))";
                         ooh.style.top = "calc(50% + 0em + 30dvh - (var(--ballSize) / 2))";
                         mem.style.top = "calc(50% + 0em - var(--margin) + 20dvh)";

                         for (var i of document.querySelectorAll(".teShape")) {
                             if (Math.random() < 0.5) {
                                 i.style.backgroundColor = "var(--oj)";
                                 i.style.opacity = "1";

                                 //  i.innerHTML = "";
                                 i.style.filter = "";
                                 /*  if (i.children.length == 0) {
                                       var three = i.getBoundingClientRect().width * 0.3;
                                       var tee = document.createElement('div');
                                       tee.setAttribute('style', `
                                           width: 0; 
                                           height: 0; 
                                           border-top: `+ three + `px solid var(--oj);
                                           border-bottom: `+ three + `px solid var(--oj);
                                           
                                           border-left: `+ three + `px solid var(--accent);
                                       `);
                                       i.append(tee);
                                   }
                                       */
                             }
                         }
                         setTimeout(function() {
                             q.style.top = "calc(-50dvh + 0em + 4em)";
                             ooh.style.height = "calc(50dvh - (var(--ballSize) / 2))";
                             ooh.style.top = "calc(50% + 0em)"
                             mem.style.top = "calc(50% - 0.5em + 0em)";
                             /*  for (var i of document.querySelectorAll(".teShape")) {
                                var r = Math.floor(Math.random() * 3);
                                if (r == 0) {
                                    i.style.backgroundColor = "var(--oj)";
                                    i.style.opacity = "1";
                                    i.style.filter = "";
                                    /* var three = i.getBoundingClientRect().width * 0.3;
                                     var tee = document.createElement('div');
                                     tee.setAttribute('style', `
           width: 0; 
           height: 0; 
           border-top: `+three+`px solid var(--oj);
           border-bottom: `+ three +`px solid var(--oj);
           
           border-left: `+ three +`px solid var(--accent);
         `);
         
                                     i.append(tee);
                                     
                                }
                                if (r == 1) {
                                    i.style.backgroundColor = "var(--oj)";
                                    i.style.opacity = "0.5";
                                    //i.innerHTML="";
                                    //i.style.filter = "blur(0.25em)";
                                    /*   if (i.children.length == 0) {
                                           var three = i.getBoundingClientRect().width * 0.3;
                                           var tee = document.createElement('div');
                                           tee.setAttribute('style', `
             width: 0; 
             height: 0; 
             opacity: 50%;
             border-top: `+ three + `px solid var(--oj);
             border-bottom: `+ three + `px solid var(--oj);
             
             border-left: `+ three + `px solid var(--accent);
           `);
                                           i.append(tee);
                                       }
                                           
                                }
                    }
                        */
                             setTimeout(function() {
                                 q.style.top = "calc(1em + 0em)";
                                 ooh.style.height = "calc(20dvh - (var(--ballSize) / 2))";
                                 ooh.style.top = "calc(50% + 0em + 30dvh - (var(--ballSize) / 2))";
                                 mem.style.top = "calc(50% + 0em - var(--margin) + 20dvh)";
                                 for (var ayi of document.querySelectorAll(".teShape")) {

                                     ayi.style.backgroundColor = "var(--oj)";
                                     ayi.style.opacity = "1";
                                     try {
                                         if (!navigator.onLine) {
                                             ayi.style.transition = "0";
                                             ayi.style.opacity = "0";
                                         }
                                     } catch (e) {}

                                     //  i.innerHTML = "";
                                     ayi.style.filter = "";
                                     /*  if (i.children.length == 0) {
                                           var three = i.getBoundingClientRect().width * 0.3;
                                           var tee = document.createElement('div');
                                           tee.setAttribute('style', `
                                               width: 0; 
                                               height: 0; 
                                               border-top: `+ three + `px solid var(--oj);
                                               border-bottom: `+ three + `px solid var(--oj);
                                               
                                               border-left: `+ three + `px solid var(--accent);
                                           `);
                                           i.append(tee);
                                       }
                                           */

                                 }
                                 setTimeout(function() {
                                     q.style.top = "calc(-50dvh + 0em + 4em)";
                                     ooh.style.height = "calc(50dvh - (var(--ballSize) / 2))";
                                     ooh.style.top = "calc(50% + 0em)"
                                     mem.style.top = "calc(50% - 0.5em + 0em)";
                                     /* for (var i of document.querySelectorAll(".teShape")) {
                                          if (i.style.backgroundColor != "var(--oj)") {
                                              i.style.backgroundColor = "var(--oj)";
                                              i.style.opacity = "0.5";
                                              // i.innerHTML = "";
                                              // i.style.filter = "blur(0.25em)";
                                              if (i.children.length == 0) {
                                                  var three = i.getBoundingClientRect().width * 0.3;
                                              }
                                              break;
                                          }
                                      }*/
                                     document.querySelector('.uBall').style.overflow = "visible";
                                     setTimeout(function() {
                                         q.style.top = "calc(1em + 0em)";
                                         ooh.style.height = "calc(20dvh - (var(--ballSize) / 2))";
                                         ooh.style.top = "calc(50% + 30dvh + 0em - (var(--ballSize) / 2))";
                                         mem.style.top = "calc(50% + 0em - var(--margin) + 20dvh)";

                                         setTimeout(function() {
                                             q.style.top = "calc(-50dvh + 0em + 4em)";
                                             ooh.style.height = "calc(50dvh - (var(--ballSize) / 2))";
                                             ooh.style.top = "calc(50% + 0em)"
                                             mem.style.top = "calc(50% - 0.5em + 0em)";
                                             if (!bypass) {
                                                 swapTe(17, function() {}, 18, function() {}, true);

                                             }

                                             setTimeout(function() {
                                                 q.style.top = "calc(1em + 0em)";
                                                 ooh.style.height = "calc(20dvh - (var(--ballSize) / 2))";
                                                 ooh.style.top = "calc(50% + 30dvh - 0em + (var(--ballSize) / 2))";
                                                 mem.style.top = "calc(50% - 0em + var(--margin) + 20dvh)";
                                                 document.querySelector('#textEnter').style.background = "";



                                                 /* setTimeout(function(){var v = q.getBoundingClientRect()
                                                  for(var j of [...document.querySelector('.uBall').children]){
                                                          if(j.getBoundingClientRect().height+j.getBoundingClientRect().y > v.y+v.height){
                                                              j.style.transition = "0.1s";
                                                              j.style.opacity = "0";
                                                          }
                                                      }}, 600) */
                                                 setTimeout(function() {
                                                     document.querySelector('.uBall').style.overflow = "visible";
                                                     for (var ji of document.querySelectorAll(".teShape")) {
                                                         ji.style.transition = "1s";
                                                         ji.style.width = "calc(2 * var(--ballSize))";
                                                         ji.style.height = "calc(2 * var(--ballSize))";
                                                         ji.style.marginLeft = "calc(-1 * var(--ballSize))";
                                                         ji.style.marginTop = "calc(-1 * var(--ballSize))"
                                                         //ji.style.filter = "blur(2em)";
                                                         ji.style.opacity = "0"
                                                         ji.style.borderRadius = "50%";
                                                     }
                                                     setTimeout(function() {

                                                         for (var jji of document.querySelectorAll(".teShape")) {
                                                             jji.remove();

                                                         }
                                                     }, 1000)
                                                 }, 500);

                                                 setTimeout(function() {

                                                     var t = document.querySelector('#textEnter')
                                                     t.style.backgroundColor = "var(--bg)";
                                                     t.style.color = "var(--bg)";


                                                     t.style.background = "radial-gradient( circle at 100%, var(--bg), rgba(0,0,0,0.2) 50%, var(--bg) 75%, rgba(0,0,0,0.05) 75% );";

                                                     setTimeout(function() {
                                                         t.style.bottom = 0;
                                                         setTimeout(function() {
                                                             t.style.height = "calc(100dvh - 4em)";
                                                             t.style.maxHeight = "calc(100dvh - 4em)";
                                                             t.style.opacity = "1";
                                                             setTimeout(function() {
                                                                 t.style.left = 0;
                                                                 t.style.width = "100dvw";
                                                                 setTimeout(function() {
                                                                     is1 = false;
                                                                     t.style.height = "100dvh";
                                                                     t.style.maxHeight = "100dvh"
                                                                     t.style.bottom = "-var(--margin)";
                                                                     document.querySelector('#uvula').style.zIndex = 1;
                                                                     var v = document.querySelector('#displayVideos');
                                                                     v.style.opacity = "1";
                                                                     v.style.display = "block";
                                                                     // document.querySelector('#leftButton').style.width = "calc(" + document.querySelector('#rightButton').getBoundingClientRect().width + "px - 1em)";
                                                                     t.append(v);
                                                                     funnyC = 1;
                                                                     newConsoleLog('HERE');
                                                                     v.style.top = "calc(6em + 0em)";
                                                                     var tOo = document.querySelector('#touchOverlay');
                                                                     tOo.style.top = "calc(4em + 0em)";
                                                                     tOo.style.display = "block";
                                                                     v.style.bottom = "2em";
                                                                     happeningNow = false;
                                                                     var TOOO = document.querySelector('#touchOverlay');
                                                                     var TOOO2 = TOOO.cloneNode(true);
                                                                     TOOO.replaceWith(TOOO2);
                                                                     TOOO = document.querySelector('#touchOverlay');
                                                                     if (tetVar) {
                                                                         TOOO.style.display = "none";
                                                                     }
                                                                     document.querySelector('.uBall').style.overflow = "hidden";

                                                                     document.querySelector('#teTitle').style = "opacity:0; transition: 1s;";
                                                                     if (tetVar) {
                                                                         document.querySelector('#teTitle').style = "opacity:1; transition: 1s;";
                                                                         setTimeout(function() {
                                                                             TOOO.style.display = "block";
                                                                         }, 1000);
                                                                     }
                                                                     document.querySelector("#leftButton").setAttribute("onclick", "displaySwipe('l')");
                                                                     TOOO.addEventListener('touchstart', function(event) {
                                                                         if (event.touches.length > 1) {
                                                                             rateLimit = false;
                                                                             setTimeout(function() {
                                                                                 rateLimit = true
                                                                             }, 2500);
                                                                             if (document.querySelector('#videoFrame').style.transform !== "scale(3.161)") {
                                                                                 document.querySelector('#videoFrame').style.transform = "scale(3.161)";
                                                                             } else {
                                                                                 document.querySelector('#videoFrame').style.transform = "scale(1)";
                                                                             }
                                                                         } else {
                                                                             isTE = false;
                                                                             console.log("ts");
                                                                             initialTouchX = event.touches[0].clientX;
                                                                             initialTouchY = event.touches[0].clientY;
                                                                             setTimeout(function() {
                                                                                 if (isTE == false) {
                                                                                     withinSpeedUp = true;
                                                                                     isPD = true;
                                                                                     speedVar++;
                                                                                     document.querySelector('#fullscreenButton').innerHTML = `<p id="riseup">` + words[navLang][83] + `</p>`;
                                                                                     //document.querySelector('#fullscreenButton').style.backdropFilter = "blur(10px)";
                                                                                     document.querySelector('#fullscreenButton').style.width = "calc(calc(100dvh - 10em) * (9/16))";
                                                                                     document.querySelector('#riseup').style.marginTop = "3em";
                                                                                     document.querySelector('#riseup').style.opacity = "0";
                                                                                     setTimeout(function() {
                                                                                         document.querySelector('#riseup').style.marginTop = "0em";
                                                                                         document.querySelector('#riseup').style.opacity = "1";
                                                                                     }, 500);
                                                                                     setTimeout(function() {
                                                                                         document.querySelector('#riseup').remove();
                                                                                         document.querySelector('#fullscreenButton').style.width = "max-content";
                                                                                     }, 1500);
                                                                                     var playbackRate = handleSpeed[speedVar % 2];
                                                                                     console.log([handleSpeed[speedVar % 2], speedVar, speedVar % 2])
                                                                                     var data = {
                                                                                         event: 'command',
                                                                                         func: 'setPlaybackRate',
                                                                                         args: [playbackRate, true]
                                                                                     };
                                                                                     var message = JSON.stringify(data);
                                                                                     document.querySelector('#videoFrame').contentWindow.postMessage(message, '*');
                                                                                 }
                                                                             }, 1000);
                                                                         }
                                                                     });

                                                                     // TOUCH END
                                                                     TOOO.addEventListener('touchend', function(event) {
                                                                         if (event.touches.length > 1) {} else {
                                                                             autoplay = 0;
                                                                             isTE = true;
                                                                             if (!isPD) {

                                                                                 const element = document.elementFromPoint(event.changedTouches[0].clientX, event.changedTouches[0].clientY);
                                                                                 if (!(element && element.getAttribute('id') == 'fullscreenButton')) {
                                                                                     //playPause +=1; 

                                                                                 } else {
                                                                                     document.getElementById('fullscreenButton').click();
                                                                                 }
                                                                                 withinSpeedUp = false;
                                                                             }
                                                                             isPD = false;
                                                                             console.log("te");
                                                                             finalTouchX = event.changedTouches[0].clientX;
                                                                             finalTouchY = event.changedTouches[0].clientY;
                                                                             try {
                                                                                 setTimeout(function() {
                                                                                     document.querySelector('#riseup').remove();
                                                                                 }, 1000);
                                                                             } catch (e) {
                                                                                 console.log(e)
                                                                             }
                                                                             document.querySelector('#fullscreenButton').setAttribute('style', '');
                                                                             document.querySelector('#fullscreenButton').innerText = ({
                                                                                 'no': '↘',
                                                                                 'yes': '↖'
                                                                             })[fullsc];
                                                                             handleTouch(initialTouchX, finalTouchX, swipeUp, swipeDown);
                                                                         }
                                                                     });

                                                                     // MOUSE DOWN
                                                                     TOOO.addEventListener('mousedown', function(event) {

                                                                         isTE = false;
                                                                         console.log("ts");
                                                                         initialTouchX = event.clientX;
                                                                         initialTouchY = event.clientY;
                                                                         setTimeout(function() {
                                                                             if (isTE == false) {
                                                                                 withinSpeedUp = true;
                                                                                 isPD = true;
                                                                                 speedVar++;
                                                                                 document.querySelector('#fullscreenButton').innerHTML = `<p id="riseup">` + words[navLang][83] + `</p>`;
                                                                                 //document.querySelector('#fullscreenButton').style.backdropFilter = "blur(10px)";
                                                                                 document.querySelector('#fullscreenButton').style.width = "calc(calc(100dvh - 10em) * (9/16))";
                                                                                 document.querySelector('#riseup').style.marginTop = "3em";
                                                                                 document.querySelector('#riseup').style.opacity = "0";
                                                                                 setTimeout(function() {
                                                                                     document.querySelector('#riseup').style.marginTop = "0em";
                                                                                     document.querySelector('#riseup').style.opacity = "1";
                                                                                 }, 500);
                                                                                 setTimeout(function() {
                                                                                     document.querySelector('#riseup').remove();
                                                                                     document.querySelector('#fullscreenButton').style.width = "max-content";
                                                                                 }, 1500);
                                                                                 var playbackRate = handleSpeed[speedVar % 2];
                                                                                 console.log([handleSpeed[speedVar % 2], speedVar, speedVar % 2])
                                                                                 var data = {
                                                                                     event: 'command',
                                                                                     func: 'setPlaybackRate',
                                                                                     args: [playbackRate, true]
                                                                                 };
                                                                                 var message = JSON.stringify(data);
                                                                                 document.querySelector('#videoFrame').contentWindow.postMessage(message, '*');
                                                                             }
                                                                         }, 1000);
                                                                     });
                                                                     document.body.addEventListener("wheel", event => {
                                                                         if (document.querySelector('#leftButton').checkVisibility()) {
                                                                             const delta = Math.sign(event.deltaY);
                                                                             if (delta > 0) {
                                                                                 swipeUp();
                                                                             } else {
                                                                                 swipeDown();
                                                                             }
                                                                         }
                                                                     });
                                                                     // TOUCH END
                                                                     TOOO.addEventListener('mouseup', function(event) {
                                                                         const element = document.elementFromPoint(event.clientX, event.clientY);
                                                                         console.log([!(element && element.getAttribute('id') == 'fullscreenButton'), element.getAttribute('id')])
                                                                         if (!(element && element.getAttribute('id') == 'fullscreenButton')) {
                                                                             //playPause +=1; 

                                                                         } else {
                                                                             document.getElementById('fullscreenButton').click();
                                                                         }
                                                                         autoplay = 0;
                                                                         isTE = true;
                                                                         if (!isPD) {


                                                                             if (!(element && element.getAttribute('id') == 'fullscreenButton')) {
                                                                                 playPause += 1;
                                                                                 if (!withinSpeedUp) {
                                                                                     try {
                                                                                         if (player.getPlayerState() === 1) {
                                                                                             firstTime = true;
                                                                                             player.pauseVideo();
                                                                                             document.querySelector("#touchOverlay").style.marginLeft = "100vw";
                                                                                             createOrReloadYouTubePlayer(allVideos[currentPlace], 1);
                                                                                             player.pauseVideo();
                                                                                             try {
                                                                                                 if (fullsc == 'yes') {
                                                                                                     document.querySelector('#titleBar').style.zIndex = "0";
                                                                                                 }
                                                                                             } catch (e) {}
                                                                                         } else {
                                                                                             firstTime = true;
                                                                                             player.playVideo();
                                                                                             document.querySelector("#touchOverlay").style.marginLeft = "0vw";
                                                                                             createOrReloadYouTubePlayer(allVideos[currentPlace], 0);
                                                                                             player.playVideo();
                                                                                             try {

                                                                                                 document.querySelector('#titleBar').style.zIndex = "2000";

                                                                                             } catch (e) {

                                                                                             }
                                                                                         }
                                                                                     } catch (e) {
                                                                                         console.log(e);
                                                                                         if (playPause % 2 == 1) {
                                                                                             player.pauseVideo();
                                                                                             try {
                                                                                                 if (fullsc == 'yes') {
                                                                                                     document.querySelector('#titleBar').style.zIndex = "0";
                                                                                                 }
                                                                                             } catch (e) {}
                                                                                         } else {
                                                                                             player.playVideo();
                                                                                             try {

                                                                                                 document.querySelector('#titleBar').style.zIndex = "2000";

                                                                                             } catch (e) {

                                                                                             }
                                                                                         }
                                                                                     }
                                                                                 }
                                                                             } else {
                                                                                 console.log('yes');
                                                                                 //console.log(document.getElementById('fullscreenButton').click());
                                                                                 document.getElementById('fullscreenButton').click();
                                                                                 document.querySelector('#titleBar').style.zIndex = "2000";
                                                                             }
                                                                             withinSpeedUp = false;
                                                                         }
                                                                         isPD = false;
                                                                         console.log("te");
                                                                         finalTouchX = event.clientX;
                                                                         finalTouchY = event.clientY;
                                                                         try {
                                                                             document.querySelector('#riseup').remove();
                                                                         } catch (e) {
                                                                             console.log(e)
                                                                         }
                                                                         document.querySelector('#fullscreenButton').setAttribute('style', '');
                                                                         document.querySelector('#fullscreenButton').innerText = ({
                                                                             'no': '↘',
                                                                             'yes': '↖'
                                                                         })[fullsc];
                                                                         handleTouch(initialTouchX, finalTouchX, swipeUp, swipeDown);

                                                                     });

                                                                     isSharing = false;
                                                                     is1 = false;

                                                                     try {
                                                                         player.loadVideoById(allVideos[currentPlace].replace('📺', ''))
                                                                         var dv = document.querySelector('#vfCrop');
                                                                         dv.innerHTML = ` <div id="videoFrame" src="" frameborder="0" allow="autoplay">
            </div>`;
                                                                         onYouTubeIframeAPIReady();
                                                                         player.playVideo();
                                                                         player.playVideo();
                                                                     } catch (e) {}
                                                                     player.playVideo();

                                                                     setTimeout(function() {
                                                                         player.playVideo()
                                                                     }, 500);
                                                                     if (document.querySelector("#pgTitle").checkVisibility()) {
                                                                         player.pauseVideo();
                                                                         setTimeout(function() {
                                                                             player.pauseVideo()
                                                                         }, 510)
                                                                     }
                                                                 }, 500 * multiplier)
                                                             }, 50 * multiplier)
                                                         }, 50 * multiplier)
                                                     }, 625 * multiplier)
                                                 }, 950 * multiplier)
                                             }, 1350 * multiplier)
                                         }, 250 * multiplier)
                                     }, 250 * multiplier)
                                 }, 250 * multiplier)
                             }, 250 * multiplier)
                         }, 250 * multiplier)
                     }, 250 * multiplier)
                 }, 250 * multiplier)
             }, 550 * multiplier)
         }, tempvar + 500);


     }, 500);
 }

 function requestTheFullscreen(a) {
     try {
         if (player.getPlayerState() == 1) {


             if (fullsc == 'yes') {
                 document.querySelector('#titleBar').style.zIndex = "2000";
             }
         }
     } catch (e) {
         console.log(e)
     }
     var video = document.querySelector('#videoFrame');
     var v2 = document.querySelector('#vfCrop');
     var touchOverlay = document.querySelector('#touchOverlay');
     var fullscreenButton = document.querySelector('#fullscreenButton');
     var Tee = document.querySelector('#textEnter');
     if (a) {
         allowAd = false;
         fullsc = 'yes';
         player.playVideo();
         document.querySelector('#titleBar').style.zIndex = "2000";
         document.querySelector('#uvula').style.display = "none";
         video.style.width = "100dvw";
         v2.style.width = "100dvw";
         video.style.height = "100dvh";
         v2.style.height = "100dvh";
         video.style.left = "0";
         v2.style.left = "0";
         video.style.top = "0";
         v2.style.top = "-4em";
         touchOverlay.style.width = "100dvw";
         touchOverlay.style.height = "100dvh";
         touchOverlay.style.marginTop = "5dvh";
         touchOverlay.style.left = "0";
         touchOverlay.style.top = "0";
         Tee.style.zIndex = "152";
         video.style.zIndex = "152";
         v2.style.zIndex = "152";
         document.querySelector('#titleBar').style.zIndex = "0";
         touchOverlay.style.zIndex = "155";
         fullscreenButton.style.zIndex = 166;
         fullscreenButton.style.display = "block";
         fullscreenButton.style.top = "70%";
         fullscreenButton.setAttribute('onclick', 'requestTheFullscreen(false)');
         fullscreenButton.innerText = ({
             'no': '↘',
             'yes': '↖'
         })[fullsc];
         for (var yes of [...document.querySelectorAll('.yes')]) {
             yes.style.opacity = 1;
         }
         for (var no of [...document.querySelectorAll('.no')]) {
             no.style.opacity = 0;
         }
     } else {
         allowAd = true;
         fullsc = 'no';
         video.style.width = "calc(calc(100dvh - 10em) * (9/16))";
         video.style.height = "calc(-10em + 100dvh)";
         video.style.left = "0";
         video.style.top = "0em";

         v2.style.width = "calc(calc(100dvh - 10em) * (9/16))";
         v2.style.height = "calc(-10em + 100dvh)";
         v2.style.left = "calc((100dvw - ((100dvh - 10em) * (9/16)))/2)";
         v2.style.top = "0em";

         touchOverlay.style.width = "calc(calc(100dvh - 10em) * (9/16))";
         touchOverlay.style.height = "calc(-10em + 100dvh)";
         touchOverlay.style.left = "calc((100dvw - ((100dvh - 10em) * (9/16)))/2)";
         //alert(touchOverlay.style.marginTop);
         touchOverlay.style.marginTop = "calc(calc(100dvh - 10em) * 0.05)";
         //alert(touchOverlay.style.marginTop);
         touchOverlay.style.top = "4em";
         fullscreenButton.style.top = "calc(100% - 3em)";
         fullscreenButton.setAttribute('onclick', 'requestTheFullscreen(true)')
         fullscreenButton.innerText = ({
             'no': '↘',
             'yes': '↖'
         })[fullsc];
         Tee.style.zIndex = "";
         video.style.zIndex = "0";
         v2.style.zIndex = "0";
         document.querySelector('#titleBar').style.zIndex = "2000";
         for (var yes of [...document.querySelectorAll('.yes')]) {
             yes.style.opacity = 0;
         }
         for (var no of [...document.querySelectorAll('.no')]) {
             no.style.opacity = 1;
         }
     }
 }

 function removeAllEventListeners(element) {
     if (!(element instanceof Element)) {
         throw new Error("Provided argument is not a DOM element.");
     }
     const newElement = element.cloneNode(true); // true = clone children
     element.parentNode.replaceChild(newElement, element);
     return newElement; // Return the new element reference
 }
 var dontRun = false;
 swipe0var = false;

 function backSaved() {
     if (posinar % Arr.length < 1) {
         happeningNow = false;
         nvm();
     } else {
         var ytt = false;
         for (var IU of document.querySelectorAll('.teShape')) {
             if (IU.children.length > 0) {
                 ytt = true;
             }
         }
         if (ytt) {
             if (!happeningNow) {
                 happeningNow = true;
                 funnyC = 0;
                 savefunnyn = funnyN;
                 var tempvar = Math.abs(funnyN - (20.94 + Math.floor(funnyN / ((Math.PI) / 0.075)) * ((Math.PI) / 0.075))) * 18;
                 //console.log(tempvar +":"+ (15 * ((20.94 + Math.floor(funnyN / ((Math.PI)/0.075))*((Math.PI)/0.075)));
                 const closest0 = (20.94 + Math.floor(funnyN / ((Math.PI) / 0.075)) * ((Math.PI) / 0.075));

                 newConsoleLog(savefunnyn + 'soupppppppppp');
                 var msi = setInterval(function() {
                     document.querySelector('#uvula').style.transform = "rotateZ(" + (15 * (Math.cos(0.005 * ((funnyN * 30) * 0.5)))) + "deg)";
                     if (funnyN >= closest0) {
                         funnyN -= 1;
                         if (funnyN < closest0) {
                             clearInterval(msi);
                         }
                     } else {
                         funnyN += 1;
                         if (funnyN > closest0) {
                             clearInterval(msi);
                         }
                     }

                 }, 18);
                 DNR.push(msi);
             } else {
                 var tempvar = 0;
             }
             setTimeout(function() {
                 document.querySelector('#background').style.top = "env(safe-area-inset-top)";
                 happeningNow = false;
                 var countt = 0;
                 var plLength = document.querySelectorAll(".palestine").length;
                 var plList = [...document.querySelectorAll(".palestine")].reverse();
                 var pal = plList[0];
                 var ubb = document.querySelector('.uBall').getBoundingClientRect();
                 pal.style.transition = "0.5s";
                 pal.zIndex = "99";
                 pal.style.position = "absolute";
                 pal.style.top = "-2em";
                 pal.style.left = "-2em";
                 pal.style.width = "calc(4em+100vw)";
                 pal.style.height = "calc(4em+100vh)";
                 pal.style.opacity = 0;
                 pal.style.filter = "blur(0.25em)";
                 setTimeout(function() {
                     pal.zIndex = "99";
                     pal.style.opacity = 1;
                     pal.style.filter = "blur(0px)";
                     pal.style.transition = "0.5s";
                     pal.style.position = "absolute";
                     pal.style.top = ubb.top + "px";
                     pal.style.left = ubb.left + "px";
                     pal.style.width = ubb.width + "px";
                     pal.style.height = ubb.height + "px";
                 }, 10);
                 pal.style.backgroundColor = "var(--accent)";
                 posinar -= 1;


                 setTimeout(function() {
                     words[navLang][20] = Arr[posinar % Arr.length].split('[NTS2]')[0].replace('[NOSTALGIATOK973LASTTIMEINUSERLANGUAGE]', words[navLang][37]) + "<br><span class='nstLower'>(" + (parseFloat(posinar % Arr.length) + 1) + " / " + Arr.length + ") ~ " + words[navLang][128] + "</span>";
                     var obj = JSON.parse(Arr[posinar % Arr.length].split('[NTS2]')[1]);
                     var dqsu = document.querySelector(".uBall");
                     dqsu.innerHTML = "";
                     makeShapes(obj.year, ' ', 'y', false, dqsu);
                     makeShapes(obj.preferences, ',', 'p', false, dqsu);
                     makeShapes(obj.topics, ',', 't', false, dqsu);
                     swapTe(20, function() {}, 25, function() {});
                     var opp = posinar;
                     swipe0var = true;
                     setTimeout(function() {
                         genNext(false, false, true, true);
                         swipe0var = false;
                     }, 500);
                     console.error(posinar);
                     pal.remove();
                     happeningNow = false;

                     document.querySelector('#background').style.top = "calc(-50dvh + 0em)";
                 }, 500);


             }, tempvar + 100);
         }
     }
 }

 function reverseUball() {
     if (!happeningNow) {
         happeningNow = true;
         funnyC = 0;
         savefunnyn = funnyN;
         var tempvar = Math.abs(funnyN - (20.94 + Math.floor(funnyN / ((Math.PI) / 0.075)) * ((Math.PI) / 0.075))) * 18;
         //console.log(tempvar +":"+ (15 * ((20.94 + Math.floor(funnyN / ((Math.PI)/0.075))*((Math.PI)/0.075)));
         const closest0 = (20.94 + Math.floor(funnyN / ((Math.PI) / 0.075)) * ((Math.PI) / 0.075));

         newConsoleLog(savefunnyn + 'soupppppppppp');
         var msi = setInterval(function() {
             document.querySelector('#uvula').style.transform = "rotateZ(" + (15 * (Math.cos(0.005 * ((funnyN * 30) * 0.5)))) + "deg)";
             if (funnyN >= closest0) {
                 funnyN -= 1;
                 if (funnyN < closest0) {
                     clearInterval(msi);
                 }
             } else {
                 funnyN += 1;
                 if (funnyN > closest0) {
                     clearInterval(msi);
                 }
             }

         }, 18);
         DNR.push(msi);
     } else {
         var tempvar = 0;
     }
     setTimeout(function() {
         // funnyN = 0;
         // document.querySelector('#uvula').style.transform = "";
         var countt = 0;
         var plLength = document.querySelectorAll(".palestine").length;
         var plList = [...document.querySelectorAll(".palestine")].reverse().slice(-5);
         for (let el of plList) {
             el.style.transition = "0.5s";
             el.style.opacity = "0";
             el.style.top = "0em";
         }
         // 2. Force browser to commit the initial state
         void document.querySelector("#allHold").offsetHeight;
         var count2 = 0;
         for (var ie = 0; ie < plLength; ie++) {
             countt = ie;
             let i = plList[ie];
             setTimeout(function() {
                 try {
                     i.style.transition = "0.5s";
                     newConsoleLog('GAZA' + i);
                     var jaeValues = document.querySelector('.uBall').getBoundingClientRect();
                     i.setAttribute('style', '');
                     i.style.transition = "0.5s";
                     i.style.top = "calc(-1 * env(safe-area-inset-top))";
                     i.style.left = "0";
                     i.style.width = "calc(40dvw + 100dvw)";
                     i.style.height = "calc(40dvw + 100dvh)";
                     i.style.opacity = 0;
                     i.style.backgroundColor = "var(--bg)";
                     i.style.zIndex = "100";
                     setTimeout(function() {
                         i.style.transition = "0.5s";
                         i.style.top = "calc((-1 * env(safe-area-inset-top)) + " + jaeValues.y + "px)";
                         i.style.left = jaeValues.x + "px";
                         i.style.width = jaeValues.width + "px";
                         i.style.height = jaeValues.height + "px";
                         i.style.opacity = 1;
                         i.style.filter = "";
                         i.style.backgroundColor = "var(--accent)";
                         count2++;
                         i.style.zIndex = (100 * count2)
                     }, 50);
                 } catch (ee) {
                     newConsoleLog(ee);
                 }
             }, ((1000 / plList.length) * countt) + 500)
         }
         setTimeout(function() {
             document.querySelector('#background').style.top = "calc(-50dvh + 0em)";
             setTimeout(function() {
                 document.querySelector('.uBall').innerHTML = "";
                 funnyC = 1;
                 newConsoleLog('HERE');
                 funnyN = 20.94395;
                 doNow = true;
                 for (var jh of document.querySelectorAll('.palestine')) {
                     jh.remove();
                 }
                 funnyC = 1;
                 newConsoleLog('HERE');
                 happeningNow = false;
             }, (1000));
             var e1 = document.createElement('button');
             e1.setAttribute('id', 'teButton');
             e1.style.opacity = 1;
             var e2 = document.createElement('input');
             e2.setAttribute('id', 'teInput');
             document.querySelector('#textEnter').querySelector('.teFlexx').append(e2);
             document.querySelector('#textEnter').append(e1);
             document.querySelector('#textEnter').querySelector('button').remove();
             document.querySelector('#textEnter').querySelector('button').remove();
             document.querySelector('#textEnter').querySelector('button').remove();
             //.querySelector('#textEnter').querySelector('input').remove();

             try {
                 jIntI = 0;
                 fkAround();
                 document.querySelector('#textEnter').querySelector('#b5').remove();
             } catch (e) {
                 newConsoleLog(e);
             }
             try {
                 document.querySelector('#textEnter').querySelector('#b4').remove();
             } catch (e) {
                 newConsoleLog(e);
             }
             try {
                 document.querySelector('#textEnter').querySelector('#b3').remove();
             } catch (e) {
                 newConsoleLog(e);
             }
             try {
                 document.querySelector('#textEnter').querySelector('#b2').remove();
             } catch (e) {
                 newConsoleLog(e);
             }
             try {
                 document.querySelector('#textEnter').querySelector('#b1').remove();
             } catch (e) {
                 newConsoleLog(e);
             }
             //document.querySelector('#textEnter').append(document.querySelector('#textEnter').querySelector('button'));

             swapTe(shVar[isSharing][0], function() {
                 if (doneAnimation) {
                     var thisVall = validateDate(document.querySelector("#teInput").value);
                     if (!thisVall.includes("Year Error")) {
                         user.year = thisVall;
                         makeShapes(user.year, "       ", "y", true);
                         swapTe(shVar[isSharing][2], generatePreferences, shVar[isSharing][3], generatePreferences);
                         document.querySelector("#teButton").removeAttribute("onclick", "");
                     } else {
                         handleError(thisVall)
                     }
                 }

             }, shVar[isSharing][1], function() {
                 if (doneAnimation) {
                     var thisVall = validateDate(document.querySelector("#teInput").value);
                     if (!thisVall.includes("Year Error")) {
                         user.year = thisVall;
                         makeShapes(user.year, "       ", "y", true);
                         swapTe(shVar[isSharing][2], generatePreferences, shVar[isSharing][3], generatePreferences);
                         document.querySelector("#teButton").removeAttribute("onclick", "");
                     } else {
                         handleError(thisVall)
                     }
                 }
             });
             setTimeout(function() {
                 removeAllEventListeners(document.querySelector('#teInput'));
                 document.querySelector('#teInput').addEventListener('keyup', fkAround2);
                 dontRun = false;
             }, 505);
         }, (1000))
     }, tempvar);
 }
 //from the internet, with changes :)
 function nstExport() {
     // 1. Create a Blob with your data and specify the MIME type
     var localCopy = {};
     for (var key of Object.keys(localStorage)) {
         if (!key.startsWith("nst_") && !key.startsWith("pag_") && !key.startsWith("next_")) {
             localCopy[key] = localStorage.getItem(key);
         }
     }
     localCopy.nostalgiaTokOldVideos = "";
     const blob = new Blob(['NOSTALGIAWAVE' + JSON.stringify(localCopy)], {
         type: 'textXYZW'
     });

     // 2. Generate a temporary object URL representing the file
     const url = URL.createObjectURL(blob);

     // 3. Create a hidden link and simulate a click
     const link = document.createElement('a');
     link.href = url;
     link.download = words[navLang][118] + '.txt';

     document.body.appendChild(link);
     link.click();

     // 4. Clean up the DOM and release the object URL from browser memory
     document.body.removeChild(link);
     URL.revokeObjectURL(url);
     howToFullscreen(true, [117, 119]);

     // Example usage: Exporting JSON data

 }

 function nvm() {
     endSavedSwipe();
     nextIntt = 1;
     if (!dontRun) {
         posinar = -1;
         document.querySelector('#b4').innerText += "✅";
         dontRun = true;
         /* var biggest = 0;
          for (var k of [...document.querySelector('.uBall').children]) {
              if (k.getBoundingClientRect().width > biggest) {
                  biggest = k.getBoundingClientRect().width;
              }
          }
          for (var j of [...document.querySelector('.uBall').children]) {
              j.style.transition = ((j.getBoundingClientRect().width / biggest)*30) + "s";
          }
          for (var i of [...document.querySelector('.uBall').children]) {
              i.style.marginLeft = (i.getBoundingClientRect().width / 2);
              i.style.marginTop = (i.getBoundingClientRect().height / 2);
              i.style.opacity = "0";
              i.style.width = "0";
              i.style.height = "0px";
          }
         */
         var bg = document.querySelector('#background');
         bg.style.top = "env(safe-area-inset-top)";
         setTimeout(function() {
             reverseUball();
         }, 250)

     }
 }

 function delSaved() {
     try {
         Arr.splice((posinar) % Arr.length, 1);
         if (true) {
             localStorage.setItem('nostalgiaTokSaved', Arr.join('[nostalgiaTokSPLIT]'));
         } else {
             var nArr = Arr.join('[nostalgiaTokSPLIT]');
             openTheDatabase().then(async function() {
                 await appendToStringStore(nArr);
             });
         }
         posinar -= 1;
         nextSaved();
     } catch (e) {}
 }

 function chooseSaved() {
     endSavedSwipe();
     ra = true;
     swapTe(15, function() {}, 16, function() {}, true);
     user = JSON.parse((Arr[posinar % Arr.length].split('[NTS2]')[1]))
     //smart re-arrange technology, were the last used one comes first
     var toBeMoved = Arr[posinar % Arr.length];
     if (!toBeMoved.includes('[NOSTALGIATOK973LASTTIMEINUSERLANGUAGE]')) {
         Arr.splice((posinar) % Arr.length, 1);
         Arr.splice(1, 0, toBeMoved);
     }
     localStorage.setItem('nostalgiaTokSaved', Arr.join('[nostalgiaTokSPLIT]'));
     runAnimation();
     var minHeight;
     var mH = document.querySelector('.uBall').children[Math.ceil(document.querySelector('.uBall').children.length * Math.random()) - 1];
     mH.style.zIndex = "1000";

     mH.children[0].style.width = "0";
     mH.children[0].style.height = "0";
     mH.children[0].style.transition = "0.5s";
     setTimeout(function() {
         mH.children[0].remove();
     }, 1000)
 }
 var jint = true;
 var jintArr = words[navLang][35].split(',').reverse();
 var jintI = 0;
 var doneAnimation = false;

 function fkAround2() {
     try {
         document.querySelector('#teInput').removeEventListener('keyup', fkAround2);
     } catch (e) {
         console.log(e);
     }
     var newH = 0;
     if (!document.querySelector('#textEnter').innerHTML.includes("--->")) {
         if (document.querySelector('.vs2') == null) {
             var newW = document.createElement('button');
             newW.innerText = words[navLang][33];
             document.querySelector('#textEnter').append(newW);
             newH = newW.getBoundingClientRect().height;
             newW.remove();
             document.querySelector('#teInput').style.marginBottom = "calc(var(--margin) + 5px + " + newH + "px)";
             document.querySelector('#teInput').style.transition = "0s";
         } else {
             document.querySelector('#teInput').style.marginBottom = "calc(var(--margin) + 5px + " + document.querySelector('.vs2').getBoundingClientRect.height + "px)";
             document.querySelector('#teInput').style.transition = "0s";
         }
         setTimeout(function() {
             document.querySelector('#teInput').style.transition = "0s";
             document.querySelector('#teInput').style.marginBottom = "1em";
             document.querySelector("#teButton").style.display = "block";
             document.querySelector("#teButton").innerText = words[navLang][33];
             setTimeout(function() {
                 document.querySelector("#teButton").style.opacity = "1";
                 document.querySelector('#teInput').style.transition = 0;
             }, 30);


             newConsoleLog('palestine1');
             var a = true;
             let jintt = setInterval(function() {
                 newConsoleLog('palestine');
                 newConsoleLog([
                     jintI,
                     document.querySelector("#teButton").innerText
                 ])
                 var amharic = Array.from(document.querySelector("#teButton").innerText)
                 amharic.splice(jintArr[jintI], 1);
                 document.querySelector("#teButton").innerText = amharic.join('');
                 if (a === true) {
                     newConsoleLog(a);
                     jintI++;
                 }
                 if (jintI > 17) {
                     a = false;
                     doneAnimation = true;
                     clearInterval(jintt)
                 }
             }, 30);

         }, 30);
     }
 }
 var secondfunnyN = 20.94395;

 function fkAround() {
     jintI = 0;
     document.querySelector("#teButton").style.display = "none";
     document.querySelector('#teInput').addEventListener('keyup', fkAround2)
 }

 function enterName() {
     
     try{
          document.querySelector('#welcomeScreen').style.transition = "0.5s";
             document.querySelector('#welcomeScreen').style.opacity = 0;

             setTimeout(function() {
                 document.querySelector('#welcomeScreen').remove();
             }, 500);
          }catch{}
     
     var i = document.querySelector("#teInput");
     if (i.value.startsWith('NOSTALGIAWAVE')) {
         var localStoragei = JSON.parse(i.value.split('NOSTALGIAWAVE')[1]);
         Object.entries(localStoragei).forEach(([key, value]) => {
             localStorage.setItem(key, value);
         });
         userName = localStorage.getItem('nostalgiaTokName');
         window.location.reload();
     } else {
         userName = i.value;
         try {
             userName = i.value.trim();
         } catch (e) {
             console.log(e);
         }
     }
     if (userName == "") {
         userName = words[navLang][5]
     } else {

     }
     var ni = document.querySelector("#uNameplate");
     ni.style.color = "var(--accent)";
     ni.style.transition = "0.5s";
     ni.style.width = "0px";
     setTimeout(function() {
         ni.style.color = "var(--text)";
         ni.style.width = "max-content";
         ni.style.left = "calc(50% + 0.5em)";
         ni.innerText = words[navLang][11] + words[navLang][12] + userName + words[navLang][10] + words[navLang][6];
         setTimeout(function() {
             ni.style.transition = "1s";
             ni.style.left = "calc(50% - " + (ni.getBoundingClientRect().width / 2) + "px + 0.5em)"
         }, 500);
     }, 1000);
     swapTe(shVar[isSharing][0], function() {
         if (doneAnimation) {
             var thisVall = validateDate(document.querySelector("#teInput").value);
             if (!thisVall.includes("Year Error")) {
                 user.year = thisVall;
                 makeShapes(user.year, "       ", "y", true);
                 swapTe(shVar[isSharing][2], generatePreferences, shVar[isSharing][3], generatePreferences);
                 document.querySelector("#teButton").removeAttribute("onclick", "");
             } else {
                 handleError(thisVall)
             }
         }

     }, shVar[isSharing][0], function() {
         if (doneAnimation) {
             var thisVall = validateDate(document.querySelector("#teInput").value);
             if (!thisVall.includes("Year Error")) {
                 user.year = thisVall;
                 makeShapes(user.year, "       ", "y", true);
                 swapTe(shVar[isSharing][2], generatePreferences, shVar[isSharing][3], generatePreferences);
                 document.querySelector("#teButton").removeAttribute("onclick", "");
             } else {
                 handleError(thisVall)
             }
         }
     });
     setTimeout(function() {
         fkAround();
     }, 2000 * nsTimesNumber)
     localStorage.setItem('nostalgiaTokName', userName);
 }
 var shapes = ['circle', 'rounded square'];
 var savefunnyn = 0;

 function makeShapes(n, y, extra, t, c) {
     // alert([n,y,extra,t,c]);
     setTimeout(function() {
         document.querySelector("input").focus()
     }, 1000);
     var newShi = true;
     var a;
     if (t) {
         a = document.querySelector('.uBall');
     } else {
         a = c;
     }
     var properties = [];
     newConsoleLog([a.innerHTML, t]);
     var Shapez = [];
     var Shapez2 = [];
     var tempvar;
     for (var i of n.split(y)) {
         var m = new Math.seedrandom(i + (n.split(y).indexOf(i)) + extra);
         var Mm = m().toString();
         q = Math.floor(m() * 1000000000).toString();
         for (var k of Mm) {
             if (k == "0") {
                 k = "1"
             }
         }
         Mm = parseFloat(Mm);
         console.error(m())
         q = q.toString();
         console.log(['QQQ' + q, (0.1 * parseInt(q.slice(7, 8)) * 2) + 3 + "em"])
         switch (shapes[Math.floor(parseInt(q[0]) / 5)]) {
             case "circle":
                 properties[0] = "50%;"
                 break;
                 /*case "square":
                     properties[0] = "";
                     break;
                 case "triangle":
                     properties[0] = `transform: skew(20deg);`
                     break;*/
             case "rounded square":
                 properties[0] = "5px";
                 break;
         }
         //newConsoleLog(properties)
         pp = ((parseInt(window.getComputedStyle(document.documentElement).getPropertyValue('--ballSize').replace("em", "")) * 0.70) / 999 - (0.02 / 999) + (parseInt(window.getComputedStyle(document.documentElement).getPropertyValue('--ballSize').replace("em", "")) * 0.17) / 999);
         properties = [properties[0], (parseInt(q.slice(1, 4)) * pp + 0.01 / 999), (parseInt(q.slice(4, 7)) * pp + 0.006 / 999), (0.1 * parseInt(q.slice(7, 8)) * 2) + 3 + "em", (parseInt(q.slice(7, 8)) * 50) - 100 + "deg"];
         // alert([properties[1]+properties[3] > parseInt(window.getComputedStyle(document.documentElement).getPropertyValue('--ballSize').replace("em", "")),properties[1]+properties[3],parseInt(window.getComputedStyle(document.documentElement).getPropertyValue('--ballSize').replace("em", ""))])
         while (properties[1] + parseInt((properties[3]).replace('em', '')) > parseInt(window.getComputedStyle(document.documentElement).getPropertyValue('--ballSize').replace("em", ""))) {
             properties[1] = properties[1] - 0.2;
         }
         while (properties[2] + parseInt((properties[3]).replace('em', '')) > parseInt(window.getComputedStyle(document.documentElement).getPropertyValue('--ballSize').replace("em", ""))) {
             properties[2] = properties[2] - 0.2;
         }
         Shapez2.push(properties);
         var sh = document.createElement('div');
         sh.setAttribute('style', 'border-radius:' + properties[0])
         newConsoleLog(properties);
         Shapez.push(sh);
         console.warn(Shapez);
         // if (t) {
         if (posinar < 0) {
             if (!happeningNow) {
                 happeningNow = true;
                 funnyC = 0;
                 savefunnyn = funnyN;
                 var tempvar = Math.abs(funnyN - (20.94 + Math.floor(funnyN / ((Math.PI) / 0.075)) * ((Math.PI) / 0.075))) * 18;
                 //console.log(tempvar +":"+ (15 * ((20.94 + Math.floor(funnyN / ((Math.PI)/0.075))*((Math.PI)/0.075)));
                 const closest0 = (20.94 + Math.floor(funnyN / ((Math.PI) / 0.075)) * ((Math.PI) / 0.075));

                 newConsoleLog(savefunnyn + 'soupppppppppp');
                 var msi = setInterval(function() {
                     document.querySelector('#uvula').style.transform = "rotateZ(" + (15 * (Math.cos(0.005 * ((funnyN * 30) * 0.5)))) + "deg)";
                     if (funnyN >= closest0) {
                         funnyN -= 1;
                         if (funnyN < closest0) {
                             clearInterval(msi);
                         }
                     } else {
                         funnyN += 1;
                         if (funnyN > closest0) {
                             clearInterval(msi);
                         }
                     }

                 }, 18);
                 DNR.push(msi);
             } else {
                 tempvar = 5
             }
             /*document.querySelector('#uvula').style.transition = "opacity 1s, top 1s, z-index 1s, background-color 1s, margin-top 1s, width 1s, height 1s, position 1s, left 1s, margin-left 1s, transform 1s, filter 1s";
            document.querySelector('.uBall').style.transition = "opacity 1s, top 1s, z-index 1s, background-color 1s, margin-top 1s, width 1s, height 1s, position 1s, left 1s, margin-left 1s, transform 1s, filter 1s";
            setTimeout(function () {
                document.querySelector('#uvula').style.transition = "opacity 1s, top 1s, z-index 1s, background-color 1s, margin-top 1s, width 1s, height 1s, position 1s, left 1s, margin-left 1s, transform 0s, filter 1s";
                document.querySelector('.uBall').style.transition = "opacity 1s, top 1s, z-index 1s, background-color 1s, margin-top 1s, width 1s, height 1s, position 1s, left 1s, margin-left 1s, transform 0s, filter 1s";
 
            }, 1000);
            */
             //document.querySelector('#uvula').style.transform = "rotateZ(0deg)";

         } else {
             // alert(properties[2])
             console.log('HERE');

             a.append(sh);
             sh.style.left = properties[1] + "em";
             sh.style.opacity = "0.5";
             sh.style.top = properties[2] + "em";
             sh.style.height = properties[3];
             sh.style.width = properties[3];
             sh.style.zIndex = "50";
             sh.style.transform = "rotateZ(0deg)";
             sh.style.transform = "rotateZ(" + properties[4] + ")";
             sh.style.border = "0px solid black";
             sh.setAttribute('class', 'teShape');
             funnyC = 1;
             newShi = false;
         }
         // }
         // alert(newShi);
         if (newShi) {
             setTimeout(function() {
                 let twin1 = sh;
                 let ppy1 = properties;
                 if (posinar > 0) {
                     if (t) {
                         document.querySelector('.uBall').style.filter = "blur(0.25em)";
                         setTimeout(function() {
                             twin1.style.left = "calc(50dvw - var(--ballSize)/2 + " + ppy1[1] + "em)";
                             twin1.style.opacity = "0.5";
                             twin1.style.top = "calc(" + ppy1[2] + "em + env(safe-area-inset-top) + " + document.querySelector('#uvula').getBoundingClientRect().height + "px " + " - " + Math.abs(parseFloat(document.querySelector('#uvula').getBoundingClientRect().y)) + "px - var(--ballSize))"
                             twin1.style.height = ppy1[3];
                             twin1.style.width = ppy1[3];
                             twin1.style.zIndex = "50";
                             twin1.style.transform = "rotateZ(0deg)";
                             twin1.style.transform = "rotateZ(" + ppy1[4] + ")";
                             twin1.setAttribute('class', 'teShape');
                             twin1.style.borderRadius = properties[0];
                             newConsoleLog(properties[0])
                             let twin = twin1;
                             let ppy = ppy1;
                             setTimeout(
                                 function(twin, ppy) {
                                     document.querySelector('.uBall').style.filter = "";
                                     a.append(twin);
                                     // document.querySelector('#uvula').style.transition = "0.5s";
                                     //twin.style.transition = "0s";


                                     twin.style.left = ppy[1] + "em";
                                     twin.style.top = "calc(env(safe-area-inset-top) + " + ppy[2] + "em)";
                                     twin.style.height = ppy[3];
                                     twin.style.width = ppy[3];
                                     twin.style.transform = "rotateZ(0deg)";
                                     twin.style.transform = "rotate(" + ppy[4] + ")";
                                     newConsoleLog([twin.style.transform, "rotateZ(" + ppy[4] + ")", ppy[4]])
                                     twin.style.transition = "0.5s";
                                     twin.style.zIndex = "5";
                                     twin.style.border = "0px solid black"
                                     twin.setAttribute('class', 'teShape');
                                     twin1.style.borderRadius = properties[0];
                                     newConsoleLog(properties[0])
                                     // funnyC = 0;


                                     //funnyN = secondFunnyN;
                                     doNow = true;
                                     for (var yi of document.querySelector('.uBall').children) {
                                         yi.style.boxShadow = "inset 0px 0px 10px rgba(0, 0, 0, 0.5)";
                                     }


                                 }, 500, twin, ppy)
                         }, 50, twin1, ppy1)
                     }
                 } else {

                     setTimeout(function() {
                         twin1.style.left = "calc(50dvw - var(--ballSize)/2 + " + ppy1[1] + "em)";
                         twin1.style.opacity = "1";
                         twin1.style.top = "calc(" + ppy1[2] + "em + env(safe-area-inset-top) + " + document.querySelector('#uvula').getBoundingClientRect().height + "px " + " - " + Math.abs(parseFloat(document.querySelector('#uvula').getBoundingClientRect().y)) + "px - var(--ballSize))"
                         twin1.style.height = ppy1[3];
                         twin1.style.width = ppy1[3];
                         twin1.style.zIndex = "50";
                         twin1.style.transform = "rotateZ(0deg)";
                         twin1.style.transform = "rotateZ(" + ppy1[4] + "deg)"
                         twin1.setAttribute('class', 'teShape');
                         twin1.style.borderRadius = properties[0];
                         newConsoleLog(properties[0])
                         let twin = twin1;
                         let ppy = ppy1;
                         setTimeout(
                             function(twin, ppy) {
                                 a.append(twin);
                                 // document.querySelector('#uvula').style.transition = "0.5s";

                                 twin.style.transition = "0s";
                                 twin.style.left = ppy[1] + "em";
                                 twin.style.top = "calc(env(safe-area-inset-top) + " + ppy[2] + "em)";
                                 twin.style.height = ppy[3];
                                 twin.style.width = ppy[3];
                                 twin.style.transform = "rotateZ(0deg)";
                                 twin.style.transform = "rotateZ(" + ppy[4] + ")";
                                 newConsoleLog[twin.style.transform, "rotateZ(" + ppy[4] + ")", ppy[4]]
                                 twin.style.transition = "0.5s";
                                 twin.style.zIndex = "5";
                                 twin.style.border = "0px solid black"
                                 twin.setAttribute('class', 'teShape');
                                 twin1.style.borderRadius = properties[0];
                                 newConsoleLog(properties[0])
                                 setTimeout(function() {
                                     funnyC = 1;
                                     newConsoleLog('HERE');
                                     happeningNow = false;
                                     doNow = true;
                                 }, Math.abs(tempvar - 1000 + 500))
                                 for (var yi of document.querySelector('.uBall').children) {
                                     yi.style.boxShadow = "inset 0px 0px 10px rgba(0, 0, 0, 0.5)";
                                 }
                             }, 500, twin, ppy)
                     }, 50, twin1, ppy1)
                 }
             }, tempvar)

         }
         if (t && posinar < 0) {
             var sh3 = [...Shapez];
             setTimeout(function() {
                 for (var j of Shapez) {
                     let sh = j
                     var sh2 = j.style;
                     document.querySelector("#allHold").append(sh);
                     sh.style.borderRadius = properties[0];
                     sh.setAttribute('class', 'teShape');
                     sh.style.top = "calc(90dvh + env(safe-area-inset-top))";
                     sh.style.left = "50dvw";
                     sh.style.height = "0dvh";
                     sh.style.left = "0dvw";
                     sh.style.transition = "0.5s";
                     sh.style.position = "absolute";
                     sh.style.transform = "rotateZ(0deg)";
                     sh.style.transform = "rotate(" + properties[4] + ")";
                     sh.style.borderRadius = properties[0];

                 }
             }, tempvar);
             setTimeout(function() {
                 setTimeout(function() {
                     for (sh of Shapez) {
                         let ppyy = Shapez2[Shapez.indexOf(sh)]
                         sh.style.left = "calc(50dvw - var(--ballSize)/2 + " + ppyy[1] + "em)";
                         sh.style.opacity = "0.5";
                         sh.style.top = "calc(" + ppyy[2] + "em + " + document.querySelector('#uvula').getBoundingClientRect().height + "px " + " - " + Math.abs(parseFloat(document.querySelector('#uvula').getBoundingClientRect().y)) + "px - var(--ballSize))"
                         sh.style.height = ppyy[3];
                         sh.style.width = ppyy[3];
                         sh.style.zIndex = "50";
                         sh.style.transform = "rotateZ(0deg)";
                         sh.style.transform = "rotateZ(" + ppyy[4] + ")";
                         sh.setAttribute('class', 'teShape');
                         sh.style.borderRadius = properties[0];
                         newConsoleLog(properties[0])
                         let twin = sh;
                         let ppy = ppyy;
                         setTimeout(
                             function(twin, ppy) {
                                 document.querySelector('.uBall').style.filter = "";
                                 a.append(twin);
                                 // document.querySelector('#uvula').style.transition = "0.5s";
                                 //twin.style.transition = "0s";


                                 twin.style.left = ppy[1] + "em";
                                 twin.style.top = "calc(env(safe-area-inset-top) + " + ppy[2] + "em)";
                                 twin.style.height = ppy[3];
                                 twin.style.width = ppy[3];
                                 twin.style.transform = "rotateZ(0deg)";
                                 twin.style.transform = "rotate(" + ppy[4] + ")";
                                 newConsoleLog([twin.style.transform, "rotateZ(" + ppy[4] + ")", ppy[4]])
                                 twin.style.transition = "0.5s";
                                 twin.style.zIndex = "5";
                                 twin.style.border = "0px solid black"
                                 twin.setAttribute('class', 'teShape');
                                 sh.style.borderRadius = properties[0];
                                 newConsoleLog(properties[0])
                                 // funnyC = 0;


                                 //funnyN = secondFunnyN;
                                 doNow = true;
                                 for (var yi of document.querySelector('.uBall').children) {
                                     yi.style.boxShadow = "inset 0px 0px 10px rgba(0, 0, 0, 0.5)";
                                 }


                             }, 500, twin, ppy)
                     }
                 }, 50)

             }, tempvar)
         }
     }
 }

 function displaySwipe(lr) {
     document.querySelector('#touchOverlay').style.display = "none";
     var swsc = document.querySelector('#swipeScreen');
     swsc.style.display = "block";
     setTimeout(function() {
         swsc.setAttribute('style', `
        display: block;
    opacity: 1;
    left: 0;
    top: var(--margin);
    position: absolute;
    z-index: 500;
    width: 100dvw;
    height: calc(100dvh - var(--margin));
    padding: calc(var(--margin));
    transition: 0.5s;
   `)
     }, 500);

     // document.querySelector('#swDrag').style.width = "calc(100dvw - (2 * var(--margin)) - " + document.querySelector('#swDrag').getBoundingClientRect().x + "px)";

     setTimeout(function() {
         swsc.style.opacity = 1;

         if (lr == "l") {
             swsc.querySelector('p').innerText = words[navLang][25].split('+')[0].replace('(', '').replace(')', '') + "↓";
         } else {
             swsc.querySelector('p').innerText = words[navLang][27].split('+')[0].replace('(', '').replace(')', '') + "↓";
         }
     }, 100);
 }

 var tsMTs = [];
 var tsMT = 0;
 var canSwipe = true;
 var initialTouchX, initialTouchY,
     finalTouchX, finalTouchY;
 var swipeThreshold = 100;
 var dynamicStyle =
     document.createElement("style");
 document.querySelector("#allHold").
 appendChild(dynamicStyle);


 function handleTouch(startX, endX,
     onSwipeLeft, onSwipeRight) {
     var horizontalDistance =
         finalTouchX - initialTouchX;
     var verticalDistance =
         finalTouchY - initialTouchY;
     console.log([finalTouchX, initialTouchX, (finalTouchX - initialTouchX), horizontalDistance, swipeThreshold, (horizontalDistance < (-1 * swipeThreshold))])

     if (Math.abs(verticalDistance) >
         swipeThreshold) {
         if ((finalTouchY -
                 initialTouchY) < 0) {
             swipeUp();
         } else {
             swipeDown();
         }
     } else {
         if (horizontalDistance < (-1 * swipeThreshold)) {
             // alert('left');
             //  editMode = true;
             // editModeFunction()
         }
     }
 }

 function evaluateFullscreenReminder(n) {
     var fsNumber = 0;
     try {
         if (localStorage.getItem("nstFSRN") == null) {
             localStorage.setItem("nstFSRN", 0);
         }
         fsNumber = parseInt(localStorage.getItem("nstFSRN"));
     } catch (e) {
         localStorage.setItem("nstFSRN", 0);
     }
     if ((fsNumber % 15 == 0 && fsNumber !== 0) || fsNumber == 3 || currentPlace == 1 || n) {
         var activeItem = document.querySelector('#leftButton');
         var valueOg = words[navLang][25] + "";
         activeItem.style.color = "var(--second)";
         var wnl100 = words[navLang][100].split('|');

         setTimeout(function() {
             activeItem.style.color = "var(--text)";
             if (!n) {
                 activeItem.innerText = [wnl100[0], wnl100[1]][Math.round(Math.random()) % 2] + wnl100[2];
             } else {
                 activeItem.innerText = words[navLang][n];
             }
             activeItem.style.borderBottom = "0.1em solid var(--second)";
             setTimeout(function() {
                 activeItem.style.borderBottom = "0.1em solid var(--text)";
                 setTimeout(function() {
                     activeItem.style.borderBottom = "0.1em solid var(--emphasizedText)";
                     setTimeout(function() {
                         activeItem.style.borderBottom = "0.1em solid var(--second)";
                         setTimeout(function() {
                             activeItem.style.borderBottom = "0.1em solid var(--text)";
                             setTimeout(function() {
                                 activeItem.style.borderBottom = "0.1em solid var(--emphasizedText)";
                                 setTimeout(function() {
                                     activeItem.style.borderBottom = "0.1em solid var(--second)";
                                     activeItem.style.color = "var(--second)";
                                     setTimeout(function() {
                                         activeItem.style.color = "var(--text)";
                                         activeItem.innerText = valueOg;
                                     }, 500);
                                 }, 500)
                             }, 500)
                         }, 500)
                     }, 500);
                 }, 500)
             }, 500)
         }, 500);
     }
     fsNumber++;
     localStorage.setItem("nstFSRN", fsNumber);
 }

 function swipeUp() {
     isTE = true;
     if (!document.querySelector(".hTFCover")) {
         try {
             var Qdate = parseInt(Date.now());
             lst.push(Qdate);
             console.warn("QQ" + lst);
             var lstl = lst.length;
             console.warn("QQ" + (lst[lstl - 1] - lst[lstl - 2] < 6000 && lst[lstl - 2] - lst[lstl - 3] < 6000 && lst[lstl - 3] - lst[lstl - 4] < 6000));
             if (lst[lstl - 1] - lst[lstl - 2] < 6000 && lst[lstl - 2] - lst[lstl - 3] < 6000 && lst[lstl - 3] - lst[lstl - 4] < 6000) {
                 var checkDate = new Date();
                 if (currentPlace < allVideos.length-1 && localStorage.getItem(checkDate.toDateString() + 'prolly') !== "true") {
                     setTimeout(function() {
                         howToFullscreen(true, [136, 137], true)
                     }, 1000);
                     localStorage.setItem(checkDate.toDateString() + 'prolly', 'true')
                 }
                 lst = [];
             }
             if (lstl > 5) {
                 lst.shift();
             }
         } catch (e) {}
         if (rateLimit) {
             setTimeout(function() {
                 rateLimit = true
             }, 2000);
             rateLimit = false;
             if (currentPlace >= allVideos.length-1) {
                 if (nextToken !== "" && !nextToken.includes("undefined") && nextToken.includes("null")) {
                     giveError2();
                     rateLimit = true;
                 } else {
                     giveError3();
                     rateLimit = true;
                 }
                 /*document.querySelector('.giveError').style.borderBottom="1px dotted var(--emphasizedText)";
                 setTimeout(function(){document.querySelector('.giveError').style.border=""},250)*/
             } else {
                 if (!isPWA()) {
                     evaluateFullscreenReminder();
                 }
                 for (var i of document.querySelectorAll('.giveError')) {
                     i.remove();
                 }
                 currentPlace += 1;
                 try {
                     document.querySelector('#giveError').remove();
                 } catch (e) {

                 }
                 if (canSwipe) {
                     //var bcr = document.querySelector('#videoFrame').boundingClientRect();
                     canSwipe = false;

                     var orbit = document.createElement('div');
                     var orbitf = document.createElement('div');
                     if (fullsc == 'yes') {
                         orbit.style.opacity = "0";
                         orbitf.style.opacity = "1";
                     } else {
                         orbitf.style.opacity = "0";
                         orbit.style.opacity = "1";
                     }
                     orbit.setAttribute('class', 'videoOrbit no');
                     orbit.style.borderRadius = "50%";
                     orbit.style.zIndex = "200";
                     orbit.style.width = "0.5em";
                     orbit.style.height = "0.5em";
                     // orbit.style.opacity = "1";
                     orbit.style.backgroundColor = "var(--emphasizedText)";
                     orbit.style.position = "absolute";
                     orbit.style.left = sVl['no'][0];
                     orbit.style.top = "calc(env(safe-area-inset-top) + " + sVt['no'][1] + ")";
                     orbitf.setAttribute('class', 'videoOrbit yes');
                     orbitf.style.borderRadius = "5px";
                     orbitf.style.zIndex = "200";
                     orbitf.style.width = "0.5em";
                     orbitf.style.height = "0.5em";
                     // orbitf.style.opacity = "1";
                     orbitf.style.backgroundColor = "var(--emphasizedText)";
                     orbitf.style.position = "absolute";
                     orbitf.style.left = sVl['yes'][0];
                     orbitf.style.top = "calc(env(safe-area-inset-top) + " + sVt['yes'][1] + ")";
                     tsMT = Math.random();
                     if (tsMT < 0.3) {
                         tsMT += 0.3;
                     }
                     orbit.style.transition = "0.5s";
                     // orbit.setAttribute('class', "videoOrbit");
                     document.querySelector("#allHold").append(orbit);
                     orbitf.style.transition = "0.5s";
                     // orbitf.setAttribute('class', "videoOrbit");
                     document.querySelector("#allHold").append(orbitf);

                     tsMTs.push(tsMT);
                     setTimeout(function() {
                         // Move RIGHT
                         orbit.style.left = sVl['no'][0];
                         orbit.style.top = "calc(env(safe-area-inset-top) + " + sVt['no'][0] + ")";
                         orbitf.style.left = sVl['yes'][0];
                         orbitf.style.top = "calc(env(safe-area-inset-top) + " + sVt['yes'][0] + ")";
                         orbit.style.width = "2em";
                         orbit.style.height = "2em";
                         orbitf.style.width = "2em";
                         orbitf.style.height = "2em";
                         setTimeout(function() {
                             // Move UP
                             orbit.style.transform = "rotate(90deg)";
                             orbit.style.left = sVl['no'][1];
                             orbit.style.top = "calc(env(safe-area-inset-top) + " + sVt['no'][0] + ")";
                             orbitf.style.left = sVl['yes'][1];
                             orbitf.style.top = "calc(env(safe-area-inset-top) + " + sVt['yes'][0] + ")";

                             setTimeout(function() {
                                 // Move LEFT
                                 orbit.style.transform = "rotate(180deg)";
                                 orbit.style.left = sVl['no'][1];
                                 orbit.style.top = "calc(env(safe-area-inset-top) + " + sVt['no'][1] + ")";
                                 orbitf.style.left = sVl['yes'][1];
                                 orbitf.style.top = "calc(env(safe-area-inset-top) + " + sVt['yes'][1] + ")";

                                 setTimeout(function() {
                                     // Move DOWN
                                     orbit.style.transform = "rotate(270deg)";
                                     orbit.style.left = sVl['no'][2];
                                     orbit.style.top = "calc(env(safe-area-inset-top) + " + sVt['no'][1] + ")";
                                     orbitf.style.left = sVl['yes'][2];
                                     orbitf.style.top = "calc(env(safe-area-inset-top) + " + sVt['yes'][1] + ")";
                                     setTimeout(function() {
                                         orbit.style.transform = "rotate(360deg)";


                                     }, 125);

                                 }, 500);

                             }, 500);

                         }, 500);

                     }, 50);

                     setTimeout(function() {
                         orbit.style.width = "0.5em";
                         orbit.style.height = "0.5em";
                         orbitf.style.width = "0.5em";
                         orbitf.style.height = "0.5em";
                         var bigjaef = orbitf.cloneNode();
                         bigjaef.style.width = "0.5em";
                         var thebigjaef = orbitf.getBoundingClientRect();

                         var bigjae = orbit.cloneNode();
                         bigjae.style.width = "0.5em";
                         var thebigjae = orbit.getBoundingClientRect();
                         bigjae.style.left = thebigjae.x + "px";
                         newConsoleLog(thebigjae.left);
                         bigjae.style.top = "calc(env(safe-area-inset-top) + " + thebigjae.y + "px)";
                         newConsoleLog(thebigjae.top);
                         document.querySelector("#allHold").append(bigjae);
                         newConsoleLog([thebigjae, tsMT]);
                         bigjae.style.backgroundColor = "var(--contrast)";
                         var bigjae2 = orbit.cloneNode();
                         bigjae2.style.left = thebigjae.x + "px";
                         document.querySelector("#allHold").append(bigjae2);
                         bigjae2.style.top = "calc(env(safe-area-inset-top) + " + thebigjae.y + "px)";
                         bigjae2.style.backgroundColor = "var(--contrast)";
                         // bigjae2.style.opacity = "0.2";
                         bigjae2.setAttribute('id', 'j' + tsMT.toString().replace('.', 'o'));
                         orbit.remove();
                         bigjae.style.transition = "0.2s";

                         bigjaef.style.left = thebigjaef.x + "px";
                         newConsoleLog(thebigjaef.left);
                         bigjaef.style.top = "calc(env(safe-area-inset-top) + " + thebigjaef.y + "px)";
                         newConsoleLog(thebigjaef.top);
                         document.querySelector("#allHold").append(bigjaef);
                         newConsoleLog([thebigjaef, tsMT]);
                         bigjaef.style.backgroundColor = "var(--contrast)";
                         var bigjae2f = orbitf.cloneNode();
                         bigjae2f.style.left = thebigjaef.x + "px";
                         document.querySelector("#allHold").append(bigjae2f);
                         bigjae2f.style.top = "calc(env(safe-area-inset-top) + " + thebigjaef.y + "px)";
                         bigjae2f.style.backgroundColor = "var(--contrast)";
                         //bigjae2f.style.opacity = "0.2";
                         bigjae2f.setAttribute('id', 'j' + tsMT.toString().replace('.', 'o'));
                         orbitf.remove();
                         bigjaef.style.transition = "0.2s";
                         if (fullsc == 'yes') {
                             bigjae2f.style.opacity = "1";
                             bigjae2.style.opacity = "0";
                         } else {
                             bigjae2.style.opacity = "1";
                             bigjae2f.style.opacity = "0";

                         }

                         setTimeout(function() {
                             if (fullsc == 'no') {
                                 bigjae.style.opacity = 0.5;
                                 bigjae.style.width = "0.5em";
                                 bigjae.style.height = "0.5em";
                                 bigjae.style.transition = "0.5s";
                                 bigjae.setAttribute('class', 'glass');
                                 bigjae.style.width = "calc((100dvh - 10em) * (9/16))";
                                 bigjae.style.height = "calc(100dvh - 10em)";
                                 bigjae.style.left = "calc((100dvw - ((100dvh - 10em) * (9/16)))/2)";
                                 bigjae.style.borderRadius = "5px";
                                 bigjae.style.top = "calc(env(safe-area-inset-top) + " + "4em)";
                                 bigjae.style.transform = "rotate(360deg)";
                                 bigjae.style.backgroundColor = "var(--second)";

                                 setTimeout(function() {

                                     setTimeout(function() {
                                         bigjae.style.backgroundColor = "var(--contrast)";
                                         if (currentPlace < allVideos.length - 3) {

                                             if (allVideos[currentPlace].includes("Error")) {
                                                 //  giveError();
                                             } else {
                                                 var avcp = allVideos[currentPlace];
                                                 if (allVideos[currentPlace].startsWith('📺')) {
                                                         var data = {
                                                                                         event: 'command',
                                                                                         func: 'setPlaybackRate',
                                                                                         args: [1, true]
                                                                                     };
                                                                                     var message = JSON.stringify(data);
                                                                                     document.querySelector('#videoFrame').contentWindow.postMessage(message, '*');
                                                                               
                                                     document.querySelector('#fullscreenButton').innerText = words[navLang][84] + ({
                                                         'no': '↘',
                                                         'yes': '↖'
                                                     })[fullsc];
                                                     avcp = allVideos[currentPlace].replace('📺', '');
                                                     if (allVideos[currentPlace].includes("Error")) {
                                                         //  giveError();
                                                         avcp = tempURL;
                                                     }

                                                 } else {
                                                        var data = {
                                                                                         event: 'command',
                                                                                         func: 'setPlaybackRate',
                                                                                         args: [handleSpeed[speedVar%2], true]
                                                                                     };
                                                                                     var message = JSON.stringify(data);
                                                                                     document.querySelector('#videoFrame').contentWindow.postMessage(message, '*');
                                                                               
                                                     document.querySelector('#fullscreenButton').innerText = ({
                                                         'no': '↘',
                                                         'yes': '↖'
                                                     })[fullsc];
                                                 }

                                                 setTimeout(function() {
                                                     var TOOO = document.querySelector('#touchOverlay');
                                                     TOOO.style.transition = "0";
                                                     TOOO.style.marginLeft = "-1000vw";
                                                     if (avcp.length < 7) {
                                                         avcp = tempURL;
                                                     }
                                                     try {
                                                         player.loadVideoById(avcp);
                                                         localStorage.setItem('nostalgiaTokOldVideos', localStorage.getItem('nostalgiaTokOldVideos') + "|SPLIT|" + allVideos[currentPlace]);
                                                     } catch (e) {}
                                                     setTimeout(function() {
                                                         TOOO.style.marginLeft = "";
                                                     }, 600)
                                                     try {
                                                         player.loadVideoById(avcp);
                                                     } catch (e) {}
                                                 }, 100);
                                                 // alert([allVideos[currentPlace], currentPlace])
                                                 try {
                                                     document.querySelector('#loadNext').setAttribute('src', 'https://youtube.com/embed/' + allVideos[((currentPlace) + 1)].replace('📺', ''));
                                                 } catch (e) {
                                                     console.log(e);
                                                 }
                                                 // alert([allVideos[((currentPlace)+1)], currentPlace+1, document.querySelector('#loadNext').getAttribute('src')])
                                                 console.error(allVideos);
                                             }
                                         } else {
                                             // alert(5);
                                             if (allVideos[currentPlace].includes("Error")) {
                                                 // giveError();
                                             } else {
                                                 var avcp = allVideos[currentPlace];
                                                 if (allVideos[currentPlace].startsWith('📺') || allVideos[currentPlace].includes("Error")) {

                                                     document.querySelector('#fullscreenButton').innerText = words[navLang][84] + ({
                                                         'no': '↘',
                                                         'yes': '↖'
                                                     })[fullsc];
                                                     avcp = allVideos[currentPlace].replace('📺', '');
                                                     if (allVideos[currentPlace].includes("Error")) {
                                                         //  giveError();
                                                         avcp = tempURL;
                                                     }

                                                 } else {
                                                     document.querySelector('#fullscreenButton').innerText = ({
                                                         'no': '↘',
                                                         'yes': '↖'
                                                     })[fullsc];
                                                 }

                                                 setTimeout(function() {
                                                     var TOOO = document.querySelector('#touchOverlay');
                                                     TOOO.style.transition = "0";
                                                     TOOO.style.marginLeft = "-1000vw";
                                                     if (avcp.length < 7) {
                                                         avcp = tempURL;
                                                     }
                                                     try {
                                                         player.loadVideoById(avcp)
                                                         localStorage.setItem('nostalgiaTokOldVideos', localStorage.getItem('nostalgiaTokOldVideos') + "|SPLIT|" + allVideos[currentPlace]);
                                                     } catch (e) {}
                                                     setTimeout(function() {
                                                         TOOO.style.marginLeft = "";
                                                     }, 600)
                                                     try {
                                                         player.loadVideoById(avcp);

                                                     } catch (e) {}
                                                 }, 100);
                                                 // alert([allVideos[currentPlace], currentPlace])
                                                 try {
                                                     document.querySelector('#loadNext').setAttribute('src', 'https://youtube.com/embed/' + allVideos[((currentPlace) + 1)].replace('📺', ''));
                                                 } catch (e) {
                                                     console.log(e);
                                                 }
                                                 // alert([allVideos[((currentPlace)+1)], currentPlace+1, document.querySelector('#loadNext').getAttribute('src')])
                                                 console.error(allVideos);
                                             }
                                             if (allVideos[currentPlace].includes("Error")) {
                                                 //  giveError();
                                             } else {
                                                 // alert(6);
                                                 //document.querySelector('#videoFrame').setAttribute('src', "https://youtube.com/embed/" + allVideos[currentPlace] + `?autoplay=`+autoplay);

                                                 currentToken = nextToken;
                                                 requestVideos(currentToken);

                                             }
                                         }
                                         setTimeout(function() {

                                             bigjae.remove();
                                             bigjaef.remove();
                                         }, 100);
                                     }, 500)
                                     canSwipe = true;
                                 }, 200)
                             } else {
                                 bigjaef.style.width = "0.5em";
                                 bigjaef.style.height = "0.5em";
                                 bigjaef.style.transition = "0.5s";
                                 bigjaef.style.opacity = 0.5;
                                 bigjaef.setAttribute('class', 'glass');
                                 bigjaef.style.width = "100dvw";
                                 bigjaef.style.height = "100dvh";
                                 bigjaef.style.left = "0";
                                 bigjaef.style.borderRadius = "5px";
                                 bigjaef.style.top = "env(safe-area-inset-top)"
                                 bigjaef.style.transform = "rotate(360deg)";
                                 bigjaef.style.backgroundColor = "var(--second)";

                                 setTimeout(function() {

                                     setTimeout(function() {
                                         // alert(1);
                                         bigjaef.style.backgroundColor = "var(--contrast)";
                                         //alert(2);
                                         if (currentPlace < allVideos.length-3) {

                                             if (allVideos[currentPlace].includes("Error")) {
                                                 //  giveError();
                                             } else {

                                                 var avcp = allVideos[currentPlace];
                                                 if (allVideos[currentPlace].startsWith('📺') || allVideos[currentPlace].includes("Error")) {

                                                     document.querySelector('#fullscreenButton').innerText = words[navLang][84] + ({
                                                         'no': '↘',
                                                         'yes': '↖'
                                                     })[fullsc];
                                                     avcp = allVideos[currentPlace].replace('📺', '');
                                                     if (allVideos[currentPlace].includes("Error")) {
                                                         //  giveError();
                                                         avcp = tempURL;
                                                     }

                                                 } else {
                                                     document.querySelector('#fullscreenButton').innerText = ({
                                                         'no': '↘',
                                                         'yes': '↖'
                                                     })[fullsc];
                                                 }


                                                 setTimeout(function() {
                                                     var TOOO = document.querySelector('#touchOverlay');
                                                     TOOO.style.transition = "0";
                                                     TOOO.style.marginLeft = "-1000vw";
                                                     if (avcp.length < 7) {
                                                         avcp = tempURL;
                                                     }
                                                     try {
                                                         player.loadVideoById(avcp)
                                                     } catch (e) {}
                                                     setTimeout(function() {
                                                         TOOO.style.marginLeft = "";
                                                     }, 600)
                                                     try {
                                                         player.loadVideoById(avcp);
                                                     } catch (e) {}
                                                 }, 100);
                                                 // alert([allVideos[currentPlace], currentPlace])
                                                 try {

                                                     document.querySelector('#loadNext').setAttribute('src', 'https://youtube.com/embed/' + allVideos[((currentPlace) + 1)].replace('📺', ''));
                                                 } catch (e) {
                                                     console.log(e);
                                                 }
                                                 // alert([allVideos[currentPlace], currentPlace])
                                                 // alert([allVideos[((currentPlace)+1)], currentPlace+1, document.querySelector('#loadNext').getAttribute('src')])
                                                 console.error(allVideos);
                                             }
                                         } else {
                                             // alert(5);
                                            //try{
                                             if (allVideos[currentPlace].includes("Error")) {
                                                  giveError();
                                             } else {
                                                 // alert(6);
                                                 //document.querySelector('#videoFrame').setAttribute('src', "https://youtube.com/embed/" + allVideos[currentPlace] + `?autoplay=`+autoplay);

                                                 currentToken = nextToken;
                                            //    alert("requestVideos(currentToken);");
                                                 requestVideos(currentToken);

                                             }
                                       //  }catch{
                                             // currentToken = nextToken;
                                              //  alert("requestVideos(currentToken);");
                                               //  requestVideos(currentToken);
                                        // }
                                         }
                                         setTimeout(function() {
                                             // alert(3);

                                             // alert(4);

                                             bigjaef.remove();
                                             bigjae.remove();
                                         }, 100);
                                     }, 500)
                                     canSwipe = true;
                                 }, 200)
                             }
                         }, 100)

                     }, (tsMT * 1700))
                 }
             }

         }
     }
 };

 function swipeDown() {
     isTE = true;
     if (!document.querySelector(".hTFCover")) {
         if (rateLimit) {
             setTimeout(function() {
                 rateLimit = true
             }, 2000);
             rateLimit = false;
             if (currentPlace > 0) {
                 try {
                     document.querySelector('#giveError').remove();
                 } catch (e) {

                 }
                 currentPlace -= 1;
                 if (canSwipe) {
                     canSwipe = false;
                     if (fullsc == 'yes') {
                         var orbit = [...document.querySelectorAll('.yes')];
                         orbit = orbit[orbit.length - 1];
                         var otherOrbit = [...document.querySelectorAll('.no')];
                         otherOrbit = otherOrbit[otherOrbit.length - 1];
                         otherOrbit.remove();
                     } else {
                         var orbit = [...document.querySelectorAll('.no')];
                         orbit = orbit[orbit.length - 1];
                         var otherOrbit = [...document.querySelectorAll('.yes')];
                         otherOrbit = otherOrbit[otherOrbit.length - 1];
                         otherOrbit.remove();
                     }

                     orbit.style.transition = "0.13s";
                     var o2 = orbit.getBoundingClientRect();
                     var bj = document.createElement('div');
                     if (fullsc == "no") {
                         bj.style.width = "calc((100dvh - 10em) * (9/16))";
                         bj.style.height = "calc(100dvh - 10em)";
                         bj.style.left = "calc((100dvw - ((100dvh - 10em) * (9/16)))/2)";
                         bj.style.borderRadius = "5px";
                         bj.style.top = "calc(4em + env(safe-area-inset-top))";
                     } else {
                         bj.style.width = "100dvw";
                         bj.style.height = "100dvh";
                         bj.style.left = "0";
                         bj.style.borderRadius = "5px";
                         bj.style.top = "calc(env(safe-area-inset-top) + var(--margin))";
                     }
                     bj.style.transform = "rotate(360deg)";
                     bj.style.transition = "0.125s";
                     bj.style.backgroundColor = "var(--second)";
                     bj.style.position = "absolute";
                     bj.style.zIndex = 10000;
                     bj.style.opacity = 0.5;
                     document.querySelector("#allHold").append(bj);
                     bj.style.width = "2em";
                     bj.style.height = "2em";

                     // orbit.style.opacity = 0;
                     setTimeout(function() {
                         bj.style.left = o2.left + "px";
                         bj.style.top = "calc(env(safe-area-inset-top) + " + o2.top + "px)";
                         bj.style.width = o2.width + "px";
                         bj.style.height = o2.height + "px";
                         bj.style.transform = "rotate(0deg)";
                         bj.style.borderRadius = "5px";
                         setTimeout(function() {
                             bj.remove();
                             if (currentPlace == -1) {
                                 currentPlace = 0;
                             } else {
                                 if (allVideos[currentPlace].includes("Error")) {
                                     //   giveError();
                                 } else {
                                     var avcp = allVideos[currentPlace].replace('📺', '');
                                     if (allVideos[currentPlace].includes("Error")) {
                                         //  giveError();
                                         avcp = tempURL;
                                     }
                                     if (avcp.length < 7) {
                                         avcp = tempURL;
                                     }
                                     //document.querySelector('#videoFrame').setAttribute('src', "https://youtube.com/embed/" + allVideos[currentPlace] + `?autoplay=`+autoplay);
                                     player.loadVideoById(allVideos[currentPlace].replace('📺', ''));

                                     try {
                                         document.querySelector('#loadNext').setAttribute('src', 'https://youtube.com/embed/' + allVideos[((currentPlace) + 1)]);
                                     } catch (e) {
                                         console.log(e);
                                     } //   alert([allVideos[((currentPlace)+1)], currentPlace+1, document.querySelector('#loadNext').getAttribute('src')]);
                                     console.error(allVideos);

                                 }
                             }
                         }, 255)
                         if (o2.x >= window.innerWidth / 2 && o2.y < (window.innerHeight - (6 * (parseFloat(getComputedStyle(orbit.parentNode).fontSize))))) {
                             // bj.remove();
                             setTimeout(function() {
                                 orbit.style.left = sVl[fullsc][2];
                                 orbit.style.top = "calc(env(safe-area-inset-top) + " + sVt[fullsc][1] + ")";
                             }, 125 * 2);

                             setTimeout(function() {
                                 orbit.remove();
                                 canSwipe = true;
                                 bj.style.width = "2em";
                                 bj.style.height = "2em";
                                 // bj.remove();
                             }, 250)
                         }
                         if (o2.x < window.innerWidth / 2 && o2.y < (window.innerHeight - (6 * (parseFloat(getComputedStyle(orbit.parentNode).fontSize))))) {
                             setTimeout(function() {
                                 // bj.remove();
                                 orbit.style.transform = "rotate(90deg)";
                                 orbit.style.left = sVl[fullsc][1];
                                 orbit.style.top = "calc(env(safe-area-inset-top) + " + sVt[fullsc][0] + ")";

                                 setTimeout(function() {

                                     orbit.style.left = sVl[fullsc][0];
                                     orbit.style.top = "calc(env(safe-area-inset-top) + " + sVt[fullsc][0] + ")";
                                     setTimeout(function() {

                                         orbit.style.left = sVl[fullsc][2];
                                         orbit.style.top = "calc(env(safe-area-inset-top) + " + sVt[fullsc][1] + ")";

                                         setTimeout(function() {
                                             orbit.remove();
                                             canSwipe = true;
                                             bj.style.width = "2em";
                                             bj.style.height = "2em";
                                             //bj.remove();
                                         }, 125 * 2)
                                     }, 125 * 2);
                                 }, 125 * 2);
                             }, 125 * 2);
                         }

                         if (o2.y >= (window.innerHeight - (6.1 * (parseFloat(getComputedStyle(orbit.parentNode).fontSize))))) {
                             setTimeout(function() {
                                 // bj.remove();

                                 orbit.style.left = sVl[fullsc][0];
                                 orbit.style.top = "calc(env(safe-area-inset-top) + " + sVt[fullsc][0] + ")";

                                 setTimeout(function() {

                                     orbit.style.left = sVl[fullsc][2];
                                     orbit.style.top = "calc(env(safe-area-inset-top) + " + sVt[fullsc][1] + ")";

                                     setTimeout(function() {
                                         orbit.remove();
                                         canSwipe = true;
                                         bj.style.width = "2em";
                                         bj.style.height = "2em";
                                         // bj.remove();
                                     }, 125 * 2)
                                 }, 125 * 2);
                             }, 125 * 2);
                         }
                     }, 125 * 2);

                     /*
                     canSwipe = false;
                     //var bcr = document.querySelector('#videoFrame').boundingClientRect();
                     var orbit = document.createElement('div');
                     orbit.style.borderRadius = "50%";
                     orbit.style.width = "0.5em";
                     orbit.style.height = "0.5em";
                     orbit.style.backgroundColor = "var(--swText)";
                     orbit.style.position = "absolute";
                     orbit.style.left = sV[0];
                     newConsoleLog('svo' + sV[0]);
                     orbit.style.top = sV[1];
                     orbit.style.zIndex = "100";
                     tsMT = (tsMTs[tsMTs.length - 1]);
                     tsMTs.pop();
                     orbit.style.transition = (tsMT) + "s";
                     newConsoleLog(orbit.style.transition);
                     document.querySelector("#allHold").append(orbit);
                     setTimeout(function () {
                         // Move LEFT
                         orbit.style.left = "calc(((100dvw - ((100dvh - 10em) * (9/16)))/2) - 0.5em)";
                         orbit.style.top = "calc(100dvh - 10em + 4em + 0.5em)";

                         setTimeout(function () {
                             // Move UP
                             orbit.style.transform = "rotate(-90deg)";
                             orbit.style.left = "calc(((100dvw - ((100dvh - 10em) * (9/16)))/2) - 0.5em)";
                             orbit.style.top = "3.5em";

                             setTimeout(function () {
                                 // Move RIGHT
                                 orbit.style.transform = "rotate(-180deg)";
                                 orbit.style.left = "calc(((100dvw - ((100dvh - 10em) * (9/16)))/2) + calc((100dvh - 10em) * (9/16)) + 0.5em)";
                                 orbit.style.top = "3.5em";

                                 setTimeout(function () {
                                     // Move DOWN
                                     orbit.style.transform = "rotate(-270deg)";
                                     orbit.style.left = "calc(((100dvw - ((100dvh - 10em) * (9/16)))/2) + calc((100dvh - 10em) * (9/16)) + 0.5em)";
                                     orbit.style.top = "calc(100dvh - 10em + 4em + 0.5em)";

                                     setTimeout(function () {
                                         orbit.style.transform = "rotate(-360deg)";
                                     }, 250);

                                 }, 250);

                             }, 250);

                         }, 250);

                     }, 250);

                     setTimeout(function () {
                         var bigjae = orbit.cloneNode();
                         var thebigjae = orbit.getBoundingClientRect();
                         bigjae.style.left = thebigjae.left;
                         bigjae.style.top = thebigjae.top;
                         document.querySelector("#allHold").append(bigjae);
                         bigjae.style.backgroundColor = "var(--swText)";
                         orbit.remove();
                         bigjae.style.transition = "0.1s";
                         document.querySelector('#j' + tsMTs[tsMTs.length - 1].toString().replace('.', 'o')).remove();
                         tsMTs.pop();
                         setTimeout(function () {
                             bigjae.style.width = sV[6];
                             bigjae.style.height = sV[7];
                             bigjae.style.left = sV[8];
                             bigjae.style.top = sV[9];
                             bigjae.style.transform = "rotate(360deg)";
                             bigjae.style.backgroundColor = "var(--swText)";
                             setTimeout(function () {
                                 bigjae.remove();
                                 canSwipe = true;
                             }, 100)
                         }, 100)
                     }, (tsMT * 1000))
                     */
                 }

             }
         }
     }
 };

 function validateDate(tex) {
     if (tex.includes("~")) {
         return tex;
     } else {
         var text = tex.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
         if (text.includes("-")) {
             var retText = text.split('-');
             var retValue = validateDate(retText[0]).split('~')[0] + "~" + validateDate(retText[1]).split('~')[1];
             console.log([retText[0], retText[1]])
             if (retValue.includes('Year Error: Out of bounds')) {
                 return ("Year Error: Out of bounds");
             }
             if (retValue.includes("Year Error: Too low") && !retValue.includes("Year Error: Too high")) {
                 console.log(retValue);
                 return ("Year Error: Too low");
             }
             if (retValue.includes("Year Error: Too high") && !retValue.includes("Year Error: Too low")) {
                 return ("Year Error: Too high");
             }
             if (retValue.includes("Year Error: Too low") && retValue.includes("Year Error: Too high")) {
                 return ("Year Error: Both outta bounds");
             }
             var retValue2 = validateDate(retText[0]).split('~')[1] + "~" + validateDate(retText[1]).split('~')[0];
             var firstOne = new Date(retValue2.split('~')[0]);
             var secondOne = new Date(retValue2.split('~')[1]);
             console.log([validateDate(retText[0]).split('~')[1] + "~" + validateDate(retText[1]).split('~')[0], firstOne, secondOne])
             if (firstOne.getTime() > secondOne.getTime()) {
                 retValue = retValue2.split('~')[1] + "~" + retValue2.split('~')[0]
             }
             return retValue;
         } else {
             try {
                 var tbr = "";
                 var theYear = parseFloat(text.match(/(\d+)/)[0]);
                 if (theYear.toString().length < 3) {
                     theYear = 2000 + theYear;
                 }
                 var d = new Date();
                 if (theYear < 2014) {
                     return ("Year Error: Too low~Year Error: Too low")
                 }
                 if (theYear > d.getFullYear()) {
                     return ("Year Error: Too high~Year Error: Too high")
                 }
             } catch (e) {
                 return ("Year Error: Can't read data~Year Error: Can't read data")
             }
             //spring
             if (text.includes(words[navLang][39])) {
                 tbr = "03/01/XXXX ~ 06/01/XXXX"
             }
             //summer
             if (text.includes(words[navLang][40])) {
                 tbr = "06/01/XXXX ~ 09/01/XXXX"
             }
             //fall
             if (text.includes(words[navLang][41])) {
                 tbr = "09/01/XXXX ~ 12/01/XXXX"
             }
             //winter
             if (text.includes(words[navLang][42])) {
                 tbr = "12/01/XXXX ~ 03/01/XXXY"
             }
             if (text.includes(words[navLang][43])) {
                 tbr = "01/01/XXXX ~ 04/01/XXXX"
             }
             if (text.includes(words[navLang][44])) {
                 tbr = "04/01/XXXX ~ 10/01/XXXX"
             }
             if (text.includes(words[navLang][45])) {
                 tbr = "10/01/XXXX ~ 01/01/XXXY"
             }
             //jan 
             if (text.toLowerCase().includes(words[navLang][46]) || text.includes(words[navLang][46 + 12])) {
                 tbr = "01/01/XXXX ~ 02/01/XXXX"
             }
             //feb
             if (text.includes(words[navLang][47]) || text.includes(words[navLang][47 + 12])) {
                 tbr = "02/01/XXXX ~ 03/01/XXXX"
             }
             //mar
             if (text.includes(words[navLang][48]) || text.includes(words[navLang][48 + 12])) {
                 tbr = "03/01/XXXX ~ 04/01/XXXX"
             }
             //apr
             if (text.includes(words[navLang][49]) || text.includes(words[navLang][49 + 12])) {
                 tbr = "04/01/XXXX ~ 05/01/XXXX"
             }
             //may
             if (text.includes(words[navLang][50]) || text.includes(words[navLang][50 + 12])) {
                 tbr = "05/01/XXXX ~ 06/01/XXXX"
             }
             //jun
             if (text.includes(words[navLang][51]) || text.includes(words[navLang][51 + 12])) {
                 tbr = "06/01/XXXX ~ 07/01/XXXX"
             }
             //july
             if (text.includes(words[navLang][52]) || text.includes(words[navLang][52 + 12])) {
                 tbr = "07/01/XXXX ~ 08/01/XXXX"
             }
             //aug
             if (text.includes(words[navLang][53]) || text.includes(words[navLang][53 + 12])) {
                 tbr = "08/01/XXXX ~ 09/01/XXXX"
             }
             //sep
             if (text.includes(words[navLang][54]) || text.includes(words[navLang][54 + 12])) {
                 tbr = "09/01/XXXX ~ 10/01/XXXX"
             }
             //oct
             if (text.includes(words[navLang][55]) || text.includes(words[navLang][55 + 12])) {
                 tbr = "10/01/XXXX ~ 11/01/XXXX"
             }
             //nov
             if (text.includes(words[navLang][56]) || text.includes(words[navLang][56 + 12])) {
                 tbr = "11/01/XXXX ~ 12/01/XXXX"
             }
             //dec
             if (text.includes(words[navLang][57]) || text.includes(words[navLang][57 + 12])) {
                 tbr = "12/01/XXXX ~ 1/01/XXXY"
             }
             //quarantine
             if (text.includes(words[navLang][58 + 12])) {
                 tbr = "03/17/2020 ~ 01/01/2022"
             }
             if (tbr == '') {
                 tbr = "01/01/XXXX ~ 01/01/XXXY";
             }
             if (text.trim() == d.getFullYear() || text.trim() == d.getFullYear().toString().substr(-2)) {
                 return ("Year Error: Too high~Year Error: Too high")
             }

             tbr = tbr.replace(/XXXX/g, theYear).replace(/XXXY/g, theYear + 1);
             for (var XXY of tbr.split('~')) {
                 if (((XXY.replace(/0/g, '').split('/')[0] >= (d.getMonth() + 1)) && !userName.includes("9908") && (d.getFullYear() == XXY.split('/')[2]))) {
                     return ("Year Error: Too high~Year Error: Too high")
                 }
             }
             return tbr;
         }
         return tbr;
     }
 }
 /*var words = {
     "en-US": [
         "by", //0
         "nostalgiaTok", //1
         "peiLamed", //2
         "what's your name?", //3
         "next", //4
         "Your", //5
         "nostalgia", //6
         "what time period are you nostalgic for?<br><span class='nstLower'>(ex 2022, summer 2023, mar 2014 - spring 2023)</span>", //7
         "what creator?<br><span class='nstLower'>(stick to one, can be changed later)</span>", //8
         "what topic?<br><span class='nstLower'>(stick to one, can be changed later)</span>", //9
         "'s ", //10
         "", //11
         "", //12
         "if you wanna save your nostalgia for later, name it here", //13
         "or not, thats ok", //14
         "fishing out your videos", //15
         "a whole lot of 'em", //16
         "player", //17
         "ts plays videos", //18
         "loading...", //19
         "", //20
         "choose this one&nbsp;-&nbsp;", //21
         "delete this one&nbsp;", //22
         "view saved nostalgias", //23
         "next one&nbsp;-&nbsp;", //24
         "options", //25
         "➢", //26
         "more of ts", //27
         "search again", //28
         "share video", //29
         "open video", //30
         "share nostalgiaTok", //31
         "what's good, ", //32
         "anqrzfeubxkmlpwhdvocty", //33
         "abcd_efghijklmn_opqrstudvwxyz_", //34
         "0,2,3,4,5,7,8,10,11,12,13,14,15,16,17,18,19,21", //35
         "nvm", //36
         "Last time you used nostalgiaTok", //37
         "search this now", //38
         "spring", //39
         "summer", //40
         "winter", //41
         "fall", //42
         "early", //43
         "mid", //44
         "late", //45
         "jan", //46
         "feb", //47
         "mar", //48
         "apr", //49
         "may", //50
         "jun", //51
         "jul", //52
         "aug", //53
         "sep", //54
         "oct", //55
         "nov", //56
         "dec", //57
         "january", //58
         "february", //59
         "march", //60
         "april", //61
         "may", //62
         "june", //63
         "july", //64
         "august", //65
         "september", //66
         "october", //67
         "november", //68
         "december", //69
         "past 2014 plzz", //70
         "well, before this year plzz", //71
         "between 2014 - now plzz", //72
         "sorry, try again plzz", //73
         "tysm btw ☺", //74
         "oopsie!", //75
         `Something didn't work<br>Hit "options" and then drag the box to "search again" to do another search`, //76
         "thats it ngl", //77
         "you've watched all the videos for this query", //78
         "videos are still coming in", //79
         "this will automatically scroll when they arrive" //80
     ],

     "en": [
         "by", "nostalgiaTok", "FM Da$ani", "what's your name?", "(next)",
         "Your", "nostalgia", "what time period are you nostalgic for?",
         "what creators (if any) (use commas)?",
         "what topics (if any) (use commas)?",
         "'s ", "", ""
     ],

     "fr": [
         "par", "nostalgiaTok", "FM Da$ani", "Comment tu t'appelles ?", "(suivant)",
         "Ton", "nostalgie", "Pour quelle période ressens-tu de la nostalgie ?",
         "Quels créateurs (le cas échéant) (sépare par des virgules) ?",
         "Quels sujets (le cas échéant) (sépare par des virgules) ?",
         "de ", "", ""
     ],

     "es": [
         "por", "nostalgiaTok", "FM Da$ani", "¿Cómo te llamas?", "(siguiente)",
         "Tu", "", "¿De qué época sientes nostalgia?",
         "¿Qué creadores (si los hay) (usa comas)?",
         "¿Qué temas (si los hay) (usa comas)?",
         "", "nostalgia", " de "
     ],

     "ja": [
         "〜によって", "nostalgiaTok", "FM Da$ani", "あなたの名前は何ですか？", "(次)",
         "あなたの", "", "どの時代にノスタルジーを感じますか？",
         "どのクリエイター（いる場合）（カンマで区切って）？",
         "どのトピック（ある場合）（カンマで区切って）？",
         "", "ノスタルジア", " の "
     ],

     "ar": [
         "من", "FM Da$ani", "nostalgiaTok", "ما اسمك؟", "(التالي)",
         "لك", "", "ما الفترة الزمنية التي تشعر بالحنين إليها؟",
         "ما المبدعين (إن وجد) (استخدم الفواصل)؟",
         "ما المواضيع (إن وجد) (استخدم الفواصل)؟",
         "", "الحنين", " لـ "
     ],

     "he": [
         "מִן", "FM Da$ani", "nostalgiaTok", "מה השם שלך?", "(בא)",
         "שלך", "", "לאיזו תקופה אתה מתגעגע?",
         "אילו יוצרים (אם בכלל) (השתמש בפסיקים)?",
         "אילו נושאים (אם בכלל) (השתמש בפסיקים)?",
         "", "נוסטלגיה", " של "
     ]
 }*/
 function backValidateDate(tex, first) {
     var text = tex.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
     console.log(text);
     if (text.includes("~")) {
         if ((parseFloat(tex.split('~')[0].split('/')[2]) == (parseInt(tex.split('~')[1].split('/')[2]) - 1)) && tex.split('~')[0].includes('01/01/') && tex.split('~')[1].includes('01/01/')) {
             return parseFloat(tex.split('~')[0].split('/')[2]);
         }
         var retValue = backValidateDate(tex.split('~')[0], true) + " - " + backValidateDate(tex.split('~')[1], false);
         return retValue;
     } else {
         var tbr = "";
         var theYear = text.split('/')[2];
         if (theYear.length < 3) {
             theYear = 2000 + theYear;
         }
         theYear = parseInt(theYear);


         //spring
         if (first) {
             if (text.includes("03/15/" + theYear)) {
                 tbr = words[navLang][48];
             }

             //jan 
             if (text.toLowerCase().includes("01/01/" + theYear)) {
                 tbr = words[navLang][46];
             }
             //feb
             if (text.includes("02/01/" + theYear)) {
                 tbr = words[navLang][47];
             }
             //mar
             if (text.includes("03/01/" + theYear)) {
                 tbr = words[navLang][48];
             }
             //apr
             if (text.includes("04/01/" + theYear)) {
                 tbr = words[navLang][49];
             }
             //may
             if (text.includes("05/01/" + theYear)) {
                 tbr = words[navLang][50];
             }
             //jun
             if (text.includes("06/01/" + theYear)) {
                 tbr = words[navLang][51];
             }
             //july
             if (text.includes("07/01/" + theYear)) {
                 tbr = words[navLang][52];
             }
             //aug
             if (text.includes("08/01/" + theYear)) {
                 tbr = words[navLang][53];
             }
             //sep
             if (text.includes("09/01/" + theYear)) {
                 tbr = words[navLang][54]
             }
             //oct
             if (text.includes("10/01/" + theYear)) {
                 tbr = words[navLang][55]
             }
             //nov
             if (text.includes("11/01/" + theYear)) {
                 tbr = words[navLang][56];
             }
             //dec
             if (text.includes("12/01/" + theYear)) {
                 tbr = words[navLang][57];
             }
             tbr += " " + theYear;
             //quarantine
             if (text.includes("03/17/2020")) {
                 tbr = words[navLang][48] + "2020";
             }
         } else {

             //jan 
             if (text.toLowerCase().includes("02/01/" + theYear)) {
                 tbr = words[navLang][46];
             }
             //feb
             if (text.includes("03/01/" + theYear)) {
                 tbr = words[navLang][47];
             }
             //mar
             if (text.includes("04/01/" + theYear)) {
                 tbr = words[navLang][48];
             }
             //apr
             if (text.includes("05/01/" + theYear)) {
                 tbr = words[navLang][49];
             }
             //may
             if (text.includes("06/01/" + theYear)) {
                 tbr = words[navLang][50];
             }
             //jun
             if (text.includes("07/01/" + theYear)) {
                 tbr = words[navLang][51];
             }
             //july
             if (text.includes("08/01/" + theYear)) {
                 tbr = words[navLang][52];
             }
             //aug
             if (text.includes("09/01/" + theYear)) {
                 tbr = words[navLang][53];
             }
             //sep
             if (text.includes("10/01/" + theYear)) {
                 tbr = words[navLang][54];
             }
             //oct
             if (text.includes("11/01/" + theYear)) {
                 tbr = words[navLang][55];
             }
             //nov
             if (text.includes("12/01/" + theYear)) {
                 tbr = words[navLang][56];
             }
             tbr += " " + theYear;
             if (text.includes("01/01/" + (theYear))) {
                 tbr = words[navLang][57];
                 tbr += " " + (theYear - 1);
             }
             if (text.includes("1/01/" + (theYear))) {
                 tbr = words[navLang][57];
                 tbr += " " + (theYear - 1);
             }


         }
         return tbr.charAt(0).toUpperCase() + tbr.slice(1);
     }
 }

 function handleError(Error) {
     console.log(Error)
     if (Error.includes('Too low')) {
         console.log(['too low', 70])
         words[navLang][7] = words[navLang][70] + '<br>' + words[navLang][7].split('<br>')[1]
     }
     if (Error.includes('Too high')) {
         console.log(['too high', 71])
         words[navLang][7] = words[navLang][71] + '<br>' + words[navLang][7].split('<br>')[1]
     }
     if (Error.includes("Can't read data")) {
         console.log([' cant read', 73])
         words[navLang][7] = words[navLang][73] + '<br>' + words[navLang][7].split('<br>')[1]
     }
     if (Error.includes("Both outta bounds")) {
         console.log(['both', 72])
         words[navLang][7] = words[navLang][72] + '<br>' + words[navLang][7].split('<br>')[1]
     }
     swapTe(shVar[isSharing][0], function() {
         if (doneAnimation) {
             var thisVall = validateDate(document.querySelector("#teInput").value);
             if (!thisVall.includes("Year Error")) {
                 user.year = thisVall;
                 makeShapes(user.year, "       ", "y", true);
                 swapTe(shVar[isSharing][2], generatePreferences, shVar[isSharing][3], generatePreferences);
                 document.querySelector("#teButton").removeAttribute("onclick", "");

             } else {
                 handleError(thisVall)
             }
         }
     }, shVar[isSharing][1], function() {
         if (doneAnimation) {
             var thisVall = validateDate(document.querySelector("#teInput").value);
             if (!thisVall.includes("Year Error")) {
                 user.year = thisVall;
                 makeShapes(user.year, "       ", "y", true);
                 swapTe(shVar[isSharing][2], generatePreferences, shVar[isSharing][3], generatePreferences);
                 document.querySelector("#teButton").removeAttribute("onclick", "");

             } else {
                 handleError(thisVall)
             }
         }
     });
     setTimeout(
         function() {
             while ([...document.querySelectorAll('.vs2')].length > 1) {
                 [...document.querySelectorAll('.vs2')][0].remove();
             };
             var QQ = document.querySelector('.vs2');
             /* var newButtonNext = document.createElement('button');
              newButtonNext.setAttribute('onclick', `var jaeee = function () {
                  if (doneAnimation) {
                      var thisVall = validateDate(document.querySelector("#teInput").value);
                      if (!thisVall.includes("Year Error")) {
                          user.year = thisVall;
                          makeShapes(user.year, "       ", "y", true);
                          swapTe(8, generatePreferences, 4, generatePreferences);
                          document.querySelector("#teButton").removeAttribute("onclick", "");
                      } else {
                          handleError(thisVall)
                      }
                  }
              }; jaeee();`);
              newButtonNext.setAttribute('words', 4);
              newButtonNext.setAttribute('id', 'teButton');
              newButtonNext.innerText = words[navLang][4];
              document.querySelector('#textEnter').append(newButtonNext);
              newButtonNext.style.opacity = "1";
              newButtonNext.style.display = "block";
              */
             jintI = 0;
             fkAround2();
             document.querySelector('#textEnter').append(QQ);
             while ([...document.querySelector('#textEnter').querySelectorAll('[words = "4"]')].length > 1) {
                 [...document.querySelector('#textEnter').querySelectorAll('[words = "4"]')][0].remove();
             };
         }, 505
     )
 }
 var ogArr = [];
 var ogArr2 = [];
 var gotNew = false;
 var rateLimit = {};
 //text = text.toLowerCase();
 async function requestVideos(value) {
     autoplay = 1;
     //alert('twinnn'+value);
     var getFromNet = true;
     var userEnc = encodeURIComponent(user.year) + encodeURIComponent(user.preferences) + encodeURIComponent(user.topics);

     var pages = [];
     try {
         nextToken = localStorage.getItem('next_' + userEnc);
     } catch (e) {

     }
     try {
         pages = localStorage.getItem('pag_' + userEnc).split('[PAGSPLIT]');
     } catch (e) {
         try {
             localStorage.setItem('pag_' + userEnc, value)
         } catch (e) {}
     }
     // alert([currentToken,value])
     if (pages.includes(value)) {
         try {

             allVideos = localStorage.getItem('nst_' + userEnc).split('[NSTSPLIT]');
             if (allVideos.length < 1) {
                 localStorage.removeItem('next_' + userEnc);
                 localStorage.removeItem('nst_' + userEnc);
                 localStorage.removeItem('pag_' + userEnc);

                 if (rateLimit[userEnc]) {
                     rateLimit[userEnc] += 1;
                 } else {
                     rateLimit[userEnc] = 0;
                 }
                 if (rateLimit[userEnc] < 2) {
                     getFromNet = true;
                 }
             } else {
                 getFromNet = false;
             }




         } catch (e) {
             try {
                 localStorage.setItem('nst_' + userEnc, '');
                 getFromNet = true;
             } catch (e) {}
         }
     } else {
         try {
             localStorage.getItem('nst_' + userEnc).split('[NSTSPLIT]');
         } catch (e) {
             try {
                 localStorage.setItem('nst_' + userEnc, '');
             } catch (e) {}
         }
     }
     console.log[getFromNet, allVideos, 'TWIZZZZYYYYY'];
     if (allVideos.length > 0 && allVideos[0].includes('Error')) {
         getFromNet = true;
     }
     if (allVideos.toString().includes("Error") || allVideos[0] == "" || allVideos[0] == "undefined" || allVideos[0] == undefined || allVideos[0].includes("Error")) {
         getFromNet = true;
     }
     if (getFromNet) {
         try {
             const result = await requestVideosInner(value);
             var sanitized = result.split('NEXT_TOKEN:')[0];
             sanitized = sanitized.replace(/\n/g, '');
             nextToken = result.split('NEXT_TOKEN:')[1];
             try {
                 if (!allVideos[0].includes("Error") && allVideos[0].length > 4 && !allVideos[0].includes("undefined")) {
                     localStorage.setItem('next_' + userEnc, nextToken);
                 } else {
                     try {
                         localStorage.removeItem('next_' + userEnc);
                         localStorage.removeItem('pag_' + userEnc);
                         localStorage.removeItem('nst_' + userEnc);
                     } catch (e) {}
                 }
             } catch (e) {}
             var tbaa = [];
             for (var i of sanitized.split(' ~ ')) {
                 tbaa.push(i);
                 console.log(i);
             }
             tbaa = [...tbaa.sort(() => Math.random() - 0.5)];
             allVideos = [...allVideos, ...tbaa];

             try {
                 if (!allVideos[0].includes("Error") && allVideos[0].length > 4 && !allVideos[0].includes("undefined")) {
                     localStorage.setItem('nst_' + userEnc, localStorage.getItem('nst_' + userEnc, '') + '[NSTSPLIT]' + allVideos.join('[NSTSPLIT]'));
                     localStorage.setItem('pag_' + userEnc, localStorage.getItem('pag_' + userEnc, '') + '[PAGSPLIT]' + value);
                 } else {
                     //  giveError();
                 }
             } catch (e) {}
             gotNew = true;
         } catch (err) {
             console.error(err);
             allVideos[0] = "Error";
             //  giveError();
         }
     }
     if (nextToken == "" || !gotNew) {
         allVideos = [...allVideos.sort(() => Math.random() - 0.5)];
     }
     allVideos = allVideos.filter((item, index) => allVideos.indexOf(item) === index);
     const newArr = allVideos.filter(item => !item.startsWith("📺"));
     allVideos = [...newArr];
     var tbss = "";
     ogArr = [...allVideos];
     console.log(allVideos);
     var innerBool = true;
     if (false) {

     } else {
         if (localStorage.getItem('nostalgiaTokAllowOldVideos') == "true") {
             innerBool = false;
         }
     }
     if (innerBool) {
         var innerValls = localStorage.getItem('nostalgiaTokOldVideos').split("|SPLIT|");
         var offset = 0;
         if (!isSharing) {
             allVideos = [...allVideos.filter(n => !innerValls.includes(n))]
         }
     }
     console.log(allVideos);
     ogArr2 = [...allVideos];
     var tag = document.createElement('script');

     tag.src = "https://www.youtube.com/iframe_api";
     var firstScriptTag = document.getElementsByTagName('script')[0];
     firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);

     allVideos = [...new Set(allVideos)]
     console.log(result);
     if (isSharing) {
         console.log(allVideos);
         allVideos.unshift(shareVarr);
         console.log(allVideos);
     }
     try {
         var interval = parseFloat(Ads[0]); // e.g. "5"
         var offset = 3; // your +3 start
         var position = 0; // counts items in the final stream
         var result = [];

         for (var i = 0; i < allVideos.length; i++) {

             result.push(allVideos[i]);
             position++;


             var logicalPos = position + offset;


             if (logicalPos % interval == 0) {

                 var inn = Math.floor(Math.random() * (Ads.length - 1)) + 1;
                 result.push('📺' + Ads[inn]);
                 offset++; // ad also takes a slot
             }
         }

         // replace original list
         result = [...result.filter(n => !n.includes("Error"))];
         result = [...result.filter(n => n.length > 4)];
         if (!isSharing) {
             var innerBool = true;
             if (false) {

             } else {
                 if (localStorage.getItem('nostalgiaTokAllowOldVideos') == "true") {
                     innerBool = false;
                 }
             }
             if (innerBool) {
                 var innerValls = localStorage.getItem('nostalgiaTokOldVideos').split("|SPLIT|");
                 var offset = 0;
                 result = [...result.filter(n => !innerValls.includes(n))]
             }
         }
         allVideos = [...result];
         allVideos = [...allVideos.filter(n => n.length > 4)];

     } catch (e) {
         console.log(e);
     }

     onYouTubeIframeAPIReady();
 }
 var response = "";
 async function requestVideosInner(value) {
     response = "";
     var url =
         "https://script.google.com/macros/s/AKfycbyRGI3dRtizuTd9bAfHw6xu7VzwpBQobP9o6ULFSMht5laEduw5QtoHHRVoC_qAJHo/exec" +
         "?year=" + encodeURIComponent(user.year) +
         "&creator=" + encodeURIComponent(user.preferences) +
         "&topic=" + encodeURIComponent(user.topics);
     if (value !== "") {
         url = url + "&token=" + encodeURIComponent(nextToken);
     }

     try {
         setTimeout(function() {
             try {
                 if (!response.ok) {
                     try {
                         setTimeout(function() {
                             howToFullscreen(true, [134, 135]);
                         }, 3000);
                     } catch (e) {
                         console.log(e);
                     }
                 }
             } catch (e) {}
         }, 15000);
         response = await fetch(url);

         if (!response.ok) {
             allVideos[0] = "Error";
             setTimeout(function() {
                 howToFullscreen(true, [134, 135]);
             }, 3000);
         }
         if (!navigator.onLine) {
             howToFullscreen(true, [134, 135]);
         } else {

         }
         try {
             document.querySelector('.Bbbutt').click();
         } catch (e) {}
         console.log(response);

         var result = await response.text();
         if (result.trim().replace('NEXT_TOKEN: undefined', '').trim() == "") {
             setTimeout(function() {
                 howToFullscreen(true, [75, 76]);
             }, 5000);
             return "Error";
         }
         return result;
     } catch (error) {
         console.error(error.message);
         if (!navigator.onLine) {
             howToFullscreen(true, [134, 135]);
         } else {
             setTimeout(function() {
                 howToFullscreen(true, [75, 76]);
             }, 5000);
         }
         allVideos[0] = "Error";
     }
 }

 function giveError(a) {
     howToFullscreen(true, [75, 76], a)
 }

 function giveError2() {
     howToFullscreen(true, [79, 80])
 }

 function giveError3() {
     howToFullscreen(true, [77, 78])
 }

 // 3. This function creates an <iframe> (and YouTube player)
 //    after the API code downloads.

 var ErrCount = 0;

 function onPlayerStateChange(event) {
     //  alert(1);
     //alert(5);
     if (event.data == 0) {
         //  alert(2);
         player.seekTo(0);
         player.playVideo();
     }
     if (event.data == YT.PlayerState.PAUSED) {
         try {
             if (!localStorage.getItem("nst_pls")) {
                 howToFullscreen(true, [138, 139]);
                 localStorage.setItem("nst_pls", "used");
             }
         } catch (e) {
             console.error(e)
         }
         document.querySelector("#touchOverlay").style.marginLeft = "100vw";
         console.error(playPause)
         if (withinSpeedUp) {
             player.playVideo();
             withinSpeedUp = false;
         }
     }
     if (event.data == YT.PlayerState.PLAYING) {

         document.querySelector("#touchOverlay").style.marginLeft = "0vw";
         if (!document.querySelector('#touchOverlay').checkVisibility() || document.querySelector(".uvula").checkVisibility()) {
             player.pauseVideo();
         }
         console.error(playPause)
     }
     if (event.data !== 1 && event.data !== 2) {

         document.querySelector("#touchOverlay").style.marginLeft = "0vw";

     }

 }

 function createOrReloadYouTubePlayer(avcp, bool) {

     if (document.querySelector('div#videoFrame') != null) {
         player = new YT.Player('videoFrame', {
             height: '390',
             width: '640',
             videoId: avcp,
             playerVars: {
                 'playsinline': 1,
                 'autoplay': [1, 0][autoplay],
                 'muted': autoplay,
                 'loop': 1,
                 'playlist': avcp,
                 'showcontrols': 0,
                 'controls': [0, 1][bool]
             },
             events: {
                 'onReady': onPlayerReady,
                 'onStateChange': onPlayerStateChange,
                 'onError': function(event) {
                     console.log(event);
                 }
             }
         });
     }
 }

 function onYouTubeIframeAPIReady() {
     try {
         requestTheFullscreen({
             'yes': true,
             'no': false
         } [fullsc]);
     } catch (e) {}

     if (allVideos.length == 0) {
         //allVideos[0] = tempURL;
     }
     var avcp = allVideos[currentPlace];
     if (allVideos[currentPlace].startsWith('📺') || allVideos[currentPlace].includes("Error")) {

         document.querySelector('#fullscreenButton').innerText = words[navLang][84] + ({
             'no': '↘',
             'yes': '↖'
         })[fullsc];
         avcp = allVideos[currentPlace].replace('📺', '');
         if (allVideos[currentPlace].includes("Error")) {
             avcp = tempURL;

         }

     } else {
         document.querySelector('#fullscreenButton').innerText = ({
             'no': '↘',
             'yes': '↖'
         })[fullsc];
     }
     if (avcp.length < 7) {
         avcp = tempURL;
     }

     try {
         createOrReloadYouTubePlayer(avcp);
         if (avcp == tempURL) {
             giveError();
         }
     } catch (e) {
         console.log(e);

     }
 }

 // 4. The API will call this function when the video player is ready.
 function onPlayerReady(event) {
     if (!firstTime) {

         // alert(5);
         if (allVideos.length == 0) {
             allVideos[0] = tempURL;
         }
         var avcp = allVideos[currentPlace];
         if (allVideos[currentPlace].startsWith('📺') || allVideos[currentPlace].includes("Error")) {

             document.querySelector('#fullscreenButton').innerText = words[navLang][84] + ({
                 'no': '↘',
                 'yes': '↖'
             })[fullsc];
             avcp = allVideos[currentPlace].replace('📺', '');
             if (allVideos[currentPlace].includes("Error")) {
                 //   giveError();
                 avcp = tempURL;
             }

         } else {
             document.querySelector('#fullscreenButton').innerText = ({
                 'no': '↘',
                 'yes': '↖'
             })[fullsc];
         }
         var TOOO = document.querySelector('#touchOverlay');
         TOOO.style.transition = "0";
         TOOO.style.marginLeft = "-1000vw";

         try {
             player.loadVideoById(avcp)
         } catch (e) {}
         setTimeout(function() {
             TOOO.style.marginLeft = "";
         }, 600)
         readyy = true;

         player.playVideo();
     }
     firstTime = false;

 }

 // 5. The API calls this function when the player's state changes.
 //    The function indicates that when playing a video (state=1),
 //    the player should play for six seconds and then stop.
 var done = false;

 function incPlayPause() {
     // playPause++;
 }