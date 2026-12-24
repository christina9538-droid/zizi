/* 作品集內容總表。新增圖片後，依年級及課名加入對應的 works: []。 */
(() => {
  const img = (year, file, alt) => ({src: 'assets/images/' + year + '/' + file, alt, caption: alt});
  const video = (year, file, poster, alt) => ({kind: 'video', src: 'assets/videos/' + file, poster: 'assets/images/' + year + '/' + poster, alt, caption: alt});
  const work = (id, title, images) => ({id, title, category: title, cover: images[0].poster || images[0].src, images});
  const year1 = [
    work('illustrator', 'Illustrator', [img('year1','大一AI_工作區域 1.webp','Illustrator 作品')]),
    work('photoshop', 'Photoshop', [img('year1','大一ps.webp','超現實影像拼貼'), img('year1','大一ps2.webp','Tamagotchi 視覺設計')]),
    work('watercolor', '水彩', [
      img('year1','大一水彩(1).webp','肉凍甜點插畫'),
      img('year1','大一水彩(20261219-140251).webp','鮭魚酪梨丼飯'),
      img('year1','大一水彩2(1).webp','藍莓蛋糕')
    ]),
    work('basic-design', '基本設計', [img('year1','大一基本設計.webp','幾何色彩構成')]),
    work('composition', '構成', [
      img('year1','大一構成.(1).webp','紙製鋼琴立體構成'),
      img('year1','大一構成2.webp','紙雕立體構成'),
      img('year1','大一構成3.webp','黑白平面構成')
    ]),
    work('sketch', '素描', [img('year1','大一素描.webp','石膏像素描')]),
    work('color', '色彩學', [img('year1','大一色彩學.webp','人物色彩構成')])
  ];
  const year2 = [
    work('after-effects', 'After Effects', [video('year2','year2-after-effects.mp4','大二ae.webp','After Effects 動態作品')]),
    work('interface', '介面設計', [
      img('year2','大二-介面設計(1).webp','社工外勤安全 App 設計提案'),
      img('year2','大二-介面設計2(1).webp','App 介面畫面'),
      video('year2','year2-interface.mp4','大二-介面設計(1).webp','介面設計操作展示影片')
    ]),
    work('packaging', '包裝設計', [
      img('year2','大二包裝(1).webp','雲頂茶園包裝'),
      img('year2','大二包裝2(1).webp','雲頂茶園包裝內部')
    ]),
    work('printing', '印刷', [
      img('year2','大二印刷(2).webp','雙色印刷作品'),
      img('year2','大二印刷(3).webp','有趣的人體'),
      img('year2','大二印刷2.webp','有趣的人體・書籍跨頁'),
      img('year2','大二印刷3.webp','有趣的人體・折頁設計'),
      img('year2','大二印刷4.webp','橘綠雙色印刷卡')
    ]),
    work('multimedia', '多媒材繪畫', [img('year2','大二多媒材繪畫(1).webp','靜物繪畫')]),
    work('digital-painting', '電繪', [img('year2','大二電繪.webp','環保主題圖像')]),
    work('editorial', '編排設計', [
      img('year2','大二-編排設計(1).webp','GACHA! 書籍設計'),
      img('year2','大二編排3(1).webp','GACHA! 書籍內頁'),
      img('year2','大二編排2(1).webp','日時光飲料盒實體'),
      img('year2','大二編排4.webp','日時光飲料盒視覺提案'),
      img('year2','大二編排2(2).webp','書籍編排實體展示')
    ]),
    work('visual-communication', '視覺傳達', [img('year2','大二視傳.webp','醫療賽道資訊設計')])
  ];
  const year3 = [
    work('packaging', '包裝設計', [
      img('year3','大三包裝1.webp','拔一個美濃・包裝主視覺'),
      img('year3','大三包裝2.webp','拔一個美濃・開箱與結構'),
      img('year3','大三包裝3.webp','拔一個美濃・設計提案')
    ]),
    work('marketing', '行銷設計', [
      img('year3','大三行銷.webp','行銷設計・標準字與視覺'),
      img('year3','大三行銷2.webp','行銷設計・色彩與延伸圖形'),
      img('year3','大三行銷3.webp','行銷設計・果凍造型立牌'),
      img('year3','大三行銷4.webp','行銷設計・產品造型立牌')
    ]),
    work('illustration', '插畫', [
      img('year3','大三插畫.webp','色鉛筆插畫・一'),
      img('year3','大三插畫2.webp','色鉛筆插畫・二')
    ])
  ];
  const practice = [
    work('independent', '自主創作', [
      img('practice','1自主創作.webp','自主創作 1'),
      img('practice','6自主創作.webp','自主創作 6'),
      img('practice','7自主創作.webp','自主創作 7'),
      img('practice','3自主創作.webp','繡球花園插畫'),
      img('practice','8自主創作.webp','復古手機主題插畫'),
      img('practice','independent-collage.webp','雙人角色插畫'),
      img('practice','10自主創作.webp','咖啡廳主題插畫'),
      img('practice','11自主創作.webp','海邊雙人插畫'),
      img('practice','12自主創作.webp','角色服裝設定・一'),
      img('practice','13自主創作.webp','角色服裝設定・二'),
      img('practice','14自主創作.webp','角色服裝設定・三'),
      img('practice','15自主創作.webp','角色服裝設定・四'),
      img('practice','16自主創作.webp','生日賀圖・綠谷出久'),
      img('practice','17自主創作.webp','生日賀圖・爆豪勝己'),
      img('practice','18自主創作.webp','Q 版雙人委託插畫・一'),
      img('practice','19自主創作.webp','Q 版雙人委託插畫・二')
    ]),
    work('animation', '動態創作', [video('practice','personal-animation.mp4','課外.webp','課外動態創作')])
  ];
  window.PORTFOLIO_CONTENT = {
    profile: {
      name: '王芊瓔', studentId: '13210653',
      school: '銘傳大學', department: '商業設計學系', grade: '三年級',
      birthplace: '高雄', previousSchool: '高雄高商廣告設計科',
      birthday: '3 月 8 日', zodiac: '雙魚座',
      email: 'christina9538@gmail.com', line: '90956364',
      portrait: 'assets/images/profile.webp',
      interests: ['畫畫', '設計', '跑咖', '追劇'],
      fields: ['包裝設計', '書籍設計', '平面設計', '手繪', '電繪'],
      tools: ['Adobe Illustrator', 'Clip Studio Paint', 'Adobe InDesign']
    },
    chapters: [
      { id:'year1', title:'大一', english:'YEAR ONE', word:'一', color:'lime', href:'year1.html', cover:year1[0].cover, works:year1 },
      { id:'year2', title:'大二', english:'YEAR TWO', word:'二', color:'pink', href:'year2.html', cover:year2[6].cover, works:year2 },
      { id:'year3', title:'大三', english:'YEAR THREE', word:'三', color:'orange', href:'year3.html', cover:year3[0].cover, works:year3 },
      { id:'practice', title:'課外練習', english:'PERSONAL WORK', word:'練', color:'lime', href:'practice.html', cover:practice[0].cover, works:practice }
    ]
  };
})();
