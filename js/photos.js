/* 写真アーカイブのデータ
   追加するとき：assets/photos/full と thumb に同じ名前で画像を置き、ここに1行足す
   year は西暦、place は開催地、cap は短い説明（不明なら空でよい） */
window.WSJ_PHOTOS = [
  { id: '2007-suzuka-01', year: 2007, place: '鈴鹿', cap: 'スクールの様子' },
  { id: '2007-suzuka-02', year: 2007, place: '鈴鹿', cap: '集合写真' },
  { id: '2008-kato-01', year: 2008, place: '加東', cap: 'スクールの様子' },
  { id: '2008-mukomachi-01', year: 2008, place: '向日町', cap: '集合写真' },
  { id: '2008-mukomachi-02', year: 2008, place: '向日町', cap: 'スクールの様子' },
  { id: '2008-mukomachi-03', year: 2008, place: '向日町', cap: 'スクールの様子' },
  { id: '2008-utsunomiya-01', year: 2008, place: '宇都宮', cap: 'スクールの様子' },
  { id: '2012-miyama-01', year: 2012, place: '美山', cap: 'スクールの様子' },
  { id: '2013-tokyo-01', year: 2013, place: '東京', cap: 'スクールの様子' },
  { id: '2014-anjo-01', year: 2014, place: '安城', cap: 'スクールの様子' },
  { id: '2014-etajima-01', year: 2014, place: '江田島', cap: '座学' },
  { id: '2014-ishinomaki-01', year: 2014, place: '石巻', cap: 'ツール・ド・東北' },
  { id: '2015-miyama-01', year: 2015, place: '美山', cap: 'スタンプラリー' },
  { id: '2015-oita-01', year: 2015, place: '大分', cap: 'スクールの様子' },
  { id: '2016-miyama-01', year: 2016, place: '美山', cap: '集合写真' },
  { id: '2017-himeji-01', year: 2017, place: '姫路', cap: 'スクールの様子' },
  { id: '2017-miyama-01', year: 2017, place: '美山', cap: 'CYCLE SEEDSの鶏と遊ぶ' },
  { id: '2017-miyama-02', year: 2017, place: '美山', cap: 'MTBスクール 集合写真' },
  { id: '2017-miyama-03', year: 2017, place: '美山', cap: 'シクロクロス' },
  { id: '2017-suzuka-01', year: 2017, place: '鈴鹿', cap: '集合写真' },
  { id: '2017-suzuka-02', year: 2017, place: '鈴鹿', cap: '選手と話す' },
  { id: '2017-suzuka-03', year: 2017, place: '鈴鹿', cap: 'テントでの座学' },
  { id: '2017-suzuka-04', year: 2017, place: '鈴鹿', cap: 'テントでの座学' },
  { id: '2017-suzuka-05', year: 2017, place: '鈴鹿', cap: 'スクールの様子' },
  { id: '2017-yufuin-01', year: 2017, place: '由布院', cap: 'スクールの様子' },
  { id: '2018-miyama-01', year: 2018, place: '美山', cap: 'サイクリング' },
  { id: '2018-miyama-02', year: 2018, place: '美山', cap: 'サイクリング' },
  { id: '2018-miyama-03', year: 2018, place: '美山', cap: 'サマーキャンプ' },
  { id: '2018-suzuka-01', year: 2018, place: '鈴鹿', cap: 'スクールの様子' },
  { id: '2018-suzuka-02', year: 2018, place: '鈴鹿', cap: 'シマノ鈴鹿' },
  { id: '2019-miyama-01', year: 2019, place: '美山', cap: 'みんなで走る' },
  { id: '2019-miyama-02', year: 2019, place: '美山', cap: 'サマーキャンプ' },
  { id: '2019-miyama-03', year: 2019, place: '美山', cap: '猫と遊ぶ' },
  { id: '2019-miyama-04', year: 2019, place: '美山', cap: 'コーンの間を走る' },
  { id: '2019-osaka-01', year: 2019, place: '大阪', cap: '' },
  { id: '2020-miyama-01', year: 2020, place: '美山', cap: 'サイクリング' },
  { id: '2020-miyama-02', year: 2020, place: '美山', cap: 'サイクリング' },
  { id: '2021-miyama-01', year: 2021, place: '美山', cap: '幼児クラス' },
  { id: '2021-miyama-02', year: 2021, place: '美山', cap: 'スクールの様子' },
  { id: '2021-miyama-03', year: 2021, place: '美山', cap: '幼児クラス' },
  { id: '2021-miyama-04', year: 2021, place: '美山', cap: 'シクロ教室' },
  { id: '2021-osaka-01', year: 2021, place: '大阪', cap: 'サイクルモード' },
  { id: '2021-sakai-01', year: 2021, place: '堺', cap: 'スクールの様子' }
];

/* 年代の区切り（写真がない区切りも表示して、提供を呼びかける） */
window.WSJ_PERIODS = [
  { label: '2006–2009', from: 2006, to: 2009 },
  { label: '2010–2015', from: 2010, to: 2015 },
  { label: '2016–2017', from: 2016, to: 2017 },
  { label: '2018–2019', from: 2018, to: 2019 },
  { label: '2020–',     from: 2020, to: 2099 }
];
