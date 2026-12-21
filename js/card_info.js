/*
	,
	[
		"", //ID
		"", //SRC
		"", //NAME
		"", //TYPE
		"", //ELEMENT
		"", //COST
		"", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		""  //PRODUCT
		]
*/

/*
全形改半形
0~9
a~z
A~Z
+-=
" "(space)
!?&~:
消費］ -> ]
()
①②③
*/

const ID = 0;
const SRC = 1;
const NAME = 2;
const TYPE = 3;
const ELEMENT = 4;
const COST = 5;
const RARE = 6;
const POWER = 7;
const HIT = 8;
const BELONG = 9;
const KEYWORD = 10;
const JP_TRIGGER = 11;
const JP_TEXT = 12;
const TW_TRIGGER = 13;
const TW_TEXT = 14;
const PRODUCT = 15;

var cardData = [
	[
		"ST01-001", //ID
		"img/card/ST01-001.png", //SRC
		"ラピ", //NAME
		"リーダー", //TYPE
		"炎", //ELEMENT
		"", //COST
		"SPL", //RARE
		"", //POWER
		"", //HIT
		"エリシオン", //BELONG
		"パッシブ", //KEYWORD
		"", //JP_TRIGGER
		"基本面<br><br>서약自分は화염のカードのみをデッキに入れることができる。<br><br>각성自分のリーダーレベルが5以上の場合、このカードを裏返す。<br><br>覚醒面<br><br>패시브フィールドにある自分のユニット全ては自分のターンの間、パワー+1000。", //JP_TEXT
		"", //TW_TRIGGER
		"基本面<br><br>【誓約】自己的牌組只能放入🟥屬性的卡片。<br><br>【覺醒】當自己的領袖等級達 5 以上時，翻轉此卡。<br><br>覺醒面<br><br>【被動】我方回合期間，場上所有我方單位戰力 +1000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST01〈カウンターズ〉"  //PRODUCT
		],
	[
		"ST01-002", //ID
		"img/card/ST01-002.png", //SRC
		"ネオン", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"1", //COST
		"C", //RARE
		"3000", //POWER
		"1", //HIT
		"ベース / エリシオン", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST01〈カウンターズ〉"  //PRODUCT
		],
	[
		"ST01-003", //ID
		"img/card/ST01-003.png", //SRC
		"ベスティー", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"1", //COST
		"C", //RARE
		"2500", //POWER
		"1", //HIT
		"エフェクト / エリシオン", //BELONG
		"アタッカー", //KEYWORD
		"", //JP_TRIGGER
		"어태커 この攻撃が終わるまでパワー+1000。", //JP_TEXT
		"", //TW_TRIGGER
		"【攻擊者】直到本次攻擊結束為止，戰力 +1000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST01〈カウンターズ〉"  //PRODUCT
		],
	[
		"ST01-004", //ID
		"img/card/ST01-004.png", //SRC
		"ウンファ", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"2", //COST
		"C", //RARE
		"4000", //POWER
		"1", //HIT
		"ベース / エリシオン", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST01〈カウンターズ〉"  //PRODUCT
		],
	[
		"ST01-005", //ID
		"img/card/ST01-005.png", //SRC
		"ノイズ", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"2", //COST
		"C", //RARE
		"3000", //POWER
		"1", //HIT
		"エフェクト / テトラ", //BELONG
		"アタッカー", //KEYWORD
		"", //JP_TRIGGER
		"어태커 この攻撃が終わるまでパワー+2000。", //JP_TEXT
		"", //TW_TRIGGER
		"【攻擊者】直到本次攻擊結束為止，戰力 +2000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST01〈カウンターズ〉"  //PRODUCT
		],
	[
		"ST01-006", //ID
		"img/card/ST01-006.png", //SRC
		"ノワール", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"2", //COST
		"R", //RARE
		"2000", //POWER
		"1", //HIT
		"エフェクト / テトラ", //BELONG
		"エントリー", //KEYWORD
		"", //JP_TRIGGER
		"엔트리 このターンが終わるまで対向ユニットのパワー-3000。", //JP_TEXT
		"", //TW_TRIGGER
		"【入場】直到此回合結束為止，遭遇單位的戰力 -3000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST01〈カウンターズ〉"  //PRODUCT
		],
	[
		"ST01-007", //ID
		"img/card/ST01-007.png", //SRC
		"バイパー", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"3", //COST
		"C", //RARE
		"4500", //POWER
		"1", //HIT
		"エフェクト / テトラ", //BELONG
		"アタッカー", //KEYWORD
		"", //JP_TRIGGER
		"어태커 この攻撃が終わるまでパワー+1000。", //JP_TEXT
		"", //TW_TRIGGER
		"【攻擊者】直到本次攻擊結束為止，力量 +1000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST01〈カウンターズ〉"  //PRODUCT
		],
	[
		"ST01-008", //ID
		"img/card/ST01-008.png", //SRC
		"ブラン", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"4", //COST
		"R", //RARE
		"5500", //POWER
		"2", //HIT
		"エフェクト / テトラ", //BELONG
		"パッシブ", //KEYWORD
		"", //JP_TRIGGER
		"패시브 フィールドにある 어태커 を持つ自分のユニット全ては自分のターンの間、パワー+1000。", //JP_TEXT
		"", //TW_TRIGGER
		"【被動】我方回合期間，場上所有具有【攻擊者】的我方單位，戰力 +1000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST01〈カウンターズ〉"  //PRODUCT
		],
	[
		"ST01-009", //ID
		"img/card/ST01-009.png", //SRC
		"エマ", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"5", //COST
		"C", //RARE
		"7000", //POWER
		"2", //HIT
		"ベース / エリシオン", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST01〈カウンターズ〉"  //PRODUCT
		],
	[
		"ST01-010", //ID
		"img/card/ST01-010.png", //SRC
		"アニス", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"6", //COST
		"SR", //RARE
		"6500", //POWER
		"2", //HIT
		"エフェクト / テトラ", //BELONG
		"アクティブ", //KEYWORD
		"トリガー / このカードをトラッシュする。フィールドにある相手のユニットを1枚選んでこのターンが終わるまでパワー-5000。", //JP_TRIGGER
		"액티브메인 自分の手札を1枚選んでデッキに戻し、シャッフルする。その後、このターンが終わるまで対向ユニットのパワー-3000。", //JP_TEXT
		"【Trigger】／將此卡棄置，選擇場上 1 個敵方單位，直到此回合結束為止，戰力 -5000。", //TW_TRIGGER
		"【主動：主階段】選擇自己的 1 張手牌，放回牌堆並洗牌。直到此回合結束為止，對手的 1 個單位戰力 -3000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST01〈カウンターズ〉"  //PRODUCT
		],
	[
		"ST01-011", //ID
		"img/card/ST01-011.png", //SRC
		"ラピ", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"7", //COST
		"SR", //RARE
		"7500", //POWER
		"3", //HIT
		"エフェクト / エリシオン", //BELONG
		"アタッカー", //KEYWORD
		"トリガー / このカードを自分の手札に加える。", //JP_TRIGGER
		"어태커 貫通[1](このユニットが攻撃した戦闘で相手のユニットをトラッシュしたなら、相手に1ダメージを与える)。", //JP_TEXT
		"【Trigger】／將此卡加入自己的手牌。", //TW_TRIGGER
		"【攻擊者】貫通〔1〕（當此單位攻擊並將對手單位戰鬥棄置時，對對手造成 1 點傷害。）", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST01〈カウンターズ〉"  //PRODUCT
		],
	[
		"ST01-012", //ID
		"img/card/ST01-012.png", //SRC
		"弱点の見極め", //NAME
		"スキル", //TYPE
		"炎", //ELEMENT
		"1", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"フィールドにある相手のユニットを1枚選んでこのターンが終わるまでパワー-2000。", //JP_TEXT
		"", //TW_TRIGGER
		"選擇場上 1 名敵方單位，直到此回合結束為止，該單位戰力 -2000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST01〈カウンターズ〉"  //PRODUCT
		],
	[
		"ST01-013", //ID
		"img/card/ST01-013.png", //SRC
		"戦力補強", //NAME
		"スキル", //TYPE
		"炎", //ELEMENT
		"2", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"トリガー / このカードをトラッシュする。自分のトラッシュゾーンからコスト2以下のユニットカードを1枚選んで手札に加える。", //JP_TRIGGER
		"自分のトラッシュゾーンからコスト2以下のユニットカードを1枚選んで手札に加える。", //JP_TEXT
		"【Trigger】／將此卡棄置，從自己的棄置區中選擇 1 張費用為 2 或以下的單位卡，加入自己的手牌。", //TW_TRIGGER
		"從自己的棄置區中選擇 1 張費用為 2 或以下的單位卡，加入自己的手牌。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST01〈カウンターズ〉"  //PRODUCT
		],
	[
		"ST01-014", //ID
		"img/card/ST01-014.png", //SRC
		"火力が全て！", //NAME
		"スキル", //TYPE
		"炎", //ELEMENT
		"3", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"フィールドにある自分のユニット全てはこのターンが終わるまでパワー+2000。", //JP_TEXT
		"", //TW_TRIGGER
		"場上的所有我方單位，直到此回合結束為止，戰力 +2000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST01〈カウンターズ〉"  //PRODUCT
		],
	[
		"ST01-015", //ID
		"img/card/ST01-015.png", //SRC
		"ミサイル", //NAME
		"スキル", //TYPE
		"炎", //ELEMENT
		"4", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"トリガー / このカードをトラッシュする。フィールドにある相手のユニットを1枚選んでこのターンが終わるまでパワー-5000。", //JP_TRIGGER
		"フィールドにある相手のユニットを1枚選んでこのターンが終わるまでパワー-5000。", //JP_TEXT
		"【Trigger】／將此卡棄置。選擇場上 1 個敵方單位，直到此回合結束為止，該單位戰力 -5000。", //TW_TRIGGER
		"選擇場上 1 個敵方單位，直到此回合結束為止，該單位戰力 -5000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST01〈カウンターズ〉"  //PRODUCT
		],
	[
		"ST01-016", //ID
		"img/card/ST01-016.png", //SRC
		"レアメタルブーツ", //NAME
		"アイテム", //TYPE
		"炎", //ELEMENT
		"1", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"アタッカー", //KEYWORD
		"", //JP_TRIGGER
		"장착조건 없음<br><br>어태커 この攻撃が終わるまでパワー+2000。", //JP_TEXT
		"", //TW_TRIGGER
		"【裝備條件：無】<br><br>【攻擊者】直到本次攻擊結束為止，戰力 +2000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST01〈カウンターズ〉"  //PRODUCT
		],
	[
		"ST01-017", //ID
		"img/card/ST01-017.png", //SRC
		"ケブラーグローブ", //NAME
		"アイテム", //TYPE
		"炎", //ELEMENT
		"2", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"アタッカー", //KEYWORD
		"", //JP_TRIGGER
		"장착조건 없음<br><br>어태커 略奪[1](このユニットが攻撃した戦闘で相手のユニットをトラッシュしたなら、1枚ドローする)。", //JP_TEXT
		"", //TW_TRIGGER
		"【裝備條件：無】<br><br>【攻擊者】掠奪〔1〕（當此單位攻擊並透過戰鬥使敵方單位棄置時，抽 1 張牌。）", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST01〈カウンターズ〉"  //PRODUCT
		],
	[
		"ST02-001", //ID
		"img/card/ST02-001.png", //SRC
		"ギルティ", //NAME
		"リーダー", //TYPE
		"大地", //ELEMENT
		"", //COST
		"L", //RARE
		"", //POWER
		"", //HIT
		"ミシリス", //BELONG
		"パッシブ", //KEYWORD
		"", //JP_TRIGGER
		"基本面<br><br>서약 自分は대지のカードのみをデッキに入れることができる。<br><br>각성 自分のリーダーレベルが6以上の場合、このカードを裏返す。<br><br>覚醒面<br><br>패시브 自分のサイズ+1。", //JP_TEXT
		"", //TW_TRIGGER
		"基本面<br><br>【誓約】自己的牌組只能放入🟩屬性的卡片。<br><br>【覺醒】當自己的領袖等級達 6 以上時，翻轉此卡。<br><br>覺醒面<br><br>【被動】自己的容量（Size） +1。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST02〈リアルカインドネス〉"  //PRODUCT
		],
	[
		"ST02-002", //ID
		"img/card/ST02-002.png", //SRC
		"N102", //NAME
		"ユニット", //TYPE
		"大地", //ELEMENT
		"1", //COST
		"C", //RARE
		"3500", //POWER
		"1", //HIT
		"ベース / ミシリス", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST02〈リアルカインドネス〉"  //PRODUCT
		],
	[
		"ST02-003", //ID
		"img/card/ST02-003.png", //SRC
		"ミカ", //NAME
		"ユニット", //TYPE
		"大地", //ELEMENT
		"1", //COST
		"C", //RARE
		"1500", //POWER
		"1", //HIT
		"エフェクト / テトラ", //BELONG
		"エグジット", //KEYWORD
		"", //JP_TRIGGER
		"엑시트 自分のリーダーレベル+1。", //JP_TEXT
		"", //TW_TRIGGER
		"【離場】 自己的領袖等級 +1。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST02〈リアルカインドネス〉"  //PRODUCT
		],
	[
		"ST02-004", //ID
		"img/card/ST02-004.png", //SRC
		"ジュリア", //NAME
		"ユニット", //TYPE
		"大地", //ELEMENT
		"2", //COST
		"C", //RARE
		"4500", //POWER
		"1", //HIT
		"ベース / ミシリス", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST02〈リアルカインドネス〉"  //PRODUCT
		],
	[
		"ST02-005", //ID
		"img/card/ST02-005.png", //SRC
		"ヤン", //NAME
		"ユニット", //TYPE
		"大地", //ELEMENT
		"3", //COST
		"C", //RARE
		"2500", //POWER
		"1", //HIT
		"エフェクト / テトラ", //BELONG
		"エントリー", //KEYWORD
		"", //JP_TRIGGER
		"엔트리 自分のリーダーレベル+1。", //JP_TEXT
		"", //TW_TRIGGER
		"【入場】自己的領袖等級 +1。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST02〈リアルカインドネス〉"  //PRODUCT
		],
	[
		"ST02-006", //ID
		"img/card/ST02-006.png", //SRC
		"ドラー", //NAME
		"ユニット", //TYPE
		"大地", //ELEMENT
		"3", //COST
		"C", //RARE
		"5500", //POWER
		"1", //HIT
		"ベース / テトラ", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST02〈リアルカインドネス〉"  //PRODUCT
		],
	[
		"ST02-007", //ID
		"img/card/ST02-007.png", //SRC
		"ブリッド", //NAME
		"ユニット", //TYPE
		"大地", //ELEMENT
		"3", //COST
		"R", //RARE
		"3500", //POWER
		"1", //HIT
		"エフェクト / エリシオン", //BELONG
		"アクティブ", //KEYWORD
		"トリガー / このカードをトラッシュする。自分のリーダーレベル+1。", //JP_TRIGGER
		"액티브메인 自分の手札を1枚選んでトラッシュする。その後、フィールドにある《ベース》を持つ自分のユニット全てはこのターンが終わるまでヒット+1。", //JP_TEXT
		"【Trigger】／將此卡棄置。自己的領袖等級 +1。", //TW_TRIGGER
		"【主動：主階段】選擇自己的 1 張手牌棄置。直到此回合結束為止，場上所有屬於《基礎型》的我方單位，命中 +1。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST02〈リアルカインドネス〉"  //PRODUCT
		],
	[
		"ST02-008", //ID
		"img/card/ST02-008.png", //SRC
		"マルチャーナ", //NAME
		"ユニット", //TYPE
		"大地", //ELEMENT
		"4", //COST
		"R", //RARE
		"6500", //POWER
		"2", //HIT
		"ベース / エリシオン", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST02〈リアルカインドネス〉"  //PRODUCT
		],
	[
		"ST02-009", //ID
		"img/card/ST02-009.png", //SRC
		"ギルティ", //NAME
		"ユニット", //TYPE
		"大地", //ELEMENT
		"5", //COST
		"SR", //RARE
		"8500", //POWER
		"2", //HIT
		"ベース / ミシリス", //BELONG
		"", //KEYWORD
		"トリガー / このカードをトラッシュする。フィールドにあるコスト3以下の相手のユニットを1枚選んでトラッシュする。", //JP_TRIGGER
		"", //JP_TEXT
		"【Trigger】／將此卡棄置。選擇場上一張費用為 3 或以下的敵方單位，將其棄置。", //TW_TRIGGER
		"", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST02〈リアルカインドネス〉"  //PRODUCT
		],
	[
		"ST02-010", //ID
		"img/card/ST02-010.png", //SRC
		"スノーホワイト", //NAME
		"ユニット", //TYPE
		"大地", //ELEMENT
		"6", //COST
		"SR", //RARE
		"6500", //POWER
		"2", //HIT
		"エフェクト / ピルグリム", //BELONG
		"アタッカー", //KEYWORD
		"トリガー / このカードを自分の手札に加える。", //JP_TRIGGER
		"어태커 突破[コスト2以下](コスト2以下の相手のユニットはこのユニットの攻撃を防御できない)。", //JP_TEXT
		"【Trigger】／將此卡加入自己的手牌。", //TW_TRIGGER
		"【攻擊者】突破〔費用2以下〕（費用為2或以下的敵方單位無法防禦此單位的攻擊。）", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST02〈リアルカインドネス〉"  //PRODUCT
		],
	[
		"ST02-011", //ID
		"img/card/ST02-011.png", //SRC
		"ディーゼル", //NAME
		"ユニット", //TYPE
		"大地", //ELEMENT
		"7", //COST
		"C", //RARE
		"3000", //POWER
		"3", //HIT
		"エフェクト / エリシオン", //BELONG
		"パッシブ", //KEYWORD
		"", //JP_TRIGGER
		"패시브 自分のリーダーレベル1につき、パワー+1000。", //JP_TEXT
		"", //TW_TRIGGER
		"【被動】此單位的戰力提升自身領袖等級 × 1000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST02〈リアルカインドネス〉"  //PRODUCT
		],
	[
		"ST02-012", //ID
		"img/card/ST02-012.png", //SRC
		"クレッシェンド", //NAME
		"スキル", //TYPE
		"大地", //ELEMENT
		"1", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"フィールドにある自分のユニットを1枚選んでこのターンが終わるまでパワー+3000。", //JP_TEXT
		"", //TW_TRIGGER
		"選擇場上的 1 個我方單位，直到此回合結束前，該單位戰力 +3000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST02〈リアルカインドネス〉"  //PRODUCT
		],
	[
		"ST02-013", //ID
		"img/card/ST02-013.png", //SRC
		"わが師の恩", //NAME
		"スキル", //TYPE
		"大地", //ELEMENT
		"2", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"自分のリーダーレベル+1。", //JP_TEXT
		"", //TW_TRIGGER
		"我方的領袖等級 +1。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST02〈リアルカインドネス〉"  //PRODUCT
		],
	[
		"ST02-014", //ID
		"img/card/ST02-014.png", //SRC
		"プライズ", //NAME
		"スキル", //TYPE
		"大地", //ELEMENT
		"3", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"自分のデッキの上からカードを3枚公開し、その中の1枚を選んで手札に加える。残りの2枚はデッキに戻し、シャッフルする。", //JP_TEXT
		"", //TW_TRIGGER
		"從自己的牌堆頂翻開 3 張卡，從中選擇 1 張加入手牌，其餘 2 張放回牌堆並重新洗牌。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST02〈リアルカインドネス〉"  //PRODUCT
		],
	[
		"ST02-015", //ID
		"img/card/ST02-015.png", //SRC
		"アクセラレーション", //NAME
		"スキル", //TYPE
		"大地", //ELEMENT
		"4", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"トリガー / このカードをトラッシュする。フィールドにあるコスト3以下の相手のユニットを1枚選んでトラッシュする。", //JP_TRIGGER
		"自分のユニットと相手のユニットが両方あるレーンを一つ選び、そのレーンでパワーが一番低いユニットをトラッシュする。パワーが同じなら、全てトラッシュする。", //JP_TEXT
		"【Trigger】／將此卡棄置。選擇場上 1 個費用為 3 或以下的敵方單位，將其棄置。", //TW_TRIGGER
		"選擇 1 條雙方皆有單位的路徑。該路徑中戰力最低的單位棄置。若戰力相同，則全部棄置。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST02〈リアルカインドネス〉"  //PRODUCT
		],
	[
		"ST02-016", //ID
		"img/card/ST02-016.png", //SRC
		"ケブラープロテクター", //NAME
		"アイテム", //TYPE
		"大地", //ELEMENT
		"1", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"장착조건 없음<br><br>パワー+2000。", //JP_TEXT
		"", //TW_TRIGGER
		"【裝備條件：無】<br><br>戰力 +2000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST02〈リアルカインドネス〉"  //PRODUCT
		],
	[
		"ST02-017", //ID
		"img/card/ST02-017.png", //SRC
		"レアメタルヘルメット", //NAME
		"アイテム", //TYPE
		"大地", //ELEMENT
		"3", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"장착조건 4코스트이상<br><br>ヒット+1。", //JP_TEXT
		"", //TW_TRIGGER
		"【裝備條件：費用 4 以上單位】<br><br>命中 +1。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST02〈リアルカインドネス〉"  //PRODUCT
		],
	[
		"ST03-001", //ID
		"img/card/ST03-001.png", //SRC
		"モダニア", //NAME
		"リーダー", //TYPE
		"嵐", //ELEMENT
		"", //COST
		"L", //RARE
		"", //POWER
		"", //HIT
		"ピルグリム", //BELONG
		"パッシブ", //KEYWORD
		"", //JP_TRIGGER
		"서약 自分は폭풍のカードのみをデッキに入れることができる。<br><br>각성 自分のリーダーレベルが4以上の場合、このカードを裏返す。<br><br>覚醒面<br><br>패시브 フィールドにある 엑시트 を持つ自分のユニット全てのパワー+1000。", //JP_TEXT
		"", //TW_TRIGGER
		"基本面<br><br>【誓約】自己的牌組只能放入🟪屬性的卡片。<br><br>【覺醒】當自己的領袖等級達 4 以上時，翻轉此卡。<br><br>覺醒面<br><br>【被動】場上所有擁有【離場】的我方單位戰力  +1000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST03〈ヘレティック〉"  //PRODUCT
		],
	[
		"ST03-002", //ID
		"img/card/ST03-002.png", //SRC
		"デルタ", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"1", //COST
		"C", //RARE
		"2500", //POWER
		"1", //HIT
		"ベース / エリシオン", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST03〈ヘレティック〉"  //PRODUCT
		],
	[
		"ST03-003", //ID
		"img/card/ST03-003.png", //SRC
		"プリバティ", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"1", //COST
		"SR", //RARE
		"500", //POWER
		"1", //HIT
		"エフェクト / エリシオン", //BELONG
		"エグジット", //KEYWORD
		"トリガー / このカードをトラッシュする。相手の手札が3枚以上ある場合、相手は手札を1枚選んでトラッシュする。", //JP_TRIGGER
		"엑시트 相手は手札を1枚選んでトラッシュする。", //JP_TEXT
		"【Trigger】／將此卡棄置。若對手的手牌數為 3 張或以上，則對手選擇 1 張手牌棄置。", //TW_TRIGGER
		"【離場】對手選擇自己的 1 張手牌棄置。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST03〈ヘレティック〉"  //PRODUCT
		],
	[
		"ST03-004", //ID
		"img/card/ST03-004.png", //SRC
		"ユニ", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"2", //COST
		"C", //RARE
		"3500", //POWER
		"1", //HIT
		"ベース / ミシリス", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST03〈ヘレティック〉"  //PRODUCT
		],
	[
		"ST03-005", //ID
		"img/card/ST03-005.png", //SRC
		"ノベル", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"2", //COST
		"C", //RARE
		"2500", //POWER
		"1", //HIT
		"エフェクト / テトラ", //BELONG
		"エントリー", //KEYWORD
		"", //JP_TRIGGER
		"엔트리 対向ユニットがコスト1以下なら、そのユニットをトラッシュする。", //JP_TEXT
		"", //TW_TRIGGER
		"【入場】若遭遇單位費用為 1 或以下，則將該單位棄置。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST03〈ヘレティック〉"  //PRODUCT
		],
	[
		"ST03-006", //ID
		"img/card/ST03-006.png", //SRC
		"サクラ", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"2", //COST
		"R", //RARE
		"2500", //POWER
		"1", //HIT
		"エフェクト / テトラ", //BELONG
		"エグジット", //KEYWORD
		"", //JP_TRIGGER
		"엑시트 1枚ドローする。", //JP_TEXT
		"", //TW_TRIGGER
		"【離場】抽 1 張牌。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST03〈ヘレティック〉"  //PRODUCT
		],
	[
		"ST03-007", //ID
		"img/card/ST03-007.png", //SRC
		"D", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"3", //COST
		"C", //RARE
		"4000", //POWER
		"1", //HIT
		"エフェクト / エリシオン", //BELONG
		"エグジット", //KEYWORD
		"", //JP_TRIGGER
		"엑시트 道連れ(このユニットを戦闘でトラッシュした相手のユニットのコストがこのカードのコスト以下の場合、そのユニットをトラッシュする)。", //JP_TEXT
		"", //TW_TRIGGER
		"【離場】共滅（當此單位因戰鬥遭敵方單位棄置時，若該敵方單位的費用小於或等於此單位，則該單位也一併棄置。）", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST03〈ヘレティック〉"  //PRODUCT
		],
	[
		"ST03-008", //ID
		"img/card/ST03-008.png", //SRC
		"エクシア", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"4", //COST
		"C", //RARE
		"5000", //POWER
		"2", //HIT
		"エフェクト / テトラ", //BELONG
		"パッシブ", //KEYWORD
		"", //JP_TRIGGER
		"패시브 フィールドにある엑시트を持つ自分のユニット全てのパワー+1000。", //JP_TEXT
		"", //TW_TRIGGER
		"【被動】場上所有具有【離場】的我方單位戰力 +1000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST03〈ヘレティック〉"  //PRODUCT
		],
	[
		"ST03-009", //ID
		"img/card/ST03-009.png", //SRC
		"メイデン", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"5", //COST
		"C", //RARE
		"6500", //POWER
		"2", //HIT
		"ベース / エリシオン", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST03〈ヘレティック〉"  //PRODUCT
		],
	[
		"ST03-010", //ID
		"img/card/ST03-010.png", //SRC
		"ロザンナ", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"6", //COST
		"R", //RARE
		"6500", //POWER
		"2", //HIT
		"エフェクト / テトラ", //BELONG
		"エグジット", //KEYWORD
		"トリガー / このカードをトラッシュする。相手の手札が3枚以上ある場合、相手は手札を1枚選んでトラッシュする。", //JP_TRIGGER
		"엑시트 自分のトラッシュゾーンから 엑시트 を持つコスト2以下のユニットカードを1枚選んで手札に加える。", //JP_TEXT
		"【Trigger】／將此卡棄置。若對手的手牌為 3 張或以上，則對手選擇 1 張手牌棄置。", //TW_TRIGGER
		"【離場】從自己的棄置區中，選擇 1 張具有【離場】且費用為 2 或以下的單位卡，加入自己的手牌。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST03〈ヘレティック〉"  //PRODUCT
		],
	[
		"ST03-011", //ID
		"img/card/ST03-011.png", //SRC
		"モダニア", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"7", //COST
		"SR", //RARE
		"6500", //POWER
		"3", //HIT
		"エフェクト / ピルグリム", //BELONG
		"エントリー", //KEYWORD
		"トリガー / このカードを自分の手札に加える。", //JP_TRIGGER
		"엔트리 自分の手札を全てトラッシュできる。2枚以上トラッシュしたなら、対向ユニットをトラッシュする。", //JP_TEXT
		"【Trigger】／將此卡加入自己的手牌。", //TW_TRIGGER
		"【入場】可以將自己的所有手牌棄置。若以此效果棄置了 2 張以上手牌，則棄置遭遇單位。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST03〈ヘレティック〉"  //PRODUCT
		],
	[
		"ST03-012", //ID
		"img/card/ST03-012.png", //SRC
		"奇襲", //NAME
		"スキル", //TYPE
		"嵐", //ELEMENT
		"1", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"自分の手札を1枚選んでトラッシュする。その後、相手は手札を1枚選んでトラッシュする。", //JP_TEXT
		"", //TW_TRIGGER
		"選擇自己的 1 張手牌棄置，然後對手選擇 1 張手牌棄置。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST03〈ヘレティック〉"  //PRODUCT
		],
	[
		"ST03-013", //ID
		"img/card/ST03-013.png", //SRC
		"黒化", //NAME
		"スキル", //TYPE
		"嵐", //ELEMENT
		"2", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"自分の手札からユニットカードを1枚選んでトラッシュする。そのユニットカードのコストより低いコストを持つ、フィールドにあるユニットを1枚選んでトラッシュする。", //JP_TEXT
		"", //TW_TRIGGER
		"從自己的手牌中選擇 1 張單位卡棄置。接著，選擇場上 1 個費用低於該單位卡的單位棄置。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST03〈ヘレティック〉"  //PRODUCT
		],
	[
		"ST03-014", //ID
		"img/card/ST03-014.png", //SRC
		"センスシェアリング", //NAME
		"スキル", //TYPE
		"嵐", //ELEMENT
		"3", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"フィールドにある自分のユニットを1枚選んでトラッシュする。その後、2枚ドローする。", //JP_TEXT
		"", //TW_TRIGGER
		"選擇場上 1 個我方單位棄置，抽 2 張牌。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST03〈ヘレティック〉"  //PRODUCT
		],
	[
		"ST03-015", //ID
		"img/card/ST03-015.png", //SRC
		"かかって来い！", //NAME
		"スキル", //TYPE
		"嵐", //ELEMENT
		"4", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"トリガー / このカードをトラッシュする。自分のトラッシュゾーンから 엑시트 を持つユニットカードを1枚選んで手札に加える。", //JP_TRIGGER
		"フィールドにある自分のユニットを1枚選んでそのユニットと対向ユニットを全てトラッシュする。", //JP_TEXT
		"【Trigger】／將此卡棄置。從自己的棄置區中選擇 1 張具有【離場】的單位卡，加入手牌。", //TW_TRIGGER
		"選擇場上 1 個我方單位棄置。將該單位與其遭遇單位一併棄置。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST03〈ヘレティック〉"  //PRODUCT
		],
	[
		"ST03-016", //ID
		"img/card/ST03-016.png", //SRC
		"ケブラーベスト", //NAME
		"アイテム", //TYPE
		"嵐", //ELEMENT
		"2", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"ディフェンダー", //KEYWORD
		"", //JP_TRIGGER
		"장착조건 없음<br><br>パワー+3000。<br><br>디펜더 自壊(このユニットが相手の攻撃を防御したなら、その攻撃を終了させ、このユニットをトラッシュする)。", //JP_TEXT
		"", //TW_TRIGGER
		"【裝備條件：無】<br><br>戰力 +3000。<br><br>【防禦者】終結（當此單位進行防禦宣言時，立即終止本次攻擊，並將此單位棄置。）", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST03〈ヘレティック〉"  //PRODUCT
		],
	[
		"ST03-017", //ID
		"img/card/ST03-017.png", //SRC
		"レアメタルアームガード", //NAME
		"アイテム", //TYPE
		"嵐", //ELEMENT
		"2", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"エグジット", //KEYWORD
		"", //JP_TRIGGER
		"장착조건 없음<br><br>道連れ(このユニットを戦闘でトラッシュした相手のユニットのコストがこのカードのコスト以下の場合、そのユニットをトラッシュする)。", //JP_TEXT
		"", //TW_TRIGGER
		"【裝備條件：無】<br><br>【離場】共滅（當此單位因戰鬥遭敵方單位棄置時，若該敵方單位的費用小於或等於此單位，則該單位也一併棄置。）", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST03〈ヘレティック〉"  //PRODUCT
		],
	[
		"BT01-001", //ID
		"img/card/BT01-001.png", //SRC
		"レッドフード", //NAME
		"リーダー", //TYPE
		"炎", //ELEMENT
		"", //COST
		"L", //RARE
		"", //POWER
		"", //HIT
		"ピルグリム", //BELONG
		"パッシブ", //KEYWORD
		"", //JP_TRIGGER
		"基本面<br><br>서약 自分は화염のカードのみをデッキに入れることができる。<br><br>각성 自分のリーダーレベルが6以上の場合、このカードを裏返す。<br><br>覚醒面<br><br>패시브 フィールドにある 어태커 を持つ自分のユニット全ては自分のターンの間、パワー+2000。", //JP_TEXT
		"", //TW_TRIGGER
		"基本面<br><br>【誓約】自己的牌組只能放入🟥屬性的卡片。<br><br>【覺醒】當自己的領袖等級達 6 以上時，翻轉此卡。<br><br>覺醒面<br><br>【被動】我方回合期間，場上所有擁有【攻擊者】的我方單位戰力 +2000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉"  //PRODUCT
		],
	[
		"BT01-002", //ID
		"img/card/BT01-002.png", //SRC
		"ネオン‐ブリングバレット", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"1", //COST
		"C", //RARE
		"2000", //POWER
		"1", //HIT
		"エフェクト / エリシオン", //BELONG
		"アタッカー", //KEYWORD
		"", //JP_TRIGGER
		"어태커 この攻撃が終わるまでパワー+2000。", //JP_TEXT
		"", //TW_TRIGGER
		"【攻擊者】直到本次攻擊結束為止，戰力 +2000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉"  //PRODUCT
		],
	[
		"BT01-003", //ID
		"img/card/BT01-003.png", //SRC
		"クロウ", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"1", //COST
		"C", //RARE
		"3000", //POWER
		"1", //HIT
		"ベース / ミシリス", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉"  //PRODUCT
		],
	[
		"BT01-004", //ID
		"img/card/BT01-004.png", //SRC
		"ノイズ‐クラシックディーバ", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"1", //COST
		"R", //RARE
		"1500", //POWER
		"1", //HIT
		"エフェクト / テトラ", //BELONG
		"アタッカー", //KEYWORD
		"", //JP_TRIGGER
		"어태커 貫通[1](このユニットが攻撃した戦闘で相手のユニットをトラッシュしたなら、相手に1ダメージを与える)。", //JP_TEXT
		"", //TW_TRIGGER
		"【攻擊者】貫通〔1〕（當此單位攻擊並以戰鬥使敵方單位棄置時，對對手造成 1 點傷害。）", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉"  //PRODUCT
		],
	[
		"BT01-005", //ID
		"img/card/BT01-005.png", //SRC
		"ラピ‐クラシックバカンス", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"2", //COST
		"R", //RARE
		"5000", //POWER
		"1", //HIT
		"エフェクト / エリシオン", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"バーサーカー(このユニットは攻撃可能な状態であれば必ず攻撃しなければならない)。", //JP_TEXT
		"", //TW_TRIGGER
		"【被動】狂戰士（此單位若可攻擊，則必須攻擊。）", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉"  //PRODUCT
		],
	[
		"BT01-006", //ID
		"img/card/BT01-006.png", //SRC
		"アニス：スパークリングサマー", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"2", //COST
		"SR", //RARE
		"2500", //POWER
		"1", //HIT
		"エフェクト / テトラ", //BELONG
		"アタッカー", //KEYWORD
		"トリガー / このカードをトラッシュする。フィールドにある相手のユニットを1枚選んでこのターンが終わるまでパワー-5000。", //JP_TRIGGER
		"어태커 この攻撃が終わるまでパワー+2000。<br><br>어태커 略奪[1](このユニットが攻撃した戦闘で相手のユニットをトラッシュしたなら、1枚ドローする)。", //JP_TEXT
		"【Trigger】／將此卡棄置。選擇場上1個敵方單位，直到此回合結束為止，該單位力量 -5000。", //TW_TRIGGER
		"【攻擊者】直到本次攻擊結束為止，戰力 +2000。<br><br>【攻擊者】掠奪〔1〕（當此單位攻擊並以戰鬥使敵方單位棄置時，抽 1 張牌。）", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉"  //PRODUCT
		],
	[
		"BT01-007", //ID
		"img/card/BT01-007.png", //SRC
		"クレイ", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"2", //COST
		"C", //RARE
		"4000", //POWER
		"1", //HIT
		"ベース / テトラ", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉"  //PRODUCT
		],
	[
		"BT01-008", //ID
		"img/card/BT01-008.png", //SRC
		"ボリューム", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"3", //COST
		"C", //RARE
		"4000", //POWER
		"1", //HIT
		"エフェクト / テトラ", //BELONG
		"パッシブ", //KEYWORD
		"", //JP_TRIGGER
		"패시브 フィールドにある 어태커 貫通を持つ自分のユニット全てのパワー+1500。", //JP_TEXT
		"", //TW_TRIGGER
		"【被動】場上所有具有「 【攻擊者】貫通 」的我方單位戰力 +1500。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉"  //PRODUCT
		],
	[
		"BT01-009", //ID
		"img/card/BT01-009.png", //SRC
		"ベイ", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"3", //COST
		"C", //RARE
		"4500", //POWER
		"1", //HIT
		"エフェクト / テトラ", //BELONG
		"アタッカー", //KEYWORD
		"", //JP_TRIGGER
		"어태커 この攻撃が終わるまでパワー+1000。", //JP_TEXT
		"", //TW_TRIGGER
		"【攻擊者】直到本次攻擊結束為止，戰力 +1000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉"  //PRODUCT
		],
	[
		"BT01-010", //ID
		"img/card/BT01-010.png", //SRC
		"アリア", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"3", //COST
		"C", //RARE
		"5000", //POWER
		"1", //HIT
		"ベース / テトラ", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉"  //PRODUCT
		],
	[
		"BT01-011", //ID
		"img/card/BT01-011.png", //SRC
		"ネオン：ブルーオーシャン", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"4", //COST
		"R", //RARE
		"4000", //POWER
		"2", //HIT
		"エフェクト / エリシオン", //BELONG
		"アクティブ", //KEYWORD
		"", //JP_TRIGGER
		"액티브메인 フィールドにある相手のユニットを1枚選んでこのターンが終わるまでパワー-1500。", //JP_TEXT
		"", //TW_TRIGGER
		"【主動：主階段】選擇場上 1 個敵方單位，直到此回合結束為止，該單位戰力 -1500。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉"  //PRODUCT
		],
	[
		"BT01-012", //ID
		"img/card/BT01-012.png", //SRC
		"エマ‐ダーリンレッド", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"4", //COST
		"C", //RARE
		"5000", //POWER
		"2", //HIT
		"エフェクト / エリシオン", //BELONG
		"エントリー", //KEYWORD
		"", //JP_TRIGGER
		"엔트리 フィールドにある自分のユニット全てはこのターンが終わるまで「 어태커 この攻撃が終わるまでパワー+1000」を得る。", //JP_TEXT
		"", //TW_TRIGGER
		"【入場】直到此回合結束為止，我方場上所有單位獲得「 【攻擊者】直到本次攻擊結束為止，戰力 +1000 」。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉"  //PRODUCT
		],
	[
		"BT01-013", //ID
		"img/card/BT01-013.png", //SRC
		"ジャッカル", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"4", //COST
		"C", //RARE
		"5500", //POWER
		"2", //HIT
		"エフェクト / ミシリス", //BELONG
		"アタッカー", //KEYWORD
		"", //JP_TRIGGER
		"어태커 この攻撃が終わるまでパワー+1000。", //JP_TEXT
		"", //TW_TRIGGER
		"【攻擊者】直到本次攻擊結束為止，戰力 +1000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉"  //PRODUCT
		],
	[
		"BT01-014", //ID
		"img/card/BT01-014.png", //SRC
		"紅蓮：ブラックシャドウ", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"4", //COST
		"SR", //RARE
		"7500", //POWER
		"2", //HIT
		"エフェクト / ピルグリム", //BELONG
		"", //KEYWORD
		"トリガー / このカードをトラッシュする。自分のトラッシュゾーンからコスト2以下のユニットカードを1枚選んで手札に加える。", //JP_TRIGGER
		"バーサーカー(このユニットは攻撃可能な状態であれば必ず攻撃しなければならない)。", //JP_TEXT
		"【Trigger】／將此卡棄置。從自己的棄置區中選擇 1 張費用為 2 或以下的單位卡，加入自己的手牌。", //TW_TRIGGER
		"【被動】狂戰士（此單位若可攻擊，則必須攻擊。）", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉"  //PRODUCT
		],
	[
		"BT01-015", //ID
		"img/card/BT01-015.png", //SRC
		"ノワール‐ブラックラビット", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"5", //COST
		"R", //RARE
		"4500", //POWER
		"2", //HIT
		"エフェクト / テトラ", //BELONG
		"エントリー", //KEYWORD
		"", //JP_TRIGGER
		"엔트리 このターンが終わるまで対向ユニットのパワー-4000。", //JP_TEXT
		"", //TW_TRIGGER
		"【入場】直到此回合結束為止，遭遇單位的戰力 -4000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉"  //PRODUCT
		],
	[
		"BT01-016", //ID
		"img/card/BT01-016.png", //SRC
		"スノーホワイト：イノセントデイズ", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"6", //COST
		"C", //RARE
		"7000", //POWER
		"2", //HIT
		"エフェクト / ピルグリム", //BELONG
		"アタッカー", //KEYWORD
		"", //JP_TRIGGER
		"어태커 この攻撃が終わるまでパワー+2000。", //JP_TEXT
		"", //TW_TRIGGER
		"【攻擊者】直到本次攻擊結束為止，戰力 +2000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉"  //PRODUCT
		],
	[
		"BT01-017", //ID
		"img/card/BT01-017.png", //SRC
		"バイパー‐シャイン・オブ・ラブ", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"6", //COST
		"SR", //RARE
		"5000", //POWER
		"2", //HIT
		"エフェクト / テトラ", //BELONG
		"エントリー", //KEYWORD
		"", //JP_TRIGGER
		"엔트리 対向ユニットのパワーはこのターンが終わるまで1000になる。", //JP_TEXT
		"", //TW_TRIGGER
		"【入場】直到此回合結束為止，遭遇單位的戰力變為 1000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉"  //PRODUCT
		],
	[
		"BT01-018", //ID
		"img/card/BT01-018.png", //SRC
		"ブラン‐ホワイトラビット", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"7", //COST
		"R", //RARE
		"7000", //POWER
		"3", //HIT
		"エフェクト / テトラ", //BELONG
		"パッシブ", //KEYWORD
		"", //JP_TRIGGER
		"패시브 フィールドにある 어태커 を持つ自分のユニット全てのパワー+2000。", //JP_TEXT
		"", //TW_TRIGGER
		"【被動】場上所有具有【攻擊者】的我方單位戰力 +2000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉"  //PRODUCT
		],
	[
		"BT01-019", //ID
		"img/card/BT01-019.png", //SRC
		"レッドフード", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"8", //COST
		"UR", //RARE
		"7000", //POWER
		"3", //HIT
		"エフェクト / ピルグリム", //BELONG
		"エントリー", //KEYWORD
		"トリガー / このカードを自分の手札に加える。", //JP_TRIGGER
		"엔트리 フィールドにある自分のユニット全てはこのターンが終わるまで 어태커 貫通[1](このユニットが攻撃した戦闘で相手のユニットをトラッシュしたなら、相手に1ダメージを与える)を得る。", //JP_TEXT
		"【Trigger】／將此卡加入自己的手牌。", //TW_TRIGGER
		"【入場】直到此回合結束為止，場上所有我方單位獲得「 【攻擊者】貫通〔1〕（當此單位攻擊並以戰鬥使敵方單位棄置時，對對手造成 1 點傷害） 」。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉"  //PRODUCT
		],
	[
		"BT01-020", //ID
		"img/card/BT01-020.png", //SRC
		"ワイルドトゥース", //NAME
		"スキル", //TYPE
		"炎", //ELEMENT
		"1", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"フィールドにある 어태커 を持つ自分のユニットを1枚選ぶ。そのユニットはこのターンが終わるまで 어태커 貫通[1](このユニットが攻撃した戦闘で相手のユニットをトラッシュしたなら、相手に1ダメージを与える)を得る。", //JP_TEXT
		"", //TW_TRIGGER
		"選擇場上 1 個擁有【攻擊者】的我方單位。直到此回合結束為止，該單位獲得「【攻擊者】貫通〔1〕（當此單位攻擊並以戰鬥使敵方單位棄置時，對對手造成 1 點傷害。）」", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉"  //PRODUCT
		],
	[
		"BT01-021", //ID  
		"img/card/BT01-021.png", //SRC
		"フォーメーションF.F", //NAME  
		"スキル", //TYPE  
		"炎", //ELEMENT  
		"2", //COST  
		"C", //RARE  
		"", //POWER  
		"", //HIT  
		"", //BELONG  
		"", //KEYWORD  
		"", //JP_TRIGGER  
		"フィールドにある相手のユニット全てはこのターンが終わるまでパワー-1000。", //JP_TEXT  
		"", //TW_TRIGGER
		"直到此回合結束為止，場上所有敵方單位的戰力 -1000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉" //PRODUCT
		],
	[
		"BT01-022", //ID  
		"img/card/BT01-022.png", //SRC
		"圧倒", //NAME  
		"スキル", //TYPE  
		"炎", //ELEMENT  
		"3", //COST  
		"C", //RARE  
		"", //POWER  
		"", //HIT  
		"", //BELONG  
		"", //KEYWORD  
		"", //JP_TRIGGER  
		"フィールドにある相手のユニットを2枚まで選んでこのターンが終わるまでパワー-2000。", //JP_TEXT  
		"", //TW_TRIGGER
		"選擇最多 2 個場上的敵方單位。直到此回合結束為止，這些單位的戰力 -2000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉" //PRODUCT
		],
	[
		"BT01-023", //ID  
		"img/card/BT01-023.png", //SRC
		"チアアップトゥギャザー", //NAME  
		"スキル", //TYPE  
		"炎", //ELEMENT  
		"3", //COST  
		"C", //RARE  
		"", //POWER  
		"", //HIT  
		"", //BELONG  
		"", //KEYWORD  
		"", //JP_TRIGGER  
		"フィールドにある 어태커 を持つ自分のユニット全てはこのターンが終わるまでパワー+2500。", //JP_TEXT  
		"", //TW_TRIGGER
		"場上所有具有【攻擊者】的我方單位，直到此回合結束為止，戰力 +2500。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉" //PRODUCT
		],
	[
		"BT01-024", //ID  
		"img/card/BT01-024.png", //SRC
		"フィナーレ", //NAME  
		"スキル", //TYPE  
		"炎", //ELEMENT  
		"3", //COST  
		"R", //RARE  
		"", //POWER  
		"", //HIT  
		"", //BELONG  
		"", //KEYWORD  
		"", //JP_TRIGGER  
		"フィールドにある相手のユニットを1枚選んでこのターンが終わるまでパワー-3000。この効果でそのユニットをトラッシュしたなら、1枚ドローする。", //JP_TEXT  
		"", //TW_TRIGGER
		"選擇場上 1 個敵方單位。直到此回合結束為止，戰力 -3000。若該單位因此效果而遭棄置，抽 1 張牌。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉" //PRODUCT
		],
	[
		"BT01-025", //ID  
		"img/card/BT01-025.png", //SRC
		"合流", //NAME  
		"スキル", //TYPE  
		"炎", //ELEMENT  
		"4", //COST  
		"C", //RARE  
		"", //POWER  
		"", //HIT  
		"", //BELONG  
		"", //KEYWORD  
		"", //JP_TRIGGER  
		"自分のトラッシュゾーンから 어태커 を持つユニットカードを1枚選んで手札に加える。", //JP_TEXT  
		"", //TW_TRIGGER
		"從自己的棄置區中選擇 1 個擁有【攻擊者】的單位卡，加入自己的手牌。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉" //PRODUCT
		],
	[
		"BT01-026", //ID  
		"img/card/BT01-026.png", //SRC
		"ガッデシアムグローブ", //NAME  
		"アイテム", //TYPE  
		"炎", //ELEMENT  
		"2", //COST  
		"C", //RARE  
		"", //POWER  
		"", //HIT  
		"", //BELONG  
		"アタッカー", //KEYWORD  
		"トリガー / このカードを自分の手札に加える。", //JP_TRIGGER  
		"장착조건 없음<br><br>어태커 貫通[1](このユニットが攻撃した戦闘で相手のユニットをトラッシュしたなら、相手に1ダメージを与える)。", //JP_TEXT  
		"【Trigger】／將此卡加入自己的手牌。", //TW_TRIGGER
		"【裝備條件：無】<br><br>【攻擊者】貫通〔1〕（當此單位攻擊並以戰鬥使敵方單位棄置時，對對手造成 1 點傷害。）", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉" //PRODUCT
		],
	[
		"BT01-027", //ID  
		"img/card/BT01-027.png", //SRC
		"ノルンコードゴーグル", //NAME  
		"アイテム", //TYPE  
		"炎", //ELEMENT  
		"3", //COST  
		"C", //RARE  
		"", //POWER  
		"", //HIT  
		"", //BELONG  
		"アタッカー", //KEYWORD  
		"", //JP_TRIGGER  
		"장착조건 없음<br><br>어태커 この攻撃が終わるまでパワー+2000。<br><br>어태커 略奪[1](このユニットが攻撃した戦闘で相手のユニットをトラッシュしたなら、1枚ドローする)。", //JP_TEXT  
		"", //TW_TRIGGER
		"【裝備條件：無】<br><br>【攻擊者】直到本次攻擊結束為止，戰力 +2000。<br><br>【攻擊者】掠奪〔1〕（當此單位攻擊並以戰鬥使敵方單位棄置時，抽 1 張牌。）", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉" //PRODUCT
		],
	[
		"BT01-028", //ID
		"img/card/BT01-028.png", //SRC
		"紅蓮", //NAME
		"リーダー", //TYPE
		"大地", //ELEMENT
		"", //COST
		"L", //RARE
		"", //POWER
		"", //HIT
		"ピルグリム", //BELONG
		"パッシブ", //KEYWORD
		"", //JP_TRIGGER
		"基本面<br><br>서약 自分は대지のカードのみをデッキに入れることができる。<br><br>각성 自分のリーダーレベルが5以上の場合、このカードを裏返す。<br><br>覚醒面<br><br>패시브 フィールドにある《ベース》を持つ自分のユニット全てのパワー+1000。", //JP_TEXT
		"", //TW_TRIGGER
		"基本面<br><br>【誓約】自己的牌組只能放入🟩屬性的卡片。<br><br>【覺醒】當自己的領袖等級達 5 以上時，翻轉此卡。<br><br>覺醒面<br><br>【被動】場上所有屬於《基礎型》的我方單位戰力 +1000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉"  //PRODUCT
		],
	[
		"BT01-029", //ID  
		"img/card/BT01-029.png", //SRC
		"ベロータ", //NAME  
		"ユニット", //TYPE  
		"大地", //ELEMENT  
		"1", //COST  
		"C", //RARE  
		"3000", //POWER  
		"1", //HIT  
		"エフェクト / テトラ", //BELONG  
		"エントリー", //KEYWORD  
		"", //JP_TRIGGER  
		"엔트리 相手のターンが終わるまでパワー+1000。", //JP_TEXT  
		"", //TW_TRIGGER
		"【入場】直到對手回合結束為止，戰力 +1000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉" //PRODUCT
		],
	[
		"BT01-030", //ID  
		"img/card/BT01-030.png", //SRC
		"ミカ：スノーバディ", //NAME  
		"ユニット", //TYPE  
		"大地", //ELEMENT  
		"1", //COST  
		"C", //RARE  
		"2000", //POWER  
		"1", //HIT  
		"エフェクト / テトラ", //BELONG  
		"戦線維持", //KEYWORD  
		"", //JP_TRIGGER  
		"戦線維持[パワー+3000](自分の全てのユニットゾーンにユニットがある場合、パワー+3000)。", //JP_TEXT  
		"", //TW_TRIGGER
		"【被動】戰線構築〔戰力+3000〕（若自己所有的單位區皆有單位存在時，戰力 +3000。）", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉" //PRODUCT
		],
	[
		"BT01-031", //ID  
		"img/card/BT01-031.png", //SRC
		"エヌ：ミラクルフェアリー", //NAME  
		"ユニット", //TYPE  
		"大地", //ELEMENT  
		"1", //COST  
		"C", //RARE  
		"3500", //POWER  
		"1", //HIT  
		"ベース / ミシリス", //BELONG  
		"", //KEYWORD  
		"", //JP_TRIGGER  
		"", //JP_TEXT  
		"", //TW_TRIGGER
		"", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉" //PRODUCT
		],
	[
		"BT01-032", //ID  
		"img/card/BT01-032.png", //SRC
		"シン", //NAME  
		"ユニット", //TYPE  
		"大地", //ELEMENT  
		"2", //COST  
		"C", //RARE  
		"4000", //POWER  
		"1", //HIT  
		"エフェクト / ミシリス", //BELONG  
		"パッシブ", //KEYWORD  
		"", //JP_TRIGGER  
		"패시브 フィールドにある《ベース》を持つ自分のユニット1枚につき、パワー+500。", //JP_TEXT  
		"", //TW_TRIGGER
		"【被動】此單位的戰力提升值等同於我方場上屬於《基礎型》的單位數 ×500。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉" //PRODUCT
		],
	[
		"BT01-033", //ID  
		"img/card/BT01-033.png", //SRC
		"ドラー‐ダークローズ", //NAME  
		"ユニット", //TYPE  
		"大地", //ELEMENT  
		"2", //COST  
		"R", //RARE  
		"2500", //POWER  
		"1", //HIT  
		"エフェクト / テトラ", //BELONG  
		"エントリー", //KEYWORD  
		"", //JP_TRIGGER  
		"엔트리 このターンが終わるまでヒット+1。", //JP_TEXT  
		"", //TW_TRIGGER
		"【入場】直到此回合結束為止，命中 +1。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉" //PRODUCT
		],
	[
		"BT01-034", //ID  
		"img/card/BT01-034.png", //SRC
		"ギルティ‐ディスビリーフウェーブ", //NAME  
		"ユニット", //TYPE  
		"大地", //ELEMENT  
		"2", //COST  
		"SR", //RARE  
		"5500", //POWER  
		"1", //HIT  
		"ベース / ミシリス", //BELONG  
		"", //KEYWORD  
		"トリガー / このカードを自分の手札に加える。", //JP_TRIGGER  
		"", //JP_TEXT  
		"【Trigger】／將此卡加入自己的手牌。", //TW_TRIGGER
		"", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉" //PRODUCT
		],
	[
		"BT01-035", //ID  
		"img/card/BT01-035.png", //SRC
		"ソリン", //NAME  
		"ユニット", //TYPE  
		"大地", //ELEMENT  
		"3", //COST  
		"C", //RARE  
		"4500", //POWER  
		"1", //HIT  
		"エフェクト / エリシオン", //BELONG  
		"アタッカー", //KEYWORD  
		"", //JP_TRIGGER  
		"어태커 突破[コスト1以下](コスト1以下の相手のユニットはこのユニットの攻撃を防御できない)。", //JP_TEXT  
		"", //TW_TRIGGER
		"【攻擊者】突破〔費用 1 以下〕（費用為 1 或以下的敵方單位不能防禦此單位的攻擊。）", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉" //PRODUCT
		],
	[
		"BT01-036", //ID  
		"img/card/BT01-036.png", //SRC
		"クエンシー", //NAME  
		"ユニット", //TYPE  
		"大地", //ELEMENT  
		"3", //COST  
		"C", //RARE  
		"3500", //POWER  
		"1", //HIT  
		"エフェクト / ミシリス", //BELONG  
		"パッシブ", //KEYWORD  
		"", //JP_TRIGGER  
		"패시브 フィールドにある《ベース》を持つ自分のユニット全てのパワー+2000。", //JP_TEXT  
		"", //TW_TRIGGER
		"【被動】場上所有屬於《基礎型》的我方單位戰力 +2000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉" //PRODUCT
		],
	[
		"BT01-037", //ID  
		"img/card/BT01-037.png", //SRC
		"ディーゼル‐ミッドナイト・ストロベリー", //NAME  
		"ユニット", //TYPE  
		"大地", //ELEMENT  
		"3", //COST  
		"R", //RARE  
		"4500", //POWER  
		"1", //HIT  
		"エフェクト / エリシオン", //BELONG  
		"戦線維持", //KEYWORD  
		"", //JP_TRIGGER  
		"戦線維持[ヒット+1](自分の全てのユニットゾーンにユニットがある場合、ヒット+1)。", //JP_TEXT  
		"", //TW_TRIGGER
		"【被動】戰線構築〔命中 +1〕（若自己所有的單位區皆有單位存在時，命中 +1。）", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉" //PRODUCT
		],
	[
		"BT01-038", //ID  
		"img/card/BT01-038.png", //SRC
		"ルピー", //NAME  
		"ユニット", //TYPE  
		"大地", //ELEMENT  
		"4", //COST  
		"C", //RARE  
		"4000", //POWER  
		"2", //HIT  
		"エフェクト / テトラ", //BELONG  
		"アクティブ", //KEYWORD  
		"", //JP_TRIGGER  
		"액티브메인 自分の手札を1枚選んでトラッシュする。その後、フィールドにある自分のユニットを1枚選び、このターンが終わるまでパワー+4000。", //JP_TEXT  
		"", //TW_TRIGGER
		"【主動：主階段】選擇自己的 1 張手牌棄置。接著，選擇場上 1 個我方單位，直到此回合結束為止，戰力 +4000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉" //PRODUCT
		],
	[
		"BT01-039", //ID  
		"img/card/BT01-039.png", //SRC
		"スノーホワイト‐ホワイトナイト", //NAME  
		"ユニット", //TYPE  
		"大地", //ELEMENT  
		"4", //COST  
		"R", //RARE  
		"5000", //POWER  
		"2", //HIT  
		"エフェクト / ピルグリム", //BELONG  
		"エントリー", //KEYWORD  
		"", //JP_TRIGGER  
		"엔트리 相手のターンが終わるまでパワー+3000。", //JP_TEXT  
		"", //TW_TRIGGER
		"【入場】直到對手回合結束為止，戰力 +3000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉" //PRODUCT
		],
	[
		"BT01-040", //ID  
		"img/card/BT01-040.png", //SRC
		"ルピー：ウィンターショッパー", //NAME  
		"ユニット", //TYPE  
		"大地", //ELEMENT  
		"4", //COST  
		"SR", //RARE  
		"4000", //POWER  
		"2", //HIT  
		"エフェクト / テトラ", //BELONG  
		"パッシブ, レベルリンク", //KEYWORD  
		"", //JP_TRIGGER  
		"패시브 自分のリーダーレベル1につき、パワー+500。<br><br>レベルリンク[10: ヒット+1](自分のリーダーレベルが10以上の場合、ヒット+1)。", //JP_TEXT  
		"", //TW_TRIGGER
		"【被動】此單位的戰力提升值等同於自身領袖等級 ×500 。<br><br>【被動】等級連結〔10：命中 +1〕（若我方領袖等級達10以上，則此單位命中+1。）", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉" //PRODUCT
		],
	[
		"BT01-041", //ID  
		"img/card/BT01-041.png", //SRC
		"ヤン‐サンライズマーケット", //NAME  
		"ユニット", //TYPE  
		"大地", //ELEMENT  
		"5", //COST  
		"C", //RARE  
		"6500", //POWER  
		"2", //HIT  
		"エフェクト / テトラ", //BELONG  
		"エントリー", //KEYWORD  
		"", //JP_TRIGGER  
		"엔트리 フィールドにある自分のユニットを1枚選んでこのターンが終わるまでパワー+2000。", //JP_TEXT  
		"", //TW_TRIGGER
		"【入場】選擇場上 1 個我方單位，直到此回合結束為止，該單位戰力 +2000", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉" //PRODUCT
		],
	[
		"BT01-042", //ID  
		"img/card/BT01-042.png", //SRC
		"ナガ", //NAME  
		"ユニット", //TYPE  
		"大地", //ELEMENT  
		"5", //COST  
		"R", //RARE  
		"7500", //POWER  
		"2", //HIT  
		"ベース / ミシリス", //BELONG  
		"", //KEYWORD  
		"", //JP_TRIGGER  
		"", //JP_TEXT  
		"", //TW_TRIGGER
		"", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉" //PRODUCT
		],
	[
		"BT01-043", //ID  
		"img/card/BT01-043.png", //SRC
		"ティア", //NAME  
		"ユニット", //TYPE  
		"大地", //ELEMENT  
		"6", //COST  
		"R", //RARE  
		"8500", //POWER  
		"2", //HIT  
		"ベース / ミシリス", //BELONG  
		"", //KEYWORD  
		"", //JP_TRIGGER  
		"", //JP_TEXT  
		"", //TW_TRIGGER
		"", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉" //PRODUCT
		],
	[
		"BT01-044", //ID  
		"img/card/BT01-044.png", //SRC
		"ラプンツェル", //NAME  
		"ユニット", //TYPE  
		"大地", //ELEMENT  
		"6", //COST  
		"SR", //RARE  
		"8000", //POWER  
		"2", //HIT  
		"エフェクト / ピルグリム", //BELONG  
		"エントリー", //KEYWORD  
		"トリガー / このカードをトラッシュする。自分のリーダーレベル+1。", //JP_TRIGGER  
		"엔트리 自分のデッキの上から3枚を公開し、その中の《ベース》を持つユニットカード1枚を手札に加える。残りはデッキに戻し、シャッフルする。", //JP_TEXT  
		"【Trigger】／將此卡棄置。自己的領袖等級 +1。", //TW_TRIGGER
		"【入場】從自己的牌堆頂部翻開 3 張卡，從中選擇 1 張屬於《基礎型》的單位卡加入手牌，其餘 2 張放回牌堆並重新洗牌。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉" //PRODUCT
		],
	[
		"BT01-045", //ID  
		"img/card/BT01-045.png", //SRC
		"ブリッド‐ブラックムーン", //NAME  
		"ユニット", //TYPE  
		"大地", //ELEMENT  
		"7", //COST  
		"C", //RARE  
		"7500", //POWER  
		"3", //HIT  
		"エフェクト / エリシオン", //BELONG  
		"パッシブ", //KEYWORD  
		"", //JP_TRIGGER  
		"패시브 フィールドにあるコスト1の自分のユニット全てのパワー+2000。", //JP_TEXT  
		"", //TW_TRIGGER
		"【被動】場上所有費用為 1 的我方單位戰力 +2000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉" //PRODUCT
		],
	[
		"BT01-046", //ID  
		"img/card/BT01-046.png", //SRC
		"紅蓮", //NAME  
		"ユニット", //TYPE  
		"大地", //ELEMENT  
		"8", //COST  
		"UR", //RARE  
		"8000", //POWER  
		"3", //HIT  
		"エフェクト / ピルグリム", //BELONG  
		"エントリー", //KEYWORD  
		"トリガー / このカードを自分の手札に加える。", //JP_TRIGGER  
		"엔트리 フィールドにある《ベース》を持つ自分のユニットを1枚選ぶ。そのユニットはこのターンが終わるまで 어태커突破[コスト3以下](コスト3以下の相手のユニットはこのユニットの攻撃を防御できない)を得る。", //JP_TEXT  
		"【Trigger】／將此卡加入自己的手牌。", //TW_TRIGGER
		"【入場】選擇場上 1 個屬於《基礎型》的我方單位。直到此回合結束為止，該單位獲得「 【攻擊者】突破〔費用 3 以下〕（費用為 3 或以下的敵方單位不能防禦此單位的攻擊）」", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉" //PRODUCT
		],
	[
		"BT01-047", //ID  
		"img/card/BT01-047.png", //SRC
		"純白の意志", //NAME  
		"スキル", //TYPE  
		"大地", //ELEMENT  
		"1", //COST  
		"C", //RARE  
		"", //POWER  
		"", //HIT  
		"", //BELONG  
		"", //KEYWORD  
		"", //JP_TRIGGER  
		"フィールドにある《ベース》を持つコスト1の自分のユニットを1枚選ぶ。そのユニットのヒットはこのターンが終わるまで2になる。", //JP_TEXT  
		"", //TW_TRIGGER
		"選擇場上 1 個費用為 1 且屬於《基礎型》的我方單位。直到此回合結束為止，該單位的命中變為 2 。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉" //PRODUCT
		],
	[
		"BT01-048", //ID  
		"img/card/BT01-048.png", //SRC
		"青い蝶の夢", //NAME  
		"スキル", //TYPE  
		"大地", //ELEMENT  
		"2", //COST  
		"C", //RARE  
		"", //POWER  
		"", //HIT  
		"", //BELONG  
		"", //KEYWORD  
		"", //JP_TRIGGER  
		"フィールドにある自分のユニット全ては相手のターンが終わるまでパワー+500。", //JP_TEXT  
		"", //TW_TRIGGER
		"當前場上的所有我方單位，直到對手回合結束為止，戰力 +500。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉" //PRODUCT
		],
	[
		"BT01-049", //ID  
		"img/card/BT01-049.png", //SRC
		"デザートタイム", //NAME  
		"スキル", //TYPE  
		"大地", //ELEMENT  
		"3", //COST  
		"C", //RARE  
		"", //POWER  
		"", //HIT  
		"", //BELONG  
		"", //KEYWORD  
		"", //JP_TRIGGER  
		"フィールドにある《ベース》を持つ自分のユニットの枚数分ドローする。", //JP_TEXT  
		"", //TW_TRIGGER
		"抽取與場上屬於《基礎型》的我方單位數量相同的卡片數量。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉" //PRODUCT
		],
	[
		"BT01-050", //ID  
		"img/card/BT01-050.png", //SRC
		"雪見温泉祭り", //NAME  
		"スキル", //TYPE  
		"大地", //ELEMENT  
		"3", //COST  
		"C", //RARE  
		"", //POWER  
		"", //HIT  
		"", //BELONG  
		"", //KEYWORD  
		"", //JP_TRIGGER  
		"自分の全てのユニットゾーンにユニットがある場合、フィールドにある自分のユニット全ては相手のターンが終わるまでパワー+1500。", //JP_TEXT  
		"", //TW_TRIGGER
		"若我方所有的單位區皆有單位存在，則當前場上的所有我方單位，直到對手回合結束為止，戰力 +1500。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉" //PRODUCT  
		],
	[
		"BT01-051", //ID  
		"img/card/BT01-051.png", //SRC
		"VIPギフト", //NAME  
		"スキル", //TYPE  
		"大地", //ELEMENT  
		"3", //COST  
		"R", //RARE  
		"", //POWER  
		"", //HIT  
		"", //BELONG  
		"", //KEYWORD  
		"トリガー / このカードをトラッシュする。フィールドにあるコスト3以下の相手のユニットを1枚選んでトラッシュする。", //JP_TRIGGER  
		"自分のデッキの上から3枚を公開し、その中のコスト3以下のカードを全て手札に加える。残りはデッキに戻し、シャッフルする。", //JP_TEXT  
		"【Trigger】／將此卡棄置。選擇場上 1 個費用為 3 或以下的敵方單位，將其棄置。", //TW_TRIGGER
		"從自己的牌堆頂部翻開 3 張卡，將其中所有費用為 3 或以下的卡加入手牌。其餘的卡放回牌堆並洗牌。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉" //PRODUCT  
		],
	[
		"BT01-052", //ID  
		"img/card/BT01-052.png", //SRC
		"身剣合一", //NAME  
		"スキル", //TYPE  
		"大地", //ELEMENT  
		"4", //COST  
		"C", //RARE  
		"", //POWER  
		"", //HIT  
		"", //BELONG  
		"", //KEYWORD  
		"", //JP_TRIGGER  
		"フィールドにある《ベース》を持つ自分のユニット全てはこのターンが終わるまでヒット+1。", //JP_TEXT  
		"", //TW_TRIGGER
		"當前場上所有屬於《基礎型》的我方單位，直到此回合結束為止，命中 +1。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉" //PRODUCT
		],
	[
		"BT01-053", //ID  
		"img/card/BT01-053.png", //SRC
		"ガッデシアムプロテクター", //NAME  
		"アイテム", //TYPE  
		"大地", //ELEMENT  
		"2", //COST  
		"C", //RARE  
		"", //POWER  
		"", //HIT  
		"", //BELONG  
		"アタッカー", //KEYWORD  
		"", //JP_TRIGGER  
		"장착조건 4코스트이하<br><br>어태커 突破[コスト2以下](コスト2以下の相手のユニットはこのユニットの攻撃を防御できない)。", //JP_TEXT  
		"", //TW_TRIGGER
		"【裝備條件：費用 4 以下單位】<br><br>【攻擊者】突破〔費用 2 以下〕（費用為 2 或以下的敵方單位不能防禦此單位的攻擊。）", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉" //PRODUCT
		],
	[
		"BT01-054", //ID  
		"img/card/BT01-054.png", //SRC
		"アトラスパターンガントレット", //NAME  
		"アイテム", //TYPE  
		"大地", //ELEMENT  
		"4", //COST  
		"C", //RARE  
		"", //POWER  
		"", //HIT  
		"", //BELONG  
		"", //KEYWORD  
		"", //JP_TRIGGER  
		"장착조건 없음<br><br>パワー+5000。", //JP_TEXT  
		"", //TW_TRIGGER
		"【裝備條件：無】<br><br>戰力 +5000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉" //PRODUCT
		],
	[
		"BT01-055", //ID
		"img/card/BT01-055.png", //SRC
		"シンデレラ", //NAME
		"リーダー", //TYPE
		"嵐", //ELEMENT
		"", //COST
		"L", //RARE
		"", //POWER
		"", //HIT
		"ピルグリム", //BELONG
		"パッシブ", //KEYWORD
		"", //JP_TRIGGER
		"基本面<br><br>서약 自分は폭풍のカードのみをデッキに入れることができる。<br><br>각성 自分のリーダーレベルが5以上の場合、このカードを裏返す。<br><br>覚醒面<br><br>패시브 自分と相手のターンに1回ずつ、フィールドにあるコスト5以上の自分のユニットがトラッシュされたなら、1枚ドローする。", //JP_TEXT
		"", //TW_TRIGGER
		"基本面<br><br>【誓約】自己的牌組只能放入🟪屬性的卡片。<br><br>【覺醒】當自己的領袖等級達 5 以上時，翻轉此卡。<br><br>覺醒面<br><br>【被動】雙方的回合各 1 次，每當場上費用為 5 或以上的我方單位被棄置，抽 1 張牌。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉"  //PRODUCT
		],
	[
		"BT01-056", //ID  
		"img/card/BT01-056.png", //SRC
		"エーテル", //NAME  
		"ユニット", //TYPE  
		"嵐", //ELEMENT  
		"1", //COST  
		"C", //RARE  
		"1500", //POWER  
		"1", //HIT  
		"エフェクト / ミシリス", //BELONG  
		"エグジット", //KEYWORD  
		"", //JP_TRIGGER  
		"엑시트 フィールドにある相手のユニットを1枚選んでこのターンが終わるまでパワー-2000。", //JP_TEXT  
		"", //TW_TRIGGER
		"【離場】選擇場上 1 個敵方單位，直到此回合結束為止，戰力  -2000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉" //PRODUCT
		],
	[
		"BT01-057", //ID  
		"img/card/BT01-057.png", //SRC
		"ミハラ", //NAME  
		"ユニット", //TYPE  
		"嵐", //ELEMENT  
		"1", //COST  
		"C", //RARE  
		"2500", //POWER  
		"1", //HIT  
		"ベース / ミシリス", //BELONG  
		"", //KEYWORD  
		"", //JP_TRIGGER  
		"", //JP_TEXT  
		"", //TW_TRIGGER
		"", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉" //PRODUCT
		],
	[
		"BT01-058", //ID  
		"img/card/BT01-058.png", //SRC
		"メイデン‐シークレットナース", //NAME  
		"ユニット", //TYPE  
		"嵐", //ELEMENT  
		"1", //COST  
		"R", //RARE  
		"3500", //POWER  
		"1", //HIT  
		"エフェクト / エリシオン", //BELONG  
		"ディフェンダー", //KEYWORD  
		"", //JP_TRIGGER  
		"디펜더 自壊(このユニットが相手の攻撃を防御したなら、その攻撃を終了させ、このユニットをトラッシュする)。", //JP_TEXT  
		"", //TW_TRIGGER
		"【防禦者】終結（當此單位進行防禦宣告時，立即終止本次攻擊，並將此單位棄置）", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉" //PRODUCT
		],
	[
		"BT01-059", //ID  
		"img/card/BT01-059.png", //SRC
		"シグナル", //NAME  
		"ユニット", //TYPE  
		"嵐", //ELEMENT  
		"2", //COST  
		"C", //RARE  
		"3500", //POWER  
		"1", //HIT  
		"ベース / エリシオン", //BELONG  
		"", //KEYWORD  
		"", //JP_TRIGGER  
		"", //JP_TEXT  
		"", //TW_TRIGGER
		"", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉" //PRODUCT
		],
	[
		"BT01-060", //ID  
		"img/card/BT01-060.png", //SRC
		"アドミ", //NAME  
		"ユニット", //TYPE  
		"嵐", //ELEMENT  
		"2", //COST  
		"C", //RARE  
		"4500", //POWER  
		"1", //HIT  
		"エフェクト / ミシリス", //BELONG  
		"パッシブ", //KEYWORD  
		"", //JP_TRIGGER  
		"패시브 このユニットは自分の手札を1枚選んでトラッシュしないと攻撃できない。", //JP_TEXT  
		"", //TW_TRIGGER
		"【被動】此單位若要進行攻擊，必須選擇自己手牌中的 1 張牌棄置。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉" //PRODUCT
		],
	[
		"BT01-061", //ID  
		"img/card/BT01-061.png", //SRC
		"サクラ：ブルーム・イン・サマー", //NAME  
		"ユニット", //TYPE  
		"嵐", //ELEMENT  
		"2", //COST  
		"SR", //RARE  
		"2000", //POWER  
		"1", //HIT  
		"エフェクト / テトラ", //BELONG  
		"アクティブ", //KEYWORD  
		"", //JP_TRIGGER  
		"액티브메인 フィールドにある自分のユニットを2枚選び、その中の1枚をトラッシュする。他の1枚はこのターンが終わるまでパワー+2000。", //JP_TEXT  
		"", //TW_TRIGGER
		"【主動：主階段】選擇場上的 2 名我方單位，棄置其中 1 名單位。另一個單位直到回合結束為止戰力 +2000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉" //PRODUCT
		],
	[
		"BT01-062", //ID  
		"img/card/BT01-062.png", //SRC
		"ユニ‐ラブリーピンク", //NAME  
		"ユニット", //TYPE  
		"嵐", //ELEMENT  
		"3", //COST  
		"C", //RARE  
		"4500", //POWER  
		"1", //HIT  
		"ベース / ミシリス", //BELONG  
		"", //KEYWORD  
		"", //JP_TRIGGER  
		"", //JP_TEXT  
		"", //TW_TRIGGER
		"", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉" //PRODUCT
		],
	[
		"BT01-063", //ID  
		"img/card/BT01-063.png", //SRC
		"エクシア‐ゲーマーズ", //NAME  
		"ユニット", //TYPE  
		"嵐", //ELEMENT  
		"3", //COST  
		"C", //RARE  
		"3000", //POWER  
		"1", //HIT  
		"エフェクト / テトラ", //BELONG  
		"パッシブ", //KEYWORD  
		"", //JP_TRIGGER  
		"패시브 フィールドにある 엑시트 道連れを持つ自分のユニット全てのパワー+2000。", //JP_TEXT  
		"", //TW_TRIGGER
		"【被動】場上所有具有「 【離場】共滅 」的我方單位，戰力 +2000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉" //PRODUCT  
		],
	[
		"BT01-064", //ID  
		"img/card/BT01-064.png", //SRC
		"プリバティ‐バンケット・プリンセス", //NAME  
		"ユニット", //TYPE  
		"嵐", //ELEMENT  
		"3", //COST  
		"R", //RARE  
		"3500", //POWER  
		"1", //HIT  
		"エフェクト / エリシオン", //BELONG  
		"エントリー", //KEYWORD  
		"", //JP_TRIGGER  
		"엔트리 自分の手札を2枚選んでトラッシュできる。トラッシュしたなら、対向ユニットをトラッシュする。", //JP_TEXT  
		"", //TW_TRIGGER
		"【入場】可以選擇棄置自己的 2 張手牌。若這麼做，將遭遇單位棄置。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉" //PRODUCT  
		],
	[
		"BT01-065", //ID  
		"img/card/BT01-065.png", //SRC
		"ユルハ", //NAME  
		"ユニット", //TYPE  
		"嵐", //ELEMENT  
		"4", //COST  
		"C", //RARE  
		"6500", //POWER  
		"2", //HIT  
		"エフェクト / テトラ", //BELONG  
		"パッシブ", //KEYWORD  
		"", //JP_TRIGGER  
		"패시브 このユニットは自分の手札を1枚選んでトラッシュしないと攻撃できない。", //JP_TEXT  
		"", //TW_TRIGGER
		"【被動】此單位若要進行攻擊，必須棄置自己手牌中的 1 張卡。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉" //PRODUCT  
		],
	[
		"BT01-066", //ID  
		"img/card/BT01-066.png", //SRC
		"ノベル‐ペンギンホームズ", //NAME  
		"ユニット", //TYPE  
		"嵐", //ELEMENT  
		"4", //COST  
		"C", //RARE  
		"4000", //POWER  
		"2", //HIT  
		"エフェクト / テトラ", //BELONG  
		"エグジット", //KEYWORD  
		"", //JP_TRIGGER  
		"엑시트 相手の手札が3枚以上ある場合、相手は手札を1枚選んでトラッシュする。", //JP_TEXT  
		"", //TW_TRIGGER
		"【離場】若對手的手牌數為 3 張或以上，則對手選擇 1 張手牌棄置。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉" //PRODUCT 
		],
	[
		"BT01-067", //ID  
		"img/card/BT01-067.png", //SRC
		"モラン", //NAME  
		"ユニット", //TYPE  
		"嵐", //ELEMENT  
		"4", //COST  
		"R", //RARE  
		"5000", //POWER  
		"2", //HIT  
		"エフェクト / テトラ", //BELONG  
		"エグジット", //KEYWORD  
		"", //JP_TRIGGER  
		"엑시트 道連れ(このユニットを戦闘でトラッシュした相手のユニットのコストがこのカードのコスト以下の場合、そのユニットをトラッシュする)。", //JP_TEXT  
		"", //TW_TRIGGER
		"【離場】共滅（當此單位因戰鬥遭敵方單位棄置時，若該敵方單位的費用小於或等於此單位，則該單位也一併棄置。）", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉" //PRODUCT  
		],
	[
		"BT01-068", //ID  
		"img/card/BT01-068.png", //SRC
		"D：キラーワイフ", //NAME  
		"ユニット", //TYPE  
		"嵐", //ELEMENT  
		"5", //COST  
		"R", //RARE  
		"5000", //POWER  
		"2", //HIT  
		"エフェクト / エリシオン", //BELONG  
		"エグジット", //KEYWORD  
		"", //JP_TRIGGER  
		"엑시트 2枚ドローし、その中の1枚を選んでトラッシュする。", //JP_TEXT  
		"", //TW_TRIGGER
		"【離場】抽 2 張牌，接著從中選擇 1 張棄置。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉" //PRODUCT  
		],
	[
		"BT01-069", //ID  
		"img/card/BT01-069.png", //SRC
		"ニヒリスター", //NAME  
		"ユニット", //TYPE  
		"嵐", //ELEMENT  
		"5", //COST  
		"SR", //RARE  
		"4500", //POWER  
		"2", //HIT  
		"エフェクト / ピルグリム", //BELONG  
		"エントリー", //KEYWORD  
		"", //JP_TRIGGER  
		"엔트리 対向ユニットがコスト2以下なら、そのユニットをトラッシュする。", //JP_TEXT  
		"", //TW_TRIGGER
		"【入場】若遭遇單位的費用為 2 或以下，則將其棄置。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉" //PRODUCT  
		],
	[
		"BT01-070", //ID  
		"img/card/BT01-070.png", //SRC
		"ギロチン", //NAME  
		"ユニット", //TYPE  
		"嵐", //ELEMENT  
		"6", //COST  
		"C", //RARE  
		"8500", //POWER  
		"2", //HIT  
		"エフェクト / エリシオン", //BELONG  
		"ディフェンダー", //KEYWORD  
		"", //JP_TRIGGER  
		"디펜더 自壊(このユニットが相手の攻撃を防御したなら、その攻撃を終了させ、このユニットをトラッシュする)。", //JP_TEXT  
		"", //TW_TRIGGER
		"【防禦者】終結（當此單位進行防禦宣告時，立即終止本次攻擊，並將此單位棄置）", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉" //PRODUCT 
		],
	[
		"BT01-071", //ID  
		"img/card/BT01-071.png", //SRC
		"ロザンナ：シックオーシャン", //NAME  
		"ユニット", //TYPE  
		"嵐", //ELEMENT  
		"6", //COST  
		"SR", //RARE  
		"7000", //POWER  
		"2", //HIT  
		"エフェクト / テトラ", //BELONG  
		"エントリー", //KEYWORD  
		"トリガー / このカードを自分の手札に加える。", //JP_TRIGGER  
		"엔트리 フィールドにある自分のユニットを1枚選んでトラッシュする。その後、1枚ドローする。", //JP_TEXT  
		"【Trigger】／將此卡加入自己的手牌。", //TW_TRIGGER
		"【入場】選擇場上一個我方單位棄置。抽 1 張牌。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉" //PRODUCT  
		],
	[
		"BT01-072", //ID  
		"img/card/BT01-072.png", //SRC
		"モダニア‐セカンド・アフェクション", //NAME  
		"ユニット", //TYPE  
		"嵐", //ELEMENT  
		"7", //COST  
		"R", //RARE  
		"7000", //POWER  
		"3", //HIT  
		"エフェクト / ピルグリム", //BELONG  
		"パッシブ", //KEYWORD  
		"", //JP_TRIGGER  
		"패시브 フィールドにある他の自分のユニット全ては「 엑시트 1枚ドローする」を得る。", //JP_TEXT  
		"", //TW_TRIGGER
		"【被動】我方場上的其他單位獲得「 【離場】抽 1 張牌 」。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉" //PRODUCT  
		],
	[
		"BT01-073", //ID  
		"img/card/BT01-073.png", //SRC
		"シンデレラ", //NAME  
		"ユニット", //TYPE  
		"嵐", //ELEMENT  
		"8", //COST  
		"UR", //RARE  
		"7500", //POWER  
		"3", //HIT  
		"エフェクト / ピルグリム", //BELONG  
		"エントリー", //KEYWORD  
		"トリガー / このカードをトラッシュする。相手の手札が3枚以上ある場合、相手は手札を1枚選んでトラッシュする。", //JP_TRIGGER  
		"엔트리 自分の手札から対向ユニットのコストより高いコストを持つユニットカードを1枚選んでトラッシュできる。トラッシュしたなら、対向ユニットをトラッシュする。", //JP_TEXT  
		"【Trigger】／將此卡棄置。若對手的手牌數為 3 張或以上，則對手選擇 1 張手牌棄置。", //TW_TRIGGER
		"【入場】可以從自己的手牌中選擇 1 張費用高於遭遇單位的單位卡棄置。若這麼做，則將遭遇單位棄置。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉" //PRODUCT  
		],
	[
		"BT01-074", //ID  
		"img/card/BT01-074.png", //SRC
		"シークレットコード", //NAME  
		"スキル", //TYPE  
		"嵐", //ELEMENT  
		"2", //COST  
		"C", //RARE  
		"", //POWER  
		"", //HIT  
		"", //BELONG  
		"", //KEYWORD  
		"トリガー / このカードを自分の手札に加える。", //JP_TRIGGER  
		"フィールドにある自分のユニットを1枚選んでトラッシュする。そのユニットのヒット分ドローする。", //JP_TEXT  
		"【Trigger】／將此卡加入自己的手牌。", //TW_TRIGGER
		"選擇自己場上的 1 個單位棄置。抽取與該單位命中相同張數的卡牌。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉" //PRODUCT  
		],
	[
		"BT01-075", //ID  
		"img/card/BT01-075.png", //SRC
		"バーニングショット", //NAME  
		"スキル", //TYPE  
		"嵐", //ELEMENT  
		"2", //COST  
		"C", //RARE  
		"", //POWER  
		"", //HIT  
		"", //BELONG  
		"", //KEYWORD  
		"", //JP_TRIGGER  
		"自分の手札を1枚選んでトラッシュする。そのカードと同じコストを持つ、フィールドにあるユニットを1枚選んでトラッシュする。", //JP_TEXT  
		"", //TW_TRIGGER
		"選擇自己 1 張手牌棄置。選擇場上 1 個費用與該卡相同的單位棄置。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉" //PRODUCT  
		],
	[
		"BT01-076", //ID  
		"img/card/BT01-076.png", //SRC
		"魔界黒龍波", //NAME  
		"スキル", //TYPE  
		"嵐", //ELEMENT  
		"2", //COST  
		"C", //RARE  
		"", //POWER  
		"", //HIT  
		"", //BELONG  
		"", //KEYWORD  
		"", //JP_TRIGGER  
		"フィールドにある 엑시트 道連れを持つ自分のユニットを1枚選んでこのターンが終わるまでパワー+4500。", //JP_TEXT  
		"", //TW_TRIGGER
		"選擇場上 1 個具有的「【離場】共滅」的我方單位，直到回合結束為止，該單位戰力 +4500。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉" //PRODUCT  
		],
	[
		"BT01-077", //ID  
		"img/card/BT01-077.png", //SRC
		"ここは俺に任せろ！", //NAME  
		"スキル", //TYPE  
		"嵐", //ELEMENT  
		"3", //COST  
		"C", //RARE  
		"", //POWER  
		"", //HIT  
		"", //BELONG  
		"", //KEYWORD  
		"", //JP_TRIGGER  
		"フィールドにあるユニットを1枚選び、選んだユニットのヒット分自分の手札をトラッシュする。その後、そのユニットをトラッシュする。", //JP_TEXT  
		"", //TW_TRIGGER
		"選擇場上 1 個單位。將與該單位命中數相同張數的手牌棄置，接著將該單位棄置。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉" //PRODUCT  
		],
	[
		"BT01-078", //ID  
		"img/card/BT01-078.png", //SRC
		"ビューティーフルショット", //NAME  
		"スキル", //TYPE  
		"嵐", //ELEMENT  
		"4", //COST  
		"C", //RARE  
		"", //POWER  
		"", //HIT  
		"", //BELONG  
		"", //KEYWORD  
		"トリガー / このカードをトラッシュする。自分のトラッシュゾーンから 엑시트 を持つユニットカードを1枚選んで手札に加える。", //JP_TRIGGER  
		"コストの合計が4以下になるように、フィールドにある相手のユニットを2枚まで選んでそのユニットを全てトラッシュする。", //JP_TEXT  
		"【Trigger】／將此卡棄置。從自己的棄置區中，選擇 1 張具有【離場】的單位加入手牌。", //TW_TRIGGER
		"選擇場上最多2個敵方單位棄置，所選單位的費用合計不能超過4。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉" //PRODUCT  
		],
	[
		"BT01-079", //ID  
		"img/card/BT01-079.png", //SRC
		"EXマガジン", //NAME  
		"スキル", //TYPE  
		"嵐", //ELEMENT  
		"5", //COST  
		"C", //RARE  
		"", //POWER  
		"", //HIT  
		"", //BELONG  
		"", //KEYWORD  
		"", //JP_TRIGGER  
		"自分のトラッシュゾーンから 엑시트 を持つコスト2以下のユニットカードを2枚まで選んで手札に加える。", //JP_TEXT  
		"", //TW_TRIGGER
		"從自己的棄置區中，選擇最多2張費用為2或以下且擁有【離場】的單位卡，加入手牌。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉" //PRODUCT  
		],
	[
		"BT01-080", //ID  
		"img/card/BT01-080.png", //SRC
		"ガッデシアムバイザー", //NAME  
		"アイテム", //TYPE  
		"嵐", //ELEMENT  
		"2", //COST  
		"C", //RARE  
		"", //POWER  
		"", //HIT  
		"", //BELONG  
		"エグジット", //KEYWORD  
		"", //JP_TRIGGER  
		"장착조건 없음<br><br>엑시트 2枚ドローする。", //JP_TEXT  
		"", //TW_TRIGGER
		"【裝備條件：無】<br><br>【離場】抽 2 張牌。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉" //PRODUCT  
		],
	[
		"BT01-081", //ID
		"img/card/BT01-081.png", //SRC
		"チタンマターブーツ", //NAME
		"アイテム", //TYPE
		"嵐", //ELEMENT
		"3", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"エグジット", //KEYWORD
		"", //JP_TRIGGER
		"장착조건 엑시트<br><br>엑시트 帰還(このターンの終了時、このユニットカードを自分のトラッシュゾーンから手札に加える)。", //JP_TEXT
		"", //TW_TRIGGER
		"【裝備條件：具有【離場】的單位】<br><br>【離場】返還（此回合結束時，該單位從自己的棄置區回到手牌）", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT01〈エンカウンター〉" //PRODUCT
		],
	[
		"ST04-001", //ID
		"img/card/ST04-001.png", //SRC
		"ドロシー", //NAME
		"リーダー", //TYPE
		"波濤", //ELEMENT
		"", //COST
		"L", //RARE
		"", //POWER
		"", //HIT
		"ピルグリム", //BELONG
		"パッシブ", //KEYWORD
		"", //JP_TRIGGER
		"【基本面】<br>서약 自分は 파도 のカードのみをデッキに入れることができる。<br>각성 自分のリーダーレベルが4以上の場合、このカードを裏返す。<br><br>【覚醒面】<br>패시브 フィールドにある自分のユニット全ては相手のターンの間、パワー+1000。", //JP_TEXT
		"", //TW_TRIGGER
		"－ 基本面<br><br>【誓約】 自己的牌組只能放入🟦屬性的卡片。<br>【覺醒】 當自己的領袖等級達 4 以上時，翻轉此卡。<br><br>－ 覺醒面<br><br>【被動】 對手的回合期間，場上所有我方單位戰力 +1000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST04〈インヘルト〉" //PRODUCT
		],
	[
		"ST04-002", //ID
		"img/card/ST04-002.png", //SRC
		"I-DOLL・フラワー", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"1", //COST
		"C", //RARE
		"2500", //POWER
		"1", //HIT
		"ベース / テトラ", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST04〈インヘルト〉" //PRODUCT
		],
	[
		"ST04-003", //ID
		"img/card/ST04-003.png", //SRC
		"マリアン", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"1", //COST
		"C", //RARE
		"2000", //POWER
		"1", //HIT
		"エフェクト / エリシオン", //BELONG
		"ガーディアン", //KEYWORD
		"", //JP_TRIGGER
		"가디언 防壁[1](隣のレーンの相手のユニットが攻撃する場合、自分の手札を1枚選んでトラッシュしたなら、このユニットでその攻撃を防御する)。", //JP_TEXT
		"", //TW_TRIGGER
		"【守護者】屏障〔1〕（當相鄰路徑上的敵方單位發動攻擊時，可以棄置 1 張手牌來防禦該單位的攻擊）", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST04〈インヘルト〉" //PRODUCT
		],
	[
		"ST04-004", //ID
		"img/card/ST04-004.png", //SRC
		"ライ", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"2", //COST
		"C", //RARE
		"3500", //POWER
		"1", //HIT
		"ベース / テトラ", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST04〈インヘルト〉" //PRODUCT
		],
	[
		"ST04-005", //ID
		"img/card/ST04-005.png", //SRC
		"メアリー", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"2", //COST
		"C", //RARE
		"2500", //POWER
		"1", //HIT
		"エフェクト / テトラ", //BELONG
		"エントリー", //KEYWORD
		"", //JP_TRIGGER
		"엔트리 1枚ドローする。", //JP_TEXT
		"", //TW_TRIGGER
		"【入場】 抽 1 張牌。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST04〈インヘルト〉" //PRODUCT
		],
	[
		"ST04-006", //ID
		"img/card/ST04-006.png", //SRC
		"ノア", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"2", //COST
		"C", //RARE
		"2000", //POWER
		"1", //HIT
		"エフェクト / ピルグリム", //BELONG
		"ディフェンダー", //KEYWORD
		"", //JP_TRIGGER
		"디펜더 この防御が終わるまでパワー+3000。", //JP_TEXT
		"", //TW_TRIGGER
		"【防禦者】 直到本次防禦結束為止，戰力 +3000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST04〈インヘルト〉" //PRODUCT
		],
	[
		"ST04-007", //ID
		"img/card/ST04-007.png", //SRC
		"アリス", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"3", //COST
		"SR", //RARE
		"3000", //POWER
		"1", //HIT
		"エフェクト / テトラ", //BELONG
		"アタッカー", //KEYWORD
		"トリガー / このカードを自分の手札に加える。", //JP_TRIGGER
		"어태커 突破[コスト4以上](コスト4以上の相手のユニットはこのユニットの攻撃を防御できない)。", //JP_TEXT
		"【Trigger】／將此卡加入自己的手牌。", //TW_TRIGGER
		"【攻擊者】 突破〔費用 4 以上〕（費用為 4 或以上的敵方單位無法防禦此單位的攻擊）", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST04〈インヘルト〉" //PRODUCT
		],
	[
		"ST04-008", //ID
		"img/card/ST04-008.png", //SRC
		"ルドミラ", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"4", //COST
		"R", //RARE
		"5000", //POWER
		"2", //HIT
		"エフェクト / テトラ", //BELONG
		"ガーディアン", //KEYWORD
		"", //JP_TRIGGER
		"가디언 防壁[2](隣のレーンの相手のユニットが攻撃する場合、自分の手札を2枚選んでトラッシュしたなら、このユニットでその攻撃を防御する)。", //JP_TEXT
		"", //TW_TRIGGER
		"【守護者】屏障〔2〕（當相鄰路徑上的敵方單位發動攻擊時，可以棄置 2 張手牌來防禦該單位的攻擊。）", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST04〈インヘルト〉" //PRODUCT
		],
	[
		"ST04-009", //ID
		"img/card/ST04-009.png", //SRC
		"マスト", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"5", //COST
		"C", //RARE
		"6500", //POWER
		"2", //HIT
		"ベース / エリシオン", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST04〈インヘルト〉" //PRODUCT
		],
	[
		"ST04-010", //ID
		"img/card/ST04-010.png", //SRC
		"ヘルム", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"6", //COST
		"R", //RARE
		"5000", //POWER
		"2", //HIT
		"エフェクト / エリシオン", //BELONG
		"パッシブ", //KEYWORD
		"", //JP_TRIGGER
		"패시브 フィールドにある가디언を持つ自分のユニット全てのパワー+2000。", //JP_TEXT
		"", //TW_TRIGGER
		"【被動】 場上所有具有【守護者】 的我方單位戰力 +2000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST04〈インヘルト〉" //PRODUCT
		],
	[
		"ST04-011", //ID
		"img/card/ST04-011.png", //SRC
		"ドロシー", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"7", //COST
		"SR", //RARE
		"7000", //POWER
		"3", //HIT
		"エフェクト / ピルグリム", //BELONG
		"ディフェンダー、 ガーディアン", //KEYWORD
		"", //JP_TRIGGER
		"가디언 防壁[3](隣のレーンの相手のユニットが攻撃する場合、自分の手札を3枚選んでトラッシュしたなら、このユニットでその攻撃を防御する)。<br>디펜더 この防御が終わるまでパワー+2000。", //JP_TEXT
		"", //TW_TRIGGER
		"【守護者】 屏障〔3〕（當相鄰路徑上的敵方單位發動攻擊時，可以棄置 3 張手牌來防禦該單位的攻擊）<br><br>【防禦者】 直到本次防禦結束為止，戰力 +2000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST04〈インヘルト〉" //PRODUCT
		],
	[
		"ST04-012", //ID
		"img/card/ST04-012.png", //SRC
		"先輩の応援", //NAME
		"スキル", //TYPE
		"波濤", //ELEMENT
		"1", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"フィールドにある가디언を持つ自分のユニットを1枚選び、相手のターンが終わるまでパワー+2000。", //JP_TEXT
		"", //TW_TRIGGER
		"選擇場上 1 個具有【守護者】 的我方單位，直到對手回合結束為止，戰力 +2000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST04〈インヘルト〉" //PRODUCT
		],
	[
		"ST04-013", //ID
		"img/card/ST04-013.png", //SRC
		"ムカつくでしょう？", //NAME
		"スキル", //TYPE
		"波濤", //ELEMENT
		"2", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"トリガー / このカードをトラッシュする。1枚ドローする。", //JP_TRIGGER
		"フィールドにある가디언を持つ自分のユニットを1枚選び、このターンが終わるまでヒット+1。", //JP_TEXT
		"【Trigger】／將此卡棄置。抽 1 張牌。", //TW_TRIGGER
		"選擇場上 1 個具有【守護者】 的我方單位，直到此回合結束為止，命中 +1。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST04〈インヘルト〉" //PRODUCT
		],
	[
		"ST04-014", //ID
		"img/card/ST04-014.png", //SRC
		"ナーシング", //NAME
		"スキル", //TYPE
		"波濤", //ELEMENT
		"3", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"2枚ドローする。", //JP_TEXT
		"", //TW_TRIGGER
		"抽 2 張牌。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST04〈インヘルト〉" //PRODUCT
		],
	[
		"ST04-015", //ID
		"img/card/ST04-015.png", //SRC
		"失楽園", //NAME
		"スキル", //TYPE
		"波濤", //ELEMENT
		"4", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"トリガー / このカードをトラッシュする。フィールドにある一番低いコストを持つ相手のユニットを1枚選んで、そのユニットと装備しているアイテム全てを持ち主の手札に戻す。", //JP_TRIGGER
		"フィールドにある가디언を持つ自分のユニットを1枚選ぶ。選んだユニットはこのターンが終わるまで어태커 突破(相手のユニットはこのユニットの攻撃を防御できない)を得る。", //JP_TEXT
		"【Trigger】／將此卡棄置。選擇場上 1 個費用最低的敵方單位，將該單位與其裝備的道具一併返回其擁有者手牌。", //TW_TRIGGER
		"選擇場上 1 個具有 【守護者】 的我方單位。該單位直到此回合結束為止，獲得——<br>・【攻擊者】 突破（敵方單位無法防禦此單位的攻擊）", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST04〈インヘルト〉" //PRODUCT
		],
	[
		"ST04-016", //ID
		"img/card/ST04-016.png", //SRC
		"ケブラージャケット", //NAME
		"アイテム", //TYPE
		"波濤", //ELEMENT
		"1", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"ディフェンダー", //KEYWORD
		"", //JP_TRIGGER
		"장착 조건: 없음<br>디펜더 この防御が終わるまでパワー+2000。", //JP_TEXT
		"", //TW_TRIGGER
		"【裝備條件：無】<br><br>【防禦者】 直到本次防禦結束為止，戰力 +2000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST04〈インヘルト〉" //PRODUCT
		],
	[
		"ST04-017", //ID
		"img/card/ST04-017.png", //SRC
		"レアメタルグローブ", //NAME
		"アイテム", //TYPE
		"波濤", //ELEMENT
		"2", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"アクティブ", //KEYWORD
		"トリガー / このカードをトラッシュする。1枚ドローする。", //JP_TRIGGER
		"장착 조건: 디펜더를 가진 유닛<br>액티브: 메인 1枚ドローする。", //JP_TEXT
		"【Trigger】／將此卡棄置。抽 1 張牌。", //TW_TRIGGER
		"【裝備條件：具有 【防禦者】 的單位】<br><br>【主動：主階段】 抽 1 張牌。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST04〈インヘルト〉" //PRODUCT
		],
	[
		"ST05-001", //ID
		"img/card/ST05-001.png", //SRC
		"プリバティ：アンカインド・メイド", //NAME
		"リーダー", //TYPE
		"稲妻", //ELEMENT
		"", //COST
		"L", //RARE
		"", //POWER
		"", //HIT
		"エリシオン", //BELONG
		"パッシブ", //KEYWORD
		"", //JP_TRIGGER
		"【基本面】<br>서약 自分は 번개 のカードのみをデッキに入れることができる。<br>각성 自分のリーダーレベルが5以上の場合、このカードを裏返す。<br><br>【覚醒面】<br>패시브 フィールドにある 암드 を持つ自分のユニット全てのパワー+1000。", //JP_TEXT
		"", //TW_TRIGGER
		"－ 基本面<br><br>【誓約】 自己的牌組只能放入🟨屬性的卡片。<br>【覺醒】 當自己的領袖等級達 5 以上時，翻轉此卡。<br><br>－ 覺醒面<br><br>【被動】 場上所有具有 【武裝】 的我方單位戰力 +1000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST05〈メイド・フォー・ユー〉" //PRODUCT
		],
	[
		"ST05-002", //ID
		"img/card/ST05-002.png", //SRC
		"プロダクト08", //NAME
		"ユニット", //TYPE
		"稲妻", //ELEMENT
		"1", //COST
		"C", //RARE
		"3000", //POWER
		"1", //HIT
		"ベース / ミシリス", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST05〈メイド・フォー・ユー〉" //PRODUCT
		],
	[
		"ST05-003", //ID
		"img/card/ST05-003.png", //SRC
		"シュガー", //NAME
		"ユニット", //TYPE
		"稲妻", //ELEMENT
		"1", //COST
		"C", //RARE
		"2500", //POWER
		"1", //HIT
		"エフェクト / テトラ", //BELONG
		"エントリー", //KEYWORD
		"", //JP_TRIGGER
		"엔트리 1枚ドローする。その後、自分の手札を1枚選んでトラッシュする。", //JP_TEXT
		"", //TW_TRIGGER
		"【入場】 抽 1 張牌。接著，選擇 1 張自己手牌棄置。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST05〈メイド・フォー・ユー〉" //PRODUCT
		],
	[
		"ST05-004", //ID
		"img/card/ST05-004.png", //SRC
		"プリム", //NAME
		"ユニット", //TYPE
		"稲妻", //ELEMENT
		"2", //COST
		"C", //RARE
		"4000", //POWER
		"1", //HIT
		"ベース / テトラ", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST05〈メイド・フォー・ユー〉" //PRODUCT
		],
	[
		"ST05-005", //ID
		"img/card/ST05-005.png", //SRC
		"マクスウェル", //NAME
		"ユニット", //TYPE
		"稲妻", //ELEMENT
		"2", //COST
		"C", //RARE
		"3500", //POWER
		"1", //HIT
		"エフェクト / ミシリス", //BELONG
		"アームド", //KEYWORD
		"", //JP_TRIGGER
		"암드 アイテムを装備している場合、パワー+1000。", //JP_TEXT
		"", //TW_TRIGGER
		"【武裝】 若裝備道具，戰力 +1000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST05〈メイド・フォー・ユー〉" //PRODUCT
		],
	[
		"ST05-006", //ID
		"img/card/ST05-006.png", //SRC
		"クラウン", //NAME
		"ユニット", //TYPE
		"稲妻", //ELEMENT
		"3", //COST
		"SR", //RARE
		"3000", //POWER
		"1", //HIT
		"エフェクト / ピルグリム", //BELONG
		"エントリー", //KEYWORD
		"トリガー / このカードをトラッシュする。自分のデッキからコスト1以下のアイテムカードを1枚選んで手札に加える。デッキをシャッフルする。", //JP_TRIGGER
		"엔트리 自分のデッキからコスト2のアイテムカードを1枚選んで手札に加える。デッキをシャッフルする。", //JP_TEXT
		"【Trigger】／將此卡棄置。從我方牌堆中選擇 1 張費用為 1 或以下的道具卡加入手牌。將牌堆洗牌。", //TW_TRIGGER
		"【入場】 從我方牌堆中選擇 1 張費用為 2 或以下的道具卡加入手牌。將牌堆洗牌。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST05〈メイド・フォー・ユー〉" //PRODUCT
		],
	[
		"ST05-007", //ID
		"img/card/ST05-007.png", //SRC
		"ソーダ", //NAME
		"ユニット", //TYPE
		"稲妻", //ELEMENT
		"3", //COST
		"R", //RARE
		"4000", //POWER
		"1", //HIT
		"エフェクト / テトラ", //BELONG
		"アームド", //KEYWORD
		"", //JP_TRIGGER
		"암드 装備しているアイテム1枚につき、パワー+1000。", //JP_TEXT
		"", //TW_TRIGGER
		"【武裝】 此單位的戰力提升值等同於自身裝備道具數量 ×1000 。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST05〈メイド・フォー・ユー〉" //PRODUCT
		],
	[
		"ST05-008", //ID
		"img/card/ST05-008.png", //SRC
		"リター", //NAME
		"ユニット", //TYPE
		"稲妻", //ELEMENT
		"4", //COST
		"C", //RARE
		"5500", //POWER
		"2", //HIT
		"エフェクト / ミシリス", //BELONG
		"パッシブ", //KEYWORD
		"", //JP_TRIGGER
		"패시브 フィールドにある 암드 を持つ自分のユニット全てのパワー+1000。", //JP_TEXT
		"", //TW_TRIGGER
		"【被動】 場上所有具有【武裝】 的我方單位，戰力 +1000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST05〈メイド・フォー・ユー〉" //PRODUCT
		],
	[
		"ST05-009", //ID
		"img/card/ST05-009.png", //SRC
		"ドレイク", //NAME
		"ユニット", //TYPE
		"稲妻", //ELEMENT
		"5", //COST
		"C", //RARE
		"7000", //POWER
		"2", //HIT
		"ベース / ミシリス", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST05〈メイド・フォー・ユー〉" //PRODUCT
		],
	[
		"ST05-010", //ID
		"img/card/ST05-010.png", //SRC
		"センチ", //NAME
		"ユニット", //TYPE
		"稲妻", //ELEMENT
		"6", //COST
		"R", //RARE
		"7000", //POWER
		"2", //HIT
		"エフェクト / ミシリス", //BELONG
		"アームド", //KEYWORD
		"", //JP_TRIGGER
		"암드 アイテムを装備している場合、パワー+2000。", //JP_TEXT
		"", //TW_TRIGGER
		"【武裝】 若裝備道具，戰力 +2000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST05〈メイド・フォー・ユー〉" //PRODUCT
		],
	[
		"ST05-011", //ID
		"img/card/ST05-011.png", //SRC
		"プリバティ：アンカインド・メイド", //NAME
		"ユニット", //TYPE
		"稲妻", //ELEMENT
		"7", //COST
		"SR", //RARE
		"9000", //POWER
		"3", //HIT
		"エフェクト / エリシオン", //BELONG
		"アタッカー、 アームド", //KEYWORD
		"", //JP_TRIGGER
		"암드어태커 アイテムを装備している場合、相手は手札を1枚選んでトラッシュする。", //JP_TEXT
		"【Trigger】／將此卡加入自己的手牌。", //TW_TRIGGER
		"【武裝】 【攻擊者】 若裝備道具，對手選擇 1 張手牌棄置。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST05〈メイド・フォー・ユー〉" //PRODUCT
		],
	[
		"ST05-012", //ID
		"img/card/ST05-012.png", //SRC
		"現場検討", //NAME
		"スキル", //TYPE
		"稲妻", //ELEMENT
		"2", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"トリガー / このカードをトラッシュする。自分のデッキからコスト1以下のアイテムカードを1枚選んで手札に加える。デッキをシャッフルする。", //JP_TRIGGER
		"自分のトラッシュゾーンからアイテムカードを1枚選んで手札に加える。", //JP_TEXT
		"【Trigger】／將此卡棄置。從自己的牌堆中選擇 1 張費用為 1 或以下的道具卡加入手牌，接著洗牌。", //TW_TRIGGER
		"從自己的棄置區中選擇 1 張道具卡加入手牌。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST05〈メイド・フォー・ユー〉" //PRODUCT
		],
	[
		"ST05-013", //ID
		"img/card/ST05-013.png", //SRC
		"リターブースト", //NAME
		"スキル", //TYPE
		"稲妻", //ELEMENT
		"3", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"フィールドにある自分のユニットを1枚選び、そのユニットが装備しているコスト1以上のアイテムの枚数分ドローする。", //JP_TEXT
		"", //TW_TRIGGER
		"選擇場上 1 個我方單位，抽取與「 該單位裝備費用為 1 或以上的道具數量 」相同的卡牌。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST05〈メイド・フォー・ユー〉" //PRODUCT
		],
	[
		"ST05-014", //ID
		"img/card/ST05-014.png", //SRC
		"ワンフォーオール", //NAME
		"スキル", //TYPE
		"稲妻", //ELEMENT
		"4", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"トリガー / このカードをトラッシュする。2枚ドローする。その後、自分の手札を2枚選んでトラッシュする。", //JP_TRIGGER
		"フィールドにあるアイテムを2枚以上装備している自分のユニットを1枚選んでトラッシュする。その後、フィールドにある相手のユニットを1枚選んでトラッシュする。", //JP_TEXT
		"【Trigger】／將此卡棄置。抽 2 張牌，接著從自己的手牌中選擇 2 張牌棄置。", //TW_TRIGGER
		"選擇並棄置場上 1 個裝備 2 件或以上道具的我方單位。接著，選擇場上 1 個敵方單位棄置。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST05〈メイド・フォー・ユー〉" //PRODUCT
		],
	[
		"ST05-015", //ID
		"img/card/ST05-015.png", //SRC
		"ケブラーゲイター", //NAME
		"アイテム", //TYPE
		"稲妻", //ELEMENT
		"1", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"장착 조건: 없음<br><br>パワー+1500。", //JP_TEXT
		"", //TW_TRIGGER
		"【裝備條件：無】<br><br>戰力 +1500。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST05〈メイド・フォー・ユー〉" //PRODUCT
		],
	[
		"ST05-016", //ID
		"img/card/ST05-016.png", //SRC
		"レアメタルガントレット", //NAME
		"アイテム", //TYPE
		"稲妻", //ELEMENT
		"2", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"ユニーク", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"장착 조건: 암드를 가진 유닛<br><br>ヒット+1。", //JP_TEXT
		"", //TW_TRIGGER
		"【裝備條件：具有 【武裝】 的單位】<br><br>命中 +1。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST05〈メイド・フォー・ユー〉" //PRODUCT
		],
	[
		"ST05-017", //ID
		"img/card/ST05-017.png", //SRC
		"レアメタルゲイター", //NAME
		"アイテム", //TYPE
		"稲妻", //ELEMENT
		"2", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"장착 조건: 없음<br><br>パワー+2500。", //JP_TEXT
		"", //TW_TRIGGER
		"【裝備條件：無】<br><br>戰力 +2500。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスターターデッキST05〈メイド・フォー・ユー〉" //PRODUCT
		],
	[
		"BT02-001", //ID
		"img/card/BT02-001.png", //SRC
		"ボリューム‐ビート・ザ・ガン", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"1", //COST
		"C", //RARE
		"2500", //POWER
		"1", //HIT
		"エフェクト / テトラ", //BELONG
		"エントリー", //KEYWORD
		"", //JP_TRIGGER
		"엔트리 このターンが終わるまで「어태커 この攻撃が終わるまでパワー+1500」を得る。", //JP_TEXT
		"", //TW_TRIGGER
		"【入場】 直到此回合結束為止，獲得「 【攻擊者】 直到本次攻擊結束為止，戰力 +1500 」。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉" //PRODUCT
		],
	[
		"BT02-002", //ID
		"img/card/BT02-002.png", //SRC
		"エマ‐オフィスセラピー", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"3", //COST
		"C", //RARE
		"4500", //POWER
		"1", //HIT
		"エフェクト / エリシオン", //BELONG
		"エントリー", //KEYWORD
		"", //JP_TRIGGER
		"엔트리 フィールドにある自分のユニット全てはこのターンが終わるまで「어태커 この攻撃が終わるまでパワー+500」を得る。", //JP_TEXT
		"", //TW_TRIGGER
		"【入場】 場上所有我方單位直到此回合結束為止，獲得「 【攻擊者】 直到本次攻擊結束為止，戰力 +500 」。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉" //PRODUCT
		],
	[
		"BT02-003", //ID
		"img/card/BT02-003.png", //SRC
		"レッドフード‐ナンセンスレッド", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"3", //COST
		"UR", //RARE
		"2500", //POWER
		"1", //HIT
		"エフェクト / ピルグリム", //BELONG
		"アタッカー", //KEYWORD
		"トリガー / このカードを自分の手札に加える。", //JP_TRIGGER
		"어태커 デュエリスト(対向ユニットは防御可能な状態であれば必ず防御しなければならない)。<br>어태커 この攻撃が終わるまでパワー+4000。", //JP_TEXT
		"【Trigger】／將此卡加入自己的手牌。", //TW_TRIGGER
		"【攻擊者】決鬥者（遭遇單位若能防禦，則必須防禦）<br><br>【攻擊者】 直到本次攻擊結束為止，戰力 +4000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉" //PRODUCT
		],
	[
		"BT02-004", //ID
		"img/card/BT02-004.png", //SRC
		"ルージュ", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"4", //COST
		"C", //RARE
		"6000", //POWER
		"2", //HIT
		"ベース / テトラ", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉" //PRODUCT
		],
	[
		"BT02-005", //ID
		"img/card/BT02-005.png", //SRC
		"ラプンツェル：ピュアグレイス", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"5", //COST
		"R", //RARE
		"5500", //POWER
		"2", //HIT
		"エフェクト / ピルグリム", //BELONG
		"アタッカー", //KEYWORD
		"", //JP_TRIGGER
		"어태커 この攻撃が終わるまでパワー+3000。", //JP_TEXT
		"", //TW_TRIGGER
		"【攻擊者】 直到本次攻擊結束為止，戰力 +3000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉" //PRODUCT
		],
	[
		"BT02-006", //ID
		"img/card/BT02-006.png", //SRC
		"バイパー‐トキシックラビット", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"7", //COST
		"SR", //RARE
		"5500", //POWER
		"3", //HIT
		"エフェクト / テトラ", //BELONG
		"エントリー", //KEYWORD
		"", //JP_TRIGGER
		"엔트리 自分のトラッシュゾーンからコスト2以下のユニットカードを1枚選んで手札に加える。", //JP_TEXT
		"", //TW_TRIGGER
		"【入場】 從自己的棄置區中選擇 1 張費用為 2 或以下的單位卡，加入手牌。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉" //PRODUCT
		],
	[
		"BT02-007", //ID
		"img/card/BT02-007.png", //SRC
		"グレアリングアイズ", //NAME
		"スキル", //TYPE
		"炎", //ELEMENT
		"3", //COST
		"R", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"フィールドにある自分のユニット全てはこのターンが終わるまで 어태커 略奪[1](このユニットが攻撃した戦闘で相手のユニットをトラッシュしたなら、1枚ドローする)を得る。", //JP_TEXT
		"", //TW_TRIGGER
		"場上的所有我方單位，直到此回合結束為止，獲得【攻擊者】掠奪〔1〕（當此單位攻擊並以戰鬥使敵方單位棄置時，抽 1 張牌。）", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉" //PRODUCT
		],
	[
		"BT02-008", //ID
		"img/card/BT02-008.png", //SRC
		"ザ・ゲームマスター", //NAME
		"スキル", //TYPE
		"炎", //ELEMENT
		"4", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"自分のトラッシュゾーンからコスト7以上のユニットカードを1枚選んで手札に加える。", //JP_TEXT
		"", //TW_TRIGGER
		"從自己的棄置區中選擇 1 張費用為 7 或以上的單位卡，加入手牌。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉" //PRODUCT
		],
	[
		"BT02-009", //ID
		"img/card/BT02-009.png", //SRC
		"ガッデシアムゲイター", //NAME
		"アイテム", //TYPE
		"炎", //ELEMENT
		"2", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"トリガー / このカードをトラッシュする。自分のトラッシュゾーンからコスト2以下のユニットカードを1枚選んで手札に加える。", //JP_TRIGGER
		"장착 조건: 3코스트 이하인 유닛<br>パワー+4000。<br>バーサーカー(このユニットは攻撃可能な状態であれば必ず攻撃しなければならない)。", //JP_TEXT
		"【Trigger】／將此卡棄置。從自己的棄置區中選擇 1 張費用為 2 或以下的單位卡，加入自己的手牌。", //TW_TRIGGER
		"【裝備條件：費用 3 以下單位】<br><br>戰力 +4000。<br><br>狂戰士（此單位若可攻擊，則必須攻擊。）", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉" //PRODUCT
		],
	[
		"BT02-010", //ID
		"img/card/BT02-010.png", //SRC
		"ディーゼル‐ブラックホリデー", //NAME
		"ユニット", //TYPE
		"大地", //ELEMENT
		"1", //COST
		"C", //RARE
		"2500", //POWER
		"1", //HIT
		"エフェクト / エリシオン", //BELONG
		"エントリー", //KEYWORD
		"", //JP_TRIGGER
		"엔트리 自分のデッキの上から1枚を公開し、その中の《ベース》を持つユニットカードを1枚手札に加える。残りはデッキに戻し、シャッフルする。", //JP_TEXT
		"", //TW_TRIGGER
		"【入場】 公開自己牌堆頂部的 1 張卡，從中選擇 1 張屬於《基礎型》的單位卡加入手牌，其餘放回牌堆並洗牌。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉" //PRODUCT
		],
	[
		"BT02-011", //ID
		"img/card/BT02-011.png", //SRC
		"マルチャーナ‐スクールデイズ", //NAME
		"ユニット", //TYPE
		"大地", //ELEMENT
		"3", //COST
		"R", //RARE
		"6500", //POWER
		"1", //HIT
		"ベース / エリシオン", //BELONG
		"", //KEYWORD
		"トリガー / このカードをトラッシュする。自分のリーダーレベル+1。", //JP_TRIGGER
		"", //JP_TEXT
		"【Trigger】／將此卡棄置。自己的領袖等級 +1。", //TW_TRIGGER
		"", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉" //PRODUCT
		],
	[
		"BT02-012", //ID
		"img/card/BT02-012.png", //SRC
		"ルピー‐ラグジュアリーラビット", //NAME
		"ユニット", //TYPE
		"大地", //ELEMENT
		"3", //COST
		"UR", //RARE
		"5500", //POWER
		"1", //HIT
		"エフェクト / テトラ", //BELONG
		"パッシブ", //KEYWORD
		"トリガー / このカードを自分の手札に加える。", //JP_TRIGGER
		"패시브 フィールドにある《ベース》を持つ自分のユニット1枚につき、ヒット+1。", //JP_TEXT
		"【Trigger】／將此卡加入自己的手牌。", //TW_TRIGGER
		"【被動】 場上每有 1 個屬於《基礎型》的我方單位，命中 +1。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉" //PRODUCT
		],
	[
		"BT02-013", //ID
		"img/card/BT02-013.png", //SRC
		"ティア‐ラブリーデート", //NAME
		"ユニット", //TYPE
		"大地", //ELEMENT
		"4", //COST
		"C", //RARE
		"5500", //POWER
		"2", //HIT
		"エフェクト / ミシリス", //BELONG
		"エントリー", //KEYWORD
		"", //JP_TRIGGER
		"엔트리 フィールドにある自分のユニットを1枚選び、このターンが終わるまでパワー+2000。", //JP_TEXT
		"", //TW_TRIGGER
		"【入場】 選擇場上 1 個我方單位，直到此回合結束為止，該單位戰力 +2000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉" //PRODUCT
		],
	[
		"BT02-014", //ID
		"img/card/BT02-014.png", //SRC
		"クエンシー：エスケープクイーン", //NAME
		"ユニット", //TYPE
		"大地", //ELEMENT
		"7", //COST
		"SR", //RARE
		"9500", //POWER
		"3", //HIT
		"ベース / ミシリス", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉" //PRODUCT
		],
	[
		"BT02-015", //ID
		"img/card/BT02-015.png", //SRC
		"イチゴの香りの誘惑", //NAME
		"スキル", //TYPE
		"大地", //ELEMENT
		"1", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"自分の全てのユニットゾーンにユニットがある場合、自分のリーダーレベル+1。", //JP_TEXT
		"", //TW_TRIGGER
		"若我方的所有單位區中皆有單位存在，領袖等級 +1。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉" //PRODUCT
		],
	[
		"BT02-016", //ID
		"img/card/BT02-016.png", //SRC
		"素晴らしき大泥棒", //NAME
		"スキル", //TYPE
		"大地", //ELEMENT
		"2", //COST
		"R", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"フィールドにあるアイテムを1枚選んでトラッシュする。", //JP_TEXT
		"", //TW_TRIGGER
		"選擇並棄置場上的 1 個道具。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉" //PRODUCT
		],
	[
		"BT02-017", //ID
		"img/card/BT02-017.png", //SRC
		"保健室の先生", //NAME
		"スキル", //TYPE
		"大地", //ELEMENT
		"3", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"フィールドにある《ベース》を持つ自分のユニット全ては相手のターンが終わるまでパワー+1500。", //JP_TEXT
		"", //TW_TRIGGER
		"場上所有屬於《基礎型》的我方單位，直到對手回合結束為止，戰力 +1500。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉" //PRODUCT
		],
	[
		"BT02-018", //ID
		"img/card/BT02-018.png", //SRC
		"アトラスパターンヘルメット", //NAME
		"アイテム", //TYPE
		"大地", //ELEMENT
		"3", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"장착 조건: 베이스를 가진 유닛<br>ヒット+1。", //JP_TEXT
		"", //TW_TRIGGER
		"【裝備條件：《基礎型》單位】<br><br>命中 +1。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉" //PRODUCT
		],
	[
		"BT02-019", //ID
		"img/card/BT02-019.png", //SRC
		"メイデン：アイスローズ", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"1", //COST
		"R", //RARE
		"1000", //POWER
		"1", //HIT
		"エフェクト / エリシオン", //BELONG
		"エグジット", //KEYWORD
		"", //JP_TRIGGER
		"엑시트 フィールドにある自分のユニットを1枚選び、このターンが終わるまでヒット+1。", //JP_TEXT
		"", //TW_TRIGGER
		"【離場】 選擇場上 1 個我方單位，直到此回合結束為止，命中 +1。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉" //PRODUCT
		],
	[
		"BT02-020", //ID
		"img/card/BT02-020.png", //SRC
		"ギロチン：ウィンタースレイヤー", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"3", //COST
		"C", //RARE
		"4000", //POWER
		"1", //HIT
		"エフェクト / エリシオン", //BELONG
		"パッシブ", //KEYWORD
		"", //JP_TRIGGER
		"패시브 フィールドにある他のユニットが1枚以上効果でトラッシュされるたびに、このターンが終わるまでパワー+1000。", //JP_TEXT
		"", //TW_TRIGGER
		"【被動】 每當場上有 1 個或以上的其他單位因效果而棄置，直到此回合結束為止，戰力 +1000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉" //PRODUCT
		],
	[
		"BT02-021", //ID
		"img/card/BT02-021.png", //SRC
		"モダニア‐ファースト・アフェクション", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"4", //COST
		"SR", //RARE
		"6500", //POWER
		"2", //HIT
		"エフェクト / ピルグリム", //BELONG
		"ディフェンダー", //KEYWORD
		"", //JP_TRIGGER
		"디펜더 自壊(このユニットが相手の攻撃を防御したなら、その攻撃を終了させ、このユニットをトラッシュする)。", //JP_TEXT
		"", //TW_TRIGGER
		"【防禦者】終結（進行防禦宣告時，將本次對手的攻擊終止並將此單位棄置）", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉" //PRODUCT
		],
	[
		"BT02-022", //ID
		"img/card/BT02-022.png", //SRC
		"グレイブ", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"5", //COST
		"SPR", //RARE
		"5000", //POWER
		"2", //HIT
		"エフェクト / ピルグリム", //BELONG
		"アクティブ", //KEYWORD
		"トリガー / このカードを自分の手札に加える。", //JP_TRIGGER
		"액티브: 메인 このターンの間、フィールドにて効果でトラッシュされた自分のユニットが2枚以上なら、相手に1ダメージを与える。", //JP_TEXT
		"【Trigger】／將此卡加入自己的手牌。", //TW_TRIGGER
		"【主動：主階段】 本回合中，若場上有 2 個或以上的我方單位因效果而棄置，對對手造成 1 點傷害。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉" //PRODUCT
		],
	[
		"BT02-023", //ID
		"img/card/BT02-023.png", //SRC
		"ファントム", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"6", //COST
		"C", //RARE
		"7500", //POWER
		"2", //HIT
		"ベース / エリシオン", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉" //PRODUCT
		],
	[
		"BT02-024", //ID
		"img/card/BT02-024.png", //SRC
		"プリバティ‐ガバメントノーマル", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"7", //COST
		"C", //RARE
		"7000", //POWER
		"3", //HIT
		"エフェクト / エリシオン", //BELONG
		"エグジット", //KEYWORD
		"", //JP_TRIGGER
		"엑시트 道連れ(このユニットを戦闘でトラッシュした相手のユニットのコストがこのカードのコスト以下の場合、そのユニットをトラッシュする)。", //JP_TEXT
		"", //TW_TRIGGER
		"【離場】共滅（若在戰鬥中將此單位棄置的敵方單位費用不高於此單位卡，則該單位棄置）", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉" //PRODUCT
		],
	[
		"BT02-025", //ID
		"img/card/BT02-025.png", //SRC
		"ライターズ・スポイラー", //NAME
		"スキル", //TYPE
		"嵐", //ELEMENT
		"2", //COST
		"R", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"トリガー / このカードをトラッシュする。自分のトラッシュゾーンから 엑시트 を持つユニットカードを1枚選び、手札に加える。", //JP_TRIGGER
		"自分のトラッシュゾーンから 엑시트 を持つコスト2以下のユニットカードを1枚選んで手札に加える。", //JP_TEXT
		"【Trigger】／將此卡棄置。從自己的棄置區中選擇 1 張具有【離場】 的單位卡，加入自己的手牌。", //TW_TRIGGER
		"從自己的棄置區中選擇1張具有【離場】 且費用為 2 或以下的單位卡，加入手牌。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉" //PRODUCT
		],
	[
		"BT02-026", //ID
		"img/card/BT02-026.png", //SRC
		"新世界", //NAME
		"スキル", //TYPE
		"嵐", //ELEMENT
		"3", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"自分の手札からユニットカードを1枚選んでトラッシュする。そのカードのヒット分ドローする。", //JP_TEXT
		"", //TW_TRIGGER
		"從自己的手牌中選擇 1 張單位卡棄置，抽取與該卡命中值相同數量的卡片。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉" //PRODUCT
		],
	[
		"BT02-027", //ID
		"img/card/BT02-027.png", //SRC
		"マタータイプ：αアームガード", //NAME
		"アイテム", //TYPE
		"嵐", //ELEMENT
		"1", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"パッシブ", //KEYWORD
		"", //JP_TRIGGER
		"장착 조건: 없음<br>パワー+4000。<br>패시브 相手のターンの終了時、このユニットをトラッシュする。", //JP_TEXT
		"", //TW_TRIGGER
		"【裝備條件：無】<br><br>戰力 +4000。<br><br>【被動】 對手的回合結束時，此單位棄置。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉" //PRODUCT
		],
	[
		"BT02-028", //ID
		"img/card/BT02-028.png", //SRC
		"ヘルム：アクアマリン", //NAME
		"リーダー", //TYPE
		"波濤", //ELEMENT
		"", //COST
		"L", //RARE
		"", //POWER
		"", //HIT
		"エリシオン", //BELONG
		"パッシブ", //KEYWORD
		"", //JP_TRIGGER
		"【基本面】<br>서약 自分は 파도 のカードのみをデッキに入れることができる。<br>각성 自分のリーダーレベルが5以上の場合、このカードを裏返す。<br><br>【覚醒面】<br>패시브 フィールドにある 가디언 を持つ自分のユニット全てのパワー+1000。", //JP_TEXT
		"", //TW_TRIGGER
		"－ 基本面<br><br>【誓約】 自己的牌組只能放入🟦屬性的卡片。<br>【覺醒】 當自己的領袖等級達 5 以上時，翻轉此卡。<br><br>－ 覺醒面<br><br>【被動】 場上所有具有 【守護者】 的我方單位戰力 +1000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉" //PRODUCT
		],
	[
		"BT02-029", //ID
		"img/card/BT02-029.png", //SRC
		"ネヴェ", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"1", //COST
		"C", //RARE
		"1500", //POWER
		"1", //HIT
		"エフェクト / テトラ", //BELONG
		"ディフェンダー", //KEYWORD
		"", //JP_TRIGGER
		"디펜더 この防御が終わるまでパワー+2000。", //JP_TEXT
		"", //TW_TRIGGER
		"【防禦者】 直到本次防禦結束為止，戰力 +2000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉" //PRODUCT
		],
	[
		"BT02-030", //ID
		"img/card/BT02-030.png", //SRC
		"キリ", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"2", //COST
		"C", //RARE
		"3000", //POWER
		"1", //HIT
		"エフェクト / エリシオン", //BELONG
		"ガーディアン", //KEYWORD
		"", //JP_TRIGGER
		"가디언 防壁[1](隣のレーンの相手のユニットが攻撃する場合、自分の手札を1枚選んでトラッシュしたなら、このユニットでその攻撃を防御する)。", //JP_TEXT
		"", //TW_TRIGGER
		"【守護者】屏障〔1〕（當相鄰路徑上的敵方單位發動攻擊時，可以棄置 1 張手牌來防禦該單位的攻擊。）", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉" //PRODUCT
		],
	[
		"BT02-031", //ID
		"img/card/BT02-031.png", //SRC
		"エピネル", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"2", //COST
		"C", //RARE
		"2500", //POWER
		"1", //HIT
		"エフェクト / ミシリス", //BELONG
		"ディフェンダー", //KEYWORD
		"", //JP_TRIGGER
		"디펜더 この防御が終わるまでパワー+2000。", //JP_TEXT
		"", //TW_TRIGGER
		"【防禦者】 直到本次防禦結束為止，戰力 +2000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉" //PRODUCT
		],
	[
		"BT02-032", //ID
		"img/card/BT02-032.png", //SRC
		"ハラン", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"2", //COST
		"R", //RARE
		"2500", //POWER
		"1", //HIT
		"エフェクト / ピルグリム", //BELONG
		"アタッカー", //KEYWORD
		"", //JP_TRIGGER
		"어태커 突破[コスト6以上](コスト6以上の相手のユニットはこのユニットの攻撃を防御できない)。", //JP_TEXT
		"", //TW_TRIGGER
		"【攻擊者】突破〔費用 6 以上〕（費用為 6 或以上的敵方單位無法防禦此單位的攻擊。）", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉" //PRODUCT
		],
	[
		"BT02-033", //ID
		"img/card/BT02-033.png", //SRC
		"フォルクヴァン", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"3", //COST
		"C", //RARE
		"4500", //POWER
		"1", //HIT
		"ベース / テトラ", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉" //PRODUCT
		],
	[
		"BT02-034", //ID
		"img/card/BT02-034.png", //SRC
		"アンカー", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"3", //COST
		"C", //RARE
		"4000", //POWER
		"1", //HIT
		"エフェクト / エリシオン", //BELONG
		"ガーディアン", //KEYWORD
		"", //JP_TRIGGER
		"가디언 防壁[1](隣のレーンの相手のユニットが攻撃する場合、自分の手札を1枚選んでトラッシュしたなら、このユニットでその攻撃を防御する)。", //JP_TEXT
		"", //TW_TRIGGER
		"【守護者】屏障〔1〕（當相鄰路徑上的敵方單位發動攻擊時，可以棄置 1 張手牌來防禦該單位的攻擊。）", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉" //PRODUCT
		],
	[
		"BT02-035", //ID
		"img/card/BT02-035.png", //SRC
		"マスト‐パイレーツハート", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"3", //COST
		"R", //RARE
		"1500", //POWER
		"1", //HIT
		"エフェクト / エリシオン", //BELONG
		"アタッカー", //KEYWORD
		"", //JP_TRIGGER
		"어태커 潜入[1](このユニットの攻撃を相手のユニットに防御されなかった場合、1枚ドローする)。", //JP_TEXT
		"", //TW_TRIGGER
		"【攻擊者】潛入〔1〕（若沒有敵方單位防禦此單位的攻擊，抽 1 張牌）", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉" //PRODUCT
		],
	[
		"BT02-036", //ID
		"img/card/BT02-036.png", //SRC
		"アリス：ワンダーランドバニー", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"3", //COST
		"R", //RARE
		"4500", //POWER
		"1", //HIT
		"エフェクト / テトラ", //BELONG
		"エントリー", //KEYWORD
		"トリガー / このカードをトラッシュする。フィールドにある一番低いコストを持つ相手のユニットを1枚選んで、そのユニットと装備しているアイテム全てを持ち主の手札に戻す。", //JP_TRIGGER
		"엔트리 フィールドにある 가디언 を持つ自分のユニットを1枚選び、このターンが終わるまでヒット+1。", //JP_TEXT
		"【Trigger】／將此卡棄置。從場上選擇 1 個費用最低的敵方單位，將該單位與其裝備的所有道具一併返回其擁有者手牌。", //TW_TRIGGER
		"【入場】 選擇場上 1 個具有【守護者】 的我方單位，直到此回合結束為止，命中 +1。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉" //PRODUCT
		],
	[
		"BT02-037", //ID
		"img/card/BT02-037.png", //SRC
		"ツバイ", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"4", //COST
		"C", //RARE
		"5500", //POWER
		"2", //HIT
		"ベース / エリシオン", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉" //PRODUCT
		],
	[
		"BT02-038", //ID
		"img/card/BT02-038.png", //SRC
		"ポリ", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"4", //COST
		"C", //RARE
		"4000", //POWER
		"2", //HIT
		"エフェクト / エリシオン", //BELONG
		"パッシブ", //KEYWORD
		"", //JP_TRIGGER
		"패시브 フィールドにある 디펜더 を持つ自分のユニット全てのパワー+2000。", //JP_TEXT
		"", //TW_TRIGGER
		"【被動】 場上所有具有【防禦者】 的我方單位，戰力 +2000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉" //PRODUCT
		],
	[
		"BT02-039", //ID
		"img/card/BT02-039.png", //SRC
		"イサベル‐ハネムーンパーティー", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"4", //COST
		"SR", //RARE
		"4000", //POWER
		"2", //HIT
		"エフェクト / ピルグリム", //BELONG
		"エントリー、 ガーディアン", //KEYWORD
		"", //JP_TRIGGER
		"가디언 防壁[2](隣のレーンの相手のユニットが攻撃する場合、自分の手札を2枚選んでトラッシュしたなら、このユニットでその攻撃を防御する)。<br>엔트리 相手のターンが終わるまでパワー+2000。", //JP_TEXT
		"", //TW_TRIGGER
		"【守護者】 屏障〔2〕（當相鄰路徑上的敵方單位發動攻擊時，可以棄置 2 張手牌來防禦該單位的攻擊）<br><br>【入場】 直到對手回合結束為止，戰力 +2000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉" //PRODUCT
		],
	[
		"BT02-040", //ID
		"img/card/BT02-040.png", //SRC
		"ペッパー", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"5", //COST
		"C", //RARE
		"5500", //POWER
		"2", //HIT
		"エフェクト / ミシリス", //BELONG
		"エントリー", //KEYWORD
		"", //JP_TRIGGER
		"엔트리 1枚ドローする。", //JP_TEXT
		"", //TW_TRIGGER
		"【入場】 抽 1 張牌。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉" //PRODUCT
		],
	[
		"BT02-041", //ID
		"img/card/BT02-041.png", //SRC
		"ドロシー‐ノスタルジア", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"5", //COST
		"SR", //RARE
		"3500", //POWER
		"2", //HIT
		"エフェクト / ピルグリム", //BELONG
		"アタッカー", //KEYWORD
		"トリガー / このカードをトラッシュする。1枚ドローする。", //JP_TRIGGER
		"어태커 自分の手札が5枚以上ある場合、この攻撃が終わるまで突破[コスト6以上](コスト6以上の相手のユニットはこのユニットの攻撃を防御できない)を得る。", //JP_TEXT
		"【Trigger】／將此卡棄置。抽 1 張牌。", //TW_TRIGGER
		"【攻擊者】 若自己的手牌為 5 張或以上，則直到本次攻擊結束為止，獲得「突破〔費用 6 以上〕（費用為 6 或以上的敵方單位無法防禦此單位的攻擊）」。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉" //PRODUCT
		],
	[
		"BT02-042", //ID
		"img/card/BT02-042.png", //SRC
		"ルドミラ：ウィンターオーナー", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"5", //COST
		"SR", //RARE
		"1500", //POWER
		"2", //HIT
		"エフェクト / テトラ", //BELONG
		"エントリー", //KEYWORD
		"トリガー / このカードを自分の手札に加える。", //JP_TRIGGER
		"엔트리 自分のトラッシュゾーンから 트리거 を持たないスキルカードを1枚選び、デッキの上に裏向きで置く。", //JP_TEXT
		"【Trigger】／將此卡加入自己的手牌。", //TW_TRIGGER
		"【入場】 從自己的棄置區中選擇 1 張不具有【Trigger】的技能卡，以背面朝上的方式放回牌堆頂部。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉" //PRODUCT
		],
	[
		"BT02-043", //ID
		"img/card/BT02-043.png", //SRC
		"ルマニ", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"6", //COST
		"C", //RARE
		"7000", //POWER
		"2", //HIT
		"エフェクト / テトラ", //BELONG
		"ディフェンダー", //KEYWORD
		"トリガー / このカードをトラッシュする。フィールドにある一番低いコストを持つ相手のユニットを1枚選んで、そのユニットと装備しているアイテム全てを持ち主の手札に戻す。", //JP_TRIGGER
		"디펜더 この防御が終わるまでパワー+4000。", //JP_TEXT
		"【Trigger】／將此卡棄置。選擇場上 1 個費用最低的敵方單位，將該單位與其裝備的道具一併返回所有者手牌。", //TW_TRIGGER
		"【防禦者】 直到本次防禦結束為止，戰力 +4000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉" //PRODUCT
		],
	[
		"BT02-044", //ID
		"img/card/BT02-044.png", //SRC
		"アイン", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"6", //COST
		"C", //RARE
		"7500", //POWER
		"2", //HIT
		"ベース / ミシリス", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉" //PRODUCT
		],
	[
		"BT02-045", //ID
		"img/card/BT02-045.png", //SRC
		"メアリー：ベイゴッデス", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"7", //COST
		"R", //RARE
		"7500", //POWER
		"3", //HIT
		"エフェクト / テトラ", //BELONG
		"パッシブ", //KEYWORD
		"", //JP_TRIGGER
		"패시브 自分と相手のターンに1回ずつ、効果で自分の手札を1枚以上トラッシュした場合、1枚ドローする。", //JP_TEXT
		"", //TW_TRIGGER
		"【被動】 雙方的回合各 1 次，若自己因效果而棄置了 1 張或以上的手牌，抽 1 張牌。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉" //PRODUCT
		],
	[
		"BT02-046", //ID
		"img/card/BT02-046.png", //SRC
		"ヘルム：アクアマリン", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"8", //COST
		"UR", //RARE
		"9000", //POWER
		"3", //HIT
		"エフェクト / エリシオン", //BELONG
		"パッシブ、 ガーディアン", //KEYWORD
		"トリガー / このカードを自分の手札に加える", //JP_TRIGGER
		"가디언 防壁[3](隣のレーンの相手のユニットが攻撃する場合、自分の手札を3枚選んでトラッシュしたなら、このユニットでその攻撃を防御する)。<br>패시브 フィールドにあるコスト3以上の相手のユニット全てはバーサーカー(このユニットは攻撃可能な状態であれば必ず攻撃しなければならない)を得る。", //JP_TEXT
		"【Trigger】／將此卡加入自己的手牌。", //TW_TRIGGER
		"【守護者】屏障〔3〕（當相鄰路徑上的敵方單位發動攻擊時，可以棄置 3 張手牌來防禦該單位的攻擊）<br><br>【被動】 場上所有費用為 3 或以上的敵方單位獲得「 狂戰士（此單位若可攻擊，則必須攻擊）」。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉" //PRODUCT
		],
	[
		"BT02-047", //ID
		"img/card/BT02-047.png", //SRC
		"ポリスライン", //NAME
		"スキル", //TYPE
		"波濤", //ELEMENT
		"1", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"フィールドにある디펜더を持つ自分のユニットを1枚選び、このターンが終わるまでパワー+3500。", //JP_TEXT
		"", //TW_TRIGGER
		"選擇場上 1 個具有【防禦者】 的我方單位，直到此回合結束為止，戰力 +3500。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉"  //PRODUCT
		],
	[
		"BT02-048", //ID
		"img/card/BT02-048.png", //SRC
		"私たちは友達！", //NAME
		"スキル", //TYPE
		"波濤", //ELEMENT
		"2", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"フィールドにある가디언を持つ自分のユニット1枚と가디언を持たない自分のユニット1枚を選ぶ。このターンが終わるまで、その中の가디언を持たないユニットのパワーが가디언を持つユニットの今のパワー分上がる。", //JP_TEXT
		"", //TW_TRIGGER
		"選擇場上 1 個具有【守護者】 ，以及 1 個不具【守護者】 的我方單位。直到此回合結束為止，其中不具有【守護者】 的單位戰力提升至等同於另一位所選具有【守護者】 單位的戰力。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉"  //PRODUCT
		],
	[
		"BT02-049", //ID
		"img/card/BT02-049.png", //SRC
		"イージスキャノン牽制射撃", //NAME
		"スキル", //TYPE
		"波濤", //ELEMENT
		"3", //COST
		"R", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"フィールドにある디펜더を持つ自分のユニットを2枚選ぶ。その後、相手に1ダメージを与える。選んだ2枚はこのターンが終わるまで攻撃できない。", //JP_TEXT
		"", //TW_TRIGGER
		"選擇場上 2 個具有【防禦者】 的我方單位，接著，對對手造成 1 點傷害，直到此回合結束為止，所選的 2 個單位無法進行攻擊。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉"  //PRODUCT
		],
	[
		"BT02-050", //ID
		"img/card/BT02-050.png", //SRC
		"ニンジンとウサギパーティー", //NAME
		"スキル", //TYPE
		"波濤", //ELEMENT
		"3", //COST
		"R", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"フィールドにある가디언を持つ自分のユニットを1枚選び、このターンが終わるまでパワー+2000。自分の手札が5枚以上ある場合、更にこのターンが終わるまでヒット+1。", //JP_TEXT
		"", //TW_TRIGGER
		"選擇場上 1 個具有【守護者】 的我方單位，直到此回合結束為止，戰力 +2000。若自己的手牌為 5 張或以上，則額外使該單位命中 +1。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉"  //PRODUCT
		],
	[
		"BT02-051", //ID
		"img/card/BT02-051.png", //SRC
		"海賊の眼差し", //NAME
		"スキル", //TYPE
		"波濤", //ELEMENT
		"4", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"自分の手札を2枚選んでトラッシュする。その後、相手に1ダメージを与える。", //JP_TEXT
		"", //TW_TRIGGER
		"選擇自己的 2 張手牌棄置。接著，對對手造成 1 點傷害。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉"  //PRODUCT
		],
	[
		"BT02-052", //ID
		"img/card/BT02-052.png", //SRC
		"セラミックベスト", //NAME
		"アイテム", //TYPE
		"波濤", //ELEMENT
		"0", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"장착 조건: 3코스트 이하인 유닛<br>パワー+1000。", //JP_TEXT
		"", //TW_TRIGGER
		"【裝備條件：費用 3 以下單位】<br><br>戰力 +1000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉"  //PRODUCT
		],
	[
		"BT02-053", //ID
		"img/card/BT02-053.png", //SRC
		"ガッデシアムジャケット", //NAME
		"アイテム", //TYPE
		"波濤", //ELEMENT
		"1", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"장착 조건: 가디언을 가진 유닛<br>パワー+2000。", //JP_TEXT
		"", //TW_TRIGGER
		"【裝備條件：具有 【守護者】 的單位】<br><br>戰力 +2000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉"  //PRODUCT
		],
	[
		"BT02-054", //ID
		"img/card/BT02-054.png", //SRC
		"ノルンコードグローブ", //NAME
		"アイテム", //TYPE
		"波濤", //ELEMENT
		"2", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"アタッカー", //KEYWORD
		"", //JP_TRIGGER
		"장착 조건: 4코스트 이상인 유닛<br>어태커 潜入[1](このユニットの攻撃を相手のユニットに防御されなかった場合、1枚ドローする)。", //JP_TEXT
		"", //TW_TRIGGER
		"【裝備條件：費用 4 以上單位】<br><br>【攻擊者】 潛入〔1〕（若沒有敵方單位防禦此單位的攻擊，抽 1 張牌。）", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉"  //PRODUCT
		],
	[
		"BT02-055", //ID
		"img/card/BT02-055.png", //SRC
		"クラウン‐ネイキッドキング", //NAME
		"リーダー", //TYPE
		"稲妻", //ELEMENT
		"", //COST
		"L", //RARE
		"", //POWER
		"", //HIT
		"ピルグリム", //BELONG
		"パッシブ", //KEYWORD
		"", //JP_TRIGGER
		"基本面<br>서약 自分は 번개 のカードのみをデッキに入れることができる。<br>각성 自分のリーダーレベルが6以上の場合、このカードを裏返す。<br><br>覚醒面<br>패시브  フィールドにあるアイテムを装備している自分のユニット全てのパワー+1500。", //JP_TEXT
		"", //TW_TRIGGER
		"－ 基本面<br><br>【誓約】 自己的牌組只能放入🟨屬性的卡片。<br>【覺醒】 當自己的領袖等級達 6 以上時，翻轉此卡。<br><br>－ 覺醒面<br><br>【被動】 場上所有裝備道具的我方單位戰力 +1500。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉"  //PRODUCT
		],
	[
		"BT02-056", //ID
		"img/card/BT02-056.png", //SRC
		"トロニー", //NAME
		"ユニット", //TYPE
		"稲妻", //ELEMENT
		"1", //COST
		"C", //RARE
		"1000", //POWER
		"1", //HIT
		"エフェクト / ミシリス", //BELONG
		"エグジット", //KEYWORD
		"", //JP_TRIGGER
		"엑시트 自分のトラッシュゾーンからコスト1のアイテムカードを1枚選んで手札に加える。", //JP_TEXT
		"", //TW_TRIGGER
		"【離場】 從自己的棄置區中選擇 1 張費用為 1 的道具卡，加入手牌。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉"  //PRODUCT
		],
	[
		"BT02-057", //ID
		"img/card/BT02-057.png", //SRC
		"シュガー‐コールミー・ハードボイルド", //NAME
		"ユニット", //TYPE
		"稲妻", //ELEMENT
		"1", //COST
		"SR", //RARE
		"1500", //POWER
		"1", //HIT
		"エフェクト / テトラ", //BELONG
		"アームド", //KEYWORD
		"トリガー / このカードをトラッシュする。2枚ドローする。その後、自分の手札を2枚選んでトラッシュする。", //JP_TRIGGER
		"암드 装備しているアイテム1枚につき、パワー+2000。3枚以上なら更に「어태커 1枚ドローする」を得る。", //JP_TEXT
		"【Trigger】／將此卡棄置。抽 2 張牌。接著，從自己的手牌中選擇 2 張卡棄置。", //TW_TRIGGER
		"【武裝】 此單位每裝備 1 件道具，戰力 +2000。若裝備了 3 件或以上道具，則額外獲得「 【攻擊者】 抽 1 張牌 」。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉"  //PRODUCT
		],
	[
		"BT02-058", //ID
		"img/card/BT02-058.png", //SRC
		"ミルク", //NAME
		"ユニット", //TYPE
		"稲妻", //ELEMENT
		"2", //COST
		"C", //RARE
		"3000", //POWER
		"1", //HIT
		"エフェクト / テトラ", //BELONG
		"エグジット", //KEYWORD
		"", //JP_TRIGGER
		"엑시트 自分のダメージゾーンからアイテムカードを1枚選んで手札に加える。その後、自分の手札を1枚選んでダメージゾーンに置く。", //JP_TEXT
		"", //TW_TRIGGER
		"【離場】 從自己的傷害區中選擇 1 張道具卡加入手牌。接著，從自己的手牌中選擇 1 張卡放入傷害區。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉"  //PRODUCT
		],
	[
		"BT02-059", //ID
		"img/card/BT02-059.png", //SRC
		"エード", //NAME
		"ユニット", //TYPE
		"稲妻", //ELEMENT
		"2", //COST
		"R", //RARE
		"3500", //POWER
		"1", //HIT
		"エフェクト / テトラ", //BELONG
		"エントリー", //KEYWORD
		"", //JP_TRIGGER
		"엔트리 フィールドにある自分のユニットが装備しているアイテムを1枚選び、持ち主の手札に戻すことができる。", //JP_TEXT
		"", //TW_TRIGGER
		"【入場】 可以選擇 1 個場上我方單位所裝備的道具，返回所有者的手牌。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉"  //PRODUCT
		],
	[
		"BT02-060", //ID
		"img/card/BT02-060.png", //SRC
		"エレグ", //NAME
		"ユニット", //TYPE
		"稲妻", //ELEMENT
		"2", //COST
		"SR", //RARE
		"3000", //POWER
		"1", //HIT
		"エフェクト / ミシリス", //BELONG
		"パッシブ", //KEYWORD
		"", //JP_TRIGGER
		"패시브 フィールドにあるアイテムを装備している自分のユニット1枚につき、パワー+2000。3枚以上なら更にヒット+1。", //JP_TEXT
		"", //TW_TRIGGER
		"【被動】 場上每有 1 個裝備道具的我方單位，戰力 +2000。若裝備道具的我方單位數量達 3 張或以上，則額外使命中 +1。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉"  //PRODUCT
		],
	[
		"BT02-061", //ID
		"img/card/BT02-061.png", //SRC
		"ココア", //NAME
		"ユニット", //TYPE
		"稲妻", //ELEMENT
		"3", //COST
		"C", //RARE
		"5000", //POWER
		"1", //HIT
		"ベース / テトラ", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉"  //PRODUCT
		],
	[
		"BT02-062", //ID
		"img/card/BT02-062.png", //SRC
		"プリム‐レイジーサマー", //NAME
		"ユニット", //TYPE
		"稲妻", //ELEMENT
		"3", //COST
		"C", //RARE
		"4000", //POWER
		"1", //HIT
		"エフェクト / テトラ", //BELONG
		"アタッカー、 アームド", //KEYWORD
		"", //JP_TRIGGER
		"암드어태커 アイテムを装備している場合、この攻撃が終わるまで貫通[1](このユニットが攻撃した戦闘で相手のユニットをトラッシュしたなら、相手に1ダメージを与える)を得る。", //JP_TEXT
		"", //TW_TRIGGER
		"【武裝】 【攻擊者】 若裝備道具，直到本次攻擊結束為止，獲得「 【貫通】〔1〕（當此單位攻擊並以戰鬥使敵方單位棄置時，對對手造成 1 點傷害） 」。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉"  //PRODUCT
		],
	[
		"BT02-063", //ID
		"img/card/BT02-063.png", //SRC
		"レオナ", //NAME
		"ユニット", //TYPE
		"稲妻", //ELEMENT
		"3", //COST
		"C", //RARE
		"4000", //POWER
		"1", //HIT
		"エフェクト / テトラ", //BELONG
		"エントリー", //KEYWORD
		"このカードをトラッシュする。自分のデッキからコスト1以下のアイテムカードを1枚選んで手札に加える。デッキをシャッフルする。", //JP_TRIGGER
		"엔트리 対向ユニットのヒット分自分の手札からアイテムカードを選んでトラッシュできる。その後、対向ユニットをトラッシュする。", //JP_TEXT
		"【Trigger】／將此卡棄置。從自己的牌堆中選擇 1 張費用為 1 或以下的道具卡加入手牌，然後洗牌。", //TW_TRIGGER
		"【入場】 可以從手牌中選擇與遭遇單位命中數相同數量的道具卡棄置，若這麼做，遭遇單位棄置。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉"  //PRODUCT
		],
	[
		"BT02-064", //ID
		"img/card/BT02-064.png", //SRC
		"ビスケット", //NAME
		"ユニット", //TYPE
		"稲妻", //ELEMENT
		"4", //COST
		"C", //RARE
		"6000", //POWER
		"2", //HIT
		"ベース / テトラ", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉"  //PRODUCT
		],
	[
		"BT02-065", //ID
		"img/card/BT02-065.png", //SRC
		"ラプラス", //NAME
		"ユニット", //TYPE
		"稲妻", //ELEMENT
		"4", //COST
		"C", //RARE
		"5000", //POWER
		"2", //HIT
		"エフェクト / ミシリス", //BELONG
		"アームド", //KEYWORD
		"", //JP_TRIGGER
		"암드: 유니크《ユニーク》を持つアイテムを装備している場合、パワー+2500。", //JP_TEXT
		"", //TW_TRIGGER
		"【武裝：特殊】 若裝備了屬於《特殊》的道具，戰力 +2500。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉"  //PRODUCT
		],
	[
		"BT02-066", //ID
		"img/card/BT02-066.png", //SRC
		"ネロ", //NAME
		"ユニット", //TYPE
		"稲妻", //ELEMENT
		"4", //COST
		"R", //RARE
		"5000", //POWER
		"2", //HIT
		"エフェクト / テトラ", //BELONG
		"アームド", //KEYWORD
		"", //JP_TRIGGER
		"암드 アイテムを装備しているなら戦闘/効果でトラッシュされる時、このユニットが装備しているアイテムを1枚選んで持ち主の手札に戻すことができる。", //JP_TEXT
		"", //TW_TRIGGER
		"【武裝】 若裝備道具，當此單位因戰鬥或效果而將被棄置，可以選擇裝備的其中 1 個道具，返回其所有者的手牌。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉"  //PRODUCT
		],
	[
		"BT02-067", //ID
		"img/card/BT02-067.png", //SRC
		"クラウン‐ネイキッドキング", //NAME
		"ユニット", //TYPE
		"稲妻", //ELEMENT
		"4", //COST
		"UR", //RARE
		"6000", //POWER
		"2", //HIT
		"エフェクト / ピルグリム", //BELONG
		"アームド", //KEYWORD
		"トリガー / このカードを自分の手札に加える。", //JP_TRIGGER
		"암드: 유니크《ユニーク》を持つアイテムを装備している場合、このユニットが装備しているアイテムの枚数が対向ユニットのヒット分以上なら、어태커 突破(相手のユニットはこのユニットの攻撃を防御できない)を得る。", //JP_TEXT
		"【Trigger】／將此卡加入自己的手牌。", //TW_TRIGGER
		"【武裝：特殊】 此單位若裝備了屬於《特殊》的道具，且裝備的道具數量不低於遭遇單位的命中值，獲得「 【攻擊者】 突破（敵方單位無法防禦此單位的攻擊） 」。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉"  //PRODUCT
		],
	[
		"BT02-068", //ID
		"img/card/BT02-068.png", //SRC
		"リター‐フィッシュガード", //NAME
		"ユニット", //TYPE
		"稲妻", //ELEMENT
		"5", //COST
		"C", //RARE
		"6500", //POWER
		"2", //HIT
		"エフェクト / ミシリス", //BELONG
		"エントリー", //KEYWORD
		"", //JP_TRIGGER
		"엔트리 自分のデッキの上から2枚を公開し、その中のアイテムカードを1枚手札に加える。残りは好きな順番でデッキの下に置く。", //JP_TEXT
		"", //TW_TRIGGER
		"【入場】 公開自己牌堆頂部的 2 張卡，從中選擇 1 張道具卡加入手牌。其餘卡片依任意順序放回牌堆底部。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉"  //PRODUCT
		],
	[
		"BT02-069", //ID
		"img/card/BT02-069.png", //SRC
		"ドレイク‐ヴィランレーサー", //NAME
		"ユニット", //TYPE
		"稲妻", //ELEMENT
		"5", //COST
		"R", //RARE
		"5000", //POWER
		"2", //HIT
		"エフェクト / ミシリス", //BELONG
		"アームド", //KEYWORD
		"", //JP_TRIGGER
		"암드 アイテムを装備しているなら戦闘/効果でトラッシュされる時、このユニットが装備しているアイテムを1枚選んでトラッシュできる。その後、トラッシュされない。", //JP_TEXT
		"", //TW_TRIGGER
		"【武裝】 當此單位因戰鬥或效果而棄置，可以選擇並棄置 1 個裝備的道具。若這麼做，此單位不會被棄置。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉"  //PRODUCT
		],
	[
		"BT02-070", //ID
		"img/card/BT02-070.png", //SRC
		"センチ‐マイティホリデー", //NAME
		"ユニット", //TYPE
		"稲妻", //ELEMENT
		"6", //COST
		"C", //RARE
		"8000", //POWER
		"2", //HIT
		"ベース / ミシリス", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉"  //PRODUCT
		],
	[
		"BT02-071", //ID
		"img/card/BT02-071.png", //SRC
		"ソーダ：トゥインクルバニー", //NAME
		"ユニット", //TYPE
		"稲妻", //ELEMENT
		"6", //COST
		"SR", //RARE
		"6000", //POWER
		"2", //HIT
		"エフェクト / テトラ", //BELONG
		"エントリー", //KEYWORD
		"トリガー / このカードを自分の手札に加える。", //JP_TRIGGER
		"엔트리 自分のトラッシュゾーンからアイテムカードを3枚選んで好きな順番でデッキの下に置くことができる。その後、対向ユニットをトラッシュする。", //JP_TEXT
		"【Trigger】／將此卡加入自己的手牌。", //TW_TRIGGER
		"【入場】 可以從自己的棄置區中選擇 3 張道具卡，以任意順序放回牌堆底部。若這麼做，將遭遇單位棄置。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉"  //PRODUCT
		],
	[
		"BT02-072", //ID
		"img/card/BT02-072.png", //SRC
		"マクスウェル‐メカニックホワイト", //NAME
		"ユニット", //TYPE
		"稲妻", //ELEMENT
		"7", //COST
		"R", //RARE
		"8000", //POWER
		"3", //HIT
		"エフェクト / ミシリス", //BELONG
		"アームド", //KEYWORD
		"", //JP_TRIGGER
		"암드 アイテムを装備している場合、ヒット+1。", //JP_TEXT
		"", //TW_TRIGGER
		"【武裝】 若裝備道具，命中 +1。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉"  //PRODUCT
		],
	[
		"BT02-073", //ID
		"img/card/BT02-073.png", //SRC
		"勇気の眼差し", //NAME
		"スキル", //TYPE
		"稲妻", //ELEMENT
		"1", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"自分のダメージゾーンからアイテムカードを1枚選んで手札に加える。その後、自分の手札を1枚選んでダメージゾーンに置く。", //JP_TEXT
		"", //TW_TRIGGER
		"從自己的傷害區中選擇 1 張道具卡，加入手牌。接著，從手牌中選擇 1 張卡，放入傷害區。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉"  //PRODUCT
		],
	[
		"BT02-074", //ID
		"img/card/BT02-074.png", //SRC
		"お食事のお時間です、ご主人様", //NAME
		"スキル", //TYPE
		"稲妻", //ELEMENT
		"1", //COST
		"R", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"自分のデッキから《ユニーク》を持つアイテムカードを1枚手札に加える。デッキをシャッフルする。", //JP_TRIGGER
		"トリガー / このカードをトラッシュする。自分のデッキからコスト1以下のアイテムカードを1枚選んで手札に加える。デッキをシャッフルする。", //JP_TEXT
		"【Trigger】／將此卡棄置。從自己的牌堆中選擇 1 張費用為 1 或以下的道具卡加入手牌，接著洗牌。", //TW_TRIGGER
		"從自己的牌堆中選擇 1 張屬於《特殊》的道具卡加入手牌，接著洗牌。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉"  //PRODUCT
		],
	[
		"BT02-075", //ID
		"img/card/BT02-075.png", //SRC
		"ビギナーズベネフィット", //NAME
		"スキル", //TYPE
		"稲妻", //ELEMENT
		"2", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"フィールドにあるアイテムを1枚選んで持ち主のデッキの下に置く。", //JP_TEXT
		"", //TW_TRIGGER
		"選擇場上的 1 張道具卡，放入所有者的牌堆底部。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉"  //PRODUCT
		],
	[
		"BT02-076", //ID
		"img/card/BT02-076.png", //SRC
		"ロイヤルアタイア", //NAME
		"スキル", //TYPE
		"稲妻", //ELEMENT
		"2", //COST
		"R", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"自分のトラッシュゾーンからコスト1以下のアイテムカードを1枚選んで手札に加える。", //JP_TEXT
		"", //TW_TRIGGER
		"從我方棄置區中選擇 1 張費用為 1 或以下的道具卡加入手牌。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉"  //PRODUCT
		],
	[
		"BT02-077", //ID
		"img/card/BT02-077.png", //SRC
		"ネコの恩返し", //NAME
		"スキル", //TYPE
		"稲妻", //ELEMENT
		"3", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"自分のデッキの上から5枚を公開し、その中のアイテムカードを2枚まで選んで手札に加える。残りは好きな順番でデッキの下に置く。", //JP_TEXT
		"", //TW_TRIGGER
		"公開自己牌堆頂部的 5 張卡，從中選擇最多 2 張道具卡加入手牌。其餘卡片依任意順序放回牌堆底部。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉"  //PRODUCT
		],
	[
		"BT02-078", //ID
		"img/card/BT02-078.png", //SRC
		"セラミックゴーグル", //NAME
		"アイテム", //TYPE
		"稲妻", //ELEMENT
		"0", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"ユニーク", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"장착 조건: 없음", //JP_TEXT
		"", //TW_TRIGGER
		"【裝備條件：無】", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉"  //PRODUCT
		],
	[
		"BT02-079", //ID
		"img/card/BT02-079.png", //SRC
		"ガッデシアムブーツ", //NAME
		"アイテム", //TYPE
		"稲妻", //ELEMENT
		"1", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"アタッカー", //KEYWORD
		"", //JP_TRIGGER
		"장착 조건: 없음<br>어태커 この攻撃が終わるまでパワー+2000。", //JP_TEXT
		"", //TW_TRIGGER
		"【裝備條件：無】<br><br>【攻擊者】 直到本次攻擊結束為止，戰力 +2000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉"  //PRODUCT
		],
	[
		"BT02-080", //ID
		"img/card/BT02-080.png", //SRC
		"アトラスパターンプロテクター", //NAME
		"アイテム", //TYPE
		"稲妻", //ELEMENT
		"2", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"장착 조건: 암드를 가진 유닛<br>パワー+3000。", //JP_TEXT
		"", //TW_TRIGGER
		"【裝備條件：具有 【武裝】 的單位】<br><br>戰力 +3000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉"  //PRODUCT
		],
	[
		"BT02-081", //ID
		"img/card/BT02-081.png", //SRC
		"パターンシリーズ：31ゲイター", //NAME
		"アイテム", //TYPE
		"稲妻", //ELEMENT
		"2", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"ユニーク", //BELONG
		"パッシブ", //KEYWORD
		"", //JP_TRIGGER
		"장착 조건: 없음<br>패시브 自分と相手のターンに1回ずつ、このユニットが戦闘/効果でトラッシュされる時、自分の手札をこのユニットのヒット分選んでトラッシュできる。その後、トラッシュされない。", //JP_TEXT
		"", //TW_TRIGGER
		"【裝備條件：無】<br><br>【被動】 雙方的回合各 1 次，當此單位因戰鬥或效果而將被棄置，可以棄置等同於此單位命中值數量的手牌。若這麼做，此單位不會被棄置。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT02〈ザ・キングダム〉"  //PRODUCT
		],
	[
		"BT03-001", //ID
		"img/card/BT03-001.png", //SRC
		"拉毗：小紅帽", //NAME
		"リーダー", //TYPE
		"炎", //ELEMENT
		"", //COST
		"L", //RARE
		"", //POWER
		"", //HIT
		"エリシオン", //BELONG
		"アクティブ", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"－ 基本面<br><br>【誓約】自己的牌組只能放入🟥屬性的卡片。<br>【覺醒】當自己的領袖等級達 5 以上時，翻轉此卡。<br><br>－ 覺醒面<br><br>【主動：主階段】若自己的技能區中有至少 1 張的技能卡，選擇場上 1 個敵方單位，直到此回合結束為止，戰力 -2000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-002", //ID
		"img/card/BT03-002.png", //SRC
		"毒蛇－愛情光芒", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"1", //COST
		"C", //RARE
		"1500", //POWER
		"1", //HIT
		"エフェクト / テトラ", //BELONG
		"アタッカー", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"【攻擊者】直到本次攻擊結束為止，遭遇單位的戰力 -1500。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-003", //ID
		"img/card/BT03-003.png", //SRC
		"紅蓮：暗影", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"2", //COST
		"C", //RARE
		"2000", //POWER
		"1", //HIT
		"エフェクト / ピルグリム", //BELONG
		"アタッカー", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"【攻擊者】直到本次攻擊結束為止，遭遇單位的戰力 -2000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-004", //ID
		"img/card/BT03-004.png", //SRC
		"阿妮斯：閃耀夏日", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"2", //COST
		"R", //RARE
		"2500", //POWER
		"1", //HIT
		"エフェクト / テトラ", //BELONG
		"エントリー", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"【入場】選擇場上 1 個具有「 【攻擊者】貫通〔1〕 」的我方單位，直到此回合結束為止，獲得「 【攻擊者】貫通〔2〕（當此單位攻擊並以戰鬥使敵方單位棄置時，對對手造成 2 點傷害） 」，且該單位戰力 +1000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-005", //ID
		"img/card/BT03-005.png", //SRC
		"拉毗－白色諾言", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"3", //COST
		"C", //RARE
		"3500", //POWER
		"1", //HIT
		"エフェクト / エリシオン", //BELONG
		"アタッカー", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"【攻擊者】直到本次攻擊結束為止，戰力 +3000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-006", //ID
		"img/card/BT03-006.png", //SRC
		"紅蓮：暗影－蓮花", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"3", //COST
		"SR", //RARE
		"3500", //POWER
		"1", //HIT
		"エフェクト / ピルグリム", //BELONG
		"エントリー", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"【入場】可以從自己技能區中的選擇 1 張技能卡棄置，若這麼做，則抽 1 張牌。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-007", //ID
		"img/card/BT03-007.png", //SRC
		"貝斯蒂－方舟法師", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"4", //COST
		"C", //RARE
		"4000", //POWER
		"2", //HIT
		"エフェクト / エリシオン", //BELONG
		"アタッカー", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"【攻擊者】 若自己的手牌數為 3 張或以下，可以從自己的棄置區中選擇 1 張費用不超過 3 的技能卡加入手牌。若這麼做，直到本次攻擊結束為止，戰力 +2000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-008", //ID
		"img/card/BT03-008.png", //SRC
		"諾伊斯－櫻花舞台", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"4", //COST
		"R", //RARE
		"5000", //POWER
		"2", //HIT
		"エフェクト / テトラ", //BELONG
		"アクティブ", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"【主動：主階段】可以從自己技能區中的選擇 1 個費用為 2 或以下的技能棄置，若這麼做，直到此回合結束為止，獲得「 【攻擊者】貫通〔1〕(當此單位攻擊並以戰鬥使敵方單位棄置時，對對手造成 1 點傷害） 」。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-009", //ID
		"img/card/BT03-009.png", //SRC
		"布蕾德", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"5", //COST
		"SR", //RARE
		"2500", //POWER
		"2", //HIT
		"エフェクト / テトラ", //BELONG
		"アタッカー", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"【Trigger】／將此卡棄置。選擇場上 1 個敵方單位，直到此回合結束為止，戰力 -5000。", //TW_TRIGGER
		"【攻擊者】從自己的手牌中選擇任意數量的卡片棄置。直到此回合結束為止，遭遇單位的戰力減少值，等同於遭棄置的卡片數量 ×2500。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-010", //ID
		"img/card/BT03-010.png", //SRC
		"克勞斯特", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"6", //COST
		"R", //RARE
		"4500", //POWER
		"2", //HIT
		"エフェクト / テトラ", //BELONG
		"エントリー", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"【入場】直到此回合結束為止，遭遇單位戰力 -4000。若該單位因此效果而棄置，抽 1 張牌。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-011", //ID
		"img/card/BT03-011.png", //SRC
		"拉毗：小紅帽", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"7", //COST
		"UR", //RARE
		"6000", //POWER
		"3", //HIT
		"エフェクト / エリシオン", //BELONG
		"アクティブ, アタッカー", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"【Trigger】／將此卡加入自己的手牌。", //TW_TRIGGER
		"【主動：主階段】可以從自己技能區中的選擇 1 個技能棄置，接著，從自己的棄置區中選擇 1 張費用低於該技能的卡牌，加入自己的手牌。<br><br>【攻擊者】直到本次攻擊結束為止，戰力 +2000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-012", //ID
		"img/card/BT03-012.png", //SRC
		"何不一同賞花", //NAME
		"スキル", //TYPE
		"炎", //ELEMENT
		"1", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"【Trigger】／將此卡棄置。從自己的棄置區中選擇 1 張費用為 2 或以下的單位卡加入手牌。", //TW_TRIGGER
		"從自己的手牌中選擇最多 2 張保留，其餘全部棄置。抽牌直到手牌變為 3 張為止。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-013", //ID
		"img/card/BT03-013.png", //SRC
		"New Flavor", //NAME
		"スキル", //TYPE
		"炎", //ELEMENT
		"2", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"選擇場上 1 個敵方單位。若自己與對手的手牌張數不同，直到此回合結束為止，該單位的戰力減少值等同於手牌張數差 × 1000 。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-014", //ID
		"img/card/BT03-014.png", //SRC
		"藝術就是爆炸", //NAME
		"スキル", //TYPE
		"炎", //ELEMENT
		"2", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"選擇場上 1 個費用  4 或以下且具有【攻擊者】的我方單位。直到此回合結束為止，獲得「 【攻擊者】決鬥者（遭遇單位若能防禦，則必須防禦） 」。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-015", //ID
		"img/card/BT03-015.png", //SRC
		"繼承的力量", //NAME
		"スキル", //TYPE
		"炎", //ELEMENT
		"4", //COST
		"R", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"選擇場上 1 個敵方單位。若從自己的手牌中選擇 1 張單位卡棄置，直到此回合結束為止，該單位的戰力減少值等同於所棄置的單位卡戰力。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-016", //ID
		"img/card/BT03-016.png", //SRC
		"鈦金屬面罩", //NAME
		"アイテム", //TYPE
		"炎", //ELEMENT
		"1", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"アタッカー", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"【裝備條件：無】<br><br>【攻擊者】直到本次攻擊結束為止，遭遇單位的戰力 -1000。若該單位因此效果而遭棄置，可以選擇將此單位裝備的 1 個**〈鈦金屬面罩〉**棄置，若這麼做，抽 2 張牌。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-017", //ID
		"img/card/BT03-017.png", //SRC
		"鈦金屬背心", //NAME
		"アイテム", //TYPE
		"炎", //ELEMENT
		"2", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"アクティブ", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"【裝備條件：費用 3 以上單位】<br><br>【主動：主階段】可以選擇自己的 1 張手牌棄置。若這麼做，選擇場上 1 個敵方單位，直到此回合結束為止，戰力變為 3000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-018", //ID
		"img/card/BT03-018.png", //SRC
		"娜嘉－最後的少女時代", //NAME
		"リーダー", //TYPE
		"大地", //ELEMENT
		"", //COST
		"L", //RARE
		"", //POWER
		"", //HIT
		"ミシリス", //BELONG
		"戦線維持", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"－ 基本面<br><br>【誓約】自己的牌組只能放入🟩屬性的卡片。<br>【覺醒】當自己的領袖等級達 5 以上時，翻轉此卡。<br><br>－ 覺醒面<br><br>【戰線構築】若自己所有的單位區皆有單位存在，所有我方單位戰力 +1000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-019", //ID
		"img/card/BT03-019.png", //SRC
		"露菲：冬季購物狂", //NAME
		"ユニット", //TYPE
		"大地", //ELEMENT
		"1", //COST
		"R", //RARE
		"2500", //POWER
		"1", //HIT
		"エフェクト / テトラ", //BELONG
		"レベルリンク", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"【等級連結：6】若自己的領袖等級為 6 或以上，戰力 +2000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-020", //ID
		"img/card/BT03-020.png", //SRC
		"特蕾娜", //NAME
		"ユニット", //TYPE
		"大地", //ELEMENT
		"2", //COST
		"SR", //RARE
		"3500", //POWER
		"1", //HIT
		"エフェクト / ミシリス", //BELONG
		"戦線維持, レベルリンク", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"【Trigger】／將此卡棄置。選擇場上 1 個費用為 3 或以下的敵方單位，將其棄置。", //TW_TRIGGER
		"【等級連結：6】 【戰線構築】若自己的領袖等級為 6 或以上，且自己所有的單位區皆有單位存在，戰力 +3000、命中 +1。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-021", //ID
		"img/card/BT03-021.png", //SRC
		"蒂亞", //NAME
		"ユニット", //TYPE
		"大地", //ELEMENT
		"3", //COST
		"C", //RARE
		"4000", //POWER
		"1", //HIT
		"エフェクト / ミシリス", //BELONG
		"エントリー, 戦線維持", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"【戰線構築】 【入場】若自己所有的單位區皆有單位存在，自己的領袖等級 +1。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-022", //ID
		"img/card/BT03-022.png", //SRC
		"芙蘿拉", //NAME
		"ユニット", //TYPE
		"大地", //ELEMENT
		"3", //COST
		"R", //RARE
		"3000", //POWER
		"1", //HIT
		"エフェクト / ミシリス", //BELONG
		"戦線維持, レベルリンク", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"【等級連結：6】 【戰線構築】 若自己的領袖等級為 6 或以上，且自己所有的單位區皆有單位存在，則場上所有費用為 3 或以下的其他我方單位戰力 +2000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-023", //ID
		"img/card/BT03-023.png", //SRC
		"布麗德－古典工作服", //NAME
		"ユニット", //TYPE
		"大地", //ELEMENT
		"4", //COST
		"C", //RARE
		"4500", //POWER
		"2", //HIT
		"エフェクト / エリシオン", //BELONG
		"エントリー", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"【入場】 公開自己牌堆頂部的 2 張卡，從中選擇 1 張費用為 4 或以下的單位卡加入手牌，將其餘的卡棄置。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-024", //ID
		"img/card/BT03-024.png", //SRC
		"紅蓮", //NAME
		"ユニット", //TYPE
		"大地", //ELEMENT
		"4", //COST
		"C", //RARE
		"4000", //POWER
		"2", //HIT
		"エフェクト / ピルグリム", //BELONG
		"パッシブ", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"【被動】場上其他的所有我方單位，每有 1 命中，戰力 +1000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-025", //ID
		"img/card/BT03-025.png", //SRC
		"迪塞爾－草莓花朵", //NAME
		"ユニット", //TYPE
		"大地", //ELEMENT
		"5", //COST
		"R", //RARE
		"5500", //POWER
		"2", //HIT
		"エフェクト / エリシオン", //BELONG
		"エントリー", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"【入場】若自己的領袖等級為 10 或以上，抽 1 張牌。若非，則領袖等級 +1。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-026", //ID
		"img/card/BT03-026.png", //SRC
		"尤莉亞－溫柔夜曲", //NAME
		"ユニット", //TYPE
		"大地", //ELEMENT
		"6", //COST
		"C", //RARE
		"8500", //POWER
		"2", //HIT
		"ベース / ミシリス", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"－", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-027", //ID
		"img/card/BT03-027.png", //SRC
		"森－後街的夢想", //NAME
		"ユニット", //TYPE
		"大地", //ELEMENT
		"6", //COST
		"SR", //RARE
		"7000", //POWER
		"2", //HIT
		"エフェクト / ミシリス", //BELONG
		"アクティブ", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"【主動：主階段】若此單位的戰力高出遭遇單位 3500 或以上，直到此回合結束為止，獲得「 【攻擊者】貫通〔1〕（當此單位攻擊並將對手單位戰鬥棄置時，對對手造成 1 點傷害） 」。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-028", //ID
		"img/card/BT03-028.png", //SRC
		"娜嘉－最後的少女時代", //NAME
		"ユニット", //TYPE
		"大地", //ELEMENT
		"9", //COST
		"UR", //RARE
		"10000", //POWER
		"3", //HIT
		"エフェクト / ミシリス", //BELONG
		"アタッカー, レベルリンク", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"【Trigger】／將此卡加入自己的手牌。", //TW_TRIGGER
		"【等級連結：10】 【攻擊者】若自己的領袖等級為 10 或以上，獲得「 突破〔費用 4 以下〕（費用為 4 或以下的敵方單位無法防禦此單位的攻擊） 」。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-029", //ID
		"img/card/BT03-029.png", //SRC
		"Brand New Year", //NAME
		"スキル", //TYPE
		"大地", //ELEMENT
		"2", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"選擇場上 1 個費用為 5 或以上的我方單位，直到此回合結束為止，命中 +1。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-030", //ID
		"img/card/BT03-030.png", //SRC
		"最佳路線", //NAME
		"スキル", //TYPE
		"大地", //ELEMENT
		"3", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"直到此回合結束為止，場上所有費用為 3 或以下的我方單位命中 +1。若費用為 3 或以下的我方單位有 3 個以上，則額外抽 1 張牌。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-031", //ID
		"img/card/BT03-031.png", //SRC
		"祭典的尾聲", //NAME
		"スキル", //TYPE
		"大地", //ELEMENT
		"3", //COST
		"R", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"選擇場上 1 個費用為 3 或以下的我方單位。若該單位的戰力高於遭遇單位，則將遭遇單位棄置。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-032", //ID
		"img/card/BT03-032.png", //SRC
		"祕密花園", //NAME
		"スキル", //TYPE
		"大地", //ELEMENT
		"5", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"【Trigger】／將此卡棄置。自己的領袖等級 +1。", //TW_TRIGGER
		"直到此回合結束為止，場上所有費用為 3 或以下的我方單位戰力 +5000。若費用為 3 或以下的我方單位有 3 個以上，則額外使命中 +1。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-033", //ID
		"img/card/BT03-033.png", //SRC
		"稀土金屬夾克", //NAME
		"アイテム", //TYPE
		"大地", //ELEMENT
		"0", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"パッシブ", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"【裝備條件：費用 5 以上單位】<br><br>【被動】自己的容量 +1", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-034", //ID
		"img/card/BT03-034.png", //SRC
		"稀土護目鏡", //NAME
		"アイテム", //TYPE
		"大地", //ELEMENT
		"3", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"【裝備條件：費用 3 以下單位】<br><br>戰力 +2500，命中 +1", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-035", //ID
		"img/card/BT03-035.png", //SRC
		"小美人魚-深淵之花", //NAME
		"リーダー", //TYPE
		"嵐", //ELEMENT
		"", //COST
		"L", //RARE
		"", //POWER
		"", //HIT
		"ピルグリム", //BELONG
		"アクティブ", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"－ 基本面<br><br>【誓約】自己的牌組只能放入🟪屬性的卡片。<br>【覺醒】當自己的領袖等級達 5 以上時，翻轉此卡。<br><br>－ 覺醒面<br><br>【主動：主階段】若對手的手牌數為 3 張或以上，可以選擇自己的 1 張手牌棄置，接著，對手選擇 1 張手牌棄置。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-036", //ID
		"img/card/BT03-036.png", //SRC
		"羅珊娜：高雅海洋", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"1", //COST
		"C", //RARE
		"1000", //POWER
		"1", //HIT
		"エフェクト / テトラ", //BELONG
		"エグジット", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"【離場】場上每有 1 個具有【離場】的我方單位，抽 1 張牌。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-037", //ID
		"img/card/BT03-037.png", //SRC
		"尼希利斯塔", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"2", //COST
		"C", //RARE
		"2000", //POWER
		"1", //HIT
		"エフェクト / ピルグリム", //BELONG
		"エグジット", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"【離場】選擇場上 1 個敵方單位，直到此回合結束為止，場上每有 1 個具有【離場】的我方單位，該單位的戰力 -2500。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-038", //ID
		"img/card/BT03-038.png", //SRC
		"神罰－初次的愛戀", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"2", //COST
		"R", //RARE
		"2500", //POWER
		"1", //HIT
		"エフェクト / ピルグリム", //BELONG
		"エグジット", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"【離場】若對手的手牌數為 3 張或以上，可以選擇自己的 1 張手牌棄置。若這麼做，對手選擇 1 張手牌棄置。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-039", //ID
		"img/card/BT03-039.png", //SRC
		"灰姑娘－水晶公主", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"3", //COST
		"SR", //RARE
		"3000", //POWER
		"1", //HIT
		"エフェクト / ピルグリム", //BELONG
		"エグジット", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"【離場】從自己的棄置區中選擇 1 張費用為 4 的單位卡，加入手牌。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-040", //ID
		"img/card/BT03-040.png", //SRC
		"櫻花－黑夜潛行", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"4", //COST
		"R", //RARE
		"5000", //POWER
		"2", //HIT
		"エフェクト / テトラ", //BELONG
		"パッシブ", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"【被動】 若對手透過 【Trigger】 以外的效果抽牌，則對手僅能保留 4 張手牌，其餘全部棄置。<br><br>（譯註：抽牌階段與加入手牌等效果不會觸發此效果，例如 BT01-051**〈VIP禮物〉**）", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-041", //ID
		"img/card/BT03-041.png", //SRC
		"米哈拉：羈絆鎖鏈", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"4", //COST
		"SR", //RARE
		"5500", //POWER
		"2", //HIT
		"エフェクト / ミシリス", //BELONG
		"ガーディアン, エグジット", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"【Trigger】／將此卡加入自己的手牌。", //TW_TRIGGER
		"【守護者】犧牲〔1〕（當相鄰路徑上的敵方單位發動攻擊時，可以選擇場上 1 個其他的我方單位棄置，來防禦該單位的攻擊）<br><br>【離場】若為對手的回合，可以從自己的手牌中選擇 1 張具有【離場】的單位卡，或是具有【離場】的道具卡棄置。若這麼做，將此卡部署至我方空置的單位區，並且直到自己的回合結束為止，戰力 +2500。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-042", //ID
		"img/card/BT03-042.png", //SRC
		"瑪娜", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"5", //COST
		"C", //RARE
		"5500", //POWER
		"2", //HIT
		"エフェクト / ミシリス", //BELONG
		"パッシブ", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"【被動】 此回合期間，若對手棄置了 1 張或以上的手牌，戰力 +2500。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-043", //ID
		"img/card/BT03-043.png", //SRC
		"梅登－豔陽之下", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"5", //COST
		"C", //RARE
		"4500", //POWER
		"2", //HIT
		"エフェクト / エリシオン", //BELONG
		"エントリー", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"【入場】若遭遇單位為費用 4 或以下，則該遭遇單位直到此回合結束為止，獲得「 【防禦者】終結（當此單位進行防禦宣告時，立即終止本次攻擊，並將此單位棄置） 」。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-044", //ID
		"img/card/BT03-044.png", //SRC
		"小美人魚－深淵之花", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"6", //COST
		"UR", //RARE
		"6000", //POWER
		"2", //HIT
		"エフェクト / ピルグリム", //BELONG
		"アクティブ, エントリー", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"【Trigger】／將此卡棄置。從自己的棄置區中選擇 1 張具有【離場】的單位卡加入手牌。", //TW_TRIGGER
		"【入場】若對手的手牌為 1 張或更少，將遭遇單位棄置。<br><br>【主動：主階段】若對手的手牌為 2 張或更少，直到此回合結束為止，戰力 +3000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-045", //ID
		"img/card/BT03-045.png", //SRC
		"D：殺手妻子－秘密派對清潔工", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"7", //COST
		"R", //RARE
		"7000", //POWER
		"3", //HIT
		"エフェクト / エリシオン", //BELONG
		"エントリー", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"【入場】選擇場上 1 個我方單位棄置。接著，場上所有我方單位直到此回合結束為止，獲得「 【離場】返還（此回合結束時，該單位從自己的棄置區回到手牌） 」。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-046", //ID
		"img/card/BT03-046.png", //SRC
		"Kill the Lord", //NAME
		"スキル", //TYPE
		"嵐", //ELEMENT
		"2", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"選擇場上 1 個費用為 2 或以下的我方單位棄置，接著，抽 1 張牌。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-047", //ID
		"img/card/BT03-047.png", //SRC
		"M.M.R.研究所", //NAME
		"スキル", //TYPE
		"嵐", //ELEMENT
		"2", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"場上所有具有【離場】的我方單位，直到此回合結束為止，戰力 +2000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-048", //ID
		"img/card/BT03-048.png", //SRC
		"軌道電梯", //NAME
		"スキル", //TYPE
		"嵐", //ELEMENT
		"2", //COST
		"R", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"【Trigger】／將此卡棄置。若對手的手牌數為 3 張或以上，則對手選擇 1 張手牌棄置。", //TW_TRIGGER
		"從自己的棄置區中選擇 1 張費用為 4 以上且 6 以下的單位卡，加入手牌。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-049", //ID
		"img/card/BT03-049.png", //SRC
		"痛苦羈絆", //NAME
		"スキル", //TYPE
		"嵐", //ELEMENT
		"3", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"選擇場上 1 個我方單位，直到此回合結束為止，場上所有其他我方單位的戰力增加值等同於該單位的戰力。接著，將該單位棄置。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-050", //ID
		"img/card/BT03-050.png", //SRC
		"神鎘背心", //NAME
		"アイテム", //TYPE
		"嵐", //ELEMENT
		"2", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"エグジット", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"【裝備條件：無】<br><br>【離場】若對手的手牌數為 3 張或以下，選擇場上 1 個費用為 3 或以下的敵方單位棄置。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-051", //ID
		"img/card/BT03-051.png", //SRC
		"神鎘護臂", //NAME
		"アイテム", //TYPE
		"嵐", //ELEMENT
		"3", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"アクティブ", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"【裝備條件：無】<br><br>【主動：主階段】選擇場上 1 個其他具有【離場】的我方單位，直到對手的回合結束為止，選擇並獲得該單位持有的其中 1 個【離場】效果。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-052", //ID
		"img/card/BT03-052.png", //SRC
		"馬斯特：浪漫女僕", //NAME
		"リーダー", //TYPE
		"波濤", //ELEMENT
		"", //COST
		"L", //RARE
		"", //POWER
		"", //HIT
		"エリシオン", //BELONG
		"アクティブ", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"－ 基本面<br><br>【誓約】自己的牌組只能放入🟦屬性的卡片。<br>【覺醒】當自己的領袖等級達 6 以上時，翻轉此卡。<br><br>－ 覺醒面<br><br>【主動：主階段】從自己的技能區選擇 1 張消費為 3 的技能卡棄置。接著，選擇場上一個具有【入場】的我方單位，選擇並發動該單位的其中 1 個【入場】效果。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-053", //ID
		"img/card/BT03-053.png", //SRC
		"魯德米拉：冬日之主", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"1", //COST
		"C", //RARE
		"2000", //POWER
		"1", //HIT
		"エフェクト / テトラ", //BELONG
		"エントリー", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"【入場】抽 1 張牌，接著，對手也抽 1 張牌。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-054", //ID
		"img/card/BT03-054.png", //SRC
		"愛麗絲：仙境兔女郎", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"2", //COST
		"C", //RARE
		"2500", //POWER
		"1", //HIT
		"エフェクト / テトラ", //BELONG
		"エントリー", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"【入場】將自己牌堆頂部的 1 張卡棄置。若該卡為技能卡，則可以發動該卡效果；若非，則自己與對手各抽 1 張牌。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-055", //ID
		"img/card/BT03-055.png", //SRC
		"梅里：海灣女神", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"2", //COST
		"R", //RARE
		"2500", //POWER
		"1", //HIT
		"エフェクト / テトラ", //BELONG
		"エントリー", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"【入場】 公開自己牌堆頂部的 3 張卡，從中選擇 1 張技能卡加入手牌。將其餘的卡棄置。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-056", //ID
		"img/card/BT03-056.png", //SRC
		"哈蘭－宴會魔女", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"3", //COST
		"C", //RARE
		"2000", //POWER
		"1", //HIT
		"エフェクト / ピルグリム", //BELONG
		"エントリー, ディフェンダー", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"【入場】直到對手的回合結束為止，遭遇單位無法進行攻擊。<br><br>【防禦者】直到本次防禦結束為止，戰力 +2000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-057", //ID
		"img/card/BT03-057.png", //SRC
		"富克旺－濕潤兔", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"3", //COST
		"SR", //RARE
		"2500", //POWER
		"1", //HIT
		"エフェクト / テトラ", //BELONG
		"アクティブ", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"【Trigger】／將此卡棄置。抽 1 張牌。", //TW_TRIGGER
		"【主動：主階段】對手抽 1 張牌。從自己的手牌中選擇 1 張單位卡棄置。對手可以從自己的手牌中選擇 1 張費用與該卡相同的卡片棄置。若未這麼做，對手受到等同於所棄置的單位卡命中值的傷害。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-058", //ID
		"img/card/BT03-058.png", //SRC
		"佩珀－海洋維生素", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"4", //COST
		"C", //RARE
		"4000", //POWER
		"2", //HIT
		"エフェクト / ミシリス", //BELONG
		"パッシブ", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"【被動】每當場上的敵方單位進行攻擊時，抽 1 張牌。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-059", //ID
		"img/card/BT03-059.png", //SRC
		"安克：天真女僕", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"4", //COST
		"R", //RARE
		"3000", //POWER
		"2", //HIT
		"エフェクト / エリシオン", //BELONG
		"エントリー, ディフェンダー", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"【入場】可以選擇自己的 2 張手牌棄置。若這麼做，直到對手的回合結束為止，對手不能從手牌中部署費用為 5 或以上的單位卡。<br><br>【防禦者】直到本次防禦結束為止，戰力 +1000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-060", //ID
		"img/card/BT03-060.png", //SRC
		"海倫－浴後", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"5", //COST
		"SR", //RARE
		"4000", //POWER
		"2", //HIT
		"エフェクト / エリシオン", //BELONG
		"エントリー, ディフェンダー", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"【入場】此單位直到本回合結束為止無法進行攻擊。若對手的手牌超過 5 張，則給對手造成等同於張數差的傷害。<br><br>【防禦者】直到本次防禦結束為止，戰力 +1000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-061", //ID
		"img/card/BT03-061.png", //SRC
		"馬斯特：浪漫女僕", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"6", //COST
		"UR", //RARE
		"6000", //POWER
		"2", //HIT
		"エフェクト / エリシオン", //BELONG
		"ガーディアン, ディフェンダー", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"【Trigger】／將此卡加入自己的手牌。", //TW_TRIGGER
		"【守護者】屏障〔2〕（當相鄰路徑上的敵方單位發動攻擊時，可以棄置 2 張手牌來防禦該單位的攻擊）<br><br>【防禦者】直到本次防禦結束為止，戰力 +4000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-062", //ID
		"img/card/BT03-062.png", //SRC
		"梅里－醫療兔", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"7", //COST
		"R", //RARE
		"5500", //POWER
		"3", //HIT
		"エフェクト / エリシオン", //BELONG
		"エントリー, ディフェンダー", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"【入場】選擇自己的 1 張手牌棄置。若這麼做，從自己的技能區中選擇 1 個技能並發動該效果。<br><br>【防禦者】直到本次防禦結束為止，戰力 +2000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-063", //ID
		"img/card/BT03-063.png", //SRC
		"重來就好！", //NAME
		"スキル", //TYPE
		"波濤", //ELEMENT
		"3", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"選擇場上 1 個敵方單位，直到對手的回合結束為止，無法進行攻擊。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-064", //ID
		"img/card/BT03-064.png", //SRC
		"浪漫情人節", //NAME
		"スキル", //TYPE
		"波濤", //ELEMENT
		"3", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"【Trigger】／將此卡棄置。抽 1 張牌。", //TW_TRIGGER
		"選擇場上 1 個具有【防禦者】的我方單位，可以從自己的手牌中選擇與該單位命中數相同張數的卡片棄置。若這麼做，將遭遇單位返回其擁有者的手牌中。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-065", //ID
		"img/card/BT03-065.png", //SRC
		"溫水浴", //NAME
		"スキル", //TYPE
		"波濤", //ELEMENT
		"3", //COST
		"R", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"場上每有 1 個具有 【入場】 的我方單位，抽 1 張牌。直到對手的回合結束為止，對手的 【入場】 效果不能發動。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-066", //ID
		"img/card/BT03-066.png", //SRC
		"Blue Water Island", //NAME
		"スキル", //TYPE
		"波濤", //ELEMENT
		"5", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"若自己的手牌數為 7 張或以上，選擇並棄置手牌直到變為 6 張。接著，每棄置 1 張牌，對對手造成 1 點傷害。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-067", //ID
		"img/card/BT03-067.png", //SRC
		"神鎘臂鎧", //NAME
		"アイテム", //TYPE
		"波濤", //ELEMENT
		"2", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"エグジット", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"【裝備條件：無】<br><br>【離場】可以選擇自己的 1 張手牌棄置，若這麼做，將此單位部署至我方空置的單位區。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-068", //ID
		"img/card/BT03-068.png", //SRC
		"神鎘護目鏡", //NAME
		"アイテム", //TYPE
		"波濤", //ELEMENT
		"2", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"【裝備條件：具有【防禦者】的單位】<br><br>戰力 +3000", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-069", //ID
		"img/card/BT03-069.png", //SRC
		"利維坦", //NAME
		"リーダー", //TYPE
		"稲妻", //ELEMENT
		"", //COST
		"L", //RARE
		"", //POWER
		"", //HIT
		"ピルグリム", //BELONG
		"アクティブ", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"－ 基本面<br><br>【誓約】自己的牌組只能放入🟨屬性的卡片。<br>【覺醒】當自己的領袖等級達 6 以上時，翻轉此卡。<br><br>－ 覺醒面<br><br>【主動：主階段】從自己的牌堆頂部抽取 3 張牌棄置，若因此效果而棄置的道具卡為 1 張或以上，抽 1 張牌。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-070", //ID
		"img/card/BT03-070.png", //SRC
		"普麗瓦蒂：不友善女僕", //NAME
		"ユニット", //TYPE
		"稲妻", //ELEMENT
		"1", //COST
		"C", //RARE
		"2000", //POWER
		"1", //HIT
		"エフェクト / エリシオン", //BELONG
		"アームド", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"【武裝】若裝備道具，戰力 +2000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-071", //ID
		"img/card/BT03-071.png", //SRC
		"德雷克－反派專屬女僕", //NAME
		"ユニット", //TYPE
		"稲妻", //ELEMENT
		"2", //COST
		"C", //RARE
		"3000", //POWER
		"1", //HIT
		"エフェクト / ミシリス", //BELONG
		"エントリー", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"【入場】若場上有裝備道具的我方單位，公開自己牌堆頂部的 3 張卡，從中選擇 1 張道具卡加入手牌。將其餘的卡棄置。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-072", //ID
		"img/card/BT03-072.png", //SRC
		"皇冠", //NAME
		"ユニット", //TYPE
		"稲妻", //ELEMENT
		"2", //COST
		"C", //RARE
		"2000", //POWER
		"1", //HIT
		"エフェクト / ピルグリム", //BELONG
		"エグジット", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"【離場】從自己的棄置區中選擇 1 張費用為 2 的道具卡，加入手牌。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-073", //ID
		"img/card/BT03-073.png", //SRC
		"索達：閃亮兔女郎", //NAME
		"ユニット", //TYPE
		"稲妻", //ELEMENT
		"3", //COST
		"R", //RARE
		"4500", //POWER
		"1", //HIT
		"エフェクト / テトラ", //BELONG
		"アクティブ, アームド", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"【Trigger】／將此卡棄置。抽 2 張牌，接著，從自己的手牌中選擇 2 張卡棄置。", //TW_TRIGGER
		"【武裝】 【主動：主階段】此單位每裝備 1 個道具，將自己牌堆頂部的 3 張卡棄置。直到此回合結束為止，每有 1 張道具卡因此效果而遭棄置，命中 +1。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-074", //ID
		"img/card/BT03-074.png", //SRC
		"特羅尼－甜蜜舞步", //NAME
		"ユニット", //TYPE
		"稲妻", //ELEMENT
		"3", //COST
		"R", //RARE
		"3000", //POWER
		"1", //HIT
		"エフェクト / ミシリス", //BELONG
		"アームド", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"【武裝】此單位每裝備 1 件道具，戰力 +1000。若裝備 2 件或以上道具，則額外獲得「 【離場】 可以選擇場上 1 個未裝備道具的單位棄置 」。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-075", //ID
		"img/card/BT03-075.png", //SRC
		"舒恩", //NAME
		"ユニット", //TYPE
		"稲妻", //ELEMENT
		"4", //COST
		"C", //RARE
		"3500", //POWER
		"2", //HIT
		"エフェクト / ミシリス", //BELONG
		"エントリー", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"【入場】可以從自己的棄置區中選擇最多 3 張道具卡，以任意順序放回牌堆底部。若選擇的卡片費用總和不低於遭遇單位的費用，則遭遇單位棄置。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-076", //ID
		"img/card/BT03-076.png", //SRC
		"萊昂納－動物飼養員", //NAME
		"ユニット", //TYPE
		"稲妻", //ELEMENT
		"4", //COST
		"SR", //RARE
		"5000", //POWER
		"2", //HIT
		"エフェクト / テトラ", //BELONG
		"エグジット", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"【離場】從自己的傷害區中選擇 1 張**〈萊昂納－動物飼養員〉**以外的單位卡，加入自己的手牌。接著，將此單位卡放置於自己的傷害區。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-077", //ID
		"img/card/BT03-077.png", //SRC
		"利維坦", //NAME
		"ユニット", //TYPE
		"稲妻", //ELEMENT
		"5", //COST
		"UR", //RARE
		"5500", //POWER
		"2", //HIT
		"エフェクト / ピルグリム", //BELONG
		"アクティブ, パッシブ", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"【Trigger】／將此卡加入自己的手牌。", //TW_TRIGGER
		"【被動】 此單位不能以我方效果以外的方式裝備道具，且不能裝備 2 個或以上的同名道具。<br><br>【主動：主階段】 可以從自己的棄置區中選擇最多 2 件道具，無視容量並裝備。此單位裝備的所有道具，直到此回合結束為止，費用變為 0 。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-078", //ID
		"img/card/BT03-078.png", //SRC
		"舒格－狂野後花園", //NAME
		"ユニット", //TYPE
		"稲妻", //ELEMENT
		"6", //COST
		"C", //RARE
		"6000", //POWER
		"2", //HIT
		"エフェクト / テトラ", //BELONG
		"アームド", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"【武裝】若裝備道具，當此單位因戰鬥或效果而將被棄置，可以從自己的棄置區中選擇 1 張道具卡，將其放回牌堆底部。若這麼做，此單位與其裝備的道具一併返回其擁有者手牌。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-079", //ID
		"img/card/BT03-079.png", //SRC
		"貝西摩斯", //NAME
		"ユニット", //TYPE
		"稲妻", //ELEMENT
		"8", //COST
		"SR", //RARE
		"6500", //POWER
		"3", //HIT
		"エフェクト / ピルグリム", //BELONG
		"エントリー", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"【入場】可以從自己的棄置區與手牌中選擇 8 張道具卡，以任意順序放回牌堆底部。若這麼做，選擇場上費用總和不超過 8 且任意數量的敵方單位棄置。每有 1 個因此效果而遭棄置的單位，抽 1 張牌。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-080", //ID
		"img/card/BT03-080.png", //SRC
		"你不能死", //NAME
		"スキル", //TYPE
		"稲妻", //ELEMENT
		"1", //COST
		"R", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"選擇場上 1 個我方單位，直到此回合結束為止，獲得「 【被動】每當此單位裝備 1 或以上的道具時，抽 1 張牌 」。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-081", //ID
		"img/card/BT03-081.png", //SRC
		"巨鉗", //NAME
		"スキル", //TYPE
		"稲妻", //ELEMENT
		"2", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"【Trigger】／將此卡棄置。從自己的牌堆中選擇 1 張費用為 1 或以下的道具卡加入手牌，接著洗牌。", //TW_TRIGGER
		"將自己牌堆頂部的 5 張卡棄置。從自己的棄置區中選擇 1 張單位卡加入手牌。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-082", //ID
		"img/card/BT03-082.png", //SRC
		"快點過來啊!!!!!", //NAME
		"スキル", //TYPE
		"稲妻", //ELEMENT
		"2", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"選擇場上 1 個我方單位與其裝備的 1 個道具。場上其他的所有我方單位，直到此回合結束為止，獲得該道具效果。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-083", //ID
		"img/card/BT03-083.png", //SRC
		"代碼：IX護目鏡", //NAME
		"アイテム", //TYPE
		"稲妻", //ELEMENT
		"2", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"ユニーク", //BELONG
		"パッシブ", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"【裝備條件：裝備道具的單位】<br><br>【被動】當此單位因戰鬥或效果而將被棄置，可以選擇並棄置 1 個裝備的**〈代碼：IX護目鏡〉**。若這麼做，此單位與其裝備的道具一併返回其擁有者手牌。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-084", //ID
		"img/card/BT03-084.png", //SRC
		"代碼：IX鞋", //NAME
		"アイテム", //TYPE
		"稲妻", //ELEMENT
		"2", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"アクティブ", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"【裝備條件：無】<br><br>【主動：主階段】將自己牌堆頂部的 3 張卡棄置。若因此效果棄置了 1 張或以上的道具卡，直到對手的回合結束為止，戰力 +3000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT03-085", //ID
		"img/card/BT03-085.png", //SRC
		"代碼：IX夾克", //NAME
		"アイテム", //TYPE
		"稲妻", //ELEMENT
		"3", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"ユニーク", //BELONG
		"アタッカー", //KEYWORD
		"", //JP_TRIGGER
		"", //JP_TEXT
		"", //TW_TRIGGER
		"【裝備條件：費用 3 以上單位】<br><br>【攻擊者】可以選擇自己的 1 張手牌棄置。接著，對手可以選擇與此單位命中值相同數量的手牌棄置。若對手未這麼做，則將遭遇單位棄置。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaブースターパックBT03〈アンブレイカブル〉" //PRODUCT
		],
	[
		"BT04-001", //ID
		"img/card/BT04-001.png", //SRC
		"レーテー", //NAME
		"リーダー", //TYPE
		"炎", //ELEMENT
		"", //COST
		"L", //RARE
		"", //POWER
		"", //HIT
		"サマースペシャル", //BELONG
		"パッシブ", //KEYWORD
		"", //JP_TRIGGER
		"－ 基本面<br><br>【誓約】自分は炎のカードのみをデッキに入れることができる。<br>【覚醒】自分のリーダーレベルが5以上の場合、このカードを裏返す。<br><br>－ 覚醒面<br><br>【パッシブ】自分の効果でダメージゾーンにあるカードを数える時、自分のダメージゾーンにカードが4枚多くあるものとして扱う。", //JP_TEXT
		"", //TW_TRIGGER
		"－ 基本面<br><br>【誓約】 自己的牌組只能放入🟥屬性的卡片。<br>【覺醒】 當自己的領袖等級達 5 以上時，翻轉此卡。<br><br>－ 覺醒面<br><br>【被動】 當由於我方效果而參照傷害區中的卡片數量時，我方傷害區視為有額外 4 張卡片。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-002", //ID
		"img/card/BT04-002.png", //SRC
		"団長 アルンカ", //NAME
		"リーダー", //TYPE
		"炎", //ELEMENT
		"", //COST
		"L", //RARE
		"", //POWER
		"", //HIT
		"ナタロン学園", //BELONG
		"アクティブ", //KEYWORD
		"", //JP_TRIGGER
		"－ 基本面<br><br>【誓約】自分は炎のカードのみをデッキに入れることができる。<br>【覚醒】自分のリーダーレベルが5以上の場合、このカードを裏返す。<br><br>－ 覚醒面<br><br>【アクティブ：メイン】このターンの間、次に自分が手札から配置するユニット1枚はこのターンが終わるまでパワー+3000", //JP_TEXT
		"", //TW_TRIGGER
		"－ 基本面<br><br>【誓約】 自己的牌組只能放入🟥屬性的卡片。<br>【覺醒】 當自己的領袖等級達 5 以上時，翻轉此卡。<br><br>－ 覺醒面<br><br>【主動：主階段】 本回合中，下個從手牌中部署的單位直到此回合結束為止，戰力 +3000。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-003", //ID
		"img/card/BT04-003.png", //SRC
		"アイテール：イゼラの小さな星", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"1", //COST
		"C", //RARE
		"2000", //POWER
		"1", //HIT
		"エフェクト / 王室", //BELONG
		"アタッカー", //KEYWORD
		"", //JP_TRIGGER
		"【アタッカー】この攻撃が終わるまでパワー+2000。", //JP_TEXT
		"", //TW_TRIGGER
		"【攻擊者】 直到本次攻擊結束為止，戰力＋2000。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-004", //ID
		"img/card/BT04-004.png", //SRC
		"研究者 キャロット", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"1", //COST
		"R", //RARE
		"1000", //POWER
		"1", //HIT
		"エフェクト / レインガル", //BELONG
		"エントリー", //KEYWORD
		"", //JP_TRIGGER
		"【エントリー】自分のデッキの上からカードを3枚公開し、その中の《ナタロン学園》を持つカードを1枚選んで手札に加える。残りはトラッシュする。", //JP_TEXT
		"", //TW_TRIGGER
		"【入場】 公開自己牌堆頂部的 3 張卡，從中選擇 1 張屬於《納特倫學院》的卡片加入手牌。將其餘的卡棄置。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-005", //ID
		"img/card/BT04-005.png", //SRC
		"フリーダ", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"1", //COST
		"R", //RARE
		"2000", //POWER
		"1", //HIT
		"エフェクト / サマースペシャル", //BELONG
		"エントリー", //KEYWORD
		"", //JP_TRIGGER
		"【エントリー】自分のデッキの上からカードを1枚ダメージゾーンに置くことができる。その後、1枚ドローする。", //JP_TEXT
		"", //TW_TRIGGER
		"【入場】 可以將自己牌堆頂部的 1 張卡放置到我方的傷害區中。若這麼做，抽 1 張牌。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-006", //ID
		"img/card/BT04-006.png", //SRC
		"真昼の遊泳 プラン", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"1", //COST
		"R", //RARE
		"2000", //POWER
		"1", //HIT
		"エフェクト / ポリティア", //BELONG
		"アタッカー, パッシブ", //KEYWORD
		"", //JP_TRIGGER
		"【パッシブ】自分の効果でダメージゾーンにあるカードを数える時、自分のダメージゾーンにカードが1枚多くあるものとして扱う。<br>【アタッカー】この攻撃が終わるまでパワー+1000。", //JP_TEXT
		"", //TW_TRIGGER
		"【被動】 當由於我方效果而參照傷害區中的卡片數量時，我方傷害區視為有額外 1 張卡片。<br><br>【攻擊者】 直到本次攻擊結束為止，戰力 +1000。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-007", //ID
		"img/card/BT04-007.png", //SRC
		"南国のイセリア", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"2", //COST
		"C", //RARE
		"1500", //POWER
		"1", //HIT
		"エフェクト / サマースペシャル", //BELONG
		"アタッカー", //KEYWORD
		"", //JP_TRIGGER
		"【アタッカー】この攻撃が終わるまで自分のダメージゾーンにあるカード1枚につき、パワー+500。自分のダメージゾーンにあるカードが10枚以上なら、更にヒット+1。", //JP_TEXT
		"", //TW_TRIGGER
		"【攻擊者】 直到本次攻擊結束為止，自己的傷害區中每有 1 張卡片，戰力 +500。若我方傷害區中的卡片數為 10 張或以上，則額外使命中 +1。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-008", //ID
		"img/card/BT04-008.png", //SRC
		"守護天使 モンモランシー：優しげな波の綾", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"2", //COST
		"C", //RARE
		"2000", //POWER
		"1", //HIT
		"エフェクト / サマースペシャル", //BELONG
		"エントリー", //KEYWORD
		"", //JP_TRIGGER
		"【エントリー】相手のダメージゾーンにあるカードが4枚以上なら、このターンが終わるまでパワー+3000。3枚以下なら、自分のデッキの上からカードを1枚ダメージゾーンに置く。その後、相手に1ダメージを与える。", //JP_TEXT
		"", //TW_TRIGGER
		"【入場】 若對手傷害區中的卡片數為 3 張或以下，將我方牌堆頂部的 1 張卡放置到傷害區中。接著，對對手造成 1 點傷害。若為 4 張或以上，則直到此回合結束為止，戰力＋3000。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-009", //ID
		"img/card/BT04-009.png", //SRC
		"旅逸のディエリア：紅蓮の闘姫", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"2", //COST
		"C", //RARE
		"3000", //POWER
		"1", //HIT
		"エフェクト / 未知の世界", //BELONG
		"アタッカー", //KEYWORD
		"", //JP_TRIGGER
		"【アタッカー】この攻撃が終わるまでパワー+2000。", //JP_TEXT
		"", //TW_TRIGGER
		"【攻擊者】 直到本次攻擊結束為止，戰力＋2000。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-010", //ID
		"img/card/BT04-010.png", //SRC
		"ユズ", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"2", //COST
		"C", //RARE
		"2000", //POWER
		"1", //HIT
		"エフェクト / ナタロン学園", //BELONG
		"エントリー, アクティブ", //KEYWORD
		"", //JP_TRIGGER
		"【エントリー】フィールドにある他の自分のユニットを1枚選び、このターンが終わるまでパワー+3000。<br>【アクティブ：メイン】このユニットのパワーが5000以上の場合、このターンが終わるまで対向ユニットのパワー-3000。", //JP_TEXT
		"", //TW_TRIGGER
		"【入場】 選擇場上 1 個其他的我方單位，直到此回合結束為止，戰力＋3000。<br><br>【主動：主階段】 若此單位的戰力為 5000 或以上，遭遇單位直到此回合結束為止，戰力－3000。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-011", //ID
		"img/card/BT04-011.png", //SRC
		"爆撃型 カノン：天使の贈り物", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"2", //COST
		"C", //RARE
		"2500", //POWER
		"1", //HIT
		"エフェクト / ポリティア", //BELONG
		"アタッカー", //KEYWORD
		"", //JP_TRIGGER
		"【アタッカー】この攻撃が終わるまでパワー+3000。", //JP_TEXT
		"", //TW_TRIGGER
		"【攻擊者】 直到本次攻擊結束為止，戰力＋3000。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-012", //ID
		"img/card/BT04-012.png", //SRC
		"ポリティス：狐神社の巫女", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"2", //COST
		"C", //RARE
		"2500", //POWER
		"1", //HIT
		"エフェクト / ポリティア", //BELONG
		"エントリー", //KEYWORD
		"", //JP_TRIGGER
		"【エントリー】コストが自分のダメージゾーンにあるカードの枚数以下の《サマースペシャル》を持つカードを自分のトラッシュゾーンから1枚選び、手札に加える。", //JP_TEXT
		"", //TW_TRIGGER
		"【入場】 從自己的棄置區中選擇 1 張屬於《夏日Special》的卡片加入手牌，該卡的費用不能高於我方傷害區中的卡片數量。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-013", //ID
		"img/card/BT04-013.png", //SRC
		"傍観者 フィナス", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"2", //COST
		"R", //RARE
		"2000", //POWER
		"1", //HIT
		"エフェクト / ナタロン学園", //BELONG
		"エントリー, アクティブ", //KEYWORD
		"", //JP_TRIGGER
		"【エントリー】フィールドにある他の自分のユニットを1枚選び、このターンが終わるまでパワー+3000。<br>【アクティブ：メイン】このユニットのパワーが5000以上の場合、自分のデッキの上からカードを1枚ダメージゾーンに置く。その後、2枚ドローする。", //JP_TEXT
		"", //TW_TRIGGER
		"【入場】 選擇場上 1 個其他的我方單位，直到此回合結束為止，戰力＋3000。<br><br>【主動：主階段】 若此單位的戰力為 5000 或以上，將我方牌堆頂部的 1 張卡放置到傷害區。接著，抽 2 張牌。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-014", //ID
		"img/card/BT04-014.png", //SRC
		"ランディ", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"3", //COST
		"C", //RARE
		"3000", //POWER
		"1", //HIT
		"エフェクト / ポリティア", //BELONG
		"アタッカー, パッシブ", //KEYWORD
		"", //JP_TRIGGER
		"【パッシブ】自分の効果でダメージゾーンにあるカードを数える時、自分のダメージゾーンにカードが2枚多くあるものとして扱う。<br>【アタッカー】この攻撃が終わるまでパワー+3500。", //JP_TEXT
		"", //TW_TRIGGER
		"【被動】 當由於我方效果而參照傷害區的卡片數量時，我方傷害區視為有額外 2 張卡片。<br><br>【攻擊者】 直到本次攻擊結束為止，戰力＋3500。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-015", //ID
		"img/card/BT04-015.png", //SRC
		"夏の弟子 アレクサ", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"3", //COST
		"C", //RARE
		"3000", //POWER
		"1", //HIT
		"エフェクト / サマースペシャル", //BELONG
		"アタッカー", //KEYWORD
		"", //JP_TRIGGER
		"【アタッカー】自分と相手のダメージゾーンにあるカードの合計が5枚以上なら、1枚ドローする。15枚以上なら、更に1枚ドローする。", //JP_TEXT
		"", //TW_TRIGGER
		"【攻擊者】 若自己和對手傷害區中的卡片數合計為 5 張或以上，抽 1 張牌。若為 15 張或以上，則額外抽 1 張牌。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-016", //ID
		"img/card/BT04-016.png", //SRC
		"後継者 ティル", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"3", //COST
		"C", //RARE
		"2000", //POWER
		"1", //HIT
		"エフェクト / ナタロン学園", //BELONG
		"エントリー, アクティブ", //KEYWORD
		"", //JP_TRIGGER
		"【エントリー】フィールドにある他の自分のユニットを1枚選び、このターンが終わるまでパワー+3000。<br>【アクティブ：メイン】このユニットのパワーによって以下の効果の内1つを選ぶ。<br>・5000以上: フィールドにある他の自分のユニットを1枚選び、このターンが終わるまでパワー+3000。<br>・8000以上: 対向ユニットのパワーはこのターンが終わるまで1000になる。", //JP_TEXT
		"", //TW_TRIGGER
		"【入場】 選擇場上 1 個其他的我方單位，直到此回合結束為止戰力＋3000。<br><br>【主動：主階段】 根據此單位的戰力選擇以下其中 1 種效果：<br>・5000 或以上：選擇場上 1 個其他的我方單位，直到此回合結束為止，戰力 +3000。<br>・8000 或以上：直到此回合結束為止，遭遇單位的戰力變為 1000。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-017", //ID
		"img/card/BT04-017.png", //SRC
		"ロビン", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"3", //COST
		"R", //RARE
		"3000", //POWER
		"1", //HIT
		"エフェクト / レファンドス", //BELONG
		"エントリー", //KEYWORD
		"", //JP_TRIGGER
		"【エントリー】自分の手札を1枚選んでトラッシュできる。その後、自分のトラッシュゾーンから《継承者》を持つユニットカードを1枚選んで手札に加える。", //JP_TEXT
		"", //TW_TRIGGER
		"【入場】 可以選擇 1 張自己手牌棄置。若這麼做，從我方棄置區中選擇 1 張屬於《繼承者》的單位卡加入手牌。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-018", //ID
		"img/card/BT04-018.png", //SRC
		"転校生 アーディン", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"3", //COST
		"R", //RARE
		"2000", //POWER
		"1", //HIT
		"エフェクト / ナタロン学園", //BELONG
		"エントリー, アクティブ", //KEYWORD
		"", //JP_TRIGGER
		"【エントリー】フィールドにある他の自分のユニットを1枚選び、このターンが終わるまでパワー+3000。<br>【アクティブ：メイン】このユニットのパワーによって以下の効果の内1つを選ぶ。<br>・5000以上: フィールドにある相手のユニットを1枚選び、このターンが終わるまでパワー-2000。<br>・8000以上: このターンが終わるまで【アタッカー】**貫通[1]**と【アタッカー】**潜入[1]**を得る。", //JP_TEXT
		"", //TW_TRIGGER
		"【入場】 選擇場上 1 個其他的我方單位，直到此回合結束為止戰力＋3000。<br><br>【主動：主階段】 根據此單位的戰力選擇以下其中 1 種效果：<br>・5000 或以上：選擇場上 1 個敵方單位，直到此回合結束為止戰力－2000。<br>・8000 或以上：直到此回合結束為止，獲得「 【攻擊者】 貫通〔1〕 」與「 【攻擊者】 潛入〔1〕 」。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-019", //ID
		"img/card/BT04-019.png", //SRC
		"フェスティバルのエダ", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"3", //COST
		"R", //RARE
		"3000", //POWER
		"1", //HIT
		"エフェクト / サマースペシャル", //BELONG
		"アタッカー", //KEYWORD
		"", //JP_TRIGGER
		"**バーサーカー**(このユニットは攻撃可能な状態であれば必ず攻撃しなければならない)。<br>【アタッカー】相手のダメージゾーンにあるカードが5枚以上なら、この攻撃が終わるまでパワー+4000。4枚以下なら、自分の手札を1枚選んで自分のダメージゾーンに置くことができる。その後、相手に1ダメージを与える。", //JP_TEXT
		"", //TW_TRIGGER
		"狂戰士（此單位若可攻擊，則必須攻擊）<br><br>【攻擊者】 若對手傷害區中的卡片數為 4 張或以下，可以選擇自己的 1 張手牌放置到我方傷害區，若這麼做，對對手造成 1 點傷害。若為 5 張或以上，則直到本次攻擊結束為止，戰力 +4000。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-020", //ID
		"img/card/BT04-020.png", //SRC
		"ヴィクトリカ", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"3", //COST
		"SR", //RARE
		"3000", //POWER
		"1", //HIT
		"エフェクト / 継承者", //BELONG
		"エントリー, パッシブ", //KEYWORD
		"", //JP_TRIGGER
		"【パッシブ】フィールドにある《継承者》か《過去または未来》を持つ他の自分のユニット1枚につき、パワー+1000。<br>【エントリー】フィールドにある《継承者》か《過去または未来》を持つ他の自分のユニット1枚につき、1枚ドローする。", //JP_TEXT
		"", //TW_TRIGGER
		"【被動】 場上每有 1 個其他屬於《繼承者》或《過去或未來》的我方單位，此單位戰力 +1000。<br><br>【入場】 場上每有 1 個其他屬於《繼承者》或《過去或未來》的我方單位，抽 1 張牌。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-021", //ID
		"img/card/BT04-021.png", //SRC
		"アラン", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"3", //COST
		"SR", //RARE
		"4000", //POWER
		"1", //HIT
		"エフェクト / サマースペシャル", //BELONG
		"アタッカー, アクティブ", //KEYWORD
		"【トリガー】／自分のダメージゾーンにあるカードが10枚以上なら、このカードをトラッシュする。相手のダメージゾーンにあるカードが6枚以下なら、相手に1ダメージを与える。", //JP_TRIGGER
		"【アクティブ：アタック】自分と相手のダメージゾーンにあるカードの合計が10枚以上なら、自分の手札を1枚選んでトラッシュできる。その後、このユニットはこのターンのアタックフェイズ中にもう１度攻撃できる。<br>【アタッカー】この攻撃が終わるまでパワー+3000。", //JP_TEXT
		"【Trigger】／若我方傷害區中的卡片數為 10 張或以上，將此卡棄置。若對手傷害區中的卡片數量為 6 或以下，則對其造成 1 點傷害。", //TW_TRIGGER
		"【主動：攻擊階段】 若自己和對手傷害區中的卡片數合計為 10 張或以上，可以選擇自己的 1 張手牌棄置。若這麼做，此單位可以在本回合的攻擊階段額外攻擊 1 次。<br><br>【攻擊者】 直到本次攻擊結束為止，戰力 +3000。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-022", //ID
		"img/card/BT04-022.png", //SRC
		"風紀委員 アリア", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"3", //COST
		"SR", //RARE
		"2000", //POWER
		"1", //HIT
		"エフェクト / ナタロン学園", //BELONG
		"エントリー, アクティブ", //KEYWORD
		"", //JP_TRIGGER
		"【エントリー】フィールドにある他の自分のユニットを1枚選び、このターンが終わるまでパワー+3000。<br>【アクティブ：メイン】このユニットのパワーによって以下の効果の内1つを選ぶ。<br>・5000以上: 自分のトラッシュゾーンからコスト3以下の〈風紀委員 アリア〉以外の《ナタロン学園》を持つユニットカードを1枚選び、手札に加える。<br>・8000以上: このターンが終わるまで【アタッカー】**デュエリスト**を得る。", //JP_TEXT
		"", //TW_TRIGGER
		"【入場】 選擇場上 1 個其他的我方單位，直到此回合結束為止，戰力 +3000。<br><br>【主動：主階段】 根據此單位的戰力選擇以下其中 1 種效果：<br>・5000 或以上：從自己的棄置區中選擇 1 張費用為 3 或以下、〈風紀委員 艾莉雅〉以外且屬於《納特倫學院》的 1 張單位卡，加入自己的手牌。<br>・8000 或以上：直到此回合結束為止，獲得「 【攻擊者】 決鬥者 」。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-023", //ID
		"img/card/BT04-023.png", //SRC
		"セリス：蒼光の真珠", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"4", //COST
		"C", //RARE
		"4000", //POWER
		"2", //HIT
		"エフェクト / サマースペシャル", //BELONG
		"アタッカー", //KEYWORD
		"", //JP_TRIGGER
		"【アタッカー】この攻撃が終わるまで自分のダメージゾーンにあるカード1枚につき、パワー+1000。", //JP_TEXT
		"", //TW_TRIGGER
		"【攻擊者】 直到本次攻擊結束為止，自己的傷害區中每有 1 張卡片，戰力 +1000。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-024", //ID
		"img/card/BT04-024.png", //SRC
		"セリン：眩しい夏", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"4", //COST
		"R", //RARE
		"4000", //POWER
		"2", //HIT
		"エフェクト / サマースペシャル", //BELONG
		"アタッカー", //KEYWORD
		"", //JP_TRIGGER
		"【アタッカー】自分と相手のダメージゾーンにあるカードの枚数の合計が20枚以上なら、相手に1ダメージを与える。", //JP_TEXT
		"", //TW_TRIGGER
		"【攻擊者】 若自己和對手傷害區中的卡片數合計為 20 張或以上，對對手造成 1 點傷害。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-025", //ID
		"img/card/BT04-025.png", //SRC
		"一匹狼 ペイラ", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"4", //COST
		"SR", //RARE
		"3000", //POWER
		"2", //HIT
		"エフェクト / ナタロン学園", //BELONG
		"エントリー, アクティブ", //KEYWORD
		"【トリガー】／このカードをトラッシュする。フィールドにあるユニットを1枚まで選び、自分のターンが終わるまでパワー-3000。", //JP_TRIGGER
		"【エントリー】フィールドにある他の自分のユニットを1枚選び、このターンが終わるまでパワー+3000。<br>【アクティブ：メイン】このユニットのパワーによって以下の効果の内1つを選ぶ。<br>・9000以上: フィールドにある相手のユニットを1枚選び、このターンが終わるまでパワー-7000。<br>・12000以上: このターンが終わるまで「【アタッカー】このユニットが攻撃した戦闘で相手のユニットをトラッシュしたなら、このターンのアタックフェイズ中にもう１度攻撃できる」を得る。", //JP_TEXT
		"【Trigger】／將此卡棄置。選擇場上 1 個單位，直到我方的回合結束為止，戰力 -3000。", //TW_TRIGGER
		"【入場】 選擇場上 1 個其他的我方單位，直到此回合結束為止，戰力 +3000。<br><br>【主動：主階段】 根據此單位的戰力選擇以下其中 1 種效果：<br>・9000 或以上：選擇場上 1 個敵方單位，直到此回合結束為止，戰力 -7000。<br>・12000 或以上：直到此回合結束為止，獲得「 【攻擊者】 若此單位攻擊並以戰鬥使敵方單位棄置，則可以在本回合的攻擊階段額外攻擊 1 次 」。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-026", //ID
		"img/card/BT04-026.png", //SRC
		"海の香り ルルカ", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"5", //COST
		"C", //RARE
		"2500", //POWER
		"2", //HIT
		"エフェクト / サマースペシャル", //BELONG
		"アタッカー", //KEYWORD
		"", //JP_TRIGGER
		"【アタッカー】この攻撃が終わるまで自分のダメージゾーンにあるカード1枚につき、パワー+1000。自分のダメージゾーンにあるカードが5枚以上なら、更にヒット+1。", //JP_TEXT
		"", //TW_TRIGGER
		"【攻擊者】 直到本次攻擊結束為止，自己的傷害區中每有 1 張卡片，戰力 +1000。若我方傷害區中的卡片數為 5 張或以上，則額外使命中 +1。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-027", //ID
		"img/card/BT04-027.png", //SRC
		"団長 アルンカ", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"5", //COST
		"UR", //RARE
		"3000", //POWER
		"2", //HIT
		"エフェクト / ナタロン学園", //BELONG
		"エントリー, アクティブ", //KEYWORD
		"【トリガー】／このカードを自分の手札に加える。", //JP_TRIGGER
		"【エントリー】フィールドにある他の自分のユニットを1枚選び、このターンが終わるまでパワー+3000。<br>【アクティブ：メイン】このユニットのパワーによって以下の効果の内1つを選ぶ。<br>・6000以上: 自分のスキルゾーンからスキルを1枚選び、トラッシュする。<br>・9000以上: このターンが終わるまで【アタッカー】**貫通[1]**を得て、ヒット+1。", //JP_TEXT
		"【Trigger】／將此卡加入自己的手牌。", //TW_TRIGGER
		"【入場】 選擇場上 1 個其他的我方單位，直到此回合結束為止，戰力 +3000。<br><br>【主動：主階段】 根據此單位的戰力選擇以下其中 1 種效果：<br>・6000 或以上：從自己的技能區中選擇 1 個技能棄置。<br>・9000 或以上：直到此回合結束為止，獲得「 【攻擊者】 貫通〔1〕 」、命中 +1。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-028", //ID
		"img/card/BT04-028.png", //SRC
		"銀色の高波 フィナス", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"6", //COST
		"SR", //RARE
		"6000", //POWER
		"2", //HIT
		"エフェクト / サマースペシャル", //BELONG
		"エントリー", //KEYWORD
		"【トリガー】／自分のダメージゾーンにあるカードが10枚以上なら、このカードをトラッシュする。相手のダメージゾーンにあるカードが6枚以下なら、相手に1ダメージを与える。", //JP_TRIGGER
		"【エントリー】自分と相手のダメージゾーンにあるカードの合計が10枚以上なら、このターンが終わるまで相手は【エグジット】効果を発動できない。20枚以上なら、更にフィールドにある相手のユニットを1枚選ぶ。そのユニットはこのターンが終わるまで「【パッシブ】このユニットがトラッシュされる時、このユニットを自分のダメージゾーンに置く」を得る。", //JP_TEXT
		"【Trigger】／若我方傷害區中的卡片數為 10 張或以上，將此卡棄置。若對手傷害區中的卡片數量為 6 或以下，則對其造成 1 點傷害。", //TW_TRIGGER
		"【入場】 若自己和對手傷害區中的卡片數合計為 10 張或以上，直到此回合結束為止，對手無法發動 【離場】 效果。若合計為 20 張或以上，則額外選擇場上 1 個敵方單位，該單位直到此回合結束為止，獲得——<br>・【被動】 當此單位被棄置時，將其放置到自己的傷害區。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-029", //ID
		"img/card/BT04-029.png", //SRC
		"レーテー", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"8", //COST
		"UR", //RARE
		"6000", //POWER
		"3", //HIT
		"エフェクト / サマースペシャル", //BELONG
		"エントリー", //KEYWORD
		"【トリガー】／このカードを自分の手札に加える。", //JP_TRIGGER
		"【エントリー】自分と相手のダメージゾーンにあるカードの合計が10枚以上なら、このターンが終わるまで「【パッシブ】フィールドにある他の自分のユニット全てはパワー+6000」を得る。20枚以上なら、更に対向ユニットをトラッシュする。", //JP_TEXT
		"【Trigger】／將此卡加入自己的手牌。", //TW_TRIGGER
		"【入場】 若自己和對手傷害區中的卡片數合計為 10 張或以上，直到此回合結束為止獲得——<br>・【被動】 場上所有其他我方單位戰力＋6000 。<br><br>若合計為 20 張或以上，額外將遭遇單位棄置。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-030", //ID
		"img/card/BT04-030.png", //SRC
		"たった一つの慰め", //NAME
		"スキル", //TYPE
		"炎", //ELEMENT
		"1", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"フィールドにある自分のユニットを1枚選び、このターンが終わるまでパワー+3000。", //JP_TEXT
		"", //TW_TRIGGER
		"選擇場上 1 個我方單位，直到此回合結束為止，戰力 +3000。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-031", //ID
		"img/card/BT04-031.png", //SRC
		"XII. The Hanged Man", //NAME
		"スキル", //TYPE
		"炎", //ELEMENT
		"1", //COST
		"R", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"自分のダメージゾーンにあるカードが5枚以上なら、1枚ドローする。更にこのターンが終わるまで自分の効果でダメージゾーンにあるカードを数える時、自分のダメージゾーンにカードが3枚多くあるものとして扱う。", //JP_TEXT
		"", //TW_TRIGGER
		"若我方傷害區中的卡片數為 5 張或以上，抽 1 張牌，且直到此回合結束為止，當由於我方效果而參照傷害區中的卡片數量時，我方傷害區視為有額外 3 張卡片。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-032", //ID
		"img/card/BT04-032.png", //SRC
		"マジックバブルメーカー", //NAME
		"スキル", //TYPE
		"炎", //ELEMENT
		"2", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"フィールドにある相手のユニットを1枚選ぶ。このターンが終わるまで自分のダメージゾーンにあるカード1枚につき、そのユニットのパワー-500。", //JP_TEXT
		"", //TW_TRIGGER
		"選擇場上 1 個敵方單位，我方傷害區中每有 1 張卡片，該單位直到此回合結束為止，戰力 -500。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-033", //ID
		"img/card/BT04-033.png", //SRC
		"共に歩んできた季節", //NAME
		"スキル", //TYPE
		"炎", //ELEMENT
		"2", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"このターンの間、次に自分が手札から配置するユニット1枚はこのターンが終わるまで【アタッカー】**略奪[1]**(このユニットが攻撃した戦闘で相手のユニットをトラッシュしたなら1枚ドローする)を得てパワー+3000。", //JP_TEXT
		"", //TW_TRIGGER
		"本回合中，下個從手牌中部署的單位，直到此回合結束為止，獲得「 【攻擊者】掠奪〔1〕（當此單位攻擊並以戰鬥使敵方單位棄置時，抽 1 張牌） 」、戰力 +3000。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-034", //ID
		"img/card/BT04-034.png", //SRC
		"孤独の祈り", //NAME
		"スキル", //TYPE
		"炎", //ELEMENT
		"3", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"フィールドにある自分のユニット全てはこのターンが終わるまでパワー+2000。自分と相手のダメージゾーンにあるカードの合計が10枚以上なら、1枚ドローする。", //JP_TEXT
		"", //TW_TRIGGER
		"場上所有我方單位直到此回合結束為止，戰力 +2000。若自己和對手傷害區中的卡片數合計為 10 張或以上，抽 1 張牌。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-035", //ID
		"img/card/BT04-035.png", //SRC
		"修羅の裏通り", //NAME
		"スキル", //TYPE
		"炎", //ELEMENT
		"3", //COST
		"R", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"【トリガー】／このカードを自分の手札に加える。", //JP_TRIGGER
		"フィールドにある自分のユニットと相手のユニットを1枚ずつ選ぶ。このターンが終わるまで相手のユニットのパワーは自分のユニットのパワー分下がる。その後、選んだ自分のユニットをトラッシュする。", //JP_TEXT
		"【Trigger】／將此卡加入自己的手牌。", //TW_TRIGGER
		"選擇場上我方單位和敵方單位各 1 個，直到此回合結束為止，該敵方單位的戰力減少等同於所選的我方單位戰力。接著，該我方單位棄置。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-036", //ID
		"img/card/BT04-036.png", //SRC
		"寂野の先鋒", //NAME
		"スキル", //TYPE
		"炎", //ELEMENT
		"3", //COST
		"R", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"フィールドにある自分のユニットが2枚の場合、フィールドにある自分のユニット全てはこのターンが終わるまでパワー+3000。", //JP_TEXT
		"", //TW_TRIGGER
		"若場上有 2 個我方單位，則直到此回合結束為止，場上所有我方單位戰力 +3000。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-037", //ID
		"img/card/BT04-037.png", //SRC
		"約束された栄光", //NAME
		"スキル", //TYPE
		"炎", //ELEMENT
		"4", //COST
		"UR", //RARE
		"", //POWER
		"", //HIT
		"聖約", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"自分はこのターンが終わるまで《聖約》を持つスキルを発動できない。自分のトラッシュゾーンからコスト4以下のカードを1枚選んで手札に加える。その後、手札を1枚選んでトラッシュする。フィールドにある《継承者》を持つ自分のユニットを1枚選ぶ。そのユニットはこのターンが終わるまでコストが0になる。その後、1枚ドローする。", //JP_TEXT
		"", //TW_TRIGGER
		"我方直到此回合結束為止，不能發動屬於《聖約》的技能。<br><br>從自己的棄置區中選擇 1 張費用為 4 或以下的卡加入手牌。接著，選擇自己的 1 張手牌棄置。<br><br>選擇場上 1 個屬於《繼承者》的我方單位，直到此回合結束為止，該單位的費用變為 0。接著，抽 1 張牌。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-038", //ID
		"img/card/BT04-038.png", //SRC
		"地獄精髄のローブ", //NAME
		"アイテム", //TYPE
		"炎", //ELEMENT
		"1", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"パッシブ", //KEYWORD
		"", //JP_TRIGGER
		"【装備条件：ナタロン学園を持つユニット】<br><br>【パッシブ】自分のターンの間、パワー+3000。", //JP_TEXT
		"", //TW_TRIGGER
		"【裝備條件：屬於《納特倫學院》的單位】<br><br>【被動】 我方回合期間，戰力 +3000。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-039", //ID
		"img/card/BT04-039.png", //SRC
		"地獄精髄の靴", //NAME
		"アイテム", //TYPE
		"炎", //ELEMENT
		"2", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"アタッカー", //KEYWORD
		"", //JP_TRIGGER
		"【装備条件：夏スペシャルを持つユニット】<br><br>【アタッカー】この攻撃が終わるまで自分のダメージゾーンにあるカード1枚につき、パワー+1000。自分と相手のダメージゾーンにあるカードの合計が15枚以上なら、更に【アタッカー】**デュエリスト**を得る。", //JP_TEXT
		"", //TW_TRIGGER
		"【裝備條件：屬於《夏日Special》的單位】<br><br>【攻擊者】 直到本次攻擊結束為止，我方傷害區中每有 1 張卡片，戰力 +1000。若自己和對手傷害區中的卡片數合計為 15 張或以上，則額外獲得「 【攻擊者】 決鬥者」。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-040", //ID
		"img/card/BT04-040.png", //SRC
		"地獄精髄の冠", //NAME
		"アイテム", //TYPE
		"炎", //ELEMENT
		"3", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"パッシブ", //KEYWORD
		"", //JP_TRIGGER
		"【装備条件：なし】<br><br>【パッシブ】自分のダメージゾーンにあるカードが5枚以上なら、【アタッカー】**貫通[1]**を得る。10枚以上なら、代わりに【アタッカー】**貫通[2]**を得る。", //JP_TEXT
		"", //TW_TRIGGER
		"【裝備條件：無】<br><br>【被動】 若我方傷害區中的卡片數為 5 張或以上，獲得「 【攻擊者】 貫通〔1〕 」。若為 10 張或以上，則改為「 【攻擊者】 貫通〔2〕 」。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-041", //ID
		"img/card/BT04-041.png", //SRC
		"新月のルナ", //NAME
		"リーダー", //TYPE
		"嵐", //ELEMENT
		"", //COST
		"L", //RARE
		"", //POWER
		"", //HIT
		"酷寒の日々", //BELONG
		"アクティブ", //KEYWORD
		"", //JP_TRIGGER
		"－ 基本面<br><br>【誓約】自分は嵐のカードのみをデッキに入れることができる。<br>【覚醒】自分のリーダーレベルが6以上の場合、このカードを裏返す。<br><br>－ 覚醒面<br><br>【アクティブ：メイン】自分の手札から《龍の谷》か《酷寒の日々》を持つカードを1枚選び、ダメージゾーンに置く。その後、自分のトラッシュゾーンからそのカード以下のコストを持つカードを1枚選んで手札に加える。", //JP_TEXT
		"", //TW_TRIGGER
		"－ 基本面<br><br>【誓約】 自己的牌組只能放入🟪屬性的卡片。<br>【覺醒】 當自己的領袖等級達 6 以上時，翻轉此卡。<br><br>－ 覺醒面<br><br>【主動：主階段】 從自己的手牌中選擇 1 張屬於《龍之溪谷》或《嚴寒的日子》的卡片，放置到傷害區中。接著，從自己的棄置區中選擇 1 張費用不高於該卡的卡片，加入自己的手牌。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-042", //ID
		"img/card/BT04-042.png", //SRC
		"龍の伴侶 シェナ", //NAME
		"リーダー", //TYPE
		"嵐", //ELEMENT
		"", //COST
		"L", //RARE
		"", //POWER
		"", //HIT
		"大洋の征服者", //BELONG
		"アクティブ", //KEYWORD
		"", //JP_TRIGGER
		"－ 基本面<br><br>【誓約】自分は嵐のカードのみをデッキに入れることができる。<br>【覚醒】自分のリーダーレベルが5以上の場合、このカードを裏返す。<br><br>－ 覚醒面<br><br>【アクティブ：メイン】フィールドにある自分のユニットを1枚選び、トラッシュする。その後、フィールドにある自分のユニットを1枚選び、このターンが終わるまでパワー+2000。", //JP_TEXT
		"", //TW_TRIGGER
		"－ 基本面<br><br>【誓約】 自己的牌組只能放入🟪屬性的卡片。<br>【覺醒】 當自己的領袖等級達 5 以上時，翻轉此卡。<br><br>－ 覺醒面<br><br>【主動：主階段】 選擇場上 1 個我方單位棄置。接著，選擇場上 1 個我方單位，直到此回合結束為止，戰力 +2000。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-043", //ID
		"img/card/BT04-043.png", //SRC
		"戦闘人形 マヤ", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"1", //COST
		"C", //RARE
		"3500", //POWER
		"1", //HIT
		"エフェクト / 造られた者たち", //BELONG
		"ディフェンダー", //KEYWORD
		"", //JP_TRIGGER
		"【ディフェンダー】**自壊**(このユニットが相手の攻撃を防御したなら、その攻撃を終了させ、このユニットをトラッシュする)。", //JP_TEXT
		"", //TW_TRIGGER
		"【防禦者】 終結（進行防禦宣告時，將本次對手的攻擊終止並將此單位棄置）", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-044", //ID
		"img/card/BT04-044.png", //SRC
		"罪悪のアンジェリカ：星の預言", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"1", //COST
		"C", //RARE
		"500", //POWER
		"1", //HIT
		"エフェクト / 未知の世界", //BELONG
		"エグジット", //KEYWORD
		"", //JP_TRIGGER
		"【エグジット】自分のデッキの上からカードを3枚トラッシュする。この効果で【エグジット】を持つユニットカードが1枚以上トラッシュされた場合、1枚ドローする。", //JP_TEXT
		"", //TW_TRIGGER
		"【離場】 將我方牌堆頂部的 3 張卡棄置。若以此效果棄置了 1 張或以上具有 【離場】 的單位卡，抽 1 張牌。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-045", //ID
		"img/card/BT04-045.png", //SRC
		"ヴェリアン：指先の旋律", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"1", //COST
		"R", //RARE
		"1000", //POWER
		"1", //HIT
		"エフェクト / あらゆる者の敵", //BELONG
		"エグジット", //KEYWORD
		"", //JP_TRIGGER
		"【エグジット】効果でトラッシュされた場合、自分の手札を1枚選んでトラッシュできる。その後、このターンの終了時、空いている自分のユニットゾーンにサイズを無視してこのユニットカードを配置する。", //JP_TEXT
		"", //TW_TRIGGER
		"【離場】 若是因效果而被棄置，可以選擇自己的 1 張手牌棄置。若這麼做，在本回合結束時將此單位部署至我方空置的單位區。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-046", //ID
		"img/card/BT04-046.png", //SRC
		"エルヴィラ", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"1", //COST
		"R", //RARE
		"500", //POWER
		"1", //HIT
		"エフェクト / サンジェラット", //BELONG
		"エグジット", //KEYWORD
		"", //JP_TRIGGER
		"【エグジット】フィールドにある相手のユニットを1枚選び、自分のターンが終わるまでパワー-2000。自分のターンなら更にパワー-1000。", //JP_TEXT
		"", //TW_TRIGGER
		"【離場】 選擇場上 1 個敵方單位，直到此回合結束為止戰力－2000。若為我方的回合，則額外使戰力－1000。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-047", //ID
		"img/card/BT04-047.png", //SRC
		"ユピネ", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"1", //COST
		"R", //RARE
		"4000", //POWER
		"1", //HIT
		"エフェクト / 龍の谷", //BELONG
		"エグジット", //KEYWORD
		"", //JP_TRIGGER
		"【エグジット】このユニットを自分のダメージゾーンに置く。", //JP_TEXT
		"", //TW_TRIGGER
		"【離場】 將此卡放置到我方傷害區。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-048", //ID
		"img/card/BT04-048.png", //SRC
		"月うさぎ ドミニエル", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"2", //COST
		"C", //RARE
		"2500", //POWER
		"1", //HIT
		"エフェクト / 大洋の征服者", //BELONG
		"アクティブ", //KEYWORD
		"", //JP_TRIGGER
		"【アクティブ：メイン】フィールドにある他の自分のユニットを1枚選び、ダメージゾーンに置く。その後、このターンが終わるまでパワー+2000、ヒット+1。", //JP_TEXT
		"", //TW_TRIGGER
		"【主動：主階段】 選擇場上 1 個其他的我方單位，將其移至我方傷害區。接著，直到此回合結束為止戰力＋2000、命中＋1。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-049", //ID
		"img/card/BT04-049.png", //SRC
		"ライア", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"2", //COST
		"C", //RARE
		"2000", //POWER
		"1", //HIT
		"エフェクト / 他の宇宙からの訪問者", //BELONG
		"エントリー, エグジット", //KEYWORD
		"", //JP_TRIGGER
		"【エントリー】フィールドにある自分のユニットを1枚選び、このターンが終わるまで「【パッシブ】このターンの終了時、このユニットをトラッシュする」を得てヒット+1。<br>【エグジット】フィールドにある自分のユニットを1枚選び、相手のターンが終わるまでパワー+2000。", //JP_TEXT
		"", //TW_TRIGGER
		"【入場】 選擇場上 1 個我方單位，直到此回合結束為止獲得——<br>・【被動】 本回合結束時，此單位棄置。<br>・命中＋1。<br><br>【離場】 選擇場上 1 個我方單位，直到對手的回合結束為止，戰力＋2000。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-050", //ID
		"img/card/BT04-050.png", //SRC
		"ロエンナ", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"2", //COST
		"C", //RARE
		"2000", //POWER
		"1", //HIT
		"エフェクト / 他の宇宙からの訪問者", //BELONG
		"パッシブ", //KEYWORD
		"", //JP_TRIGGER
		"【パッシブ】このターンの間、フィールドにてトラッシュされた自分のユニットが1枚以上の場合、このターンが終わるまでパワー+3000。", //JP_TEXT
		"", //TW_TRIGGER
		"【被動】 本回合中若有 1 個或以上的我方單位被棄置，直到此回合結束為止戰力＋3000。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-051", //ID
		"img/card/BT04-051.png", //SRC
		"ロゼ", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"2", //COST
		"C", //RARE
		"3000", //POWER
		"1", //HIT
		"エフェクト / ウィンテンベルク", //BELONG
		"エントリー", //KEYWORD
		"", //JP_TRIGGER
		"【エントリー】自分の手札を1枚選び、ダメージゾーンに置く。その後、1枚ドローする。", //JP_TEXT
		"", //TW_TRIGGER
		"【入場】 選擇自己的 1 張手牌放置到我方傷害區。接著，抽 1 張牌。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-052", //ID
		"img/card/BT04-052.png", //SRC
		"メルセデス：ふわもこレティ", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"2", //COST
		"C", //RARE
		"2000", //POWER
		"1", //HIT
		"エフェクト / ホムンクルス", //BELONG
		"アタッカー", //KEYWORD
		"", //JP_TRIGGER
		"【アタッカー】このターンが終わるまで「【エグジット】自分の手札を1枚選んでトラッシュできる。その後、このターンの間、《ホムンクルス》を持つ自分のユニットが攻撃した回数以下のコストを持つカードを自分のトラッシュゾーンから1枚選び、手札に加える」を得る。", //JP_TEXT
		"", //TW_TRIGGER
		"【攻擊者】 直到此回合結束為止，獲得<br>・【離場】 可以選擇 1 張自己的手牌棄置。若這麼做，從我方棄置區中選擇 1 張卡加入手牌，該卡費用不能高於本回合中我方《人造人》單位已攻擊的次數總和。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-053", //ID
		"img/card/BT04-053.png", //SRC
		"アレンシア：冬のプレゼントおばあちゃん", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"2", //COST
		"C", //RARE
		"1000", //POWER
		"1", //HIT
		"エフェクト / 龍の谷", //BELONG
		"エントリー, パッシブ", //KEYWORD
		"", //JP_TRIGGER
		"【エントリー】2枚ドローできる。その後、自分の手札を1枚選び、ダメージゾーンに置く。<br>【パッシブ】自分のターンの間、自分のダメージゾーンにある《龍の谷》を持つカード1枚につき、パワー+1000。", //JP_TEXT
		"", //TW_TRIGGER
		"【入場】 可以抽 2 張牌。若這麼做，選擇 1 張自己手牌放置到傷害區。<br><br>【被動】 我方回合期間，自己的傷害區中每有 1 張屬於《龍之溪谷》的卡，戰力＋1000。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-054", //ID
		"img/card/BT04-054.png", //SRC
		"ウサミ", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"2", //COST
		"C", //RARE
		"2500", //POWER
		"1", //HIT
		"エフェクト / 他の宇宙からの訪問者", //BELONG
		"エグジット", //KEYWORD
		"", //JP_TRIGGER
		"【エグジット】自分のトラッシュゾーンから《ランウェイファイター》を持つカードを1枚選び、手札に加える。", //JP_TEXT
		"", //TW_TRIGGER
		"【離場】 從自己的棄置區中選擇 1 張屬於《走秀格鬥家》的卡片加入手牌。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-055", //ID
		"img/card/BT04-055.png", //SRC
		"花園のリディカ", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"2", //COST
		"R", //RARE
		"3000", //POWER
		"1", //HIT
		"エフェクト / 秘密の花園", //BELONG
		"アクティブ", //KEYWORD
		"", //JP_TRIGGER
		"【アクティブ：メイン】このターンの間、効果で自分のダメージゾーンに置かれたカードがあるなら、1枚ドローする。", //JP_TEXT
		"", //TW_TRIGGER
		"【主動：主階段】 若本回合中有卡片因效果放置到我方傷害區，抽 1 張牌。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-056", //ID
		"img/card/BT04-056.png", //SRC
		"ラストピース カリン", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"3", //COST
		"C", //RARE
		"3500", //POWER
		"1", //HIT
		"エフェクト / 無欠点都市", //BELONG
		"エントリー", //KEYWORD
		"", //JP_TRIGGER
		"【エントリー】自分の手札を1枚選んでトラッシュする。対向ユニットがコスト3以下の場合、そのユニットをトラッシュする。", //JP_TEXT
		"", //TW_TRIGGER
		"【入場】 選擇自己的 1 張手牌棄置。若遭遇單位的費用為 3 或以下，則該單位棄置。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-057", //ID
		"img/card/BT04-057.png", //SRC
		"モルト", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"3", //COST
		"C", //RARE
		"6000", //POWER
		"1", //HIT
		"エフェクト / 龍の谷", //BELONG
		"エグジット", //KEYWORD
		"", //JP_TRIGGER
		"【エグジット】このユニットを自分のダメージゾーンに置く。", //JP_TEXT
		"", //TW_TRIGGER
		"【離場】 將此卡放置到我方傷害區中。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-058", //ID
		"img/card/BT04-058.png", //SRC
		"ヴェローナ", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"3", //COST
		"C", //RARE
		"6500", //POWER
		"1", //HIT
		"エフェクト / 特殊部隊ファントム", //BELONG
		"エントリー", //KEYWORD
		"", //JP_TRIGGER
		"【エントリー】フィールドにある自分のユニットを1枚選んでトラッシュする。その後、このターンが終わるまでヒット+1。", //JP_TEXT
		"", //TW_TRIGGER
		"【入場】 選擇場上 1 個我方單位棄置。接著，直到此回合結束為止命中＋1。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-059", //ID
		"img/card/BT04-059.png", //SRC
		"神託のエレナ", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"3", //COST
		"C", //RARE
		"3500", //POWER
		"1", //HIT
		"エフェクト / 没落の大地", //BELONG
		"アクティブ", //KEYWORD
		"", //JP_TRIGGER
		"【アクティブ：メイン】このターンの間、フィールドにてトラッシュされた自分のユニットが1枚以上なら、フィールドにある自分のユニットを1枚選び、このターンが終わるまでパワー+5000。", //JP_TEXT
		"", //TW_TRIGGER
		"【主動：主階段】 若本回合中有 1 個或以上的我方單位在場上被棄置，選擇場上 1 個我方單位，直到此回合結束為止戰力＋5000。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-060", //ID
		"img/card/BT04-060.png", //SRC
		"雪国のソリタリア", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"3", //COST
		"C", //RARE
		"2000", //POWER
		"1", //HIT
		"エフェクト / 造られた者たち", //BELONG
		"エグジット", //KEYWORD
		"", //JP_TRIGGER
		"【エグジット】フィールドにある相手のユニットを1枚選び、相手のターンが終わるまでパワー-4000。自分のターンなら更にパワー-1000。", //JP_TEXT
		"", //TW_TRIGGER
		"【離場】 選擇場上 1 個敵方單位，直到對手的回合結束為止戰力－4000。若為我方的回合，則額外使戰力 -1000。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-061", //ID
		"img/card/BT04-061.png", //SRC
		"ペネロペ", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"3", //COST
		"C", //RARE
		"3500", //POWER
		"1", //HIT
		"エフェクト / ウィンテンベルク", //BELONG
		"アクティブ", //KEYWORD
		"", //JP_TRIGGER
		"【アクティブ：メイン】自分の手札からカードを1枚選んでダメージゾーンに置く。その後、自分のトラッシュゾーンからユニットカードを1枚選んで手札に加える。", //JP_TEXT
		"", //TW_TRIGGER
		"【主動：主階段】 選擇 1 張自己手牌放至我方傷害區。接著，從我方棄置區中選擇 1 張單位卡加入手牌。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-062", //ID
		"img/card/BT04-062.png", //SRC
		"孤月のヴェローナ", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"3", //COST
		"R", //RARE
		"3000", //POWER
		"1", //HIT
		"エフェクト / ランウェイファイター", //BELONG
		"エグジット", //KEYWORD
		"", //JP_TRIGGER
		"【エグジット】自分の手札を1枚選んでトラッシュできる。その後、自分のトラッシュゾーンからコスト2以下のユニットカードを1枚選んで手札に加える。《ランウェイファイター》を持つカードをトラッシュした場合、代わりに好きなカードを1枚選んで手札に加える。", //JP_TEXT
		"", //TW_TRIGGER
		"【離場】 可以選擇自己的 1 張手牌棄置。若這麼做，從我方棄置區中選擇 1 張費用為 2 或以下、屬於《走秀格鬥家》的單位卡加入手牌。若該棄置的卡片屬於《走秀格鬥家》，則可以改為選擇任意 1 張卡加入手牌。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-063", //ID
		"img/card/BT04-063.png", //SRC
		"セシリア：黒羽の夢魔", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"4", //COST
		"C", //RARE
		"4000", //POWER
		"2", //HIT
		"エフェクト / ウィンテンベルク", //BELONG
		"アクティブ", //KEYWORD
		"", //JP_TRIGGER
		"【アクティブ：メイン】このターンの間、自分のフィールド、デッキ、手札のいずれかからダメージゾーンに置かれたカードがあるなら、1枚ドローする。", //JP_TEXT
		"", //TW_TRIGGER
		"【主動：主階段】 本回合期間，若自己場上、牌堆或手牌中的卡被放置到傷害區，抽 1 張牌。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-064", //ID
		"img/card/BT04-064.png", //SRC
		"ルナ", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"4", //COST
		"R", //RARE
		"3000", //POWER
		"2", //HIT
		"エフェクト / 龍の谷", //BELONG
		"エントリー, アクティブ", //KEYWORD
		"", //JP_TRIGGER
		"【エントリー】自分のトラッシュゾーンからカードを1枚選び、ダメージゾーンに置くことができる。<br>【アクティブ：メイン】対向ユニットのコストが自分のダメージゾーンにある《龍の谷》を持つカードの枚数より低い場合、自分の手札を1枚選んでトラッシュする。その後、対向ユニットをトラッシュする。", //JP_TEXT
		"", //TW_TRIGGER
		"【入場】 可以從我方棄置區中選擇 1 張卡放置到傷害區。<br><br>【主動：主階段】 若遭遇單位的費用低於我方傷害區中《龍之溪谷》的卡片數量，選擇 1 張自己手牌棄置。接著，將遭遇單位棄置。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-065", //ID
		"img/card/BT04-065.png", //SRC
		"夜の宴会 リリアス", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"4", //COST
		"R", //RARE
		"6000", //POWER
		"2", //HIT
		"エフェクト / ファーランド", //BELONG
		"エントリー, ガーディアン", //KEYWORD
		"", //JP_TRIGGER
		"【エントリー】フィールドにある自分のユニットを1枚選んでトラッシュする。<br>【ガーディアン】**犠牲[1]**(隣のレーンの相手のユニットが攻撃する場合、フィールドにある他の自分のユニットを1枚選んでトラッシュしたなら、このユニットでその攻撃を防御する)。", //JP_TEXT
		"", //TW_TRIGGER
		"【入場】 選擇場上 1 個我方單位棄置。<br><br>【守護者】 犧牲〔1〕（當相鄰路徑上的敵方單位發動攻擊時，可以選擇場上 1 個其他的我方單位棄置，來防禦該單位的攻擊）", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-066", //ID
		"img/card/BT04-066.png", //SRC
		"海の亡霊 ポリティス", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"4", //COST
		"R", //RARE
		"4500", //POWER
		"2", //HIT
		"エフェクト / 大洋の征服者", //BELONG
		"エグジット", //KEYWORD
		"", //JP_TRIGGER
		"【エグジット】自分のデッキの上からカードを4枚公開できる。その後、その中の1枚を選んでダメージゾーンに置き、1枚を選んで手札に加える。残りはトラッシュする。", //JP_TEXT
		"", //TW_TRIGGER
		"【離場】 可以公開自己牌堆頂部的 4 張卡。若這麼做，從中選擇 1 張卡放置到我方傷害區，選擇 1 張加入自己的手牌。將其餘的卡棄置。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-067", //ID
		"img/card/BT04-067.png", //SRC
		"ラヴィ：疾走する虹", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"4", //COST
		"SR", //RARE
		"2500", //POWER
		"2", //HIT
		"エフェクト / ホムンクルス", //BELONG
		"アタッカー", //KEYWORD
		"", //JP_TRIGGER
		"【アタッカー】このターンが終わるまで「【エグジット】このターンの間、《ホムンクルス》を持つ自分のユニットが攻撃した回数以下のコストの〈ラヴィ：疾走する虹〉以外の《ホムンクルス》を持つユニットカードを自分のトラッシュゾーンから1枚選び、空いている自分のユニットゾーンにサイズを無視して配置する」を得る。", //JP_TEXT
		"", //TW_TRIGGER
		"【攻擊者】 直到此回合結束為止，獲得——<br>・【離場】 從我方棄置區中選擇 1 張《蘿菲：奔馳彩虹》以外的單位卡部署至我方空置的單位區，該單位的費用不能高於本回合中我方《人造人》單位已攻擊的次數總和。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-068", //ID
		"img/card/BT04-068.png", //SRC
		"深淵のユピネ", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"5", //COST
		"SR", //RARE
		"3000", //POWER
		"2", //HIT
		"エフェクト / 龍の谷", //BELONG
		"エントリー, パッシブ", //KEYWORD
		"", //JP_TRIGGER
		"【エントリー】自分の手札からカードを1枚選び、ダメージゾーンに置くことができる。置かなかった場合、フィールドにある自分のユニットを1枚選んでトラッシュする。<br>【パッシブ】自分のダメージゾーンにある《龍の谷》を持つカード1枚につき、パワー+1000。自分のダメージゾーンにある《龍の谷》を持つカードが5枚以上なら、更にヒット+1。", //JP_TEXT
		"", //TW_TRIGGER
		"【入場】 可以選擇 1 張自己手牌放置到傷害區。若不放置，則選擇場上 1 個我方單位棄置。<br><br>【被動】 我方傷害區中每有 1 張屬於《龍之溪谷》的卡片，戰力 +1000。若有 5 張或以上，則額外使命中 +1。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-069", //ID
		"img/card/BT04-069.png", //SRC
		"鎮魂のロエンナ", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"5", //COST
		"SR", //RARE
		"5000", //POWER
		"2", //HIT
		"エフェクト / ランウェイファイター", //BELONG
		"エグジット", //KEYWORD
		"", //JP_TRIGGER
		"【エグジット】自分のトラッシュゾーンから【トリガー】を持たず、カード名が異なるカードを6枚選んで好きな順番でデッキの下に置くことができる。その後、空いている自分のユニットゾーンにサイズを無視してこのユニットカードを配置する。選んだカードの中に《ランウェイファイター》を持つカードが2枚以上あり、自分のダメージゾーンにあるカードが7枚以上なら、自分のダメージゾーンからカードを1枚選んでトラッシュできる。", //JP_TEXT
		"", //TW_TRIGGER
		"【離場】 可以從我方棄置區中選擇 6 張名稱不同、不具有 【Trigger】 效果的卡片，以任意順序放回牌堆底部。若這麼做，將此單位部署至我方空置的單位區。<br><br>若選擇的卡片中有 2 張或以上屬於《走秀格鬥家》，且我方傷害區中有 7 張或以上的卡片，則可以選擇傷害區中的 1 張卡棄置。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-070", //ID
		"img/card/BT04-070.png", //SRC
		"龍の伴侶 シェナ", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"5", //COST
		"UR", //RARE
		"6000", //POWER
		"2", //HIT
		"エフェクト / 大洋の征服者", //BELONG
		"エントリー, エグジット", //KEYWORD
		"【トリガー】／このカードを自分の手札に加える。", //JP_TRIGGER
		"【エントリー】フィールドにある自分のユニットを1枚選んでトラッシュする。他の自分のユニットをトラッシュした場合、1枚ドローし、相手のターンが終わるまでパワー+2000。<br>【エグジット】自分の手札を1枚選んでトラッシュできる。その後、【エントリー】、【アタッカー】、【アクティブ】の内1つを宣言する。次のターンが終わるまで相手はその効果を発動できない。", //JP_TEXT
		"【Trigger】／將此卡加入自己的手牌。", //TW_TRIGGER
		"【入場】 選擇場上 1 個我方單位棄置。若棄置了其他的我方單位，抽 1 張牌，且直到此回合結束為止，獲得戰力 +2000。<br><br>【離場】 可以選擇自己的 1 張手牌棄置。若這麼做，從以下「 【入場】 、【攻擊者】 、【主動】 」效果中選擇一種，直到下個回合結束為止，對手不能發動該效果。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-071", //ID
		"img/card/BT04-071.png", //SRC
		"セリラ", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"6", //COST
		"C", //RARE
		"6000", //POWER
		"2", //HIT
		"エフェクト / レインガル", //BELONG
		"エグジット", //KEYWORD
		"", //JP_TRIGGER
		"【エグジット】効果でトラッシュされた場合、自分の手札を1枚選んでトラッシュできる。その後、相手に1ダメージを与える。", //JP_TEXT
		"", //TW_TRIGGER
		"【離場】 若是因效果而被棄置，可以選擇自己的 1 張手牌棄置。若這麼做，對對手造成 1 點傷害。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-072", //ID
		"img/card/BT04-072.png", //SRC
		"新月のルナ", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"6", //COST
		"UR", //RARE
		"6000", //POWER
		"2", //HIT
		"エフェクト / 酷寒の日々", //BELONG
		"エントリー", //KEYWORD
		"【トリガー】／このカードを自分の手札に加える。", //JP_TRIGGER
		"【エントリー】1枚ドローできる。その後、自分の手札からカードを1枚選んでダメージゾーンに置く。<br>​【エントリー】自分のダメージゾーンに《龍の谷》を持つカードが5枚以上あるなら、自分のダメージゾーンからカードを1枚選んでトラッシュし、このターンが終わるまでトラッシュしたカードのコスト1につき、パワー+1000。", //JP_TEXT
		"【Trigger】／將此卡加入自己的手牌。", //TW_TRIGGER
		"【入場】 可以抽 1 張牌。若這麼做，選擇 1 張自己手牌放置到傷害區。<br><br>【入場】 若我方傷害區中有 5 張或以上屬於《龍之溪谷》的卡片，從我方傷害區中選擇 1 張卡棄置，並且直到此回合結束為止，該棄置的卡片每具有 1 點費用，戰力＋1000。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-073", //ID
		"img/card/BT04-073.png", //SRC
		"蒼穹のイリーナブ", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"7", //COST
		"R", //RARE
		"5500", //POWER
		"3", //HIT
		"エフェクト / 酷寒の日々", //BELONG
		"エントリー", //KEYWORD
		"【トリガー】／このカードをトラッシュする。自分のダメージゾーンにある《龍の谷》を持つカードの枚数以下のコストを持つ相手のユニットを1枚選んでトラッシュする。", //JP_TRIGGER
		"【エントリー】コストの合計が自分のダメージゾーンにある《龍の谷》を持つカードの枚数以下になるように、フィールドにある相手のユニットを好きな枚数選んでトラッシュする。2枚以上トラッシュした場合、このユニットはこのターンが終わるまで攻撃できない。", //JP_TEXT
		"【Trigger】／將此卡棄置。選擇場上 1 個敵方單位棄置，該單位的費用不能高於我方傷害區中《龍之溪谷》的卡片數量。", //TW_TRIGGER
		"【入場】 選擇場上任意數量的敵方單位棄置，其費用總和不能高於我方傷害區中《龍之溪谷》的卡片數量。若以此效果棄置了 2 個或以上的單位，則此單位直到此回合結束為止，無法進行攻擊。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-074", //ID
		"img/card/BT04-074.png", //SRC
		"森の賢者 ヴィヴィアン：ライラックの香り", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"7", //COST
		"SR", //RARE
		"4000", //POWER
		"3", //HIT
		"エフェクト / 没落の大地", //BELONG
		"エントリー", //KEYWORD
		"【トリガー】／このカードをトラッシュする。自分のトラッシュゾーンから【エグジット】を持つユニットカードを1枚選んで手札に加える。", //JP_TRIGGER
		"【エントリー】フィールドにある他の自分のユニットを1枚選んでトラッシュできる。その後、トラッシュしたユニットのコスト以下の相手のユニットをフィールドから1枚選んでトラッシュする。", //JP_TEXT
		"【Trigger】／將此卡棄置，從自己的棄置區中選擇 1 張具有【離場】 的單位卡加入手牌。", //TW_TRIGGER
		"【入場】 可以選擇場上 1 個其他我方單位棄置。若這麼做，選擇場上 1 個費用相同或以下的敵方單位棄置。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-075", //ID
		"img/card/BT04-075.png", //SRC
		"湖畔の魔女 テネブレア", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"8", //COST
		"UR", //RARE
		"8000", //POWER
		"3", //HIT
		"エフェクト / 酷寒の日々", //BELONG
		"エントリー", //KEYWORD
		"", //JP_TRIGGER
		"【エントリー】1枚ドローできる。その後、自分の手札からカードを1枚選んでダメージゾーンに置く。<br>【エントリー】自分のダメージゾーンにある《龍の谷》を持つカードが8枚以上なら、対向ユニットを相手のダメージゾーンに置く。", //JP_TEXT
		"", //TW_TRIGGER
		"【入場】 可以抽 1 張牌。若這麼做，選擇 1 張自己手牌放置到傷害區。<br><br>【入場】 若我方傷害區中《龍之溪谷》的卡片數量為 8 張或以上，將遭遇單位移至對手的傷害區中。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-076", //ID
		"img/card/BT04-076.png", //SRC
		"内側の存在", //NAME
		"スキル", //TYPE
		"嵐", //ELEMENT
		"1", //COST
		"R", //RARE
		"", //POWER
		"", //HIT
		"龍の谷", //BELONG
		"", //KEYWORD
		"【トリガー】／このカードをトラッシュする。自分のダメージゾーンにある《龍の谷》を持つカードの枚数以下のコストを持つ相手のユニットを1枚選んでトラッシュする。", //JP_TRIGGER
		"自分のダメージゾーンからカードを2枚まで選んでトラッシュし、トラッシュした枚数分自分のトラッシュゾーンからカードを選んでダメージゾーンに置く。自分のダメージゾーンにある《龍の谷》を持つカードが5枚以上なら、1枚ドローする。", //JP_TEXT
		"【Trigger】／將此卡棄置。選擇場上 1 個敵方單位棄置，該單位的費用不能高於我方傷害區中《龍之溪谷》的卡片數量。", //TW_TRIGGER
		"從自己的傷害區中選擇最多 2 張卡棄置，並從自己的棄置區中選擇數量相同的卡移至傷害區。<br><br>若自己的傷害區中有 5 張或以上屬於《龍之溪谷》的卡片，抽 1 張牌。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-077", //ID
		"img/card/BT04-077.png", //SRC
		"幻惑の翼", //NAME
		"スキル", //TYPE
		"嵐", //ELEMENT
		"2", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"自分の手札からカードを1枚選んでダメージゾーンに置く。2枚ドローする。", //JP_TEXT
		"", //TW_TRIGGER
		"選擇自己的 1 張手牌放置到傷害區，抽 2 張牌。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-078", //ID
		"img/card/BT04-078.png", //SRC
		"誘惑する花", //NAME
		"スキル", //TYPE
		"嵐", //ELEMENT
		"3", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"フィールドにある自分のユニットを1枚選んでトラッシュする。その後、2枚ドローする。", //JP_TEXT
		"", //TW_TRIGGER
		"選擇場上 1 個我方單位棄置，接著，抽 2 張牌。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-079", //ID
		"img/card/BT04-079.png", //SRC
		"お友だちのための魔法", //NAME
		"スキル", //TYPE
		"嵐", //ELEMENT
		"3", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"ホムンクルス", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"自分はこのターンが終わるまで〈お友だちのための魔法〉を発動できない。自分のトラッシュゾーンに《ホムンクルス》を持つユニットカードが5枚以上あるなら、相手に1ダメージを与える。", //JP_TEXT
		"", //TW_TRIGGER
		"直到此回合結束為止，不能使用《為了朋友的魔法》。若自己的棄置區中有 5 張或以上屬於《人造人》的單位卡，對對手造成 1 點傷害。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-080", //ID
		"img/card/BT04-080.png", //SRC
		"花嫁の決意", //NAME
		"スキル", //TYPE
		"嵐", //ELEMENT
		"3", //COST
		"R", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"自分のダメージゾーンにあるカードが8枚以上なら、その中の1枚を選んでトラッシュする。", //JP_TEXT
		"", //TW_TRIGGER
		"若我方傷害區中的卡片數為 8 張或以上，從中選擇 1 張棄置。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-081", //ID
		"img/card/BT04-081.png", //SRC
		"ユーベリウスの牙", //NAME
		"スキル", //TYPE
		"嵐", //ELEMENT
		"4", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"龍の谷", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"自分のダメージゾーンにある《龍の谷》を持つカードが5枚以上なら、フィールドにあるコスト5以下の相手のユニットを1枚選んでトラッシュする。", //JP_TEXT
		"", //TW_TRIGGER
		"若自己的傷害區中有 5 張或以上屬於《龍之溪谷》的卡片，選擇場上 1 個費用為 5 或以下的敵方單位棄置。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-082", //ID
		"img/card/BT04-082.png", //SRC
		"デモンズドライブ", //NAME
		"スキル", //TYPE
		"嵐", //ELEMENT
		"13", //COST
		"SR", //RARE
		"", //POWER
		"", //HIT
		"ホムンクルス", //BELONG
		"", //KEYWORD
		"【トリガー】／このカードをトラッシュする。自分のトラッシュゾーンから《ホムンクルス》を持つユニットカードを1枚選んで手札に加える。", //JP_TRIGGER
		"自分の全てのユニットゾーンにユニットがない場合、自分のトラッシュゾーンから《ホムンクルス》を持ち、カード名が異なるユニットカードを3枚選ぶ。その後、空いている自分のユニットゾーンにサイズを無視して選んだカードを全て配置する。この効果で配置したユニット全てはこのターンの終了時、トラッシュする。", //JP_TEXT
		"【Trigger】／將此卡棄置。從自己的棄置區中選擇 1 張屬於《人造人》的單位卡，加入自己的手牌。", //TW_TRIGGER
		"若我方的所有單位區中皆沒有單位，從自己的棄置區中選擇 3 張名稱各不相同、屬於《人造人》的單位卡。接著，將所選的單位無視容量限制部署至我方空置的單位區，以此效果部署的單位，於我方回合結束時棄置。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-083", //ID
		"img/card/BT04-083.png", //SRC
		"深淵龍の首飾り", //NAME
		"アイテム", //TYPE
		"嵐", //ELEMENT
		"2", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"アクティブ", //KEYWORD
		"", //JP_TRIGGER
		"【装備条件：コスト5以上のユニット】<br><br>【アクティブ：アタック】このターンの間、フィールドにて戦闘/効果でトラッシュされた自分のユニットが1枚以上なら、このターンが終わるまでヒット+1。3枚以上なら更にヒット+1。", //JP_TEXT
		"", //TW_TRIGGER
		"【裝備條件：費用 5 以上單位】<br><br>【主動：攻擊階段】 若本回合中有 1 個或以上場上的我方單位因戰鬥或效果遭到棄置，直到此回合結束為止，命中 +1。若為 3 個或以上，則再額外使命中 +1。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT04-084", //ID
		"img/card/BT04-084.png", //SRC
		"覚醒龍の宝玉", //NAME
		"アイテム", //TYPE
		"嵐", //ELEMENT
		"3", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"エグジット", //KEYWORD
		"", //JP_TRIGGER
		"【装備条件：コスト4以下のユニット】<br><br>【エグジット】空いている自分のユニットゾーンにサイズを無視してこのユニットカードを配置する。", //JP_TEXT
		"", //TW_TRIGGER
		"【裝備條件：費用 4 以下單位】<br><br>【離場】 將此單位部署至我方空置的單位區。", //TW_TEXT
		"エピックセブン NivelArenaブースターパックBT04〈酷寒の日々〉" //PRODUCT
		],
	[
		"BT05-001", //ID
		"img/card/BT05-001.png", //SRC
		"訓練所長カティア", //NAME
		"リーダー", //TYPE
		"炎", //ELEMENT
		"", //COST
		"L", //RARE
		"", //POWER
		"", //HIT
		"アカデミー", //BELONG
		"アクティブ", //KEYWORD
		"", //JP_TRIGGER
		"－ 基本面<br><br>【誓約】自分は炎のカードをデッキに入れ、炎以外のカードは全て同じ属性でなければならない。<br>【覚醒】自分のリーダーレベルが5以上の場合、このカードを裏返す。自分のフィールドに炎以外のカードがあるなら相手は1枚ドローできる。<br><br>－ 覚醒面<br><br>【アクティブ：メイン】自分の手札を1枚選んでトラッシュする。その後、自分のトラッシュゾーンから【トリガー】を持たないコスト2以下のスキルカードを1枚選んで手札に加える。", //JP_TEXT
		"", //TW_TRIGGER
		"－ 基本面<br><br>【誓約】 自己的牌組中必須放入🟥屬性的卡片，除🟥以外的所有卡片必須具有相同屬性。<br>【覺醒】 當自己的領袖等級達 5 以上時，翻轉此卡。若我方戰場上有🟥以外的卡片，則對手可以抽 1 張牌。<br><br>－ 覺醒面<br><br>【主動：主階段】 選擇自己的 1 張手牌棄置，接著從自己的棄置區中選擇 1 張不具 【Trigger】 且費用不超過 2 的技能卡加入手牌。", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-002", //ID
		"img/card/BT05-002.png", //SRC
		"小悪魔レニ", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"1", //COST
		"C", //RARE
		"1000", //POWER
		"1", //HIT
		"エフェクト / 実験体", //BELONG
		"アタッカー, ミックス", //KEYWORD
		"", //JP_TRIGGER
		"【ミックス】【アタッカー】自分のフィールドに炎以外のカードがある場合、この攻撃が終わるまで対向ユニットのパワー-2000。", //JP_TEXT
		"", //TW_TRIGGER
		"【混合】 【攻擊者】 若我方戰場上有🟥屬性以外的卡片，遭遇單位直到本次攻擊結束為止，戰力－2000。", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-003", //ID
		"img/card/BT05-003.png", //SRC
		"射撃教官テオドール", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"2", //COST
		"C", //RARE
		"2500", //POWER
		"1", //HIT
		"エフェクト / アカデミー", //BELONG
		"エントリー, ミックス, クレジット", //KEYWORD
		"", //JP_TRIGGER
		"【クレジット1】このユニットが配置された場合、1枚ドローする。このユニットがトラッシュされた場合、自分の手札を1枚選んでトラッシュする。<br>【ミックス】【エントリー】自分のフィールドに炎以外のカードがある場合、このターンが終わるまで対向ユニットのパワー-4000。", //JP_TEXT
		"", //TW_TRIGGER
		"【借貸：1 】 此單位若被部署，抽 1 張牌。此單位若被棄置，選擇 1 張自己手牌棄置。<br><br>【混合】 【入場】 若我方戰場上有🟥屬性以外的卡片，遭遇單位直到本回合結束為止，戰力－4000。", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-004", //ID
		"img/card/BT05-004.png", //SRC
		"バレンタインロッジ", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"3", //COST
		"R", //RARE
		"2000", //POWER
		"1", //HIT
		"エフェクト / バレンタイン", //BELONG
		"パッシブ, エスケープ", //KEYWORD
		"", //JP_TRIGGER
		"【パッシブ】フィールドにある自分のユニット全ては【アタッカー】**略奪[1]**と「【アタッカー】この攻撃が終わるまでパワー+2000」を得る。<br>【エスケープ】自分のメインフェイズ開始時、このユニットを持ち主のデッキの下に置く。このターンの間、自分が次に手札から配置するユニット1枚はこのターンが終わるまで【アタッカー】**貫通[1]**を得る。", //JP_TEXT
		"", //TW_TRIGGER
		"【被動】 場上所有我方單位獲得「 【攻擊者】 掠奪〔1〕」與「 【攻擊者】 直到本次攻擊結束為止，戰力＋2000 」。<br><br>【逃脫】 我方的主階段開始時，將此單位放入其擁有者的牌堆底部。本回合中，下個從手牌中部署的單位，直到此回合結束為止，獲得「 【攻擊者】 貫通〔1〕」。", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-005", //ID
		"img/card/BT05-005.png", //SRC
		"ビタースウィートラウラ", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"3", //COST
		"SR", //RARE
		"5000", //POWER
		"1", //HIT
		"エフェクト / バレンタイン", //BELONG
		"エスケープ", //KEYWORD
		"【トリガー】／このカードをトラッシュする。自分のトラッシュゾーンからコストの合計が2以下になるように【トリガー】を持たないカードを2枚まで選んで手札に加える。", //JP_TRIGGER
		"【エスケープ】自分のメインフェイズ開始時、フィールドにある相手のユニットを2枚まで選ぶ。このターンが終わるまで選んだユニット全てのパワーをこのユニットのパワー分下げる。このユニットを持ち主のデッキの下に置く。", //JP_TEXT
		"【Trigger】／將此卡棄置。從自己的棄置區中選擇最多 2 張不具 【Trigger】 且費用合計不高於 2 的卡片，加入手牌。", //TW_TRIGGER
		"【逃脫】 我方的主階段開始時，選擇場上最多 2 個敵方單位，直到此回合結束為止，所選單位的戰力減少值等同於此單位的戰力值。將此單位放入其擁有者的牌堆底部。", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-006", //ID
		"img/card/BT05-006.png", //SRC
		"バレンタインタジア", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"4", //COST
		"C", //RARE
		"4500", //POWER
		"2", //HIT
		"エフェクト / バレンタイン", //BELONG
		"パッシブ, クレジット", //KEYWORD
		"", //JP_TRIGGER
		"【クレジット1】このユニットが配置された場合、1枚ドローする。このユニットがトラッシュされた場合、自分の手札を1枚選んでトラッシュする。<br>【パッシブ】フィールドにある他の自分のユニット全ては「【アタッカー】この攻撃が終わるまでパワー+3000」を得る。", //JP_TEXT
		"", //TW_TRIGGER
		"【借貸：1 】 此單位若被部署，抽 1 張牌。此單位若被棄置，選擇 1 張自己手牌棄置。<br><br>【被動】 場上所有其他的我方單位獲得「 【攻擊者】 直到本次攻擊結束為止，戰力＋3000 」。", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-007", //ID
		"img/card/BT05-007.png", //SRC
		"ドラゴンダイリン", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"4", //COST
		"R", //RARE
		"4500", //POWER
		"2", //HIT
		"エフェクト / 実験体", //BELONG
		"エントリー, アタッカー", //KEYWORD
		"", //JP_TRIGGER
		"【エントリー】このターンが終わるまで相手は【ディフェンダー】と【エグジット】効果を発動できない。<br>【アタッカー】この攻撃が終わるまでパワー+2000。", //JP_TEXT
		"", //TW_TRIGGER
		"【入場】 直到此回合結束為止，對手不能發動 【防禦者】 與 【離場】 效果。<br><br>【攻擊者】 直到本次攻擊結束為止，戰力＋2000。", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-008", //ID
		"img/card/BT05-008.png", //SRC
		"深淵の魔王レノックス", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"4", //COST
		"SR", //RARE
		"4000", //POWER
		"2", //HIT
		"エフェクト / レギオン", //BELONG
		"アクティブ, ミックス, クレジット", //KEYWORD
		"", //JP_TRIGGER
		"【クレジット1】このユニットが配置された場合、1枚ドローする。このユニットがトラッシュされた場合、自分の手札を1枚選んでトラッシュする。<br>【ミックス】【アクティブ：メイン】自分のフィールドに炎以外のカードがある場合、フィールドにある相手のユニットを1枚選び、このターンが終わるまでパワー-2000。この効果をこのターン中に発動したスキルの枚数分更に処理する。", //JP_TEXT
		"", //TW_TRIGGER
		"【借貸：1 】 此單位若被部署，抽 1 張牌。此單位若被棄置，選擇 1 張自己手牌棄置。<br><br>【混合】 【主動：主階段】 若我方場上有🟥屬性以外的卡片，選擇場上 1 個敵方單位，直到此回合結束為止，戰力－2000。此效果的額外處理次數等同於本回合發動的技能數量。", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-009", //ID
		"img/card/BT05-009.png", //SRC
		"イノヒョヌ", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"5", //COST
		"R", //RARE
		"1000", //POWER
		"2", //HIT
		"エフェクト / 着ぐるみパジャマ", //BELONG
		"アタッカー, クレジット", //KEYWORD
		"", //JP_TRIGGER
		"【クレジット1】このユニットが配置された場合、1枚ドローする。このユニットがトラッシュされた場合、自分の手札を1枚選んでトラッシュする。<br>【アタッカー】この攻撃が終わるまで対向ユニットのパワー-4000。この効果でそのユニットをトラッシュしたなら、自分のトラッシュゾーンから【トリガー】を持たないコスト2以下のスキルカードを1枚選んで手札に加える。", //JP_TEXT
		"", //TW_TRIGGER
		"【借貸：1 】 此單位若被部署，抽 1 張牌。此單位若被棄置，選擇 1 張自己手牌棄置。<br><br>【攻擊者】 直到本次攻擊結束為止，遭遇單位戰力－4000。若以此效果棄置了該單位，則從自己的棄置區中選擇 1 張不具 【Trigger】 且費用為 2 或以下的技能卡，加入手牌。", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-010", //ID
		"img/card/BT05-010.png", //SRC
		"夢幻の悪魔シセラ", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"6", //COST
		"R", //RARE
		"3000", //POWER
		"2", //HIT
		"エフェクト / レギオン", //BELONG
		"エントリー", //KEYWORD
		"", //JP_TRIGGER
		"【エントリー】自分のトラッシュゾーンから&lt;夢幻の悪魔シセラ&gt;以外の【トリガー】を持たないカードを1枚選んでデッキの下に置く。その後、このターンが終わるまで対向ユニットのパワー-1000。この効果は対向ユニットがある場合、更に発動できる。", //JP_TEXT
		"", //TW_TRIGGER
		"【入場】 從自己的棄置區中選擇 1 張不具 【Trigger】 且《夢幻惡魔 希瑟拉》以外的卡片，放置到牌堆底部。接著直到此回合結束為止，遭遇單位戰力－1000。若存在遭遇單位，則可以額外發動此效果。（譯註：就是可以重複發動到遭遇單位不存在為止）", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-011", //ID
		"img/card/BT05-011.png", //SRC
		"訓練所長カティア", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"9", //COST
		"UR", //RARE
		"7500", //POWER
		"3", //HIT
		"エフェクト / アカデミー", //BELONG
		"エントリー, アタッカー, ミックス", //KEYWORD
		"【トリガー】／このカードをトラッシュする。自分のトラッシュゾーンからコストの合計が2以下になるように【トリガー】を持たないカードを2枚まで選んで手札に加える。", //JP_TRIGGER
		"【ミックス】【エントリー】自分のフィールドに炎以外のカードがある場合、コスト2以上のスキルが2枚以上あるなら、その中の1枚を選んでトラッシュする。この効果でトラッシュしたスキルの効果を発動できる。<br>【アタッカー】**貫通[X: このターン中に発動したスキルの枚数]。**Xが3以上なら、更にこの攻撃が終わるまで**デュエリスト**を得る。", //JP_TEXT
		"【Trigger】／將此卡棄置。從自己的棄置區中選擇最多 2 張不具 【Trigger】 且費用合計不高於 2 的卡片，加入手牌。", //TW_TRIGGER
		"【混合】 【入場】 若我方戰場上有🟥屬性以外的卡片，且有 2 張或以上費用不低於 2 的技能卡。選擇其中 1 張棄置，可以發動受此效果棄置的卡片效果。<br><br>【攻擊者】 貫通〔X：本回合發動的技能數量〕若Ｘ為 3 或以上，則直到本次攻擊結束為止，獲得「 決鬥者 」。", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-012", //ID
		"img/card/BT05-012.png", //SRC
		"はい、集中して。", //NAME
		"スキル", //TYPE
		"炎", //ELEMENT
		"2", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"フィールドにある相手のユニットを1枚選び、自分のターンが終わるまでパワー-3000。", //JP_TEXT
		"", //TW_TRIGGER
		"選擇場上 1 個敵方單位，直到此回合結束為止戰力 -3000。", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-013", //ID
		"img/card/BT05-013.png", //SRC
		"これだ、これ！", //NAME
		"スキル", //TYPE
		"炎", //ELEMENT
		"2", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"フィールドにある【トリガー】を持たない自分のユニットを1枚選ぶ。その後、自分のトラッシュゾーンからそのユニットよりコストが低くい【トリガー】を持たないカードを1枚選んで手札に加える。選んだユニットを持ち主のデッキの下に置く。", //JP_TEXT
		"", //TW_TRIGGER
		"選擇場上 1 個不具 【Trigger】 我方單位。接著，從自己的棄置區中選擇 1 張費用低於該單位且不具 【Trigger】 的卡片加入手牌。將所選單位放入所有者的牌堆底部。", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-014", //ID
		"img/card/BT05-014.png", //SRC
		"はい、出番だよ。", //NAME
		"スキル", //TYPE
		"炎", //ELEMENT
		"2", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"フィールドにある自分のリーダーレベル以下のコストを持つ自分のユニット全てはこのターンが終わるまで【アタッカー】**デュエリスト**を得る。", //JP_TEXT
		"", //TW_TRIGGER
		"場上所有費用不高於自己領袖等級的我方單位，直到此回合結束為止，獲得「 【攻擊者】 決鬥者」。", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-015", //ID
		"img/card/BT05-015.png", //SRC
		"痛いかもよ。", //NAME
		"スキル", //TYPE
		"炎", //ELEMENT
		"3", //COST
		"R", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"フィールドにある相手のユニットを1枚選ぶ。そのユニットはこのターンが終わるまで「【パッシブ】このユニットがトラッシュされた場合、自分のトラッシュゾーンにあるこのカードをダメージゾーンに置く」を得る。", //JP_TEXT
		"", //TW_TRIGGER
		"選擇場上 1 個敵方單位。該單位直到此回合結束為止，獲得——<br>・【被動】 若此單位棄置，從我方棄置區將此卡放置到傷害區中。", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-016", //ID
		"img/card/BT05-016.png", //SRC
		"朱雀刺紋", //NAME
		"アイテム", //TYPE
		"炎", //ELEMENT
		"0", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"【装備条件：なし】<br><br>【パッシブ】自分のターンの間、パワー+1000。", //JP_TEXT
		"", //TW_TRIGGER
		"【裝備條件：無】<br><br>【被動】 我方回合期間，戰力＋1000。", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-017", //ID
		"img/card/BT05-017.png", //SRC
		"賢者銃筒", //NAME
		"アイテム", //TYPE
		"炎", //ELEMENT
		"1", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"【装備条件：アタッカーを持つユニット】<br><br>【ミックス】【アタッカー】自分のフィールドに炎以外のカードがある場合、**貫通[1]**を得る。", //JP_TEXT
		"", //TW_TRIGGER
		"【裝備條件：具 【攻擊者】 單位】<br><br>【混合】 【攻擊者】 若我方戰場上有🟥屬性以外的卡片，獲得「 貫通〔1〕」。", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-018", //ID
		"img/card/BT05-018.png", //SRC
		"鬼火に惑わされしイアン", //NAME
		"ユニット", //TYPE
		"大地", //ELEMENT
		"1", //COST
		"C", //RARE
		"2000", //POWER
		"1", //HIT
		"エフェクト / 祭り", //BELONG
		"レベルリンク, クレジット", //KEYWORD
		"", //JP_TRIGGER
		"【クレジット1】このユニットが配置された場合、1枚ドローする。このユニットがトラッシュされた場合、自分の手札を1枚選んでトラッシュする。<br>【レベルリンク：4】自分のリーダーレベルが4以上の場合、フィールドにある他の自分のユニット全てのパワー+2000。", //JP_TEXT
		"", //TW_TRIGGER
		"【借貸：1 】 此單位若被部署，抽 1 張牌。此單位若被棄置，選擇 1 張自己手牌棄置。<br><br>【等級連結：4】 若自己的領袖等級為 4 或以上，場上所有其他的我方單位戰力＋2000。", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-019", //ID
		"img/card/BT05-019.png", //SRC
		"運命の青い約束ケネス", //NAME
		"ユニット", //TYPE
		"大地", //ELEMENT
		"2", //COST
		"C", //RARE
		"4000", //POWER
		"1", //HIT
		"エフェクト / 祭り", //BELONG
		"アクティブ", //KEYWORD
		"", //JP_TRIGGER
		"【アクティブ：メイン】フィールドにある自分のユニットを1枚選び、そのユニットのヒット分自分のデッキの上からカードを公開する。その中の1枚を選んで手札に加え、残りはトラッシュする。選んだユニットを持ち主のデッキの下に置く。", //JP_TEXT
		"", //TW_TRIGGER
		"【主動：主階段】 選擇場上 1 個我方單位，從自己的牌堆頂部公開數量等同於該單位命中值數目的卡，從中選擇 1 張加入手牌，將其餘的卡棄置。將所選單位放入其擁有者的牌堆底部。", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-020", //ID
		"img/card/BT05-020.png", //SRC
		"転校生ビアンカ", //NAME
		"ユニット", //TYPE
		"大地", //ELEMENT
		"3", //COST
		"R", //RARE
		"2500", //POWER
		"1", //HIT
		"エフェクト / 学校", //BELONG
		"エントリー", //KEYWORD
		"", //JP_TRIGGER
		"【エントリー】自分のリーダーレベル+1。", //JP_TEXT
		"", //TW_TRIGGER
		"【入場】 自己的領袖等級＋1。", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-021", //ID
		"img/card/BT05-021.png", //SRC
		"放課後デビー＆マーリン", //NAME
		"ユニット", //TYPE
		"大地", //ELEMENT
		"5", //COST
		"R", //RARE
		"6500", //POWER
		"2", //HIT
		"エフェクト / 学校", //BELONG
		"エントリー, ミックス", //KEYWORD
		"", //JP_TRIGGER
		"【ミックス】【エントリー】自分のフィールドに大地以外のカードがある場合、自分のリーダーレベルが10以上なら、このターンが終わるまで自分のサイズ+5。9以下なら自分の手札を1枚選んでトラッシュできる。その後、自分のリーダーレベル+2。", //JP_TEXT
		"", //TW_TRIGGER
		"【混合】 【入場】 若我方戰場上有🟩屬性以外的卡片，且自己的領袖等級為 10 或以上，直到此回合結束為止，我方的容量＋5；若為 9 或以下，則可以選擇並棄置自己的 1 張手牌，若這麼做，領袖等級＋2。", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-022", //ID
		"img/card/BT05-022.png", //SRC
		"2nd Anniversary エレナ", //NAME
		"ユニット", //TYPE
		"大地", //ELEMENT
		"5", //COST
		"R", //RARE
		"6000", //POWER
		"2", //HIT
		"エフェクト / Anniversary", //BELONG
		"レベルリンク", //KEYWORD
		"", //JP_TRIGGER
		"【レベルリンク：6】自分のリーダーレベルが6以上の場合、パワー+2000。<br>【レベルリンク：8】自分のリーダーレベルが8以上の場合、パワー+2000、ヒット+1。", //JP_TEXT
		"", //TW_TRIGGER
		"【等級連結：6】 若自己的領袖等級為 6 或以上，戰力＋2000。<br><br>【等級連結：8】 若自己的領袖等級為 8 或以上，戰力＋2000、命中＋1。", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-023", //ID
		"img/card/BT05-023.png", //SRC
		"1st Anniversary Blanc ヘイズ", //NAME
		"ユニット", //TYPE
		"大地", //ELEMENT
		"6", //COST
		"R", //RARE
		"5500", //POWER
		"2", //HIT
		"エフェクト / Anniversary", //BELONG
		"エスケープ", //KEYWORD
		"", //JP_TRIGGER
		"【エスケープ】自分のメインフェイズ開始時、自分の手札を1枚選んでトラッシュできる。その後、このユニットよりパワーが低い相手のユニットを1枚選んでトラッシュする。このユニットを持ち主のデッキの下に置く。", //JP_TEXT
		"", //TW_TRIGGER
		"【逃脫】 我方的主階段開始時，可以選擇並棄置自己的 1 張手牌。若這麼做，選擇場上 1 個戰力低於此單位的敵方單位棄置。將此單位放入其擁有者的牌堆底部。", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-024", //ID
		"img/card/BT05-024.png", //SRC
		"運命の赤い約束ガーネット", //NAME
		"ユニット", //TYPE
		"大地", //ELEMENT
		"8", //COST
		"UR", //RARE
		"8000", //POWER
		"3", //HIT
		"エフェクト / 祭り", //BELONG
		"アタッカー, レベルリンク, ミックス", //KEYWORD
		"【トリガー】／このカードを自分の手札に加える。", //JP_TRIGGER
		"【ミックス】【アタッカー】自分のフィールドに大地以外のカードがある場合、自分のリーダーレベルが10以上なら、対向ユニットはこのターンが終わるまで攻撃を防御できない。9以下なら自分のリーダーレベル+2。<br>【レベルリンク：8】自分のリーダーレベルが8以上の場合、フィールドにある他の自分のユニット全てのパワー+3000。", //JP_TEXT
		"【Trigger】／將此卡加入自己的手牌。", //TW_TRIGGER
		"【混合】 【攻擊者】 若我方戰場上有🟩屬性以外的卡片，且自己的領袖等級為 10 或以上，遭遇單位直到此回合結束為止，不能進行防禦；若為 9 或以下，自己的領袖等級＋2。<br><br>【等級連結：8】 若自己的領袖等級為 8 或以上，場上所有其他的我方單位戰力＋3000。", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-025", //ID
		"img/card/BT05-025.png", //SRC
		"2nd Anniversary エヴァ Blossom", //NAME
		"ユニット", //TYPE
		"大地", //ELEMENT
		"9", //COST
		"SR", //RARE
		"7000", //POWER
		"3", //HIT
		"エフェクト / Anniversary", //BELONG
		"アクティブ, レベルリンク", //KEYWORD
		"", //JP_TRIGGER
		"【レベルリンク：7】自分のリーダーレベルが7以上の場合、パワー+5000。<br>【レベルリンク：9】【アクティブ：メイン】自分のリーダーレベルが9以上の場合、自分の手札を好きな枚数選んでトラッシュできる。その後、このターンが終わるまでトラッシュしたカード1枚につき、パワー+1000。対向ユニットよりパワーが12000以上高い場合、このターンが終わるまで【アタッカー】**突破**を得る。", //JP_TEXT
		"", //TW_TRIGGER
		"【等級連結：7】 若自己的領袖等級為 7 或以上，戰力＋5000。<br><br>【等級連結：9】 【主動：主階段】 若自己的領袖等級為 9 或以上，可以選擇自己任意數量的手牌棄置。若著麼做，直到此回合結束為止，每棄置 1 張戰力＋1000。若此單位的戰力高出遭遇單位 12000 或以上，則直到此回合結束為止，獲得「 【攻擊者】 突破 」。", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-026", //ID
		"img/card/BT05-026.png", //SRC
		"相手が私たちなんだから。", //NAME
		"スキル", //TYPE
		"大地", //ELEMENT
		"1", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"フィールドにあるコスト3以下の自分のユニットを1枚選ぶ。そのユニットはこのターンが終わるまで「【アタッカー】対向ユニットよりパワーが高い場合、この攻撃が終わるまで**突破**を得る」を得る。", //JP_TEXT
		"", //TW_TRIGGER
		"選擇場上 1 個費用為 3 或以下的我方單位。該單位直到此回合結束為止，獲得「【攻擊者】 若戰力高於遭遇單位，直到本次攻擊結束為止，獲得『突破』 」。", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-027", //ID
		"img/card/BT05-027.png", //SRC
		"楽しいお祭り", //NAME
		"スキル", //TYPE
		"大地", //ELEMENT
		"1", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"フィールドにある自分のユニットを1枚選んで持ち主のデッキの下に置く。その後、自分の手札からそのユニットのコスト+3以下のユニットカードを1枚選んでそのユニットがあったユニットゾーンにサイズを無視して配置する。", //JP_TEXT
		"", //TW_TRIGGER
		"選擇場上 1 個我方單位，放入所有者的牌堆底部。接著，從自己的手牌中選擇 1 張不超過該單位 3 費用的單位卡，無視容量限制部署至該單位原本所在的單位區。", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-028", //ID
		"img/card/BT05-028.png", //SRC
		"打ち上げた花火", //NAME
		"スキル", //TYPE
		"大地", //ELEMENT
		"3", //COST
		"SR", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"【トリガー】／このカードをトラッシュできる。トラッシュしなかったら、自分のリーダーレベル+1。", //JP_TRIGGER
		"フィールドにある自分のユニットを1枚選んで持ち主のデッキの下に置く。自分のデッキの上からカードを3枚公開し、その中のユニットカードを1枚選んで空いている自分のユニットゾーンにサイズを無視して配置する。そのユニットのコストが自分のリーダーレベル以下なら、このスキルのコストはこのターンが終わるまで0になる。残りはトラッシュする。", //JP_TEXT
		"【Trigger】／可以將此卡棄置。若不這麼做，自己的領袖等級 +1。", //TW_TRIGGER
		"選擇場上 1 個我方單位，放入其擁有者的牌堆底部。公開自己牌堆頂部的 3 張卡，從中選擇 1 張單位卡，無視容量限制部署到我方空置的單位區。若該單位的費用不高於我方的領袖等級，則此技能直到本回合結束為止，費用變為 0 。將其餘的卡棄置。", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-029", //ID
		"img/card/BT05-029.png", //SRC
		"簡単すぎてあくびがでるん だけど！", //NAME
		"スキル", //TYPE
		"大地", //ELEMENT
		"4", //COST
		"R", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"フィールドにある自分のユニット1枚とそのユニットのパワー以下の相手のユニットを1枚選ぶ。選んだ自分のユニットを持ち主のデッキの下に置く。その後、選んだ相手のユニットはこのターンが終わるまで攻撃を防御できない。", //JP_TEXT
		"", //TW_TRIGGER
		"選擇場上 1 個我方單位和 1 個戰力不高於該單位的敵方單位。將所選我方單位放入其擁有者的牌堆底部。接著，直到此回合結束為止，該敵方單位不能進行防禦。", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-030", //ID
		"img/card/BT05-030.png", //SRC
		"エンデバーAX", //NAME
		"アイテム", //TYPE
		"大地", //ELEMENT
		"1", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"アタッカー", //KEYWORD
		"", //JP_TRIGGER
		"【装備条件：なし】<br><br>【アタッカー】対向ユニットよりパワーが3000以上高い場合、この攻撃が終わるまで**貫通[1]**を得る。", //JP_TEXT
		"", //TW_TRIGGER
		"【裝備條件：無】<br><br>【攻擊者】 若戰力高出遭遇單位 3000 或以上，直到本次攻擊結束為止，獲得「 【攻擊者】 貫通〔1〕」。", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-031", //ID
		"img/card/BT05-031.png", //SRC
		"ミスティルテイン", //NAME
		"アイテム", //TYPE
		"大地", //ELEMENT
		"2", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"【装備条件：なし】<br><br>パワー+3000。", //JP_TEXT
		"", //TW_TRIGGER
		"【裝備條件：無】<br><br>戰力＋3000。", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-032", //ID
		"img/card/BT05-032.png", //SRC
		"アングリーバニーニッキー", //NAME
		"リーダー", //TYPE
		"嵐", //ELEMENT
		"", //COST
		"L", //RARE
		"", //POWER
		"", //HIT
		"ラッキー", //BELONG
		"アクティブ", //KEYWORD
		"", //JP_TRIGGER
		"－ 基本面<br><br>【誓約】自分は嵐のカードをデッキに入れ、嵐以外のカードは全て同じ属性でなければならない。<br>【覚醒】自分のリーダーレベルが5以上の場合、このカードを裏返す。自分のフィールドに嵐以外のカードがあるなら相手は1枚ドローできる。<br><br>－ 覚醒面<br><br>【アクティブ：メイン】以下の効果の内1つを選ぶ。<br>・フィールドにある自分のユニットを1枚選ぶ。そのユニットは相手のターンが終わるまで【エグジット】**帰還**を得る。<br>・フィールドにある自分のユニットを1枚選んでトラッシュする。", //JP_TEXT
		"", //TW_TRIGGER
		"－ 基本面<br><br>【誓約】 自己的牌組中必須放入🟪屬性的卡片，除🟪以外的所有卡片必須具有相同屬性。<br>【覺醒】 當自己的領袖等級達 5 以上時，翻轉此卡。若我方戰場上有🟪以外的卡片，則對手可以抽 1 張牌。<br><br>－ 覺醒面<br><br>【主動：主階段】 選擇以下其中 1 種效果：<br>・選擇場上 1 個我方單位，直到對手的回合結束為止，獲得「 【離場】 返還 」。<br>・選擇場上 1 個我方單位棄置。", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-033", //ID
		"img/card/BT05-033.png", //SRC
		"ボンバーラビットセリーヌ", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"1", //COST
		"C", //RARE
		"1000", //POWER
		"1", //HIT
		"エフェクト / ラッキー", //BELONG
		"エグジット", //KEYWORD
		"", //JP_TRIGGER
		"【エグジット】フィールドにある相手のユニットを1枚選び、このターンが終わるまでパワー-2000。自分のフィールドに嵐以外のカードがある場合、更にパワー-2000。", //JP_TEXT
		"", //TW_TRIGGER
		"【離場】 選擇場上 1 個敵方單位，直到此回合結束為止戰力－2000。若我方戰場上有🟪屬性以外的卡片，則再額外使戰力－2000。", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-034", //ID
		"img/card/BT05-034.png", //SRC
		"ゴーストハンターアイソル", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"2", //COST
		"C", //RARE
		"2500", //POWER
		"1", //HIT
		"エフェクト / ゴーストハンター", //BELONG
		"エントリー", //KEYWORD
		"", //JP_TRIGGER
		"【エントリー】フィールドにある他の自分のユニットを1枚選ぶ。そのユニットは相手のターンが終わるまで【エグジット】**帰還**を得る。", //JP_TEXT
		"", //TW_TRIGGER
		"【入場】 選擇場上 1 個其他的我方單位，該單位直到對手的回合結束為止，獲得「 【離場】 返還 」。", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-035", //ID
		"img/card/BT05-035.png", //SRC
		"ブレア", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"3", //COST
		"R", //RARE
		"1000", //POWER
		"1", //HIT
		"エフェクト / 実験体", //BELONG
		"アクティブ", //KEYWORD
		"", //JP_TRIGGER
		"【アクティブ：メイン】フィールドにある自分のユニットを1枚選んでトラッシュする。その後、このターンが終わるまで【アタッカー】**突破**を得る。", //JP_TEXT
		"", //TW_TRIGGER
		"【主動：主階段】 選擇場上 1 個我方單位棄置，接著直到此回合結束為止，獲得「【攻擊者】 突破 」。", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-036", //ID
		"img/card/BT05-036.png", //SRC
		"ゴーストハンターキアラ", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"4", //COST
		"C", //RARE
		"4000", //POWER
		"2", //HIT
		"エフェクト / ゴーストハンター", //BELONG
		"エントリー, クレジット", //KEYWORD
		"", //JP_TRIGGER
		"【クレジット1】このユニットが配置された場合、1枚ドローする。このユニットがトラッシュされた場合、自分の手札を1枚選んでトラッシュする。<br>【エントリー】自分のトラッシュゾーンから【エグジット】を持ち、【トリガー】を持たないユニットカードを1枚選び、そのカードが持つ【エグジット】効果を1つ選んで発動できる。その後、そのカードをデッキの下に置く。", //JP_TEXT
		"", //TW_TRIGGER
		"【借貸：1 】 此單位若被部署，抽 1 張牌。此單位若被棄置，選擇 1 張自己手牌棄置。<br><br>【入場】 可以從自己的棄置區中選擇 1 張具有 【離場】 且不具 【Trigger】 的單位卡，選擇並發動其中 1 項 【離場】 效果。若這麼做，將該卡放回牌堆底部。", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-037", //ID
		"img/card/BT05-037.png", //SRC
		"クールバニーアビゲイル", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"4", //COST
		"R", //RARE
		"4000", //POWER
		"2", //HIT
		"エフェクト / ラッキー", //BELONG
		"エグジット, ミックス", //KEYWORD
		"", //JP_TRIGGER
		"【ミックス】自分のフィールドに嵐以外のカードがある場合、パワー+2000。<br>【ミックス】【エグジット】自分のフィールドに嵐以外のカードがある場合、自分のトラッシュゾーンから【トリガー】を持たないコスト2以下のユニットカードを1枚選んで空いている自分のユニットゾーンにサイズを無視して配置する。", //JP_TEXT
		"", //TW_TRIGGER
		"【混合】 若我方戰場上有🟪屬性以外的卡片，戰力＋2000。<br><br>【混合】 【離場】 若我方戰場上有🟪屬性以外的卡片，從自己的棄置區中選擇 1 張費用為 2 或以下且不具 【Trigger】 的單位卡，無視容量限制部署至我方空置的單位區。", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-038", //ID
		"img/card/BT05-038.png", //SRC
		"ヒロインバニージェニー", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"5", //COST
		"R", //RARE
		"5500", //POWER
		"2", //HIT
		"エフェクト / ラッキー", //BELONG
		"エントリー, エグジット, ミックス", //KEYWORD
		"", //JP_TRIGGER
		"【エントリー】フィールドにある自分のユニットを1枚選んでトラッシュする。<br>【ミックス】【エグジット】自分のフィールドに嵐以外のカードがある場合、フィールドにある対向ユニットを持たない相手のユニットを1枚選んでトラッシュする。", //JP_TEXT
		"", //TW_TRIGGER
		"【入場】 選擇場上 1 個我方單位棄置。<br><br>【混合】 【離場】 若我方戰場上有🟪屬性以外的卡片，選擇場上 1 個沒有遭遇單位的敵方單位棄置。", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-039", //ID
		"img/card/BT05-039.png", //SRC
		"シャイバニー莉央", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"6", //COST
		"SR", //RARE
		"6500", //POWER
		"2", //HIT
		"エフェクト / ラッキー", //BELONG
		"エントリー, エグジット, ミックス", //KEYWORD
		"", //JP_TRIGGER
		"【エントリー】自分のトラッシュゾーンから【エグジット】を持ち、【トリガー】を持たないユニットカードを1枚選び、そのカードが持つ【エグジット】効果を1つ選んで発動できる。その後、そのカードをデッキの下に置く。<br>【ミックス】【エグジット】自分のフィールドに嵐以外のカードがある場合、自分のトラッシュゾーンから【トリガー】を持たないコスト2以下のユニットカードを1枚選んで空いている自分のユニットゾーンにサイズを無視して配置する。", //JP_TEXT
		"", //TW_TRIGGER
		"【入場】 可以從自己的棄置區中選擇 1 張具有 【離場】 且不具 【Trigger】 的單位卡，選擇並發動其中 1 項 【離場】 效果。若這麼做，將該卡放回牌堆底部。<br><br>【混合】 【離場】 若我方戰場上有🟪屬性以外的卡片，從自己的棄置區中選擇 1 張費用為 2 或以下且不具 【Trigger】 的單位卡，無視容量限制部署至我方空置的單位區。", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-040", //ID
		"img/card/BT05-040.png", //SRC
		"ゴーストハンタージャッキー", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"7", //COST
		"R", //RARE
		"8000", //POWER
		"3", //HIT
		"エフェクト / ゴーストハンター", //BELONG
		"エントリー, エグジット, ミックス", //KEYWORD
		"", //JP_TRIGGER
		"【エントリー】フィールドにある他の自分のユニットを1枚選んでトラッシュする。トラッシュしなかったら、自分の手札を1枚選んでトラッシュする。<br>【ミックス】【エグジット】自分のフィールドに嵐以外のカードがある場合、フィールドにある一番低いコストを持つ相手のユニットを1枚選んでトラッシュする。", //JP_TEXT
		"", //TW_TRIGGER
		"【入場】 選擇場上 1 個其他的我方單位棄置，若不這麼做，選擇自己的 1 張手牌棄置。<br><br>【混合】 【離場】 若我方戰場上有🟪屬性以外的卡片，選擇場上 1 個費用最低的敵方單位棄置。", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-041", //ID
		"img/card/BT05-041.png", //SRC
		"アングリーバニーニッキー", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"7", //COST
		"UR", //RARE
		"7500", //POWER
		"3", //HIT
		"エフェクト / ラッキー", //BELONG
		"エグジット, ミックス", //KEYWORD
		"【トリガー】／このカードを自分の手札に加える。", //JP_TRIGGER
		"【ミックス】【エグジット】自分のフィールドに嵐以外のカードがある場合、自分のトラッシュゾーンから【トリガー】を持たないカードを9枚まで選んでデッキの下に置くことができる。その後、この効果で置いたカード3枚につき、相手に1ダメージを与える。<br>【ミックス】【エグジット】自分のフィールドに嵐以外のカードがある場合、**帰還**を得る。", //JP_TEXT
		"【Trigger】／將此卡加入自己的手牌。", //TW_TRIGGER
		"【混合】 【離場】 若我方戰場上有🟪屬性以外的卡片，可以從自己的棄置區中選擇最多 9 張不具 【Trigger】 的卡放回牌堆底部。若這麼做，每以此效果放回 3 張卡，對對手造成 1 點傷害。<br><br>【混合】 【離場】 若我方戰場上有🟪屬性以外的卡片，獲得「 返還 」。", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-042", //ID
		"img/card/BT05-042.png", //SRC
		"ピョンピョン", //NAME
		"スキル", //TYPE
		"嵐", //ELEMENT
		"1", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"自分のトラッシュゾーンから【エグジット】を持ち、【トリガー】を持たないユニットカードを1枚選んでデッキの下に置く。その後、そのカードのコスト以下の自分のユニットをフィールドから1枚選んでこのターンが終わるまでヒット+1。", //JP_TEXT
		"", //TW_TRIGGER
		"從自己的棄置區中選擇 1 張具有 【離場】 且不具 【Trigger】 的單位卡放回牌堆底部。接著，選擇場上 1 個費用不高於該卡的我方單位，直到此回合結束為止，命中＋1。", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-043", //ID
		"img/card/BT05-043.png", //SRC
		"お当たり", //NAME
		"スキル", //TYPE
		"嵐", //ELEMENT
		"2", //COST
		"R", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"自分の手札からユニットカードを1枚選んでトラッシュする。その後、そのカードより低いコストを持つユニットをフィールドから1枚選んでトラッシュする。", //JP_TEXT
		"", //TW_TRIGGER
		"從自己的手牌中選擇 1 張單位卡棄置。接著，選擇場上 1 個費用低於該卡的單位棄置。", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-044", //ID
		"img/card/BT05-044.png", //SRC
		"うさぎちゃん登場です。", //NAME
		"スキル", //TYPE
		"嵐", //ELEMENT
		"2", //COST
		"SR", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"【トリガー】／このカードをトラッシュする。自分のトラッシュゾーンから【エグジット】を持ち、【トリガー】を持たないユニットカードを1枚選び、そのカードが持つ【エグジット】効果を1つ選んで発動できる。その後、そのカードをデッキの下に置く。", //JP_TRIGGER
		"自分のトラッシュゾーンから【エグジット】を持ち、【トリガー】を持たないユニットカードを1枚選び、そのカードが持つ【エグジット】効果を1つ選んで発動できる。その後、そのカードをデッキの下に置く。自分のフィールドに嵐以外のカードがある場合、この効果を更にもう1度だけ処理する。", //JP_TEXT
		"【Trigger】／將此卡棄置。可以從自己的棄置區中選擇 1 張具有 【離場】 且不具 【Trigger】 的單位卡，選擇並發動其中 1 項 【離場】 效果。若這麼做，將該卡放回牌堆底部。", //TW_TRIGGER
		"可以從自己的棄置區中選擇 1 張具有 【離場】 且不具 【Trigger】 的單位卡，選擇並發動其中 1 項 【離場】 效果。若這麼做，將該卡放回牌堆底部。<br><br>若我方戰場上有🟪屬性以外的卡片，此技能效果可以再處理 1 次", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-045", //ID
		"img/card/BT05-045.png", //SRC
		"救いの手", //NAME
		"スキル", //TYPE
		"嵐", //ELEMENT
		"3", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"フィールドにある自分のユニットを1枚選んでトラッシュする。その後、2枚ドローする。", //JP_TEXT
		"", //TW_TRIGGER
		"選擇場上 1 個我方單位棄置。接著，抽 2 張牌。", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-046", //ID
		"img/card/BT05-046.png", //SRC
		"魔弾の射手", //NAME
		"アイテム", //TYPE
		"嵐", //ELEMENT
		"0", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"パッシブ", //KEYWORD
		"", //JP_TRIGGER
		"【装備条件：なし】<br><br>パワー+2000。<br>【パッシブ】相手のターンの終了時、自分の手札を1枚選んでトラッシュできる。トラッシュしなかったら、このユニットをトラッシュする。", //JP_TEXT
		"", //TW_TRIGGER
		"【裝備條件：無】<br><br>戰力＋2000。<br><br>【被動】 對手的回合結束時，可以選擇自己的 1 張手牌棄置。若不這麼做，將此單位棄置。", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-047", //ID
		"img/card/BT05-047.png", //SRC
		"タナトス", //NAME
		"アイテム", //TYPE
		"嵐", //ELEMENT
		"2", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"エグジット", //KEYWORD
		"", //JP_TRIGGER
		"【装備条件：コスト3以上のユニット】<br><br>【エグジット】**帰還。**", //JP_TEXT
		"", //TW_TRIGGER
		"【裝備條件：費用 3 以上單位】<br><br>【離場】 返還", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-048", //ID
		"img/card/BT05-048.png", //SRC
		"シュリン", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"1", //COST
		"C", //RARE
		"500", //POWER
		"1", //HIT
		"エフェクト / 実験体", //BELONG
		"パッシブ, エスケープ", //KEYWORD
		"", //JP_TRIGGER
		"【パッシブ】【エスケープ】を持つ自分のユニット全てのパワー+1500。<br>【エスケープ】自分のメインフェイズ開始時、このユニットを持ち主のデッキの下に置く。1枚ドローする。", //JP_TEXT
		"", //TW_TRIGGER
		"【被動】 場上所有具有 【逃脫】 的我方單位，戰力＋1500。<br><br>【逃脫】 我方的主階段開始時，將此單位放入所有者的牌堆底部。抽 1 張牌。", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-049", //ID
		"img/card/BT05-049.png", //SRC
		"ウィンターカーニバルシセラ", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"2", //COST
		"C", //RARE
		"1500", //POWER
		"1", //HIT
		"エフェクト / 雪の花", //BELONG
		"ディフェンダー", //KEYWORD
		"", //JP_TRIGGER
		"【ディフェンダー】攻撃したユニットのヒット-1分だけ自分の手札を選んでトラッシュできる。その後、この攻撃を終了させる。", //JP_TEXT
		"", //TW_TRIGGER
		"【防禦者】 可以選擇自己若干張手牌棄置，數量等同於該攻擊單位命中值－1，若這麼做，結束本次攻擊。", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-050", //ID
		"img/card/BT05-050.png", //SRC
		"ビーチバレーボールニッキー", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"2", //COST
		"R", //RARE
		"1000", //POWER
		"1", //HIT
		"エフェクト / サマー", //BELONG
		"アタッカー, ミックス", //KEYWORD
		"", //JP_TRIGGER
		"【ミックス】【アタッカー】自分のフィールドに波濤以外のカードがある場合、**潜入[1]**を得る。<br>【アタッカー】自分の手札が6枚以上の場合、この攻撃が終わるまで**突破**を得る。", //JP_TEXT
		"", //TW_TRIGGER
		"【混合】 【攻擊者】 若我方戰場上有🟦屬性以外的卡片，獲得「 潛入〔1〕」。<br><br>【攻擊者】 若自己的手牌為 6 張或以上，直到本次攻擊結束為止，獲得「突破」。", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-051", //ID
		"img/card/BT05-051.png", //SRC
		"ウィンターカーニバルハート", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"4", //COST
		"C", //RARE
		"2500", //POWER
		"2", //HIT
		"エフェクト / 雪の花", //BELONG
		"エントリー, クレジット", //KEYWORD
		"", //JP_TRIGGER
		"【クレジット1】このユニットが配置された場合、1枚ドローする。このユニットがトラッシュされた場合、自分の手札を1枚選んでトラッシュする。<br>【エントリー】対向ユニットがコスト4以下の場合、自分の手札を1枚選んでトラッシュできる。その後、そのユニットを持ち主の手札に戻し、このターンが終わるまでこのユニットのヒットは1になる。", //JP_TEXT
		"", //TW_TRIGGER
		"【借貸：1 】 此單位若被部署，抽 1 張牌。此單位若被棄置，選擇 1 張自己手牌棄置。<br><br>【入場】 若遭遇單位的費用為 4 或以下，可以選擇自己的 1 張手牌棄置。若這麼做，將該單位返回手牌，並且直到此回合結束為止，此單位的命中值變為 1。", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-052", //ID
		"img/card/BT05-052.png", //SRC
		"海辺占星術師アディナ", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"4", //COST
		"R", //RARE
		"4000", //POWER
		"2", //HIT
		"エフェクト / スプラッシュ", //BELONG
		"エントリー, エスケープ", //KEYWORD
		"", //JP_TRIGGER
		"【エントリー】対向ユニットがコスト4以上の場合、自分の手札を1枚選んでトラッシュできる。その後、そのユニットを持ち主の手札に戻し、このターンが終わるまでこのユニットのヒットは1になる。<br>【エスケープ】自分のメインフェイズ開始時、このユニットを持ち主のデッキの下に置く。1枚ドローする。", //JP_TEXT
		"", //TW_TRIGGER
		"【入場】 若遭遇單位的費用為 4 或以上，可以選擇自己的 1 張手牌棄置。若這麼做，將該單位返回手牌，並且直到此回合結束為止，此單位的命中值變為 1。<br><br>【逃脫】 我方的主階段開始時，將此單位放入其擁有者的牌堆底部。抽 1 張牌。", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-053", //ID
		"img/card/BT05-053.png", //SRC
		"清涼一閃つばめ", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"4", //COST
		"UR", //RARE
		"4000", //POWER
		"2", //HIT
		"エフェクト / スプラッシュ", //BELONG
		"アクティブ", //KEYWORD
		"【トリガー】／このカードをトラッシュする。自分のデッキの上からカードを1枚公開し、その中のスキルカードを1枚選んでトラッシュできる。その後、そのカードの効果を発動する。残りは手札に加える。", //JP_TRIGGER
		"【アクティブ：メイン】フィールドにある自分のユニットを1枚選んで自分の手札を1枚選んでトラッシュできる。その後、そのユニットはこのターンが終わるまで【アタッカー】**突破[コスト超え]**(このユニットより高いコストを持つ相手のユニットはこのユニットの攻撃を防御できない)を得る。", //JP_TEXT
		"【Trigger】／將此卡棄置。公開自己牌堆頂部的 1 張卡，可以從中選擇 1 張技能卡棄置。若這麼做，發動該卡效果。將剩餘的卡加入手牌。", //TW_TRIGGER
		"【主動：主階段】 可以選擇場上 1 個我方單位並將自己的 1 張手牌棄置。若這麼做，該單位直到此回合結束為止，獲得——<br>・【攻擊者】 突破〔費用超出〕（費用高於此單位的敵方單位無法防禦此單位的攻擊）", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-054", //ID
		"img/card/BT05-054.png", //SRC
		"海辺の戦士マーカス", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"5", //COST
		"R", //RARE
		"7000", //POWER
		"2", //HIT
		"エフェクト / スプラッシュ", //BELONG
		"ガーディアン, エスケープ", //KEYWORD
		"", //JP_TRIGGER
		"【ガーディアン】**防壁[2]。**<br>【エスケープ】自分のメインフェイズ開始時、このユニットを持ち主のデッキの下に置く。1枚ドローする。", //JP_TEXT
		"", //TW_TRIGGER
		"【守護者】 屏障〔2〕<br><br>【逃脫】 我方的主階段開始時，將此單位放入所有者牌堆底部。抽 1 張牌。", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-055", //ID
		"img/card/BT05-055.png", //SRC
		"海辺の人形師クロエ", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"5", //COST
		"SR", //RARE
		"5000", //POWER
		"2", //HIT
		"エフェクト / スプラッシュ", //BELONG
		"エントリー, アクティブ, ミックス", //KEYWORD
		"", //JP_TRIGGER
		"【ミックス】【エントリー】自分のフィールドに波濤以外のカードがある場合、フィールドにある自分のユニットを1枚選び、そのユニットを持ち主のデッキの下に置くことができる。そのユニットが【エスケープ】を持つ場合、相手に1ダメージを与える。<br>【アクティブ：メイン】フィールドにある自分のユニットを1枚選ぶ。そのユニットは次の自分のターンが終わるまで「【エスケープ】自分のメインフェイズ開始時、このユニットを持ち主のデッキの下に置く。1枚ドローし、相手に1ダメージを与える」を得る。", //JP_TEXT
		"", //TW_TRIGGER
		"【混合】 【入場】 若我方戰場上有🟦屬性以外的卡片，可以選擇場上 1 個我方單位放回牌堆底部。若該單位具有 【逃脫】 ，則對對手造成 1 點傷害。<br><br>【主動：主階段】 選擇場上 1 個我方單位，直到下個回合結束為止，獲得——<br>・「【逃脫】 我方的主階段開始時，將此單位放入所有者的牌堆底部。抽 1 張牌並對對手造成 1 點傷害 」", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-056", //ID
		"img/card/BT05-056.png", //SRC
		"海の画家ティア", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"6", //COST
		"R", //RARE
		"4500", //POWER
		"2", //HIT
		"エフェクト / スプラッシュ", //BELONG
		"アクティブ", //KEYWORD
		"", //JP_TRIGGER
		"【アクティブ：メイン】自分の手札を1枚選んでトラッシュできる。その後、自分のスキルゾーンにあるスキルの枚数分相手にダメージを与える。このユニットはこのターンが終わるまで攻撃できない。", //JP_TEXT
		"", //TW_TRIGGER
		"【主動：主階段】 可以選擇自己的 1 張手牌棄置，若這麼做，對對手造成等同於我方技能區中技能數量的傷害。此單位直到本回合結束為止，無法進行攻擊。", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-057", //ID
		"img/card/BT05-057.png", //SRC
		"清涼一閃！", //NAME
		"スキル", //TYPE
		"波濤", //ELEMENT
		"0", //COST
		"SR", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"【トリガー】／このカードを自分の手札に加える。", //JP_TRIGGER
		"フィールドにある【エスケープ】を持つ自分のユニットを1枚選ぶ。そのユニットが持つ【エスケープ】効果を1つ選んで発動する。", //JP_TEXT
		"【Trigger】／將此卡加入自己的手牌。", //TW_TRIGGER
		"選擇場上 1 個具有 【逃脫】 的我方單位，選擇並發動該單位的其中 1 項 【逃脫】 效果。", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-058", //ID
		"img/card/BT05-058.png", //SRC
		"ウィンターカーニバル", //NAME
		"スキル", //TYPE
		"波濤", //ELEMENT
		"2", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"フィールドにある対向ユニットと【エスケープ】を持つ自分のユニットを1枚選ぶ。相手はそのユニットの対向ユニットを持ち主の手札に戻すことができる。戻さなかったら、自分は選んだユニットのヒット分ドローする。", //JP_TEXT
		"", //TW_TRIGGER
		"選擇場上 1 個有遭遇單位且具有 【逃脫】 的我方單位，對手可以將該遭遇單位返回手牌，若不這麼做，抽取等同於該我方單位命中值數量的牌。", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-059", //ID
		"img/card/BT05-059.png", //SRC
		"海でやる人形劇", //NAME
		"スキル", //TYPE
		"波濤", //ELEMENT
		"3", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"フィールドにある自分のリーダーレベル以上のコストを持つ相手のユニットを1枚選ぶ。そのユニットはこのターンが終わるまで攻撃を防御できない。", //JP_TEXT
		"", //TW_TRIGGER
		"選擇場上 1 個費用不低於自己領袖等級的敵方單位。該單位直到此回合結束為止，不能防禦攻擊。", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-060", //ID
		"img/card/BT05-060.png", //SRC
		"もう我慢しない！", //NAME
		"スキル", //TYPE
		"波濤", //ELEMENT
		"3", //COST
		"R", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"2枚ドローする。", //JP_TEXT
		"", //TW_TRIGGER
		"抽 2 張牌。", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-061", //ID
		"img/card/BT05-061.png", //SRC
		"氷魄銀針", //NAME
		"アイテム", //TYPE
		"波濤", //ELEMENT
		"1", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"アタッカー", //KEYWORD
		"", //JP_TRIGGER
		"【装備条件：コスト6以下のユニット】<br><br>【アタッカー】対向ユニットよりコストが3以上低い場合、この攻撃が終わるまで**突破**を得る。", //JP_TEXT
		"", //TW_TRIGGER
		"【裝備條件：費用 6 以下單位】<br><br>【攻擊者】 若費用相較遭遇單位低 3 費或以上，直到本次攻擊結束為止，獲得「 突破 」。", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-062", //ID
		"img/card/BT05-062.png", //SRC
		"アルマス", //NAME
		"アイテム", //TYPE
		"波濤", //ELEMENT
		"2", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"ガーディアン", //KEYWORD
		"", //JP_TRIGGER
		"【装備条件：なし】<br><br>【ガーディアン】**防壁[2]。**", //JP_TEXT
		"", //TW_TRIGGER
		"【裝備條件：無】<br><br>【守護者】 屏障〔2〕", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-063", //ID
		"img/card/BT05-063.png", //SRC
		"士官候補生アヤ", //NAME
		"リーダー", //TYPE
		"稲妻", //ELEMENT
		"", //COST
		"L", //RARE
		"", //POWER
		"", //HIT
		"士官候補生", //BELONG
		"アクティブ", //KEYWORD
		"", //JP_TRIGGER
		"－ 基本面<br><br>【誓約】自分はデッキに稲妻のカードを入れ、稲妻以外のカードは全て同じ属性でなければならない。<br>【覚醒】自分のリーダーレベルが5以上の場合、このカードを裏返す。自分のフィールドに稲妻以外のカードがあるなら相手は1枚ドローできる。<br><br>－ 覚醒面<br><br>【アクティブ：メイン】自分の手札を1枚選んでトラッシュする。その後、自分のトラッシュゾーンからこの効果でトラッシュしたカードとカード名が異なるアイテムカードを1枚選んでフィールドにある自分のユニットにサイズを無視して装備できる。", //JP_TEXT
		"", //TW_TRIGGER
		"－ 基本面<br><br>【誓約】 自己的牌組中必須放入🟨屬性的卡片，除🟨以外的所有卡片必須具有相同屬性。<br>【覺醒】 當自己的領袖等級達 5 以上時，翻轉此卡。若我方戰場上有🟨以外的卡片，則對手可以抽 1 張牌。<br><br>－ 覺醒面<br><br>【主動：主階段】 選擇自己的 1 張手牌棄置。接著，可以從自己的棄置區中選擇 1 張與該棄置的卡不同名稱的道具卡，無視容量限制裝備於我方單位上。", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-064", //ID
		"img/card/BT05-064.png", //SRC
		"アンステル", //NAME
		"ユニット", //TYPE
		"稲妻", //ELEMENT
		"1", //COST
		"C", //RARE
		"2500", //POWER
		"1", //HIT
		"エフェクト / チェンジ", //BELONG
		"クレジット", //KEYWORD
		"", //JP_TRIGGER
		"【クレジット1】このユニットが配置された場合、1枚ドローする。このユニットがトラッシュされた場合、自分の手札を1枚選んでトラッシュする。", //JP_TEXT
		"", //TW_TRIGGER
		"【借貸：1 】 此單位若被部署，抽 1 張牌。此單位若被棄置，選擇 1 張自己手牌棄置。", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-065", //ID
		"img/card/BT05-065.png", //SRC
		"士官候補生ダイリン", //NAME
		"ユニット", //TYPE
		"稲妻", //ELEMENT
		"1", //COST
		"SR", //RARE
		"1000", //POWER
		"1", //HIT
		"エフェクト / 士官候補生", //BELONG
		"エントリー", //KEYWORD
		"【トリガー】／このカードをトラッシュする。自分のデッキからコスト1以下のアイテムカードを1枚選んで手札に加える。デッキをシャッフルする。", //JP_TRIGGER
		"【ミックス】【エントリー】自分のフィールドに稲妻以外のカードがある場合、自分のデッキの上からカードを3枚トラッシュできる。その後、自分のダメージゾーンからカードを1枚選んで手札に加える。", //JP_TEXT
		"【Trigger】／將此卡棄置。從自己的牌堆中選擇 1 張費用為 1 或以下的道具卡加入手牌，接著洗牌。", //TW_TRIGGER
		"【混合】 【入場】 若我方戰場上有🟨屬性以外的卡片，可以棄置自己牌堆頂部 3 張卡。若這麼做，從自己的傷害區中選擇 1 張卡加入手牌。", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-066", //ID
		"img/card/BT05-066.png", //SRC
		"士官候補生ハート", //NAME
		"ユニット", //TYPE
		"稲妻", //ELEMENT
		"2", //COST
		"R", //RARE
		"3500", //POWER
		"1", //HIT
		"エフェクト / 士官候補生", //BELONG
		"エントリー", //KEYWORD
		"", //JP_TRIGGER
		"【エントリー】自分のデッキの上からカードを3枚トラッシュする。この効果でアイテムカードを1枚以上トラッシュした場合、1枚ドローする。", //JP_TEXT
		"", //TW_TRIGGER
		"【入場】 棄置自己牌堆頂部 3 張卡，若以此效果棄置了 1 張或以上的道具卡，抽 1 張牌。", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-067", //ID
		"img/card/BT05-067.png", //SRC
		"士官候補生アヤ", //NAME
		"ユニット", //TYPE
		"稲妻", //ELEMENT
		"2", //COST
		"UR", //RARE
		"1000", //POWER
		"1", //HIT
		"エフェクト / 士官候補生", //BELONG
		"アームド, ミックス", //KEYWORD
		"【トリガー】／このカードを自分の手札に加える。", //JP_TRIGGER
		"【ミックス】【アームド】自分のフィールドに稲妻以外のカードがある場合、このユニットが装備しているアイテム1種類につき、パワー+2000。このユニットが4種類以上のアイテムを装備している場合、更に「【アタッカー】1枚ドローする。相手に2ダメージを与える」を得る。", //JP_TEXT
		"【Trigger】／將此卡加入自己的手牌。", //TW_TRIGGER
		"【混合】 【武裝】 若我方戰場上有🟨屬性以外的卡片，此單位每裝備有 1 種道具，戰力 +2000。若裝備有 4 種或以上的道具，則額外獲得「 【攻擊者】 抽 1 張牌。對對手造成 2 點傷害 」。", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-068", //ID
		"img/card/BT05-068.png", //SRC
		"ヘンリー", //NAME
		"ユニット", //TYPE
		"稲妻", //ELEMENT
		"3", //COST
		"C", //RARE
		"3000", //POWER
		"1", //HIT
		"エフェクト / 実験体", //BELONG
		"パッシブ", //KEYWORD
		"", //JP_TRIGGER
		"【パッシブ】フィールドにあるアイテムを装備している自分のユニット全てのパワー+2000。", //JP_TEXT
		"", //TW_TRIGGER
		"【被動】 場上所有裝備道具的我方單位，戰力＋2000。", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-069", //ID
		"img/card/BT05-069.png", //SRC
		"アレム", //NAME
		"ユニット", //TYPE
		"稲妻", //ELEMENT
		"3", //COST
		"R", //RARE
		"2500", //POWER
		"1", //HIT
		"エフェクト / チェンジ", //BELONG
		"エグジット, ミックス", //KEYWORD
		"", //JP_TRIGGER
		"【ミックス】【エグジット】自分のフィールドに稲妻以外のカードがある場合、自分のダメージゾーンからカードを1枚選んで手札に加える。その後、自分のトラッシュゾーンから【トリガー】を持たないカードを1枚選んでダメージゾーンに置く。", //JP_TEXT
		"", //TW_TRIGGER
		"【混合】 【離場】 若我方戰場上有🟨屬性以外的卡片，從自己的傷害區中選擇 1 張卡加入手牌，接著從自己的棄置區中選擇 1 張不具 【Trigger】 的卡放入傷害區中。", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-070", //ID
		"img/card/BT05-070.png", //SRC
		"20年前マルティナ", //NAME
		"ユニット", //TYPE
		"稲妻", //ELEMENT
		"3", //COST
		"R", //RARE
		"3000", //POWER
		"1", //HIT
		"エフェクト / 実験体", //BELONG
		"エントリー", //KEYWORD
		"", //JP_TRIGGER
		"【エントリー】自分の手札を2枚まで選んでトラッシュし、トラッシュしたカードの枚数分ドローする。この効果でアイテムカードを2枚以上トラッシュした場合、更に1枚ドローする。", //JP_TEXT
		"", //TW_TRIGGER
		"【入場】 選擇自己最多 2 張手牌棄置，抽取相當於棄置數量的牌。若以此效果棄置了 2 張或以上的道具卡，則額外抽 1 張牌。", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-071", //ID
		"img/card/BT05-071.png", //SRC
		"士官候補生マグヌス", //NAME
		"ユニット", //TYPE
		"稲妻", //ELEMENT
		"4", //COST
		"R", //RARE
		"4000", //POWER
		"2", //HIT
		"エフェクト / 士官候補生", //BELONG
		"アームド, ミックス", //KEYWORD
		"", //JP_TRIGGER
		"【ミックス】【アームド】自分のフィールドに稲妻以外のカードがある場合、アイテムを装備しているなら、パワー+3000、ヒット+1。", //JP_TEXT
		"", //TW_TRIGGER
		"【混合】 【武裝】 若裝備道具，且我方戰場上有🟨屬性以外的卡片，則戰力＋3000、命中＋1。", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-072", //ID
		"img/card/BT05-072.png", //SRC
		"士官候補生ジャッキー", //NAME
		"ユニット", //TYPE
		"稲妻", //ELEMENT
		"4", //COST
		"SR", //RARE
		"5000", //POWER
		"2", //HIT
		"エフェクト / 士官候補生", //BELONG
		"エントリー", //KEYWORD
		"", //JP_TRIGGER
		"【エントリー】自分のデッキの上からカードを3枚公開する。その中の3枚までを選んでトラッシュし、残りはデッキに戻し、シャッフルする。", //JP_TEXT
		"", //TW_TRIGGER
		"【入場】 公開自己牌堆頂部 的3 張卡，從中選擇最多 3 張卡棄置，其餘放回牌堆並洗牌。", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-073", //ID
		"img/card/BT05-073.png", //SRC
		"士官候補生マイ", //NAME
		"ユニット", //TYPE
		"稲妻", //ELEMENT
		"5", //COST
		"SR", //RARE
		"5000", //POWER
		"2", //HIT
		"エフェクト / 士官候補生", //BELONG
		"アタッカー, ミックス", //KEYWORD
		"【トリガー】／このカードを自分の手札に加える。", //JP_TRIGGER
		"【ミックス】自分のフィールドに稲妻以外のカードがある場合、このユニットがアイテムを1枚以上装備するたびに、1枚ドローする。<br>【アタッカー】この攻撃が終わるまでこのユニットが装備しているアイテム1枚につき、パワー+2000。このユニットが装備しているアイテムを2枚選んでトラッシュできる。その後、他のレーンにある相手のユニットを1枚選んでトラッシュする。", //JP_TEXT
		"【Trigger】／將此卡加入自己的手牌。", //TW_TRIGGER
		"【混合】 若我方戰場上有🟨屬性以外的卡片，每當裝備 1 件或以上道具時，抽 1 張牌。<br><br>【攻擊者】 直到本次攻擊結束為止，此單位每裝備有 1 件道具，戰力＋2000。可以選擇此單位裝備的 2 件道具棄置，若這麼做，從其他路徑中選擇 1 個敵方單位棄置。", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-074", //ID
		"img/card/BT05-074.png", //SRC
		"ま、待って...！", //NAME
		"スキル", //TYPE
		"稲妻", //ELEMENT
		"0", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"自分の手札からアイテムカードを1枚以上選んでトラッシュする。その後、トラッシュしたカードの枚数分ドローする。", //JP_TEXT
		"", //TW_TRIGGER
		"從自己的手牌中選擇 1 張或以上的道具卡棄置。接著，抽取等同於棄置數量的牌。", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-075", //ID
		"img/card/BT05-075.png", //SRC
		"バ...バンバンバンバン...！", //NAME
		"スキル", //TYPE
		"稲妻", //ELEMENT
		"1", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"フィールドにあるアイテムを装備している自分のユニットを1枚選び、このターンが終わるまでヒット+1。", //JP_TEXT
		"", //TW_TRIGGER
		"選擇場上 1 個裝備道具的我方單位，直到此回合結束為止命中＋1。", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-076", //ID
		"img/card/BT05-076.png", //SRC
		"マグヌス...!!", //NAME
		"スキル", //TYPE
		"稲妻", //ELEMENT
		"2", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"【トリガー】／このカードをトラッシュする。自分のデッキからコスト1以下のアイテムカードを1枚選んで手札に加える。デッキをシャッフルする。", //JP_TRIGGER
		"2枚ドローする。その後、自分の手札を2枚選んでトラッシュする。自分のトラッシュゾーンから【トリガー】を持たず、カード名が異なるアイテムカードを2枚まで選んで自分の手札に加える。", //JP_TEXT
		"【Trigger】／將此卡棄置。從自己的牌堆中選擇 1 張費用為 1 或以下的道具卡加入手牌。洗牌。", //TW_TRIGGER
		"抽 2 張牌。接著，選擇自己的 2 張手牌棄置。<br><br>從自己的棄置區中選擇最多 2 張不具 【Trigger】 且名稱各不相同的道具卡，加入手牌。", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-077", //ID
		"img/card/BT05-077.png", //SRC
		"スパイ", //NAME
		"スキル", //TYPE
		"稲妻", //ELEMENT
		"2", //COST
		"R", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"自分のトラッシュゾーンからアイテムカードを1枚選んでフィールドにある自分のユニットにサイズを無視して装備する。自分のフィールドに稲妻以外のカードがある場合、このカードをトラッシュする。", //JP_TEXT
		"", //TW_TRIGGER
		"從自己的棄置區中選擇 1 張道具卡，無視容量限制裝備至場上的 1 個我方單位上。<br><br>若我方戰場上有🟨屬性以外的卡片，將此卡棄置。", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-078", //ID
		"img/card/BT05-078.png", //SRC
		"頼りになりますね。", //NAME
		"スキル", //TYPE
		"稲妻", //ELEMENT
		"3", //COST
		"R", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"フィールドにあるアイテムを装備している自分のユニットを1枚選んでトラッシュする。その後、2枚ドローし、自分のフィールドに稲妻以外のカードがある場合、相手に1ダメージを与える。", //JP_TEXT
		"", //TW_TRIGGER
		"選擇並棄置場上 1 個裝備道具的我方單位。接著，抽 2 張牌，且若我方戰場上有🟨屬性以外的卡片，對對手造成 1 點傷害。", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-079", //ID
		"img/card/BT05-079.png", //SRC
		"アルタイル", //NAME
		"アイテム", //TYPE
		"稲妻", //ELEMENT
		"0", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"パッシブ", //KEYWORD
		"", //JP_TRIGGER
		"【装備条件：なし】<br><br>【パッシブ】自分と相手のターンに1回ずつ、このユニットが戦闘/効果でトラッシュされる時、自分のデッキの上からカードを3枚トラッシュできる。この効果でアイテムカードを1枚以上トラッシュした場合、このユニットはトラッシュされない。", //JP_TEXT
		"", //TW_TRIGGER
		"【裝備條件：無】<br><br>【被動】 雙方的回合各 1 次，當此單位因戰鬥或效果而將被棄置，可以棄置自己牌堆頂部 3 張卡。若其中有 1 張或以上的道具卡，則此單位不會被棄置。", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-080", //ID
		"img/card/BT05-080.png", //SRC
		"アストラペー", //NAME
		"アイテム", //TYPE
		"稲妻", //ELEMENT
		"1", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"アクティブ", //KEYWORD
		"", //JP_TRIGGER
		"【装備条件：なし】<br><br>パワー+1000。<br>【アクティブ：アタック】フィールドにある自分のユニットが装備している〈アストラペー〉以外のアイテムを1枚選んで他の自分のユニットに装備する。", //JP_TEXT
		"", //TW_TRIGGER
		"【裝備條件：無】<br><br>戰力＋1000。<br><br>【主動：攻擊階段】 從場上我方單位裝備的道具中，選擇 1 件〈阿斯特拉普〉以外的道具，裝備至其他的我方單位上。", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-081", //ID
		"img/card/BT05-081.png", //SRC
		"ケロベロス", //NAME
		"アイテム", //TYPE
		"稲妻", //ELEMENT
		"1", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"パッシブ", //KEYWORD
		"", //JP_TRIGGER
		"【装備条件：なし】<br><br>【パッシブ】パワー+2000。自分のフィールドに稲妻以外のカードがある場合、更にパワー+1000。", //JP_TEXT
		"", //TW_TRIGGER
		"【裝備條件：無】<br><br>戰力＋2000。<br><br>【被動】 若我方戰場上有🟨屬性以外的卡片，則戰力額外＋1000。", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-082", //ID
		"img/card/BT05-082.png", //SRC
		"フリーバード", //NAME
		"アイテム", //TYPE
		"稲妻", //ELEMENT
		"1", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"アクティブ", //KEYWORD
		"", //JP_TRIGGER
		"【装備条件：なし】<br><br>【アクティブ：メイン】1枚ドローする。その後、自分の手札を1枚選んでトラッシュする。", //JP_TEXT
		"", //TW_TRIGGER
		"【裝備條件：無】<br><br>【主動：主階段】 抽 1 張牌。接著，選擇並棄置自己的 1 張手牌。", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-083", //ID
		"img/card/BT05-083.png", //SRC
		"スターハンター", //NAME
		"アイテム", //TYPE
		"稲妻", //ELEMENT
		"2", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"アタッカー", //KEYWORD
		"", //JP_TRIGGER
		"【装備条件：なし】<br><br>【アタッカー】1枚ドローする。", //JP_TEXT
		"", //TW_TRIGGER
		"【裝備條件：無】<br><br>【攻擊者】 抽 1 張牌。", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-084", //ID
		"img/card/BT05-084.png", //SRC
		"悪意", //NAME
		"アイテム", //TYPE
		"稲妻", //ELEMENT
		"2", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"パッシブ", //KEYWORD
		"", //JP_TRIGGER
		"【装備条件：なし】<br><br>【パッシブ】このユニットが装備しているアイテム1枚につき、パワー+1000。", //JP_TEXT
		"", //TW_TRIGGER
		"【裝備條件：無】<br><br>【被動】 此單位每裝備有 1 件道具，戰力＋1000。", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-085", //ID
		"img/card/BT05-085.png", //SRC
		"如意棒", //NAME
		"アイテム", //TYPE
		"稲妻", //ELEMENT
		"2", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"【装備条件：なし】<br><br>ヒット+1。", //JP_TEXT
		"", //TW_TRIGGER
		"【裝備條件：無】<br><br>命中＋1。", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"BT05-086", //ID
		"img/card/BT05-086.png", //SRC
		"イーグルアイ", //NAME
		"アイテム", //TYPE
		"稲妻", //ELEMENT
		"2", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"アタッカー", //KEYWORD
		"", //JP_TRIGGER
		"【装備条件：なし】<br><br>【アタッカー】自分のトラッシュゾーンから【トリガー】を持たず、このユニットが装備しているアイテムの枚数以下のコストを持つスキルカードかアイテムカードを1枚選んで手札に加える。", //JP_TEXT
		"", //TW_TRIGGER
		"【裝備條件：無】<br><br>【攻擊者】 從自己的棄置區中選擇 1 張不具 【Trigger】 的技能或道具卡加入手牌，該卡費用不能高於此單位裝備的道具數量。", //TW_TEXT
		"エターナルリターン NivelArenaブースターパックBT05〈祭り〉" //PRODUCT
		],
	[
		"SB01-001", //ID
		"img/card/SB01-001.png", //SRC
		"ルージュ - アンラッキーラビット", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"3", //COST
		"UR", //RARE
		"1000", //POWER
		"1", //HIT
		"エフェクト / テトラ", //BELONG
		"エントリー", //KEYWORD
		"", //JP_TRIGGER
		"【エントリー】自分のスキルゾーンからスキルを1枚選んでトラッシュできる。その後、フィールドにある相手のユニットを1枚選ぶ。このターンが終わるまでトラッシュしたスキルのコスト1につき、そのユニットのパワー-2000。", //JP_TEXT
		"", //TW_TRIGGER
		"【入場】 可以從我方技能區中選擇 1 張技能卡棄置。若這麼做，選擇場上 1 個敵方單位。直到此回合結束為止，該技能卡每有 1 點費用，該單位戰力－2000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスペシャルブースターパックSB01" //PRODUCT
		],
	[
		"SB01-002", //ID
		"img/card/SB01-002.png", //SRC
		"ベイ - ラディアントラビット", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"4", //COST
		"UR", //RARE
		"3000", //POWER
		"2", //HIT
		"エフェクト / テトラ", //BELONG
		"アタッカー, アクティブ", //KEYWORD
		"", //JP_TRIGGER
		"【アタッカー】フィールドにある【アタッカー】を持つ自分のユニットが3枚以上なら、この攻撃が終わるまで**貫通[1]**を得る。<br>【アクティブ：メイン】自分の手札を1枚選んでトラッシュする。その後、トラッシュしたカード以下のコストと【アタッカー】を持つフィールドにある自分のユニット全てはこのターンが終わるまでトラッシュしたカードのコスト1につき、パワー+1000。更にヒット+1。", //JP_TEXT
		"", //TW_TRIGGER
		"【攻擊者】 若場上有 3 個或以上具有 【攻擊者】 的我方單位，直到本次攻擊結束為止，獲得「貫通〔1〕」。<br><br>【主動：主階段】 選擇 1 張自己手牌棄置。接著，場上所有費用不超過該棄置的卡，且具有 【攻擊者】 的我方單位，直到此回合結束為止，該棄置的卡每有 1 點費用戰力＋1000。此外命中＋1。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスペシャルブースターパックSB01" //PRODUCT
		],
	[
		"SB01-003", //ID
		"img/card/SB01-003.png", //SRC
		"ラピ：レッドフード - レッドフレーバー", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"5", //COST
		"UR", //RARE
		"6000", //POWER
		"2", //HIT
		"エフェクト / エリシオン", //BELONG
		"アタッカー", //KEYWORD
		"【トリガー】／このカードを自分の手札に加える。", //JP_TRIGGER
		"【アタッカー】**デュエリスト。**<br>【アタッカー】この攻撃が終わるまで自分のダメージゾーンにあるカード1枚につき、パワー+500。このユニットが攻撃した戦闘で相手のユニットをトラッシュしたなら、トラッシュしたユニットのヒット分まで自分の手札を選んでトラッシュできる。その後、トラッシュした手札1枚につき、相手に1ダメージを与える。", //JP_TEXT
		"【Trigger】／將此卡加入自己的手牌。", //TW_TRIGGER
		"【攻擊者】 決鬥者<br><br>【攻擊者】 直到本次攻擊結束為止，我方傷害區中每有 1 張卡片，戰力＋500。若此單位攻擊並以戰鬥使敵方單位棄置，可以選擇若干張自己手牌棄置，其張數不能超過該棄置單位的命中值。每以此棄置 1 張手牌，對對手造成 1 點傷害。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスペシャルブースターパックSB01" //PRODUCT
		],
	[
		"SB01-004", //ID
		"img/card/SB01-004.png", //SRC
		"レッドフレーバー", //NAME
		"スキル", //TYPE
		"炎", //ELEMENT
		"2", //COST
		"SR", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"フィールドにある【アタッカー】を持つ自分のユニットの枚数分ドローする。相手のターンが終わるまで相手が効果で1枚以上ドローした場合、相手に1ダメージを与える。", //JP_TEXT
		"", //TW_TRIGGER
		"場上每有 1 個具有 【攻擊者】 的我方單位，抽 1 張牌。<br><br>直到對手的回合結束為止，若對手以效果抽取 1 張或以上的牌，對其造成 1 點傷害。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスペシャルブースターパックSB01" //PRODUCT
		],
	[
		"SB01-005", //ID
		"img/card/SB01-005.png", //SRC
		"チームバニーガール結成", //NAME
		"スキル", //TYPE
		"炎", //ELEMENT
		"5", //COST
		"SR", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"1枚ドローする。フィールドにある相手のユニットを1枚選ぶ。そのユニットはこのターンが終わるまで「【パッシブ】このユニットがトラッシュされた場合、自分のトラッシュゾーンにあるこのカードをダメージゾーンに置く」を得る。フィールドにある【アタッカー】を持つ自分のユニットが2枚以上なら、このスキルをトラッシュできる。", //JP_TEXT
		"", //TW_TRIGGER
		"抽 1 張牌。選擇場上 1 個敵方單位，直到此回合結束為止獲得——<br>・【被動】 若此單位棄置，從我方棄置區將此卡放置到傷害區中。<br><br>若場上有 2 個或以上具有 【攻擊者】 的我方單位，將此技能棄置。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスペシャルブースターパックSB01" //PRODUCT
		],
	[
		"SB01-006", //ID
		"img/card/SB01-006.png", //SRC
		"ソラ", //NAME
		"ユニット", //TYPE
		"大地", //ELEMENT
		"3", //COST
		"SR", //RARE
		"3500", //POWER
		"1", //HIT
		"エフェクト / エリシオン", //BELONG
		"アクティブ", //KEYWORD
		"", //JP_TRIGGER
		"【アクティブ：メイン】自分のサイズが自分のフィールドにあるカードのコスト合計より3以上高い場合、自分の手札を1枚選んでトラッシュする。その後、フィールドにあるコスト3以下の自分のユニットを1枚選ぶ。そのユニットはこのターンが終わるまで【アタッカー】**突破**を得る。", //JP_TEXT
		"", //TW_TRIGGER
		"【主動：攻擊階段】 若我方的容量超出自己場上所有卡片的費用總和 3 點或以上，選擇 1 張自己手牌棄置。接著，選擇場上 1 個費用為 3 或以下的我方單位，直到此回合結束為止獲得「 【攻擊者】 突破 」。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスペシャルブースターパックSB01" //PRODUCT
		],
	[
		"SB01-007", //ID
		"img/card/SB01-007.png", //SRC
		"ティア - スウィートシェフ", //NAME
		"ユニット", //TYPE
		"大地", //ELEMENT
		"3", //COST
		"UR", //RARE
		"1500", //POWER
		"1", //HIT
		"エフェクト / ミシリス", //BELONG
		"エグジット", //KEYWORD
		"", //JP_TRIGGER
		"【エグジット】自分のデッキの上からカードを1枚公開できる。自分の手札を1枚選んでトラッシュしたなら、その中のユニットカードを1枚選んで空いている自分のユニットゾーンに配置できる。この効果で配置したユニットはコストが0になる。残りはトラッシュする。", //JP_TEXT
		"", //TW_TRIGGER
		"【離場】 可以公開自己牌堆頂部的 1 張卡。若選擇自己的 1 張手牌棄置，可以從中選擇 1 張單位卡，部署至我方空置的單位區。以此效果部署的單位費用變為 0 。將剩餘的卡棄置。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスペシャルブースターパックSB01" //PRODUCT
		],
	[
		"SB01-008", //ID
		"img/card/SB01-008.png", //SRC
		"紅蓮 - レーサーズハイ", //NAME
		"ユニット", //TYPE
		"大地", //ELEMENT
		"3", //COST
		"UR", //RARE
		"3000", //POWER
		"1", //HIT
		"エフェクト / ピルグリム", //BELONG
		"戦線維持", //KEYWORD
		"", //JP_TRIGGER
		"【戦線構築】自分の全てのユニットゾーンにユニットがある場合、パワー+2000。フィールドにあるコスト3以下の自分のユニット全ては「【エグジット】効果でトラッシュされた場合、自分の手札を1枚選んでトラッシュできる。その後、空いている自分のユニットゾーンにサイズを無視してこのユニットカードを配置する」を得る。", //JP_TEXT
		"", //TW_TRIGGER
		"【戰線構築】 若我方單位區中皆有單位，戰力＋2000。場上所有費用為 3 或以下的我方單位獲得——<br>・【離場】 若此單位因效果而棄置，可以選擇 1 張自己手牌棄置。若這麼做，將此單位部署至我方空置的單位區中。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスペシャルブースターパックSB01" //PRODUCT
		],
	[
		"SB01-009", //ID
		"img/card/SB01-009.png", //SRC
		"ナガ - エレガンスデート", //NAME
		"ユニット", //TYPE
		"大地", //ELEMENT
		"6", //COST
		"SR", //RARE
		"5500", //POWER
		"2", //HIT
		"エフェクト / ミシリス", //BELONG
		"レベルリンク", //KEYWORD
		"", //JP_TRIGGER
		"【レベルリンク：6】自分のリーダーレベルが6以上の場合、相手は手札からコスト4以下のユニットをこのユニットがあるレーンに配置できない。", //JP_TEXT
		"", //TW_TRIGGER
		"【等級連結：6】 若自己的領袖等級為 6 或以上，對手不能從手牌中部署費用為 4 或以下的單位到此單位所在的路徑上。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスペシャルブースターパックSB01" //PRODUCT
		],
	[
		"SB01-010", //ID
		"img/card/SB01-010.png", //SRC
		"ナユタ", //NAME
		"ユニット", //TYPE
		"大地", //ELEMENT
		"7", //COST
		"UR", //RARE
		"8000", //POWER
		"3", //HIT
		"エフェクト / ピルグリム", //BELONG
		"アタッカー, レベルリンク", //KEYWORD
		"【トリガー】／このカードを自分の手札に加える。", //JP_TRIGGER
		"【レベルリンク：8】自分のリーダーレベルが8以上の場合、ヒット+1。<br>【アタッカー】この攻撃が終わるまで相手はこのユニットよりヒットが低いユニットで防御するためには、その差分の手札を選んでトラッシュしなければならない。", //JP_TEXT
		"【Trigger】／將此卡加入自己的手牌。", //TW_TRIGGER
		"【等級連結：8】 若自己的領袖等級為 8 或以上，命中＋1。<br><br>【攻擊者】 直到本次攻擊結束為止，對手若要以命中較低的單位進行防禦，則必須選擇並棄置數量等同於雙方命中差值的手牌。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスペシャルブースターパックSB01" //PRODUCT
		],
	[
		"SB01-011", //ID
		"img/card/SB01-011.png", //SRC
		"エクシア - ハッカーラビット", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"2", //COST
		"SR", //RARE
		"2000", //POWER
		"1", //HIT
		"エフェクト / テトラ", //BELONG
		"エグジット", //KEYWORD
		"", //JP_TRIGGER
		"【エグジット】自分のターンなら、このターン中に効果でトラッシュされた自分のユニットの枚数分ドローする。この効果で3枚以上ドローした場合、相手に1ダメージを与える。", //JP_TEXT
		"", //TW_TRIGGER
		"【離場】 若為我方回合，抽若干張牌，抽取張數等同於本回合中因效果而棄置的我方單位數。若以此效果抽取 3 張或以上的牌，對對手造成 1 點傷害。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスペシャルブースターパックSB01" //PRODUCT
		],
	[
		"SB01-012", //ID
		"img/card/SB01-012.png", //SRC
		"ミハラ：ボンディングチェーン - ペインイーター", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"2", //COST
		"UR", //RARE
		"2500", //POWER
		"1", //HIT
		"エフェクト / ミシリス", //BELONG
		"アクティブ", //KEYWORD
		"【トリガー】／このカードを自分の手札に加える。", //JP_TRIGGER
		"【アクティブ：メイン】このターンの間、フィールドからトラッシュされた自分のユニットが1枚以上なら、このユニットをトラッシュする。その後、相手に1ダメージを与える。", //JP_TEXT
		"【Trigger】／將此卡加入自己的手牌。", //TW_TRIGGER
		"【主動：主階段】 若本回合中有 1 個或以上的我方單位被棄置，將此單位棄置。接著，對對手造成 1 點傷害。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスペシャルブースターパックSB01" //PRODUCT
		],
	[
		"SB01-013", //ID
		"img/card/SB01-013.png", //SRC
		"リバーレリオ", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"3", //COST
		"UR", //RARE
		"5000", //POWER
		"1", //HIT
		"エフェクト / ピルグリム", //BELONG
		"エントリー", //KEYWORD
		"", //JP_TRIGGER
		"【エントリー】このターンが終わるまで自分の【アクティブ】効果で相手に1ダメージを与える時、代わりに2ダメージを与える。このユニットをトラッシュできる。その後、自分の手札からコスト5のユニットカードを1枚選び、このユニットがあったユニットゾーンに配置できる。この効果で配置したユニットはこのターンが終わるまでコスト3になる。", //JP_TEXT
		"", //TW_TRIGGER
		"【入場】 直到此回合結束為止，當自己以 【主動】 效果對對手造成 1 點傷害時，改為 2 點傷害。<br><br>可以將此單位棄置。若這麼做，可以從手牌中選擇 1 張費用為 5 的單位卡，部署至此單位原先的單位區中。<br><br>以此效果部署的單位，直到此回合結束為止，費用變為 3 。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスペシャルブースターパックSB01" //PRODUCT
		],
	[
		"SB01-014", //ID
		"img/card/SB01-014.png", //SRC
		"ペインイーター", //NAME
		"スキル", //TYPE
		"嵐", //ELEMENT
		"3", //COST
		"SR", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"自分のトラッシュゾーンからコスト2以下のユニットカードを1枚選んで空いている自分のユニットゾーンにサイズを無視して配置する。そのユニットはこのターンが終わるまで「【パッシブ】このユニットがトラッシュされた場合、自分のスキルゾーンから〈ペインイーター〉を1枚選んでトラッシュする」を得る。", //JP_TEXT
		"", //TW_TRIGGER
		"從自己的棄置區中選擇 1 張費用為 2 或以下的單位卡，無視容量限制部署至我方空置的單位區。該單位直到此回合結束為止，獲得——<br>・【被動】 若此單位被棄置，選擇並棄置自己技能區中的 1 張〈痛苦吞食〉。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスペシャルブースターパックSB01" //PRODUCT
		],
	[
		"SB01-015", //ID
		"img/card/SB01-015.png", //SRC
		"静かな深淵", //NAME
		"スキル", //TYPE
		"嵐", //ELEMENT
		"3", //COST
		"UR", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"フィールドにあるコスト5以下の自分のユニットを1枚選んでトラッシュする。その後、元々のコストとカード名がトラッシュしたユニットと同じユニットカードを自分のトラッシュゾーンから1枚選んでそのユニットがあったユニットゾーンにサイズを無視して配置する。", //JP_TEXT
		"", //TW_TRIGGER
		"選擇並棄置場上 1 個費用為 5 或以下的我方單位。接著，從自己的棄置區中選擇 1 張名稱相同，且費用與被棄置單位的原始費用相同的單位卡，將其部署至該棄置單位原先的單位區中。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスペシャルブースターパックSB01" //PRODUCT
		],
	[
		"SB01-016", //ID
		"img/card/SB01-016.png", //SRC
		"アイン - ハンドメイドフェスタ", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"1", //COST
		"UR", //RARE
		"500", //POWER
		"1", //HIT
		"エフェクト / ミシリス", //BELONG
		"ディフェンダー, パッシブ", //KEYWORD
		"", //JP_TRIGGER
		"【パッシブ】フィールドにある【ディフェンダー】を持つ自分のユニット1枚につき、フィールドにある自分のユニット全てのパワー+1000。<br>【ディフェンダー】フィールドにある相手のユニットを1枚選ぶことができる。その後、そのユニットはこのターンが終わるまで攻撃できない。", //JP_TEXT
		"", //TW_TRIGGER
		"【被動】 場上每有 1 個具有 【防禦者】 的我方單位，場上所有的我方單位戰力＋1000。<br><br>【防禦者】 可以選擇場上 1 個敵方單位。若這麼做，該單位直到此回合結束為止，無法進行攻擊。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスペシャルブースターパックSB01" //PRODUCT
		],
	[
		"SB01-017", //ID
		"img/card/SB01-017.png", //SRC
		"ツバイ - ファーストフェスタ", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"2", //COST
		"SR", //RARE
		"2000", //POWER
		"1", //HIT
		"エフェクト / エリシオン", //BELONG
		"ディフェンダー, ガーディアン", //KEYWORD
		"", //JP_TRIGGER
		"【ガーディアン】**防壁[1]。**<br>【ディフェンダー】自分の手札を1枚選んでトラッシュできる。その後、この戦闘で攻撃したユニットは次の相手のターンが終わるまで攻撃できない。", //JP_TEXT
		"", //TW_TRIGGER
		"【守護者】 屏障〔1〕<br><br>【防禦者】 可以選擇 1 張自己手牌棄置。若這麼做，在本次戰鬥中進行攻擊的單位，直到對手的下個回合結束為止，無法進行攻擊。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスペシャルブースターパックSB01" //PRODUCT
		],
	[
		"SB01-018", //ID
		"img/card/SB01-018.png", //SRC
		"ヘルム - シャンデリアライト", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"3", //COST
		"SR", //RARE
		"1000", //POWER
		"1", //HIT
		"エフェクト / エリシオン", //BELONG
		"エントリー, ディフェンダー", //KEYWORD
		"", //JP_TRIGGER
		"【エントリー】対向ユニットがコスト4以上の場合、自分の手札を1枚選んでトラッシュできる。その後、対向ユニットと装備しているアイテム全てを持ち主の手札に戻す。<br>【ディフェンダー】この防御が終わるまでパワー+3000。", //JP_TEXT
		"", //TW_TRIGGER
		"【入場】 若遭遇單位的費用為 4 或以上，可以選擇自己的 1 張手牌棄置。若這麼做，將遭遇單位與其裝備的道具一併返回所有者手牌。<br><br>【防禦者】 直到本次防禦結束為止，戰力＋3000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスペシャルブースターパックSB01" //PRODUCT
		],
	[
		"SB01-019", //ID
		"img/card/SB01-019.png", //SRC
		"トーブ - サンブレイズ", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"4", //COST
		"UR", //RARE
		"4000", //POWER
		"2", //HIT
		"エフェクト / ミシリス", //BELONG
		"ディフェンダー, パッシブ", //KEYWORD
		"【トリガー】／このカードをトラッシュする。フィールドにある一番低いコストを持つ相手のユニットを1枚選んで、そのユニットと装備しているアイテム全てを持ち主の手札に戻す。", //JP_TRIGGER
		"【パッシブ】フィールドにある【ディフェンダー】を持つ自分のユニット全ては「【ディフェンダー】相手に1ダメージを与える」を得る。このユニットのパワーが5000以上なら、更にフィールドにある【ディフェンダー】を持つ自分のユニット全ては「【ディフェンダー】1枚ドローする」を得る。<br>【ディフェンダー】この防御が終わるまでパワー+4000。", //JP_TEXT
		"【Trigger】／將此卡棄置。從場上選擇 1 個費用最低的敵方單位，將該單位與其裝備的所有道具一併返回所有者手牌。", //TW_TRIGGER
		"【被動】 場上所有具有 【防禦者】 的我方單位獲得——<br>・【防禦者】 對對手造成 1 點傷害。<br><br>若此單位的戰力為 5000 或以上，則場上所有具有 【防禦者】 的我方單位額外獲得——<br>・【防禦者】 抽 1 張牌。<br><br>【防禦者】 直到本次防禦結束為止，戰力＋4000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスペシャルブースターパックSB01" //PRODUCT
		],
	[
		"SB01-020", //ID
		"img/card/SB01-020.png", //SRC
		"ドロシー：セレンディピティ", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"5", //COST
		"UR", //RARE
		"5000", //POWER
		"2", //HIT
		"エフェクト / ピルグリム", //BELONG
		"ディフェンダー, パッシブ", //KEYWORD
		"【トリガー】／このカードを自分の手札に加える。", //JP_TRIGGER
		"【パッシブ】フィールドにある【ディフェンダー】を持つ自分のユニット全ては「【パッシブ】対向ユニットは**バーサーカー**を得る」を得る。このユニットのパワーが6000以上なら、相手の効果でトラッシュされる時、自分の手札を1枚選んでトラッシュできる。その後、トラッシュされない。<br>【ディフェンダー】この防御が終わるまでパワー+4000。", //JP_TEXT
		"【Trigger】／將此卡加入自己的手牌。", //TW_TRIGGER
		"【被動】 場上所有具有 【防禦者】 的我方單位獲得——<br>・【被動】 遭遇單位獲得「 狂戰士 」。<br><br>若此單位的戰力為 6000 或以上，當因對手效果而將被棄置時，可以選擇自己的 1 張手牌棄置。若這麼做，此單位不會被棄置。<br><br>【防禦者】 直到本次防禦結束為止，戰力＋4000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスペシャルブースターパックSB01" //PRODUCT
		],
	[
		"SB01-021", //ID
		"img/card/SB01-021.png", //SRC
		"エレグ：ブーム・アンド・ショック", //NAME
		"ユニット", //TYPE
		"稲妻", //ELEMENT
		"1", //COST
		"UR", //RARE
		"2000", //POWER
		"1", //HIT
		"エフェクト / ミシリス", //BELONG
		"エントリー, アームド", //KEYWORD
		"【トリガー】／このカードを自分の手札に加える。", //JP_TRIGGER
		"【エントリー】フィールドにある自分のユニットの枚数分、自分のトラッシュゾーン/手札からアイテムカードを選んでフィールドにある自分のユニット全てにサイズを無視して1枚ずつ装備する。<br>【アームド】フィールドにあるアイテムを装備している自分のユニットが3枚以上なら、パワー+2000, ヒット+1。", //JP_TEXT
		"【Trigger】／將此卡加入自己的手牌。", //TW_TRIGGER
		"【入場】 從自己的棄置區與手牌中，選擇數量等同於場上我方單位數目的道具卡，無視容量限制裝備各 1 件至我方單位上。<br><br>【武裝】 若場上裝備道具的我方單位為 3 個或以上，戰力＋2000、命中＋1。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスペシャルブースターパックSB01" //PRODUCT
		],
	[
		"SB01-022", //ID
		"img/card/SB01-022.png", //SRC
		"ミルク：ブルーミングバニー", //NAME
		"ユニット", //TYPE
		"稲妻", //ELEMENT
		"2", //COST
		"SR", //RARE
		"2000", //POWER
		"1", //HIT
		"エフェクト / テトラ", //BELONG
		"パッシブ", //KEYWORD
		"", //JP_TRIGGER
		"【パッシブ】フィールドにある自分のユニット全ては「【アームド】対向ユニットが戦闘または自分の効果でトラッシュされた場合、相手は手札を1枚選んでトラッシュする」を得る。", //JP_TEXT
		"", //TW_TRIGGER
		"【被動】 場上所有的我方單位獲得——<br>・【武裝】 若遭遇單位因戰鬥或我方效果而遭到棄置，對手選擇 1 張手牌棄置。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスペシャルブースターパックSB01" //PRODUCT
		],
	[
		"SB01-023", //ID
		"img/card/SB01-023.png", //SRC
		"センチ - オーシャンリペア", //NAME
		"ユニット", //TYPE
		"稲妻", //ELEMENT
		"2", //COST
		"SR", //RARE
		"2000", //POWER
		"1", //HIT
		"エフェクト / ミシリス", //BELONG
		"エントリー", //KEYWORD
		"", //JP_TRIGGER
		"【エントリー】自分の手札を2枚まで選んでトラッシュする。その後、トラッシュしたカードの枚数分ドローする。この効果でアイテムカードを2枚以上トラッシュした場合、更に1枚ドローする。", //JP_TEXT
		"", //TW_TRIGGER
		"【入場】 選擇最多 2 張自己手牌棄置。接著，抽若干張牌，其數量等同於該棄置的卡片數。若以此效果棄置了 2 張或以上的道具卡，額外抽 1 張牌。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスペシャルブースターパックSB01" //PRODUCT
		],
	[
		"SB01-024", //ID
		"img/card/SB01-024.png", //SRC
		"エード：エージャントバニー", //NAME
		"ユニット", //TYPE
		"稲妻", //ELEMENT
		"3", //COST
		"UR", //RARE
		"3000", //POWER
		"1", //HIT
		"エフェクト / テトラ", //BELONG
		"アクティブ, アームド", //KEYWORD
		"", //JP_TRIGGER
		"【アームド】【アクティブ：メイン】アイテムを装備している場合、自分のトラッシュゾーンからこのユニットが装備しているアイテムの枚数以下のコストを持つカードを1枚選んで手札に加える。<br>【アームド】アイテムを装備している場合、パワー+3000。", //JP_TEXT
		"", //TW_TRIGGER
		"【武裝】 【主動：主階段】 若裝備道具，從我方棄置區中選擇 1 張卡加入手牌，該卡的費用不能超過此單位裝備的道具數量。<br><br>【武裝】 若裝備道具，戰力＋3000。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスペシャルブースターパックSB01" //PRODUCT
		],
	[
		"SB01-025", //ID
		"img/card/SB01-025.png", //SRC
		"サーティーンゴースト", //NAME
		"スキル", //TYPE
		"稲妻", //ELEMENT
		"0", //COST
		"UR", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"自分の手札からアイテムカードを1枚以上選んでトラッシュする。その後、トラッシュしたカードの枚数分ドローする。", //JP_TEXT
		"", //TW_TRIGGER
		"從自己手牌中選擇 1 張或以上的道具卡棄置。接著，抽取若干張牌，其數量等同於該棄置的卡片數。", //TW_TEXT
		"勝利の女神：NIKKE NivelArenaスペシャルブースターパックSB01" //PRODUCT
		],
	[
		"ST06-001", //ID
		"img/card/ST06-001.png", //SRC
		"リナーク", //NAME
		"リーダー", //TYPE
		"炎", //ELEMENT
		"", //COST
		"L", //RARE
		"", //POWER
		"", //HIT
		"継承者", //BELONG
		"アクティブ", //KEYWORD
		"", //JP_TRIGGER
		"－ 基本面<br><br>【誓約】自分は炎のカードのみをデッキに入れることができる。<br>【覚醒】自分のリーダーレベルが5以上の場合、このカードを裏返す。<br><br>－ 覚醒面<br><br>【アクティブ：メイン】フィールドにあるコスト0の自分のユニットを1枚選び、このターンが終わるまでパワー+2000、ヒット+1。", //JP_TEXT
		"", //TW_TRIGGER
		"－ 基本面<br><br>【誓約】 自己的牌組只能放入🟥屬性的卡片。<br>【覺醒】 當自己的領袖等級達 5 以上時，翻轉此卡。<br><br>－ 覺醒面<br><br>【主動：主階段】 選擇場上 1 個費用為 0 的我方單位，直到此回合結束為止，該單位戰力 +2000，命中 +1。", //TW_TEXT
		"エピックセブン NivelArenaスターターデッキST06〈継承者〉" //PRODUCT
		],
	[
		"ST06-002", //ID
		"img/card/ST06-002.png", //SRC
		"小悪魔 ルア", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"1", //COST
		"C", //RARE
		"2000", //POWER
		"1", //HIT
		"エフェクト / ナタロン学園", //BELONG
		"エントリー", //KEYWORD
		"", //JP_TRIGGER
		"【エントリー】フィールドにある他の自分のユニットを1枚選び、このターンが終わるまでパワー+3000。", //JP_TEXT
		"", //TW_TRIGGER
		"【入場】 選擇場上 1 個其他的我方單位，直到此回合結束為止，戰力 +3000。", //TW_TEXT
		"エピックセブン NivelArenaスターターデッキST06〈継承者〉" //PRODUCT
		],
	[
		"ST06-003", //ID
		"img/card/ST06-003.png", //SRC
		"シルク", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"1", //COST
		"C", //RARE
		"1000", //POWER
		"1", //HIT
		"エフェクト / ダン・ブライア", //BELONG
		"エントリー", //KEYWORD
		"", //JP_TRIGGER
		"【エントリー】自分のデッキの上からカードを5枚公開し、その中の《聖約》を持つカードを1枚選んで手札に加える。残りはトラッシュする。", //JP_TEXT
		"", //TW_TRIGGER
		"【入場】 公開自己牌堆頂部的 5 張卡，從中選擇 1 張屬於《聖約》的卡片加入手牌。將其餘的卡棄置。", //TW_TEXT
		"エピックセブン NivelArenaスターターデッキST06〈継承者〉" //PRODUCT
		],
	[
		"ST06-004", //ID
		"img/card/ST06-004.png", //SRC
		"ユナ", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"1", //COST
		"C", //RARE
		"500", //POWER
		"1", //HIT
		"エフェクト / 継承者", //BELONG
		"エントリー, パッシブ", //KEYWORD
		"", //JP_TRIGGER
		"【パッシブ】フィールドにある《継承者》か《過去または未来》を持つ他の自分のユニット1枚につきパワー+1000。<br>【エントリー】フィールドにある他の自分のユニットを1枚選ぶ。そのユニットはこのターンが終わるまで「【アタッカー】この攻撃が終わるまでパワー+3000」を得る。", //JP_TEXT
		"", //TW_TRIGGER
		"【被動】 場上每有 1 個其他屬於《繼承者》或《過去或未來》的我方單位，此單位戰力 +1000 。<br><br>【入場】 選擇場上 1 個其他的我方單位。該單位直到此回合結束為止，獲得——<br>・【攻擊者】 直到本次攻擊結束為止，戰力＋3000。", //TW_TEXT
		"エピックセブン NivelArenaスターターデッキST06〈継承者〉" //PRODUCT
		],
	[
		"ST06-005", //ID
		"img/card/ST06-005.png", //SRC
		"デスティーナ：穏やかな春風", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"2", //COST
		"C", //RARE
		"3000", //POWER
		"1", //HIT
		"エフェクト / 精霊王", //BELONG
		"エントリー", //KEYWORD
		"", //JP_TRIGGER
		"【エントリー】自分のデッキの上からカードを3枚公開し、その中の《継承者》を持つカードを1枚選んで手札に加える。残りはトラッシュする。", //JP_TEXT
		"", //TW_TRIGGER
		"【入場】 公開自己牌堆頂部的 3 張卡，從中選擇 1 張屬於《繼承者》的卡片加入手牌。將其餘的卡棄置。", //TW_TEXT
		"エピックセブン NivelArenaスターターデッキST06〈継承者〉" //PRODUCT
		],
	[
		"ST06-006", //ID
		"img/card/ST06-006.png", //SRC
		"イセリア", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"2", //COST
		"R", //RARE
		"1500", //POWER
		"1", //HIT
		"エフェクト / 継承者", //BELONG
		"エントリー, パッシブ", //KEYWORD
		"", //JP_TRIGGER
		"【パッシブ】フィールドにある《継承者》か《過去または未来》を持つ他の自分のユニット1枚につきパワー+1000。<br>【エントリー】〈イセリア〉以外の《継承者》を持つ自分のユニットをフィールドから1枚選ぶ。そのユニットが持つ【エントリー】効果を1つ選んで発動する。", //JP_TEXT
		"", //TW_TRIGGER
		"【被動】 場上每有 1 個其他屬於《繼承者》或《過去或未來》的我方單位，此單位戰力 +1000 。<br><br>【入場】 選擇場上 1 個除了〈伊賽莉亞〉以外屬於《繼承者》的我方單位。選擇並發動該單位所持有的 1 個 【入場】 效果。", //TW_TEXT
		"エピックセブン NivelArenaスターターデッキST06〈継承者〉" //PRODUCT
		],
	[
		"ST06-007", //ID
		"img/card/ST06-007.png", //SRC
		"審判者 キセ", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"3", //COST
		"C", //RARE
		"3000", //POWER
		"1", //HIT
		"エフェクト / 過去または未来", //BELONG
		"パッシブ", //KEYWORD
		"", //JP_TRIGGER
		"【パッシブ】自分のスキルゾーンにスキルが1枚以上ある場合、パワー+5000。", //JP_TEXT
		"", //TW_TRIGGER
		"【被動】 若自己的技能區中有 1 個或以上的技能，戰力＋5000。", //TW_TEXT
		"エピックセブン NivelArenaスターターデッキST06〈継承者〉" //PRODUCT
		],
	[
		"ST06-008", //ID
		"img/card/ST06-008.png", //SRC
		"リナーク", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"3", //COST
		"SR", //RARE
		"2500", //POWER
		"1", //HIT
		"エフェクト / 継承者", //BELONG
		"エントリー, パッシブ", //KEYWORD
		"【トリガー】／このカードを自分の手札に加える。", //JP_TRIGGER
		"【パッシブ】フィールドにある《継承者》か《過去または未来》を持つ他の自分のユニット1枚につきパワー+1000。<br>【エントリー】フィールドにある他の自分のユニットを1枚選ぶ。そのユニットはこのターンが終わるまで【アタッカー】**デュエリスト**(対向ユニットは防御可能な状態であれば必ず防御しなければならない)と「【アタッカー】この攻撃が終わるまでパワー+2000」を得る。", //JP_TEXT
		"【Trigger】／將此卡加入自己的手牌。", //TW_TRIGGER
		"【被動】 場上每有 1 個其他屬於《繼承者》或《過去或未來》的我方單位，此單位戰力 +1000 。<br><br>【入場】 選擇場上 1 個其他的我方單位，直到此回合結束為止獲得——<br>・【攻擊者】 決鬥者（遭遇單位若能防禦，則必須防禦）<br>・【攻擊者】 直到本次攻擊結束為止，戰力＋2000。", //TW_TEXT
		"エピックセブン NivelArenaスターターデッキST06〈継承者〉" //PRODUCT
		],
	[
		"ST06-009", //ID
		"img/card/ST06-009.png", //SRC
		"救済者 アーディン", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"4", //COST
		"C", //RARE
		"5000", //POWER
		"2", //HIT
		"エフェクト / 伝承者", //BELONG
		"アタッカー", //KEYWORD
		"", //JP_TRIGGER
		"【アタッカー】この攻撃が終わるまでパワー+2000。", //JP_TEXT
		"", //TW_TRIGGER
		"【攻擊者】直到本次攻擊結束為止，戰力 +2000。", //TW_TEXT
		"エピックセブン NivelArenaスターターデッキST06〈継承者〉" //PRODUCT
		],
	[
		"ST06-010", //ID
		"img/card/ST06-010.png", //SRC
		"起源のラス", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"4", //COST
		"SR", //RARE
		"4000", //POWER
		"2", //HIT
		"エフェクト / 継承者", //BELONG
		"エントリー, パッシブ", //KEYWORD
		"", //JP_TRIGGER
		"【パッシブ】フィールドにある《継承者》か《過去または未来》を持つ他の自分のユニット1枚につきパワー+1000。<br>【エントリー】自分の手札を1枚選んでトラッシュできる。その後、フィールドにある他の自分のユニットを1枚選ぶ。そのユニットはこのターンが終わるまで【アタッカー】**貫通[1]**(このユニットが攻撃した戦闘で相手のユニットをトラッシュしたなら、相手に1ダメージを与える)を得る。", //JP_TEXT
		"", //TW_TRIGGER
		"【被動】 場上每有 1 個其他屬於《繼承者》或《過去或未來》的我方單位，此單位戰力 +1000 。<br><br>【入場】 可以選擇自己的 1 張手牌棄置。若這麼做，選擇場上 1 個其他的我方單位。該單位直到此回合結束為止，獲得——<br>・【攻擊者】 貫通〔1〕（當此單位攻擊並以戰鬥使敵方單位棄置時，對對手造成 1 點傷害） 。", //TW_TEXT
		"エピックセブン NivelArenaスターターデッキST06〈継承者〉" //PRODUCT
		],
	[
		"ST06-011", //ID
		"img/card/ST06-011.png", //SRC
		"審判者 キセ：聖光の継承者", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"5", //COST
		"R", //RARE
		"1000", //POWER
		"2", //HIT
		"エフェクト / 過去または未来", //BELONG
		"アタッカー", //KEYWORD
		"【トリガー】／このカードをトラッシュする。フィールドにあるユニットを1枚まで選び、自分のターンが終わるまでパワー-3000。", //JP_TRIGGER
		"【アタッカー】フィールドにある相手のユニットを1枚選ぶ。そのユニットのヒット分、自分の手札を選んでトラッシュできる。その後、このターンが終わるまでそのユニットのパワーはフィールドにある自分のユニット全ての今のパワーの合計分下がる。", //JP_TEXT
		"【Trigger】／將此卡棄置。選擇場上 1 個單位，直到我方的回合結束為止，戰力 -3000。", //TW_TRIGGER
		"【攻擊者】 選擇場上 1 個敵方單位。若依據該單位命中將等量張數的我方手牌棄置，直到此回合結束為止，該單位戰力減少等同於場上所有我方單位的當前戰力總和。", //TW_TEXT
		"エピックセブン NivelArenaスターターデッキST06〈継承者〉" //PRODUCT
		],
	[
		"ST06-012", //ID
		"img/card/ST06-012.png", //SRC
		"神光のルエル：聖光継ぎし者", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"7", //COST
		"C", //RARE
		"7500", //POWER
		"3", //HIT
		"エフェクト / 過去または未来", //BELONG
		"アクティブ", //KEYWORD
		"【トリガー】／自分のトラッシュゾーンから《継承者》を持つユニットカードを1枚選んで手札に加える。", //JP_TRIGGER
		"【アクティブ：メイン】自分の手札からスキルカードを2枚まで選んでトラッシュする。このターンが終わるまでトラッシュしたカードのコストの合計1につき、対向ユニットのパワー-1000。", //JP_TEXT
		"【Trigger】／從自己的棄置區中選擇 1 張屬於《繼承者》的單位卡，加入自己的手牌。", //TW_TRIGGER
		"【主動：主階段】 從自己的手牌中選擇最多 2 張技能卡棄置。直到此回合結束為止，遭遇單位的戰力減少等同於所棄置的卡片費用總和 × 1000。", //TW_TEXT
		"エピックセブン NivelArenaスターターデッキST06〈継承者〉" //PRODUCT
		],
	[
		"ST06-013", //ID
		"img/card/ST06-013.png", //SRC
		"異世界の機械", //NAME
		"スキル", //TYPE
		"炎", //ELEMENT
		"3", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"聖約", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"自分はこのターンが終わるまで《聖約》を持つスキルを発動できない。フィールドにあるユニットを1枚選び、このターンが終わるまでそのユニットのパワー-3000。フィールドにある《継承者》を持つ自分のユニットを1枚選ぶ。そのユニットはこのターンが終わるまでコストが0になる。その後、1枚ドローする。", //JP_TEXT
		"", //TW_TRIGGER
		"我方直到此回合結束為止，不能發動屬於《聖約》的技能。<br><br>選擇場上 1 個單位，直到此回合結束為止，該單位戰力 -3000。<br><br>選擇場上 1 個屬於《繼承者》的我方單位，直到此回合結束為止，該單位的費用變為 0。接著，抽 1 張牌。", //TW_TEXT
		"エピックセブン NivelArenaスターターデッキST06〈継承者〉" //PRODUCT
		],
	[
		"ST06-014", //ID
		"img/card/ST06-014.png", //SRC
		"燦爛たる永遠", //NAME
		"スキル", //TYPE
		"炎", //ELEMENT
		"3", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"【トリガー】／このカードをトラッシュする。フィールドにあるユニットを1枚まで選び、自分のターンが終わるまでパワー-3000。", //JP_TRIGGER
		"コストの合計が自分のダメージゾーンにあるカードの枚数以下になるように、自分のトラッシュゾーンから〈燦爛たる永遠〉以外のカードを2枚まで選んで手札に加える。", //JP_TEXT
		"【Trigger】／將此卡棄置。選擇場上 1 個單位，直到我方的回合結束為止，戰力 -3000。", //TW_TRIGGER
		"從自己的棄置區中選擇最多 2 張〈燦爛的永恆〉以外的卡片加入手牌，其費用總和不能高於自己傷害區中的卡片數量。", //TW_TEXT
		"エピックセブン NivelArenaスターターデッキST06〈継承者〉" //PRODUCT
		],
	[
		"ST06-015", //ID
		"img/card/ST06-015.png", //SRC
		"密やかな手つき", //NAME
		"スキル", //TYPE
		"炎", //ELEMENT
		"6", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"聖約", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"自分はこのターンが終わるまで《聖約》を持つスキルを発動できない。フィールドにある相手のユニットを1枚選ぶ。そのユニットのパワーがフィールドにある自分のユニット全ての今のパワーの合計分以下の場合、そのユニットをトラッシュする。フィールドにある《継承者》を持つ自分のユニットを1枚選ぶ。そのユニットはこのターンが終わるまでコストが0になる。その後、1枚ドローする。", //JP_TEXT
		"", //TW_TRIGGER
		"我方直到此回合結束為止，不能發動屬於《聖約》的技能。<br><br>選擇場上 1 個敵方單位。若該單位的戰力為我方場上所有單位的目前戰力總和或以下，則將該單位棄置。<br><br>選擇場上 1 個屬於《繼承者》的我方單位，直到此回合結束為止，該單位的費用變為 0。接著，抽 1 張牌。", //TW_TEXT
		"エピックセブン NivelArenaスターターデッキST06〈継承者〉" //PRODUCT
		],
	[
		"ST06-016", //ID
		"img/card/ST06-016.png", //SRC
		"愛おしい記憶は永遠に", //NAME
		"スキル", //TYPE
		"炎", //ELEMENT
		"7", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"聖約", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"自分はこのターンが終わるまで《聖約》を持つスキルを発動できない。フィールドにある対向ユニットを持つ自分のユニットを1枚選ぶ。そのユニットはこのターンのアタックフェイズ中にもう１度攻撃でき、このターンが終わるまでパワー+2000。フィールドにある《継承者》を持つ自分のユニットを1枚選ぶ。そのユニットはこのターンが終わるまでコストが0になる。その後、1枚ドローする。", //JP_TEXT
		"", //TW_TRIGGER
		"我方直到此回合結束為止，不能發動屬於《聖約》的技能。<br><br>選擇場上 1 個有遭遇單位的我方單位。該單位於本回合的攻擊階段中可額外攻擊 1 次，並且直到此回合結束為止，戰力 +2000。<br><br>選擇場上 1 個屬於《繼承者》的我方單位。該單位直到此回合結束為止，費用變為 0。接著，抽 1 張牌。", //TW_TEXT
		"エピックセブン NivelArenaスターターデッキST06〈継承者〉" //PRODUCT
		],
	[
		"ST06-017", //ID
		"img/card/ST06-017.png", //SRC
		"黒曜石の指輪", //NAME
		"アイテム", //TYPE
		"炎", //ELEMENT
		"2", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"エグジット", //KEYWORD
		"", //JP_TRIGGER
		"【装備条件：なし】<br><br>【エグジット】自分のトラッシュゾーンからこのユニットカードよりコストが低いユニットカードを1枚選んで手札に加える。", //JP_TEXT
		"", //TW_TRIGGER
		"【裝備條件：無】<br><br>【離場】 從自己的棄置區中選擇 1 張費用低於此單位的單位卡，加入自己的手牌。", //TW_TEXT
		"エピックセブン NivelArenaスターターデッキST06〈継承者〉" //PRODUCT
		],
	[
		"ST07-001", //ID
		"img/card/ST07-001.png", //SRC
		"フェネ", //NAME
		"リーダー", //TYPE
		"嵐", //ELEMENT
		"", //COST
		"L", //RARE
		"", //POWER
		"", //HIT
		"ホムンクルス", //BELONG
		"アクティブ", //KEYWORD
		"", //JP_TRIGGER
		"－ 基本面<br><br>【誓約】自分は嵐のカードのみをデッキに入れることができる。<br>【覚醒】自分のリーダーレベルが4以上の場合、このカードを裏返す。<br><br>－ 覚醒面<br><br>【アクティブ：メイン】自分の手札を1枚選んでトラッシュする。その後、そのカード以下のコストと《ホムンクルス》を持つフィールドにある自分のユニット全てはこのターンが終わるまでヒット+1。", //JP_TEXT
		"", //TW_TRIGGER
		"－ 基本面<br><br>【誓約】 自己的牌組只能放入🟪屬性的卡片。<br>【覺醒】 當自己的領袖等級達 4 以上時，翻轉此卡。<br><br>－ 覺醒面<br><br>【主動：主階段】 選擇 1 張自己的手牌棄置。接著，直到此回合結束為止，場上所有費用不高於該卡且屬於《人造人》的我方單位，命中 +1。", //TW_TEXT
		"エピックセブン NivelArenaスターターデッキST07〈ホムンクルス〉" //PRODUCT
		],
	[
		"ST07-002", //ID
		"img/card/ST07-002.png", //SRC
		"歪みし亡霊 カイロン", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"1", //COST
		"C", //RARE
		"1500", //POWER
		"1", //HIT
		"エフェクト / ホムンクルス", //BELONG
		"アタッカー", //KEYWORD
		"", //JP_TRIGGER
		"【アタッカー】このターンが終わるまで「【エグジット】このターンの間、《ホムンクルス》を持つ自分のユニットが攻撃した回数分、ドローする」を得る。", //JP_TEXT
		"", //TW_TRIGGER
		"【攻擊者】 直到此回合結束為止，獲得——<br>・【離場】 抽若干張牌。抽取張數等同於本回合中我方《人造人》單位已攻擊的次數總和。", //TW_TEXT
		"エピックセブン NivelArenaスターターデッキST07〈ホムンクルス〉" //PRODUCT
		],
	[
		"ST07-003", //ID
		"img/card/ST07-003.png", //SRC
		"ピィリス", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"1", //COST
		"C", //RARE
		"1500", //POWER
		"1", //HIT
		"エフェクト / ホムンクルス", //BELONG
		"アタッカー", //KEYWORD
		"", //JP_TRIGGER
		"【アタッカー】このターンが終わるまで「【エグジット】このターンの間、《ホムンクルス》を持つ自分のユニットが攻撃した回数分、自分のデッキの上からカードを公開し、その中の1枚を選んで手札に加える。残りはトラッシュする」を得る。", //JP_TEXT
		"", //TW_TRIGGER
		"【攻擊者】 直到此回合結束為止，獲得——<br>・【離場】 從自己的牌堆頂部公開若干張牌，公開張數等同於本回合中我方《人造人》單位已攻擊的次數總和。從中選擇 1 張卡片加入手牌，其餘卡片棄置。", //TW_TEXT
		"エピックセブン NivelArenaスターターデッキST07〈ホムンクルス〉" //PRODUCT
		],
	[
		"ST07-004", //ID
		"img/card/ST07-004.png", //SRC
		"セクレット", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"2", //COST
		"C", //RARE
		"2500", //POWER
		"1", //HIT
		"エフェクト / ホムンクルス", //BELONG
		"アタッカー", //KEYWORD
		"", //JP_TRIGGER
		"【アタッカー】このターンが終わるまで「【エグジット】このターンの間、《ホムンクルス》を持つ自分のユニットが攻撃した回数以下のコストを持つ相手のユニットをフィールドから1枚選んでトラッシュする」を得る。", //JP_TEXT
		"", //TW_TRIGGER
		"【攻擊者】 直到此回合結束為止，獲得——<br>・【離場】 選擇場上 1 個敵方單位棄置。該單位的費用必須為本回合中我方《人造人》單位已攻擊的次數總和或以下。", //TW_TEXT
		"エピックセブン NivelArenaスターターデッキST07〈ホムンクルス〉" //PRODUCT
		],
	[
		"ST07-005", //ID
		"img/card/ST07-005.png", //SRC
		"最強モデル ルルカ", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"2", //COST
		"R", //RARE
		"2500", //POWER
		"1", //HIT
		"エフェクト / ランウェイファイター", //BELONG
		"エグジット", //KEYWORD
		"", //JP_TRIGGER
		"【エグジット】1枚ドローする。", //JP_TEXT
		"", //TW_TRIGGER
		"【離場】 抽 1 張牌。", //TW_TEXT
		"エピックセブン NivelArenaスターターデッキST07〈ホムンクルス〉" //PRODUCT
		],
	[
		"ST07-006", //ID
		"img/card/ST07-006.png", //SRC
		"フェネ", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"2", //COST
		"SR", //RARE
		"2000", //POWER
		"1", //HIT
		"エフェクト / ホムンクルス", //BELONG
		"アタッカー", //KEYWORD
		"【トリガー】／このカードをトラッシュする。自分のトラッシュゾーンから《ホムンクルス》を持つユニットカードを1枚選んで手札に加える。", //JP_TRIGGER
		"【アタッカー】このターンが終わるまで「【エグジット】このターンの間、《ホムンクルス》を持つ自分のユニットが攻撃した回数分、自分のデッキの上からカードをトラッシュする。この効果でトラッシュされた《ホムンクルス》を持つカード1枚につき、相手に1ダメージを与える」を得る。", //JP_TEXT
		"【Trigger】／將此卡棄置。從自己的棄置區中選擇 1 張屬於《人造人》的單位卡，加入自己的手牌。", //TW_TRIGGER
		"【攻擊者】 直到此回合結束為止，獲得——<br>・【離場】 將我方牌堆頂部的若干張牌棄置，棄置張數等同於本回合中我方《人造人》單位已攻擊的次數總和。每因此效果棄置 1 張屬於《人造人》的卡片，對對手造成 1 點傷害。", //TW_TEXT
		"エピックセブン NivelArenaスターターデッキST07〈ホムンクルス〉" //PRODUCT
		],
	[
		"ST07-007", //ID
		"img/card/ST07-007.png", //SRC
		"ラヴィ", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"3", //COST
		"C", //RARE
		"2500", //POWER
		"1", //HIT
		"エフェクト / ホムンクルス", //BELONG
		"アタッカー", //KEYWORD
		"", //JP_TRIGGER
		"【アタッカー】このターンが終わるまで「【エグジット】フィールドにある相手のユニットを1枚選び、自分のターンが終わるまでパワー-3000。この効果はこのターンの間、《ホムンクルス》を持つ自分のユニットが攻撃した回数分、発動できる」を得る。", //JP_TEXT
		"", //TW_TRIGGER
		"【攻擊者】 直到此回合結束為止，獲得——<br>・【離場】 選擇場上 1 個敵方單位，直到我方回合結束為止，戰力 -3000。此效果的發動次數等同於本回合中我方《人造人》單位已攻擊的次數總和。", //TW_TEXT
		"エピックセブン NivelArenaスターターデッキST07〈ホムンクルス〉" //PRODUCT
		],
	[
		"ST07-008", //ID
		"img/card/ST07-008.png", //SRC
		"リリベット", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"3", //COST
		"C", //RARE
		"4000", //POWER
		"1", //HIT
		"エフェクト / 他の宇宙からの訪問者", //BELONG
		"アクティブ", //KEYWORD
		"", //JP_TRIGGER
		"【アクティブ：アタック】フィールドにある自分のユニットを1枚選んでトラッシュする。", //JP_TEXT
		"", //TW_TRIGGER
		"【主動：攻擊階段】 選擇場上 1 個我方單位棄置。", //TW_TEXT
		"エピックセブン NivelArenaスターターデッキST07〈ホムンクルス〉" //PRODUCT
		],
	[
		"ST07-009", //ID
		"img/card/ST07-009.png", //SRC
		"フミル", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"3", //COST
		"C", //RARE
		"3000", //POWER
		"1", //HIT
		"エフェクト / スクッギヘイム", //BELONG
		"アクティブ", //KEYWORD
		"", //JP_TRIGGER
		"【アクティブ：アタック】フィールドにある《ホムンクルス》と【エグジット】を持つ自分のユニットを1枚選んでトラッシュする。その後、このターンが終わるまでヒット+1。", //JP_TEXT
		"", //TW_TRIGGER
		"【主動：攻擊階段】 選擇場上 1 個具有 【離場】 、屬於《人造人》的我方單位棄置。接著，直到此回合結束為止，命中 +1 。", //TW_TEXT
		"エピックセブン NivelArenaスターターデッキST07〈ホムンクルス〉" //PRODUCT
		],
	[
		"ST07-010", //ID
		"img/card/ST07-010.png", //SRC
		"ヴェリアン", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"3", //COST
		"R", //RARE
		"2500", //POWER
		"1", //HIT
		"エフェクト / あらゆる者の敵", //BELONG
		"アクティブ", //KEYWORD
		"【トリガー】／このカードを自分の手札に加える。", //JP_TRIGGER
		"【アクティブ：メイン】このターンの間、フィールドから戦闘/効果でトラッシュされた自分のユニットが1枚以上の場合、自分の手札を1枚選んでトラッシュできる。その後、自分のトラッシュゾーンから【エグジット】を持つコスト3以下のユニットカードを1枚選んで空いている自分のユニットゾーンにサイズを無視して配置する。", //JP_TEXT
		"【Trigger】／將此卡加入自己的手牌。", //TW_TRIGGER
		"【主動：主階段】 若本回合中有 1 個或以上的我方單位在場上因戰鬥或效果遭到棄置，可以選擇自己的 1 張手牌棄置。若這麼做，從自己的棄置區選擇 1 張具有 【離場】 且費用不高於 3 的單位卡，將該卡部署至我方空置的單位區。", //TW_TEXT
		"エピックセブン NivelArenaスターターデッキST07〈ホムンクルス〉" //PRODUCT
		],
	[
		"ST07-011", //ID
		"img/card/ST07-011.png", //SRC
		"ハルセティ", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"5", //COST
		"SR", //RARE
		"5500", //POWER
		"2", //HIT
		"エフェクト / あらゆる者の敵", //BELONG
		"エントリー", //KEYWORD
		"【トリガー】／このカードをトラッシュする。自分のトラッシュゾーンから《ホムンクルス》を持つユニットカードを1枚選んで手札に加える。", //JP_TRIGGER
		"【エントリー】自分のトラッシュゾーンから《ホムンクルス》を持ち、【トリガー】を持たないカードを対向ユニットのコスト分選んで好きな順番でデッキの下に置くことができる。その後、対向ユニットをトラッシュする。", //JP_TEXT
		"【Trigger】／將此卡棄置。從自己的棄置區中選擇 1 張屬於《人造人》的單位卡，加入自己的手牌。", //TW_TRIGGER
		"【入場】 可以從自己的棄置區中選擇張數與遭遇單位的費用相同、不具有【Trigger】且屬於《人造人》的卡片，以任意順序放回牌堆底部。若這麼做，遭遇單位棄置。", //TW_TEXT
		"エピックセブン NivelArenaスターターデッキST07〈ホムンクルス〉" //PRODUCT
		],
	[
		"ST07-012", //ID
		"img/card/ST07-012.png", //SRC
		"ビルギッタ", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"6", //COST
		"C", //RARE
		"6000", //POWER
		"2", //HIT
		"エフェクト / スクッギヘイム", //BELONG
		"パッシブ", //KEYWORD
		"", //JP_TRIGGER
		"【パッシブ】このターンの間、フィールドにてトラッシュされた自分のユニットが1枚以上なら、このターンが終わるまでパワー+3000、ヒット+1。", //JP_TEXT
		"", //TW_TRIGGER
		"【被動】 若此回合期間從場上被棄置的我方單位為 1 個或以上，直到此回合結束為止，戰力 +3000、命中 +1 。", //TW_TEXT
		"エピックセブン NivelArenaスターターデッキST07〈ホムンクルス〉" //PRODUCT
		],
	[
		"ST07-013", //ID
		"img/card/ST07-013.png", //SRC
		"輝ける強き意志", //NAME
		"スキル", //TYPE
		"嵐", //ELEMENT
		"1", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"ランウェイファイター", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"自分のデッキの上からカードを4枚トラッシュする。自分のトラッシュゾーンからカードを1枚選んでダメージゾーンに置く。自分のダメージゾーンにあるカードが7枚以上の場合、1枚ドローできる。", //JP_TEXT
		"", //TW_TRIGGER
		"將自己牌堆頂部的 4 張卡棄置。從自己的棄置區中選擇 1 張卡放置到傷害區。若自己的傷害區中有 7 張或以上的卡片，可以抽 1 張牌。", //TW_TEXT
		"エピックセブン NivelArenaスターターデッキST07〈ホムンクルス〉" //PRODUCT
		],
	[
		"ST07-014", //ID
		"img/card/ST07-014.png", //SRC
		"妄想の果てのランウェイ", //NAME
		"スキル", //TYPE
		"嵐", //ELEMENT
		"2", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"【トリガー】／このカードをトラッシュする。自分のデッキの上からカードを4枚トラッシュする。", //JP_TRIGGER
		"自分のデッキの上からカードを4枚トラッシュする。自分のトラッシュゾーンから《ランウェイファイター》を持つユニットカードを1枚選んで手札に加えることができる。", //JP_TEXT
		"【Trigger】／將此卡棄置。將自己牌堆頂部的 4 張卡棄置。", //TW_TRIGGER
		"將自己牌堆頂部的 4 張卡棄置。可以從自己的棄置區中選擇 1 張屬於《走秀格鬥家》的單位卡加入手牌。", //TW_TEXT
		"エピックセブン NivelArenaスターターデッキST07〈ホムンクルス〉" //PRODUCT
		],
	[
		"ST07-015", //ID
		"img/card/ST07-015.png", //SRC
		"創造のフォー・破壊のション", //NAME
		"スキル", //TYPE
		"嵐", //ELEMENT
		"2", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"フィールドにある自分のユニットを1枚選んでトラッシュする。その後、1枚ドローする。", //JP_TEXT
		"", //TW_TRIGGER
		"選擇場上 1 個我方單位棄置。接著，抽 1 張牌。", //TW_TEXT
		"エピックセブン NivelArenaスターターデッキST07〈ホムンクルス〉" //PRODUCT
		],
	[
		"ST07-016", //ID
		"img/card/ST07-016.png", //SRC
		"愛の証", //NAME
		"スキル", //TYPE
		"嵐", //ELEMENT
		"3", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"ホムンクルス", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"フィールドにある《ホムンクルス》を持つ自分のユニットを1枚選ぶ。そのユニットが対向ユニットを持つ場合、そのユニットで攻撃する。", //JP_TEXT
		"", //TW_TRIGGER
		"選擇場上 1 個屬於《人造人》的我方單位。若存在遭遇單位，則所選單位進行攻擊宣告。", //TW_TEXT
		"エピックセブン NivelArenaスターターデッキST07〈ホムンクルス〉" //PRODUCT
		],
	[
		"ST07-017", //ID
		"img/card/ST07-017.png", //SRC
		"深淵龍の鎧", //NAME
		"アイテム", //TYPE
		"嵐", //ELEMENT
		"1", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"パッシブ", //KEYWORD
		"", //JP_TRIGGER
		"【装備条件：なし】<br><br>パワー+2000。<br>【パッシブ】自分のターンの終了時、このユニットをトラッシュする。その後、1枚ドローする。", //JP_TEXT
		"", //TW_TRIGGER
		"【裝備條件：無】<br><br>戰力 +2000<br><br>【被動】 我方回合結束時，將此單位棄置，抽 1 張牌 。", //TW_TEXT
		"エピックセブン NivelArenaスターターデッキST07〈ホムンクルス〉" //PRODUCT
		],
	[
		"ST08-001", //ID
		"img/card/ST08-001.png", //SRC
		"1st Anniversary スア", //NAME
		"リーダー", //TYPE
		"大地", //ELEMENT
		"", //COST
		"L", //RARE
		"", //POWER
		"", //HIT
		"Anniversary", //BELONG
		"アクティブ", //KEYWORD
		"", //JP_TRIGGER
		"－ 基本面<br><br>【誓約】自分は大地のカードをデッキに入れ、大地以外のカードは全て同じ属性でなければならない。<br>【覚醒】自分のリーダーレベルが7以上の場合、このカードを裏返す。自分のフィールドに大地以外のカードがあるなら相手は1枚ドローできる。<br><br>－ 覚醒面<br><br>【アクティブ：メイン】自分の手札を1枚選んでトラッシュする。その後、自分のデッキの上からカードを1枚公開し、その中のユニットカードを1枚選んで空いている自分のユニットゾーンにサイズを無視して配置できる。残りはトラッシュする。", //JP_TEXT
		"", //TW_TRIGGER
		"－ 基本面<br><br>【誓約】 自己的牌組中必須放入🟩屬性的卡片，除🟩以外的所有卡片必須具有相同屬性。【覺醒】 當自己的領袖等級達 7 以上時，翻轉此卡。若自己的場上有🟩以外的卡片，則對手可以抽 1 張牌。<br><br>－ 覺醒面<br><br>【主動：主階段】 選擇自己的 1 張手牌棄置。接著公開自己牌堆頂部的 1 張卡，可以從中選擇 1 張單位卡，無視容量限制部署至我方空置的單位區。將剩餘的卡棄置。", //TW_TEXT
		"エターナルリターン NivelArenaスターターデッキST08〈Anniversary〉" //PRODUCT
		],
	[
		"ST08-002", //ID
		"img/card/ST08-002.png", //SRC
		"不良生徒ニッキー", //NAME
		"ユニット", //TYPE
		"大地", //ELEMENT
		"1", //COST
		"C", //RARE
		"3000", //POWER
		"1", //HIT
		"エフェクト / 学校", //BELONG
		"クレジット", //KEYWORD
		"", //JP_TRIGGER
		"【クレジット1】このユニットが配置された場合、1枚ドローする。このユニットがトラッシュされた場合、自分の手札を1枚選んでトラッシュする。", //JP_TEXT
		"", //TW_TRIGGER
		"【借貸：1 】 此單位若被部署，抽 1 張牌。此單位若被棄置，選擇 1 張自己手牌棄置。", //TW_TEXT
		"エターナルリターン NivelArenaスターターデッキST08〈Anniversary〉" //PRODUCT
		],
	[
		"ST08-003", //ID
		"img/card/ST08-003.png", //SRC
		"レニ", //NAME
		"ユニット", //TYPE
		"大地", //ELEMENT
		"2", //COST
		"C", //RARE
		"1500", //POWER
		"1", //HIT
		"エフェクト / 実験体", //BELONG
		"エスケープ", //KEYWORD
		"", //JP_TRIGGER
		"【エスケープ】自分のメインフェイズ開始時、このユニットを持ち主のデッキの下に置く。自分のリーダーレベル+1。", //JP_TEXT
		"", //TW_TRIGGER
		"【逃脫】 我方的主階段開始時，將此單位放入其擁有者的牌堆底部。自己的領袖等級 +1 。", //TW_TEXT
		"エターナルリターン NivelArenaスターターデッキST08〈Anniversary〉" //PRODUCT
		],
	[
		"ST08-004", //ID
		"img/card/ST08-004.png", //SRC
		"お祭りアヤ", //NAME
		"ユニット", //TYPE
		"大地", //ELEMENT
		"3", //COST
		"R", //RARE
		"3500", //POWER
		"1", //HIT
		"エフェクト / 祭り", //BELONG
		"アクティブ", //KEYWORD
		"【トリガー】／このカードを自分の手札に加える。", //JP_TRIGGER
		"【アクティブ：メイン】自分の手札から自分のリーダーレベル以下のコストを持つユニットカードを1枚選んで空いている自分のユニットゾーンにサイズを無視して配置できる。そのユニットはこのターンが終わるまで攻撃できない。", //JP_TEXT
		"【Trigger】／將此卡加入自己的手牌。", //TW_TRIGGER
		"【主動：主階段】 可以從自己的手牌中選擇 1 張費用不高於自己領袖等級的單位卡，無視容量限制部署至我方空置的單位區，該單位直到此回合結束為止，不能進行攻擊。", //TW_TEXT
		"エターナルリターン NivelArenaスターターデッキST08〈Anniversary〉" //PRODUCT
		],
	[
		"ST08-005", //ID
		"img/card/ST08-005.png", //SRC
		"生徒会長エレナ", //NAME
		"ユニット", //TYPE
		"大地", //ELEMENT
		"4", //COST
		"C", //RARE
		"6000", //POWER
		"2", //HIT
		"エフェクト / 学校", //BELONG
		"クレジット", //KEYWORD
		"", //JP_TRIGGER
		"【クレジット1】このユニットが配置された場合、1枚ドローする。このユニットがトラッシュされた場合、自分の手札を1枚選んでトラッシュする。", //JP_TEXT
		"", //TW_TRIGGER
		"【借貸：1 】 此單位若被部署，抽 1 張牌。此單位若被棄置，選擇 1 張自己手牌棄置。", //TW_TEXT
		"エターナルリターン NivelArenaスターターデッキST08〈Anniversary〉" //PRODUCT
		],
	[
		"ST08-006", //ID
		"img/card/ST08-006.png", //SRC
		"1st Anniversary スア", //NAME
		"ユニット", //TYPE
		"大地", //ELEMENT
		"4", //COST
		"SR", //RARE
		"5000", //POWER
		"2", //HIT
		"エフェクト / Anniversary", //BELONG
		"レベルリンク, エスケープ", //KEYWORD
		"【トリガー】／このカードをトラッシュできる。トラッシュしなかったら、自分のリーダーレベル+1。", //JP_TRIGGER
		"【レベルリンク：6】自分のリーダーレベルが6以上の場合、フィールドにある他の自分のユニット全てのパワー+2000。<br>【レベルリンク：8】【エスケープ】自分のリーダーレベルが8以上の場合、自分のメインフェイズ開始時、このユニットを持ち主のデッキの下に置く。その後、自分のデッキの上からカードを3枚公開し、その中のユニットカードを1枚選んで空いている自分のユニットゾーンにサイズを無視して配置する。そのユニットはこのターンが終わるまでコスト0になり、パワー+5000、ヒット+1。残りはトラッシュする。", //JP_TEXT
		"【Trigger】／可以將此卡棄置。若不這麼做，自己的領袖等級 +1。", //TW_TRIGGER
		"【等級連結：6】 若自己的領袖等級為 6 或以上，場上的所有其他我方單位戰力＋2000。<br><br>【等級連結：8】 【逃脫】 若自己的領袖等級為 8 或以上，則我方的主階段開始時，將此單位放入所有者牌堆底部。<br><br>接著，公開自己牌堆頂部的 3 張卡，可以從中選擇 1 張單位卡無視容量限制部署至我方空置的單位區。<br><br>該單位直到下個自己的回合結束為止，費用變為 0、戰力＋5000 且命中＋1。<br><br>將所有剩餘的卡棄置。", //TW_TEXT
		"エターナルリターン NivelArenaスターターデッキST08〈Anniversary〉" //PRODUCT
		],
	[
		"ST08-007", //ID
		"img/card/ST08-007.png", //SRC
		"ヨミロ", //NAME
		"ユニット", //TYPE
		"大地", //ELEMENT
		"7", //COST
		"C", //RARE
		"8500", //POWER
		"3", //HIT
		"エフェクト / チェンジ", //BELONG
		"エスケープ", //KEYWORD
		"", //JP_TRIGGER
		"【エスケープ】自分のメインフェイズ開始時、このユニットを持ち主のデッキの下に置く。相手のターンが終わるまで相手が手札からパワー4000以下のユニットを配置するたびに、自分は1枚ドローし、相手に1ダメージを与える。", //JP_TEXT
		"", //TW_TRIGGER
		"【逃脫】 我方的主階段開始時，將此單位放入其擁有者的牌堆底部。直到對手的回合結束為止，每當對手從手牌中部署戰力為 4000 或以下的單位時，我方抽 1 張牌，並對對手造成 1 點傷害。", //TW_TEXT
		"エターナルリターン NivelArenaスターターデッキST08〈Anniversary〉" //PRODUCT
		],
	[
		"ST08-008", //ID
		"img/card/ST08-008.png", //SRC
		"教えてあげましょう。", //NAME
		"スキル", //TYPE
		"大地", //ELEMENT
		"2", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"自分のリーダーレベル+1。", //JP_TEXT
		"", //TW_TRIGGER
		"自己的領袖等級 +1。", //TW_TEXT
		"エターナルリターン NivelArenaスターターデッキST08〈Anniversary〉" //PRODUCT
		],
	[
		"ST08-009", //ID
		"img/card/ST08-009.png", //SRC
		"一緒に乾杯でもするか？", //NAME
		"スキル", //TYPE
		"大地", //ELEMENT
		"2", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"自分のデッキの上からカードを1枚公開し、その中のユニットカードを1枚選んで空いている自分のユニットゾーンにサイズを無視して配置する。残りはトラッシュする。", //JP_TEXT
		"", //TW_TRIGGER
		"公開自己牌堆頂部的 1 張卡，從中選擇 1 張單位卡，無視容量限制部署至我方空置的單位區。將剩餘的卡棄置。", //TW_TEXT
		"エターナルリターン NivelArenaスターターデッキST08〈Anniversary〉" //PRODUCT
		],
	[
		"ST08-010", //ID
		"img/card/ST08-010.png", //SRC
		"ピコピコハンマー", //NAME
		"アイテム", //TYPE
		"大地", //ELEMENT
		"0", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"【装備条件：なし】<br><br>パワー+1000。", //JP_TEXT
		"", //TW_TRIGGER
		"【裝備條件：無】<br><br>戰力 +1000。", //TW_TEXT
		"エターナルリターン NivelArenaスターターデッキST08〈Anniversary〉" //PRODUCT
		],
	[
		"ST08-011", //ID
		"img/card/ST08-011.png", //SRC
		"ユスティナ", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"1", //COST
		"C", //RARE
		"1500", //POWER
		"1", //HIT
		"エフェクト / 実験体", //BELONG
		"アタッカー, クレジット", //KEYWORD
		"", //JP_TRIGGER
		"【クレジット1】このユニットが配置された場合、1枚ドローする。このユニットがトラッシュされた場合、自分の手札を1枚選んでトラッシュする。<br>【アタッカー】この攻撃が終わるまでパワー+2000。", //JP_TEXT
		"", //TW_TRIGGER
		"【借貸：1 】 此單位若被部署，抽 1 張牌。此單位若被棄置，選擇 1 張自己手牌棄置。<br><br>【攻擊者】 直到本次攻擊結束為止，戰力 +2000。", //TW_TEXT
		"エターナルリターン NivelArenaスターターデッキST08〈Anniversary〉" //PRODUCT
		],
	[
		"ST08-012", //ID
		"img/card/ST08-012.png", //SRC
		"バレンタインエヴァ", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"2", //COST
		"C", //RARE
		"2000", //POWER
		"1", //HIT
		"エフェクト / バレンタイン", //BELONG
		"アタッカー, クレジット", //KEYWORD
		"", //JP_TRIGGER
		"【クレジット1】このユニットが配置された場合、1枚ドローする。このユニットがトラッシュされた場合、自分の手札を1枚選んでトラッシュする。<br>【アタッカー】この攻撃が終わるまでパワー+3000。", //JP_TEXT
		"", //TW_TRIGGER
		"【借貸：1 】 此單位若被部署，抽 1 張牌。此單位若被棄置，選擇 1 張自己手牌棄置。<br><br>【攻擊者】 直到本次攻擊結束為止，戰力 +3000。", //TW_TEXT
		"エターナルリターン NivelArenaスターターデッキST08〈Anniversary〉" //PRODUCT
		],
	[
		"ST08-013", //ID
		"img/card/ST08-013.png", //SRC
		"戦術教官ラウラ", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"5", //COST
		"C", //RARE
		"4000", //POWER
		"2", //HIT
		"エフェクト / アカデミー", //BELONG
		"アタッカー, クレジット", //KEYWORD
		"", //JP_TRIGGER
		"【クレジット2】このユニットが配置された場合、2枚ドローする。このユニットがトラッシュされた場合、自分の手札を2枚選んでトラッシュする。<br>【アタッカー】この攻撃が終わるまでパワー+4000。", //JP_TEXT
		"", //TW_TRIGGER
		"【借貸：2 】 此單位若被部署，抽 2 張牌。此單位若被棄置，選擇 2 張自己手牌棄置。<br><br>【攻擊者】 直到本次攻擊結束為止，戰力 +4000。", //TW_TEXT
		"エターナルリターン NivelArenaスターターデッキST08〈Anniversary〉" //PRODUCT
		],
	[
		"ST08-014", //ID
		"img/card/ST08-014.png", //SRC
		"堕天使シャーロット", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"6", //COST
		"SR", //RARE
		"11000", //POWER
		"2", //HIT
		"エフェクト / レギオン", //BELONG
		"パッシブ, アクティブ", //KEYWORD
		"【トリガー】／このカードを自分の手札に加える。", //JP_TRIGGER
		"【パッシブ】自分の手札1枚につき、パワー-1000。<br>【アクティブ：アタック】このユニットのパワーが11000以上の場合、このターンのアタックフェイズ中に更に1度攻撃できる。", //JP_TEXT
		"【Trigger】／將此卡加入自己的手牌。", //TW_TRIGGER
		"【被動】 自己每擁有 1 張手牌，戰力－1000。<br><br>【主動：攻擊階段】 若此單位的戰力為 11000 或以上，則可以在本回合的攻擊階段額外攻擊 1 次。", //TW_TEXT
		"エターナルリターン NivelArenaスターターデッキST08〈Anniversary〉" //PRODUCT
		],
	[
		"ST08-015", //ID
		"img/card/ST08-015.png", //SRC
		"はい、注目！", //NAME
		"スキル", //TYPE
		"炎", //ELEMENT
		"1", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"フィールドにある自分のユニットを1枚選び、自分のターンが終わるまでパワー+2000。そのユニットが【アタッカー】を持つ場合、自分のトラッシュゾーンから【トリガー】を持たないコスト2のスキルカードを1枚選んで手札に加える。", //JP_TEXT
		"", //TW_TRIGGER
		"選擇場上 1 個我方單位，直到此回合結束為止，戰力 +2000。<br><br>若該單位具有 【攻擊者】 ，則從棄置區中選擇 1 張不具 【Trigger】 且費用為 2 的技能卡加入手牌。", //TW_TEXT
		"エターナルリターン NivelArenaスターターデッキST08〈Anniversary〉" //PRODUCT
		],
	[
		"ST08-016", //ID
		"img/card/ST08-016.png", //SRC
		"深い闇の中へ", //NAME
		"スキル", //TYPE
		"炎", //ELEMENT
		"4", //COST
		"R", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"【トリガー】／このカードを自分の手札に加える。", //JP_TRIGGER
		"自分のスキルゾーンにあるスキル全てをトラッシュする。この効果でスキルを3枚以上トラッシュした場合、相手に1ダメージを与える。自分はこのターンが終わるまで〈深い闇の中へ〉を発動できない。", //JP_TEXT
		"【Trigger】／將此卡加入自己的手牌。", //TW_TRIGGER
		"將我方技能區中的所有技能卡棄置，若以此效果棄置了 3 張或以上的技能卡，對對手造成 1 點傷害。<br><br>自己直到此回合結束為止，不能發動《踏入無盡的黑暗》。", //TW_TEXT
		"エターナルリターン NivelArenaスターターデッキST08〈Anniversary〉" //PRODUCT
		],
	[
		"ST08-017", //ID
		"img/card/ST08-017.png", //SRC
		"ザ・サン", //NAME
		"アイテム", //TYPE
		"炎", //ELEMENT
		"2", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"アタッカー", //KEYWORD
		"", //JP_TRIGGER
		"【装備条件：なし】<br><br>【アタッカー】自分と相手の手札の枚数が違う場合、この攻撃が終わるまでその差1枚につき、対向ユニットのパワー-1000。", //JP_TEXT
		"", //TW_TRIGGER
		"【裝備條件：無】<br><br>【攻擊者】 若我方的手牌數量與對手不同，則直到本次攻擊結束為止，每相差 1 張手牌，遭遇單位戰力－1000。", //TW_TEXT
		"エターナルリターン NivelArenaスターターデッキST08〈Anniversary〉" //PRODUCT
		],
	[
		"ST09-001", //ID
		"img/card/ST09-001.png", //SRC
		"トロピカル・ディメンションアビゲイル", //NAME
		"リーダー", //TYPE
		"波濤", //ELEMENT
		"", //COST
		"L", //RARE
		"", //POWER
		"", //HIT
		"スプラッシュ", //BELONG
		"アクティブ", //KEYWORD
		"", //JP_TRIGGER
		"－ 基本面<br><br>【誓約】自分は波濤のカードをデッキに入れ、波濤以外のカードは全て同じ属性でなければならない。<br>【覚醒】自分のリーダーレベルが5以上の場合、このカードを裏返す。自分のフィールドに波濤以外のカードがあるなら相手は1枚ドローできる。<br><br>－ 覚醒面<br><br>【アクティブ：メイン】フィールドにある自分のユニットを1枚選ぶ。そのユニットは次の自分のターンが終わるまで「【エスケープ】自分のメインフェイズ開始時、このユニットを持ち主のデッキの下に置く。相手に1ダメージを与える」を得る。", //JP_TEXT
		"", //TW_TRIGGER
		"－ 基本面<br><br>【誓約】 自己的牌組中必須放入🟦屬性的卡片，除🟦以外的所有卡片必須具有相同屬性。<br>【覺醒】 當自己的領袖等級達 5 以上時，翻轉此卡。若我方戰場上有🟦以外的卡片，則對手可以抽 1 張牌。<br><br>－ 覺醒面<br><br>【主動：主階段】 選擇場上 1 個我方單位，直到下個回合結束為止，獲得「【逃脫】 我方的主階段開始時，將此單位放入其擁有者的牌堆底部。對對手造成 1 點傷害 」。", //TW_TEXT
		"エターナルリターン NivelArenaスターターデッキST09〈トロピカル〉" //PRODUCT
		],
	[
		"ST09-002", //ID
		"img/card/ST09-002.png", //SRC
		"サンシャイン船員Eleven", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"2", //COST
		"C", //RARE
		"1000", //POWER
		"1", //HIT
		"エフェクト / 実験体", //BELONG
		"クレジット, エスケープ", //KEYWORD
		"", //JP_TRIGGER
		"【クレジット1】このユニットが配置された場合、1枚ドローする。このユニットがトラッシュされた場合、自分の手札を1枚選んでトラッシュする。<br>【エスケープ】自分のメインフェイズ開始時、このユニットを持ち主のデッキの下に置く。1枚ドローする。", //JP_TEXT
		"", //TW_TRIGGER
		"【借貸：1 】 此單位部署時，抽 1 張牌。此單位棄置時，選擇自己的 1 張手牌棄置。<br><br>【逃脫】 我方的主階段開始時，將此單位放入其擁有者的牌堆底部。抽 1 張牌。", //TW_TEXT
		"エターナルリターン NivelArenaスターターデッキST09〈トロピカル〉" //PRODUCT
		],
	[
		"ST09-003", //ID
		"img/card/ST09-003.png", //SRC
		"夏のお祭りフェリックス", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"3", //COST
		"C", //RARE
		"1000", //POWER
		"1", //HIT
		"エフェクト / 夕焼け", //BELONG
		"ディフェンダー, ミックス", //KEYWORD
		"", //JP_TRIGGER
		"【ミックス】自分のフィールドに波濤以外のカードがある場合、フィールドにある自分のユニット全ては【アタッカー】**潜入[1]**(このユニットの攻撃を相手のユニットに防御されなかった場合、1枚ドローする)を得る。<br>【ディフェンダー】この防御が終わるまでパワー+3000。", //JP_TEXT
		"", //TW_TRIGGER
		"【混合】 若我方戰場上有🟦屬性以外的卡片，則場上所有我方單位獲得「 【攻擊者】 潛入〔1〕（若沒有敵方單位防禦此單位的攻擊，抽 1 張牌） 」。<br><br>【防禦者】 直到本次防禦結束為止，戰力 +3000。", //TW_TEXT
		"エターナルリターン NivelArenaスターターデッキST09〈トロピカル〉" //PRODUCT
		],
	[
		"ST09-004", //ID
		"img/card/ST09-004.png", //SRC
		"夏の幻ヴァーニャ", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"4", //COST
		"C", //RARE
		"4000", //POWER
		"2", //HIT
		"エフェクト / 夕焼け", //BELONG
		"アタッカー, ミックス", //KEYWORD
		"", //JP_TRIGGER
		"【ミックス】【アタッカー】自分のフィールドに波濤以外のカードがある場合、**潜入[2]**(このユニットの攻撃を相手のユニットに防御されなかった場合、2枚ドローする)を得る。", //JP_TEXT
		"", //TW_TRIGGER
		"【混合】 【攻擊者】 若我方戰場上有🟦屬性以外的卡片， 獲得「 潛入〔2〕（若沒有敵方單位防禦此單位的攻擊，抽 2 張牌） 」。", //TW_TEXT
		"エターナルリターン NivelArenaスターターデッキST09〈トロピカル〉" //PRODUCT
		],
	[
		"ST09-005", //ID
		"img/card/ST09-005.png", //SRC
		"シーサイドキアラ", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"5", //COST
		"R", //RARE
		"5000", //POWER
		"2", //HIT
		"エフェクト / 実験体", //BELONG
		"パッシブ, エスケープ", //KEYWORD
		"", //JP_TRIGGER
		"【パッシブ】自分のターンの終了時、自分の手札が8枚以上なら7枚になるように手札を選んでトラッシュする。その後、トラッシュしたカードの枚数分相手にダメージを与える。<br>【エスケープ】自分のメインフェイズ開始時、このユニットを持ち主のデッキの下に置く。1枚ドローする。", //JP_TEXT
		"", //TW_TRIGGER
		"【被動】 我方回合結束時，若自己的手牌數為 8 張或以上，選擇並棄置手牌直到變為 7 張。接著，對對手造成等同於棄置數量的傷害。<br><br>【逃脫】 我方的主階段開始時，將此單位放入其擁有者的牌堆底部。抽 1 張牌。", //TW_TEXT
		"エターナルリターン NivelArenaスターターデッキST09〈トロピカル〉" //PRODUCT
		],
	[
		"ST09-006", //ID
		"img/card/ST09-006.png", //SRC
		"トロピカル・ディメンションアビゲイル", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"7", //COST
		"SR", //RARE
		"8000", //POWER
		"3", //HIT
		"エフェクト / スプラッシュ", //BELONG
		"パッシブ", //KEYWORD
		"【トリガー】／このカードを自分の手札に加える。", //JP_TRIGGER
		"【パッシブ】自分と相手のターンに1回ずつ、フィールドにある他の自分のユニットが自分のデッキの下に置かれた場合、相手にそのユニットのヒット分のダメージを与えることができる。", //JP_TEXT
		"【Trigger】／將此卡加入自己的手牌。", //TW_TRIGGER
		"【被動】 雙方的回合各 1 次，當其他的我方單位從場上移動至牌堆底部時，可以對對手造成等同於該單位命中值的傷害。", //TW_TEXT
		"エターナルリターン NivelArenaスターターデッキST09〈トロピカル〉" //PRODUCT
		],
	[
		"ST09-007", //ID
		"img/card/ST09-007.png", //SRC
		"夢幻の蝶", //NAME
		"スキル", //TYPE
		"波濤", //ELEMENT
		"1", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"このターンが終わるまで自分の効果で相手にダメージを与えるたびに、1枚ドローする。自分はこのターンが終わるまで〈夢幻の蝶〉を発動できない。", //JP_TEXT
		"", //TW_TRIGGER
		"直到此回合結束為止，每當我方的效果對對手造成傷害時，抽 1 張牌。<br><br>我方直到此回合結束為止，不能發動《幻蝶如夢》。", //TW_TEXT
		"エターナルリターン NivelArenaスターターデッキST09〈トロピカル〉" //PRODUCT
		],
	[
		"ST09-008", //ID
		"img/card/ST09-008.png", //SRC
		"ちゃんと画えてみようか？", //NAME
		"スキル", //TYPE
		"波濤", //ELEMENT
		"2", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"【トリガー】／このカードをトラッシュする。自分のデッキの上からカードを1枚公開し、その中のスキルカードを1枚選んでトラッシュできる。その後、そのカードの効果を発動する。残りは手札に加える。", //JP_TRIGGER
		"自分のデッキの上からカードを5枚トラッシュする。この効果でトラッシュしたカードの中のスキルカードを1枚選んで効果を発動できる。", //JP_TEXT
		"【Trigger】／將此卡棄置。公開自己牌堆頂部的 1 張卡，可以從中選擇 1 張技能卡棄置，若這麼做，發動該卡效果。將剩餘的卡加入手牌。", //TW_TRIGGER
		"從自己的牌堆頂部棄置 5 張牌，可以從中選擇 1 張技能卡發動該效果。", //TW_TEXT
		"エターナルリターン NivelArenaスターターデッキST09〈トロピカル〉" //PRODUCT
		],
	[
		"ST09-009", //ID
		"img/card/ST09-009.png", //SRC
		"万年寒波", //NAME
		"アイテム", //TYPE
		"波濤", //ELEMENT
		"0", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"アタッカー", //KEYWORD
		"", //JP_TRIGGER
		"【装備条件：なし】<br><br>【アタッカー】**潜入[1]**(このユニットの攻撃を相手のユニットに防御されなかった場合、1枚ドローする)。", //JP_TEXT
		"", //TW_TRIGGER
		"【裝備條件：無】<br><br>【攻擊者】 潛入〔1〕（若沒有敵方單位防禦此單位的攻擊，抽 1 張牌）", //TW_TEXT
		"エターナルリターン NivelArenaスターターデッキST09〈トロピカル〉" //PRODUCT
		],
	[
		"ST09-010", //ID
		"img/card/ST09-010.png", //SRC
		"救われないイアン", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"1", //COST
		"C", //RARE
		"1000", //POWER
		"1", //HIT
		"エフェクト / チェンジ", //BELONG
		"エグジット", //KEYWORD
		"", //JP_TRIGGER
		"【エグジット】フィールドにある自分のユニットを1枚選び、このターンが終わるまでヒット+1。", //JP_TEXT
		"", //TW_TRIGGER
		"【離場】 選擇場上 1 個我方單位，直到此回合結束為止，命中 +1。", //TW_TEXT
		"エターナルリターン NivelArenaスターターデッキST09〈トロピカル〉" //PRODUCT
		],
	[
		"ST09-011", //ID
		"img/card/ST09-011.png", //SRC
		"ゴーストハンターヘジン", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"2", //COST
		"C", //RARE
		"2000", //POWER
		"1", //HIT
		"エフェクト / ゴーストハンター", //BELONG
		"エグジット", //KEYWORD
		"", //JP_TRIGGER
		"【エグジット】1枚ドローする。", //JP_TEXT
		"", //TW_TRIGGER
		"【離場】 抽 1 張牌。", //TW_TEXT
		"エターナルリターン NivelArenaスターターデッキST09〈トロピカル〉" //PRODUCT
		],
	[
		"ST09-012", //ID
		"img/card/ST09-012.png", //SRC
		"プリズン・ブレイクキャシー", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"3", //COST
		"R", //RARE
		"3500", //POWER
		"1", //HIT
		"エフェクト / プリズン", //BELONG
		"エントリー, エグジット", //KEYWORD
		"【トリガー】／このカードをトラッシュする。自分のトラッシュゾーンから【エグジット】を持ち、【トリガー】を持たないユニットカードを1枚選び、そのカードが持つ【エグジット】効果を1つ選んで発動できる。その後、そのカードをデッキの下に置く。", //JP_TRIGGER
		"【エントリー】フィールドにある他の自分のユニット1枚とそのユニットのコスト以下の相手のユニットを1枚選ぶことができる。その後、選んだユニットを全てトラッシュする。<br>【エグジット】フィールドにあるコスト2以下のユニットを1枚選んでトラッシュできる。", //JP_TEXT
		"【Trigger】／將此卡棄置。可以從自己的棄置區中選擇 1 張具 【離場】 且沒有 【Trigger】 的單位卡，選擇其中 1 個 【離場】 效果發動。若這麼做，將該卡放置到自己的牌堆底部。", //TW_TRIGGER
		"【入場】 可以選擇場上 1 個其他的我方單位和 1 個費用不高於該單位的敵方單位。若這麼做，將所選單位棄置。<br><br>【離場】 可以選擇場上 1 個費用為 2 或以下的單位棄置。", //TW_TEXT
		"エターナルリターン NivelArenaスターターデッキST09〈トロピカル〉" //PRODUCT
		],
	[
		"ST09-013", //ID
		"img/card/ST09-013.png", //SRC
		"マジカルラビットエマ", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"4", //COST
		"SR", //RARE
		"4500", //POWER
		"2", //HIT
		"エフェクト / 実験体", //BELONG
		"パッシブ", //KEYWORD
		"【トリガー】／このカードを自分の手札に加える。", //JP_TRIGGER
		"【パッシブ】自分と相手のターンに1回ずつ、フィールドにあるユニットが自分の効果でトラッシュされた場合、自分の手札を1枚選んでトラッシュできる。その後、その効果でトラッシュされたユニットの枚数分相手にダメージを与える。", //JP_TEXT
		"【Trigger】／將此卡加入自己的手牌。", //TW_TRIGGER
		"【被動】 雙方的回合各 1 次，當場上的單位因我方效果而棄置時，可以選擇自己的 1 張手牌棄置，若這麼做，對對手造成等同於該效果所棄置單位數量總合的傷害。", //TW_TEXT
		"エターナルリターン NivelArenaスターターデッキST09〈トロピカル〉" //PRODUCT
		],
	[
		"ST09-014", //ID
		"img/card/ST09-014.png", //SRC
		"ゴーストハンター雪", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"6", //COST
		"C", //RARE
		"2000", //POWER
		"2", //HIT
		"エフェクト / ゴーストハンター", //BELONG
		"エントリー, クレジット", //KEYWORD
		"", //JP_TRIGGER
		"【クレジット1】このユニットが配置された場合、1枚ドローする。このユニットがトラッシュされた場合、自分の手札を1枚選んでトラッシュする。<br>【エントリー】対向ユニットのヒット分自分の手札を選んでトラッシュできる。その後、対向ユニットをトラッシュする。", //JP_TEXT
		"", //TW_TRIGGER
		"【借貸：1 】 此單位若被部署，抽 1 張牌。此單位若被棄置，選擇 1 張自己手牌棄置。<br><br>【入場】 可以從自己的手牌中選擇與遭遇單位命中值相同張數的手牌棄置。若這麼做，遭遇單位棄置。", //TW_TEXT
		"エターナルリターン NivelArenaスターターデッキST09〈トロピカル〉" //PRODUCT
		],
	[
		"ST09-015", //ID
		"img/card/ST09-015.png", //SRC
		"過去は重要じゃない。", //NAME
		"スキル", //TYPE
		"嵐", //ELEMENT
		"3", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"フィールドにある自分のユニット1枚とそのユニットより低いコストを持つ相手のユニットを1枚選ぶ。その後、選んだユニットを全てトラッシュする。", //JP_TEXT
		"", //TW_TRIGGER
		"選擇場上 1 個我方單位和 1 個費用低於該單位的敵方單位。接著，將所選單位全部棄置。", //TW_TEXT
		"エターナルリターン NivelArenaスターターデッキST09〈トロピカル〉" //PRODUCT
		],
	[
		"ST09-016", //ID
		"img/card/ST09-016.png", //SRC
		"運命に導かれ", //NAME
		"スキル", //TYPE
		"嵐", //ELEMENT
		"4", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"フィールドにある自分のユニットを1枚選んでトラッシュする。その後、相手に1ダメージを与える。自分のフィールドに嵐以外のカードがある場合、1枚ドローできる。", //JP_TEXT
		"", //TW_TRIGGER
		"選擇場上 1 個我方單位棄置，接著對對手造成 1 點傷害。<br><br>若我方戰場上有🟪以外的卡片，可以抽 1 張牌。", //TW_TEXT
		"エターナルリターン NivelArenaスターターデッキST09〈トロピカル〉" //PRODUCT
		],
	[
		"ST09-017", //ID
		"img/card/ST09-017.png", //SRC
		"生死符", //NAME
		"アイテム", //TYPE
		"嵐", //ELEMENT
		"2", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"エグジット", //KEYWORD
		"", //JP_TRIGGER
		"【装備条件：なし】<br><br>【エグジット】2枚ドローする。", //JP_TEXT
		"", //TW_TRIGGER
		"【裝備條件：無】<br><br>【離場】 抽 2 張牌。", //TW_TEXT
		"エターナルリターン NivelArenaスターターデッキST09〈トロピカル〉" //PRODUCT
		],
	[
		"BT06-001", //ID
		"img/card/BT06-001.png", //SRC
		"ワイルドドッグ ルベンシア", //NAME
		"リーダー", //TYPE
		"炎", //ELEMENT
		"", //COST
		"L", //RARE
		"", //POWER
		"", //HIT
		"パンドラシティ", //BELONG
		"アクティブ", //KEYWORD
		"", //JP_TRIGGER
		"－ 基本面<br><br>【誓約】自分は炎のカードのみをデッキに入れることができる。<br>【覚醒】自分のリーダーレベルが6以上の場合、このカードを裏返す。<br><br>－ 覚醒面<br><br>【アクティブ：アタック】フィールドにある【アクティブ：アタック】を持つ自分のユニットを1枚選び、そのユニットが持つ【アクティブ：アタック】効果を1つ選んで発動する。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-002", //ID
		"img/card/BT06-002.png", //SRC
		"白猫 ルゥ", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"1", //COST
		"C", //RARE
		"1500", //POWER
		"1", //HIT
		"エフェクト / オルシュタインの隠れ家", //BELONG
		"アタッカー", //KEYWORD
		"", //JP_TRIGGER
		"【アタッカー】この攻撃が終わるまで対向ユニットのパワー-1500。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-003", //ID
		"img/card/BT06-003.png", //SRC
		"白雷 ユリ", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"2", //COST
		"C", //RARE
		"2500", //POWER
		"1", //HIT
		"エフェクト / 白雷", //BELONG
		"エントリー", //KEYWORD
		"", //JP_TRIGGER
		"【エントリー】自分のデッキの上からカードを3枚公開し、その中のスキルカードを1枚選んで手札に加える。残りはトラッシュする。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-004", //ID
		"img/card/BT06-004.png", //SRC
		"サプライズゴースト グランヒルト", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"2", //COST
		"R", //RARE
		"3000", //POWER
		"1", //HIT
		"エフェクト / 童話の国", //BELONG
		"アクティブ, バフ", //KEYWORD
		"", //JP_TRIGGER
		"【?버프1】【アクティブ：アタック】自分のスキルゾーンにあるスキルが1枚以上の場合、フィールドにある相手のユニットを1枚選び、このターンが終わるまでパワー-1500。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-005", //ID
		"img/card/BT06-005.png", //SRC
		"イノセント・バニー ティル", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"2", //COST
		"R", //RARE
		"2500", //POWER
		"1", //HIT
		"エフェクト / 雪うさぎ村", //BELONG
		"エントリー", //KEYWORD
		"", //JP_TRIGGER
		"【エントリー】自分のスキルゾーンからスキルを1枚選ぶことができる。その後、そのスキルはこのターンが終わるまでコスト0になり、このターンが終わるまで対向ユニットのパワー-3000。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-006", //ID
		"img/card/BT06-006.png", //SRC
		"ワイルドドッグ ルベンシア", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"2", //COST
		"UR", //RARE
		"3000", //POWER
		"1", //HIT
		"エフェクト / パンドラシティ", //BELONG
		"アタッカー, チェイン", //KEYWORD
		"【トリガー】／このカードをトラッシュする。フィールドにある相手のユニットを1枚選んでこのターンが終わるまでパワー-5000。", //JP_TRIGGER
		"【?체인3】【アタッカー】このターン中、自分のユニットが攻撃した回数が3回以上の場合、フィールドにある相手のユニット全てはこのターンが終わるまでパワー-5000。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-007", //ID
		"img/card/BT06-007.png", //SRC
		"鋼のエンジン ラフィーナ", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"3", //COST
		"C", //RARE
		"4500", //POWER
		"1", //HIT
		"エフェクト / 古代兵器研究者", //BELONG
		"アタッカー", //KEYWORD
		"", //JP_TRIGGER
		"【アタッカー】この攻撃が終わるまでパワー+1000。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-008", //ID
		"img/card/BT06-008.png", //SRC
		"メイドネームC ルヴィア", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"3", //COST
		"C", //RARE
		"3000", //POWER
		"1", //HIT
		"エフェクト / M.A.I.D", //BELONG
		"アタッカー, チェイン", //KEYWORD
		"", //JP_TRIGGER
		"【?체인2】【アタッカー】このターン中、自分のユニットが攻撃した回数が2回以上の場合、この攻撃が終わるまでパワー+4000。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-009", //ID
		"img/card/BT06-009.png", //SRC
		"愛しいレディ エリーゼ", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"3", //COST
		"C", //RARE
		"4000", //POWER
		"1", //HIT
		"エフェクト / リアシル", //BELONG
		"アタッカー, チェイン", //KEYWORD
		"", //JP_TRIGGER
		"【?체인2】【アタッカー】このターン中、自分のユニットが攻撃した回数が2回以上の場合、この攻撃が終わるまで**貫通[1]**を得て、パワー+1000。<br>【アタッカー】フィールドにある他の自分のユニットを1枚選び、このターンが終わるまでパワー+2000。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-010", //ID
		"img/card/BT06-010.png", //SRC
		"虚無の星 グランヒルト", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"3", //COST
		"C", //RARE
		"6000", //POWER
		"1", //HIT
		"エフェクト / 六魔星", //BELONG
		"エントリー, アタッカー, パッシブ", //KEYWORD
		"", //JP_TRIGGER
		"【パッシブ】このユニットが攻撃/防御した戦闘の終了時、このユニットをトラッシュする。<br>【エントリー】対向ユニットがある場合、このユニットで攻撃する。<br>【アタッカー】**デュエリスト。**", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-011", //ID
		"img/card/BT06-011.png", //SRC
		"シャドウ・バニー エレニール", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"3", //COST
		"R", //RARE
		"3500", //POWER
		"1", //HIT
		"エフェクト / 英雄五番勝負挑戦者", //BELONG
		"エントリー", //KEYWORD
		"", //JP_TRIGGER
		"【エントリー】自分のスキルゾーンからスキルを1枚選ぶことができる。その後、そのスキルはこのターンが終わるまでコスト0になり、1枚ドローする。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-012", //ID
		"img/card/BT06-012.png", //SRC
		"ミルキービキニ テレーゼ", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"3", //COST
		"SR", //RARE
		"3500", //POWER
		"1", //HIT
		"エフェクト / ビキニコンテスト", //BELONG
		"アタッカー, チェイン", //KEYWORD
		"", //JP_TRIGGER
		"【?체인2】【アタッカー】このターン中、自分のユニットが攻撃した回数が2回以上の場合、フィールドにある相手のユニット全てはこのターンが終わるまでパワー-2000。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-013", //ID
		"img/card/BT06-013.png", //SRC
		"ネオン・ストーカー リアトリス", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"4", //COST
		"C", //RARE
		"5000", //POWER
		"2", //HIT
		"エフェクト / アクライト", //BELONG
		"アタッカー, チェイン", //KEYWORD
		"", //JP_TRIGGER
		"【?체인2】【アタッカー】このターン中、自分のユニットが攻撃した回数が2回以上の場合、この攻撃が終わるまで**潜入[1]**を得て、パワー+1000。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-014", //ID
		"img/card/BT06-014.png", //SRC
		"取り戻せし運命 神聖ユースティア", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"4", //COST
		"C", //RARE
		"5000", //POWER
		"2", //HIT
		"エフェクト / ヴァルキリー", //BELONG
		"アタッカー, チェイン", //KEYWORD
		"", //JP_TRIGGER
		"【?체인2】【アタッカー】このターン中、自分のユニットが攻撃した回数が2回以上の場合、この攻撃が終わるまでパワー+4000。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-015", //ID
		"img/card/BT06-015.png", //SRC
		"温泉管理人 リベルタ", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"4", //COST
		"C", //RARE
		"4000", //POWER
		"2", //HIT
		"エフェクト / 温泉管理人", //BELONG
		"パッシブ", //KEYWORD
		"", //JP_TRIGGER
		"【パッシブ】フィールドにある【?체인】を持つ自分のユニット全てのパワー+1500。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-016", //ID
		"img/card/BT06-016.png", //SRC
		"温泉修行人 ヴェンタナ", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"4", //COST
		"C", //RARE
		"3500", //POWER
		"2", //HIT
		"エフェクト / ブラウン第二高校", //BELONG
		"エントリー, アタッカー", //KEYWORD
		"", //JP_TRIGGER
		"【エントリー】このターンが終わるまで対向ユニットのパワー-2000。<br>【アタッカー】フィールドにある他の自分のユニット全てはこのターンが終わるまでパワー+2000。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-017", //ID
		"img/card/BT06-017.png", //SRC
		"ユルいライフガード ネブリス", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"4", //COST
		"R", //RARE
		"4500", //POWER
		"2", //HIT
		"エフェクト / プールパーティ", //BELONG
		"アクティブ, バフ", //KEYWORD
		"", //JP_TRIGGER
		"【?버프1】【アクティブ：アタック】自分のスキルゾーンにあるスキルが1枚以上の場合、フィールドにある相手のユニットを1枚選び、このターンが終わるまでパワー-2500。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-018", //ID
		"img/card/BT06-018.png", //SRC
		"貫く魔弓 エレニール", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"5", //COST
		"C", //RARE
		"5000", //POWER
		"2", //HIT
		"エフェクト / アカデミー", //BELONG
		"エントリー", //KEYWORD
		"", //JP_TRIGGER
		"【エントリー】フィールドにある自分のユニットを1枚選び、このターンが終わるまでパワー+4000。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-019", //ID
		"img/card/BT06-019.png", //SRC
		"契約奪取者 ルベンシア", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"5", //COST
		"C", //RARE
		"6000", //POWER
		"2", //HIT
		"エフェクト / ゲナール・インダストリー", //BELONG
		"アタッカー, チェイン", //KEYWORD
		"", //JP_TRIGGER
		"【?체인3】【アタッカー】このターン中、自分のユニットが攻撃した回数が3回以上の場合、この攻撃が終わるまで**略奪[2]**を得る。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-020", //ID
		"img/card/BT06-020.png", //SRC
		"真夏の夢 ユースティア", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"5", //COST
		"R", //RARE
		"4500", //POWER
		"2", //HIT
		"エフェクト / ミス・アニヴァイス大会", //BELONG
		"アタッカー, チェイン", //KEYWORD
		"", //JP_TRIGGER
		"【?체인2】【アタッカー】このターン中、自分のユニットが攻撃した回数が2回以上の場合、このターンが終わるまで対向ユニットのパワー-3000。この効果でそのユニットをトラッシュしたなら、1枚ドローする。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-021", //ID
		"img/card/BT06-021.png", //SRC
		"温泉剣客 ブレイド", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"5", //COST
		"UR", //RARE
		"4000", //POWER
		"2", //HIT
		"エフェクト / ブラウン第二高校", //BELONG
		"アクティブ, バフ", //KEYWORD
		"【トリガー】／このカードをトラッシュする。フィールドにある相手のユニットを1枚選んでこのターンが終わるまでパワー-5000。", //JP_TRIGGER
		"【?버프1】【アクティブ：アタック】自分のスキルゾーンにあるスキルが1枚以上の場合、フィールドにある相手のユニットを1枚選び、このターンが終わるまでパワー-4000。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-022", //ID
		"img/card/BT06-022.png", //SRC
		"ビキニエージェント シルヴィア", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"6", //COST
		"SR", //RARE
		"6000", //POWER
		"2", //HIT
		"エフェクト / 諜報機関SBI", //BELONG
		"エントリー, アクティブ, バフ", //KEYWORD
		"", //JP_TRIGGER
		"【エントリー】フィールドにある相手のユニット全てはこのターンが終わるまでパワー-2000。この効果でトラッシュしたユニットの枚数分ドローする。<br>【?버프1】【アクティブ：アタック】自分のスキルゾーンにあるスキルが1枚以上の場合、自分のトラッシュゾーンからコスト2以下のスキルカードを1枚選んで手札に加える。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-023", //ID
		"img/card/BT06-023.png", //SRC
		"フローズン・クイーン ウィルヘルミナ", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"6", //COST
		"SR", //RARE
		"7500", //POWER
		"2", //HIT
		"エフェクト / 氷の城", //BELONG
		"エントリー, アクティブ, バフ", //KEYWORD
		"", //JP_TRIGGER
		"【エントリー】自分の手札を全てトラッシュできる。その後、手札が3枚になるまでドローする。<br>【?버프1】【アクティブ：アタック】自分のスキルゾーンにあるスキルが1枚以上の場合、フィールドにあるコスト3以下の相手のユニットを1枚選んでトラッシュする。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-024", //ID
		"img/card/BT06-024.png", //SRC
		"ストレンジャー・バニー ジェニス", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"7", //COST
		"SR", //RARE
		"8000", //POWER
		"3", //HIT
		"エフェクト / 名誉雪うさぎ英雄", //BELONG
		"アクティブ, バフ", //KEYWORD
		"【トリガー】／このカードを自分の手札に加える。", //JP_TRIGGER
		"【?버프2】【アクティブ：アタック】自分のスキルゾーンにあるスキルが2枚以上の場合、フィールドにある相手のユニット全てはこのターンが終わるまでパワー-3000。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-025", //ID
		"img/card/BT06-025.png", //SRC
		"ビタースウィート・バニー ダリアン", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"7", //COST
		"UR", //RARE
		"8000", //POWER
		"3", //HIT
		"エフェクト / 雪うさぎ村", //BELONG
		"アクティブ, バフ", //KEYWORD
		"【トリガー】／このカードを自分の手札に加える。", //JP_TRIGGER
		"【?버프2】【アクティブ：アタック】自分のスキルゾーンにあるスキルが2枚以上の場合、フィールドにある相手のユニットを1枚選び、このターンが終わるまでパワー-7000。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-026", //ID
		"img/card/BT06-026.png", //SRC
		"フードファイター", //NAME
		"スキル", //TYPE
		"炎", //ELEMENT
		"0", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"フィールドにある相手のユニットを1枚選び、このターンが終わるまでパワー-1000。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-027", //ID
		"img/card/BT06-027.png", //SRC
		"シークレット・サービス", //NAME
		"スキル", //TYPE
		"炎", //ELEMENT
		"1", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"自分のデッキの上からカードを2枚公開し、その中のユニットカードを1枚選んで手札に加える。残りはトラッシュする。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-028", //ID
		"img/card/BT06-028.png", //SRC
		"女神の守護", //NAME
		"スキル", //TYPE
		"炎", //ELEMENT
		"1", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"フィールドにある相手のユニットを1枚選び、このターンが終わるまでパワー-2000。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-029", //ID
		"img/card/BT06-029.png", //SRC
		"雪の華", //NAME
		"スキル", //TYPE
		"炎", //ELEMENT
		"1", //COST
		"SR", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"【トリガー】／このカードをトラッシュする。自分のトラッシュゾーンから自分のリーダーレベル以下のコストを持つスキルカードを1枚選んで自分の手札に加える。", //JP_TRIGGER
		"自分の手札を2枚まで選んで残りはトラッシュする。手札が3枚になるまでドローする。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-030", //ID
		"img/card/BT06-030.png", //SRC
		"鬼さんのご加護ですよ～", //NAME
		"スキル", //TYPE
		"炎", //ELEMENT
		"2", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"フィールドにある自分のユニット全てはこのターンが終わるまでパワー+2000。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-031", //ID
		"img/card/BT06-031.png", //SRC
		"温泉って最っ高！", //NAME
		"スキル", //TYPE
		"炎", //ELEMENT
		"2", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"自分のトラッシュゾーンから【トリガー】を持たず、パワーが5000以下のユニットカードを1枚選んで手札に加える。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-032", //ID
		"img/card/BT06-032.png", //SRC
		"デス・エンド・ラブ", //NAME
		"スキル", //TYPE
		"炎", //ELEMENT
		"2", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"フィールドにある自分のユニットを1枚選ぶ。そのユニットはこのターンが終わるまで【アタッカー】**デュエリスト**を得る。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-033", //ID
		"img/card/BT06-033.png", //SRC
		"ビキニ・ブラスター", //NAME
		"スキル", //TYPE
		"炎", //ELEMENT
		"2", //COST
		"R", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"フィールドにある相手のユニットを1枚選び、このターンが終わるまでパワー-2000。この効果でそのユニットをトラッシュしたなら、1枚ドローする。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-034", //ID
		"img/card/BT06-034.png", //SRC
		"信心の剣", //NAME
		"スキル", //TYPE
		"炎", //ELEMENT
		"3", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"フィールドにあるコスト3以下の自分のユニットを1枚選ぶ。そのユニットが対向ユニットを持つ場合、そのユニットで攻撃する。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-035", //ID
		"img/card/BT06-035.png", //SRC
		"フィニッシュブラスター", //NAME
		"スキル", //TYPE
		"炎", //ELEMENT
		"3", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"フィールドにある相手のユニットを1枚選ぶ。自分と相手の手札の枚数が違う場合、このターンが終わるまでその差1枚につき、そのユニットのパワー-2000。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-036", //ID
		"img/card/BT06-036.png", //SRC
		"落月一閃", //NAME
		"スキル", //TYPE
		"炎", //ELEMENT
		"3", //COST
		"R", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"このターンが終わるまで相手は【エグジット】を発動できない。フィールドにある相手のユニットを1枚選び、このターンが終わるまでパワー-2000。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-037", //ID
		"img/card/BT06-037.png", //SRC
		"凍てついた意志", //NAME
		"スキル", //TYPE
		"炎", //ELEMENT
		"3", //COST
		"R", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"フィールドにあるコスト3以下の自分のユニットを1枚選ぶ。そのユニットはこのターンのアタックフェイズ中にもう１度攻撃できる。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-038", //ID
		"img/card/BT06-038.png", //SRC
		"ただじゃおかないからなっ！", //NAME
		"スキル", //TYPE
		"炎", //ELEMENT
		"4", //COST
		"R", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"フィールドにある相手のユニットを2枚まで選び、このターンが終わるまでパワー-3000。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-039", //ID
		"img/card/BT06-039.png", //SRC
		"灰色の嵐", //NAME
		"スキル", //TYPE
		"炎", //ELEMENT
		"4", //COST
		"R", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"フィールドにある相手のユニットを1枚選ぶ。自分の手札を好きな枚数選んでトラッシュする。このターンが終わるまでトラッシュしたカード1枚につき、そのユニットのパワー-3000。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-040", //ID
		"img/card/BT06-040.png", //SRC
		"も、もぉ~っ…!", //NAME
		"スキル", //TYPE
		"炎", //ELEMENT
		"5", //COST
		"R", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"フィールドにある相手のユニットを1枚選び、このターンが終わるまでパワー-6000。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-041", //ID
		"img/card/BT06-041.png", //SRC
		"雷槌", //NAME
		"アイテム", //TYPE
		"炎", //ELEMENT
		"1", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"アタッカー", //KEYWORD
		"", //JP_TRIGGER
		"【装備条件：なし】<br><br>【アタッカー】この攻撃が終わるまで対向ユニットのパワー-1000。この効果でそのユニットをトラッシュしたなら、このユニットが装備している〈雷槌〉を1枚選んでトラッシュできる。その後、2枚ドローする。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-042", //ID
		"img/card/BT06-042.png", //SRC
		"反逆の決意", //NAME
		"アイテム", //TYPE
		"炎", //ELEMENT
		"2", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"エグジット", //KEYWORD
		"", //JP_TRIGGER
		"【装備条件：なし】<br><br>【エグジット】自分のトラッシュゾーンから〈反逆の決意〉以外のコスト2以下のカードを1枚選んで手札に加える。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-043", //ID
		"img/card/BT06-043.png", //SRC
		"夢の中の花嫁 エクリプス", //NAME
		"リーダー", //TYPE
		"波濤", //ELEMENT
		"", //COST
		"L", //RARE
		"", //POWER
		"", //HIT
		"シュタイン", //BELONG
		"アクティブ", //KEYWORD
		"", //JP_TRIGGER
		"－ 基本面<br><br>【誓約】自分は波濤のカードのみをデッキに入れることができる。<br>【覚醒】自分のリーダーレベルが5以上の場合、このカードを裏返す。<br><br>－ 覚醒面<br><br>【アクティブ：メイン】自分のデッキの上からカードを1枚トラッシュする。この効果でトラッシュしたカードの中からスキルカードを1枚選んで効果を発動できる。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-044", //ID
		"img/card/BT06-044.png", //SRC
		"水遊びの妖精 レピテア", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"1", //COST
		"C", //RARE
		"1000", //POWER
		"1", //HIT
		"エフェクト / ウォーターパーク", //BELONG
		"アクティブ, バフ", //KEYWORD
		"", //JP_TRIGGER
		"【?버프1】【アクティブ：メイン】自分のスキルゾーンにあるスキルが1枚以上の場合、1枚ドローする。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-045", //ID
		"img/card/BT06-045.png", //SRC
		"学校のクイーン エマ", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"1", //COST
		"C", //RARE
		"2000", //POWER
		"1", //HIT
		"エフェクト / ブラウン第二高校", //BELONG
		"ディフェンダー, パッシブ", //KEYWORD
		"", //JP_TRIGGER
		"【パッシブ】フィールドにある**バーサーカー**を持つ相手のユニット全てのパワー-500。<br>【ディフェンダー】この防御が終わるまでパワー+1000。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-046", //ID
		"img/card/BT06-046.png", //SRC
		"未知の探求者 ディアナ", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"1", //COST
		"R", //RARE
		"1500", //POWER
		"1", //HIT
		"エフェクト / レオンハルト", //BELONG
		"アクティブ", //KEYWORD
		"", //JP_TRIGGER
		"【アクティブ：メイン】フィールドにある自分のユニットを1枚選ぶ。そのユニットは相手のターンが終わるまで「【ディフェンダー】この防御が終わるまでパワー+2000」を得る。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-047", //ID
		"img/card/BT06-047.png", //SRC
		"ネオン・セイヴァー アンジェリカ", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"2", //COST
		"C", //RARE
		"2500", //POWER
		"1", //HIT
		"エフェクト / アクライト", //BELONG
		"エントリー", //KEYWORD
		"", //JP_TRIGGER
		"【エントリー】自分のデッキの上からカードを3枚公開し、その中のスキルカードを1枚選んで手札に加える。残りはトラッシュする。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-048", //ID
		"img/card/BT06-048.png", //SRC
		"新入社員 セイル", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"2", //COST
		"C", //RARE
		"4000", //POWER
		"1", //HIT
		"エフェクト / ゲナール・インダストリー", //BELONG
		"ディフェンダー, パッシブ", //KEYWORD
		"", //JP_TRIGGER
		"【パッシブ】このユニットは攻撃できない。<br>【ディフェンダー】この防御が終わるまでパワー+2000。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-049", //ID
		"img/card/BT06-049.png", //SRC
		"浄化の巫女 グラナデ", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"2", //COST
		"C", //RARE
		"2500", //POWER
		"1", //HIT
		"エフェクト / 霊山", //BELONG
		"エントリー", //KEYWORD
		"", //JP_TRIGGER
		"【エントリー】自分のトラッシュゾーンからコスト3以下のスキルカードを1枚選んで手札に加える。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-050", //ID
		"img/card/BT06-050.png", //SRC
		"風紀委員会 グレイシア", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"3", //COST
		"C", //RARE
		"3500", //POWER
		"1", //HIT
		"エフェクト / ブラウン第二高校", //BELONG
		"ディフェンダー", //KEYWORD
		"", //JP_TRIGGER
		"【ディフェンダー】この防御が終わるまでパワー+2000。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-051", //ID
		"img/card/BT06-051.png", //SRC
		"かぼちゃ売りの少女 ソーニャ", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"3", //COST
		"C", //RARE
		"2000", //POWER
		"1", //HIT
		"エフェクト / かぼちゃ農家", //BELONG
		"エントリー, ディフェンダー", //KEYWORD
		"", //JP_TRIGGER
		"【エントリー】対向ユニットは相手のターンが終わるまで攻撃できない。<br>【ディフェンダー】この防御が終わるまでパワー+2000。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-052", //ID
		"img/card/BT06-052.png", //SRC
		"B級アイドル ヘレナ", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"3", //COST
		"C", //RARE
		"2500", //POWER
		"1", //HIT
		"エフェクト / A.twist", //BELONG
		"パッシブ", //KEYWORD
		"", //JP_TRIGGER
		"【パッシブ】フィールドにある【?버프】を持つ自分のユニット全てのパワー+1500。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-053", //ID
		"img/card/BT06-053.png", //SRC
		"大魔女の末裔 セリア", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"3", //COST
		"R", //RARE
		"3000", //POWER
		"1", //HIT
		"エフェクト / シュタインの塔", //BELONG
		"エントリー", //KEYWORD
		"", //JP_TRIGGER
		"【エントリー】自分のスキルゾーンからコスト3以下のスキルを1枚選ぶことができる。その後、そのスキルはこのターンが終わるまでコスト0になる。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-054", //ID
		"img/card/BT06-054.png", //SRC
		"プールパーティ シェラザード", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"3", //COST
		"R", //RARE
		"3000", //POWER
		"1", //HIT
		"エフェクト / ミス・アニヴァイス大会", //BELONG
		"エントリー, パッシブ", //KEYWORD
		"", //JP_TRIGGER
		"【パッシブ】自分と相手のターンに1回ずつ、相手が【トリガー】以外の効果でドローした場合、1枚ドローする。<br>【エントリー】自分のデッキの上からカードを3枚トラッシュできる。その後、この効果でトラッシュしたカードの中からスキルカードを1枚選んで効果を発動できる。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-055", //ID
		"img/card/BT06-055.png", //SRC
		"DJ ベナカ", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"3", //COST
		"R", //RARE
		"2000", //POWER
		"1", //HIT
		"エフェクト / フリーランスDJ", //BELONG
		"エントリー, ディフェンダー", //KEYWORD
		"", //JP_TRIGGER
		"【エントリー】自分のデッキの上からカードを3枚トラッシュできる。その後、この効果でトラッシュしたカードの中からスキルカードを1枚選んで効果を発動できる。<br>【ディフェンダー】この防御が終わるまでパワー+2000。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-056", //ID
		"img/card/BT06-056.png", //SRC
		"堕ちた翼 オリビエ", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"4", //COST
		"R", //RARE
		"4000", //POWER
		"2", //HIT
		"エフェクト / ヴァルキリー", //BELONG
		"ディフェンダー, アクティブ, バフ", //KEYWORD
		"", //JP_TRIGGER
		"【?버프1】【アクティブ：メイン】自分のスキルゾーンにあるスキルが1枚以上の場合、フィールドにある【ディフェンダー】を持つ自分のユニットを2枚選ぶ。その後、相手に1ダメージを与える。選んだ2枚はこのターンが終わるまで攻撃できない。<br>【ディフェンダー】この防御が終わるまでパワー+2000。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-057", //ID
		"img/card/BT06-057.png", //SRC
		"サマーバカンス キュウビ", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"4", //COST
		"SR", //RARE
		"3500", //POWER
		"2", //HIT
		"エフェクト / ミス・アニヴァイス大会", //BELONG
		"エントリー, ディフェンダー", //KEYWORD
		"", //JP_TRIGGER
		"【エントリー】相手のターンが終わるまで「【パッシブ】対向ユニットは**バーサーカー**を得る」を得る。<br>【ディフェンダー】この防御が終わるまでパワー+3000。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-058", //ID
		"img/card/BT06-058.png", //SRC
		"オーバーヒート レヴィア", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"4", //COST
		"SR", //RARE
		"3000", //POWER
		"2", //HIT
		"エフェクト / パンドラシティ", //BELONG
		"アクティブ, バフ", //KEYWORD
		"", //JP_TRIGGER
		"【?버프2】【アクティブ：アタック】自分のスキルゾーンにあるスキルが2枚以上で対向ユニットがコスト4以上の場合、対向ユニットと装備しているアイテム全てを持ち主の手札に戻す。このユニットのヒットはこのターンが終わるまで1になる。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-059", //ID
		"img/card/BT06-059.png", //SRC
		"嫉妬の夜 レヴィア", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"5", //COST
		"C", //RARE
		"6000", //POWER
		"2", //HIT
		"エフェクト / ゲナール", //BELONG
		"ディフェンダー", //KEYWORD
		"", //JP_TRIGGER
		"【ディフェンダー】1枚ドローする。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-060", //ID
		"img/card/BT06-060.png", //SRC
		"信心の翼 オリビエ", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"5", //COST
		"SR", //RARE
		"4000", //POWER
		"2", //HIT
		"エフェクト / ヴァルキリー", //BELONG
		"アクティブ, バフ", //KEYWORD
		"", //JP_TRIGGER
		"【?버프1】【アクティブ：アタック】自分のスキルゾーンにあるスキルが1枚以上の場合、自分のトラッシュゾーンから【トリガー】を持たず、コスト3以上のスキルカードを1枚選んでデッキの下に置く。その後、相手に1ダメージを与える。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-061", //ID
		"img/card/BT06-061.png", //SRC
		"浜辺の正義 ミカエラ", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"5", //COST
		"SR", //RARE
		"5500", //POWER
		"2", //HIT
		"エフェクト / 露出救済教", //BELONG
		"エントリー, ディフェンダー, アクティブ, バフ", //KEYWORD
		"【トリガー】／このカードを自分の手札に加える。", //JP_TRIGGER
		"【エントリー】相手のターンが終わるまで相手は手札からコスト4以上のユニットをこのユニットがあるレーンに配置できない。<br>【?버프1】【アクティブ：メイン】自分のスキルゾーンにあるスキルが1枚以上の場合、相手のターンが終わるまで「【パッシブ】対向ユニットは**バーサーカー**を得る」を得る。<br>【ディフェンダー】この防御が終わるまでパワー+3000。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-062", //ID
		"img/card/BT06-062.png", //SRC
		"デイドリーム・バニー モルフェア", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"6", //COST
		"UR", //RARE
		"5500", //POWER
		"2", //HIT
		"エフェクト / ヴォーパルラビット", //BELONG
		"エントリー, アクティブ, バフ", //KEYWORD
		"", //JP_TRIGGER
		"【エントリー】フィールドにあるヒットが1以下の相手のユニットを1枚選ぶ。そのユニットは相手のターンが終わるまで攻撃できない。<br>【?버프2】【アクティブ：メイン】自分のスキルゾーンにあるスキルが2枚以上の場合、自分のトラッシュゾーンから【トリガー】を持たず、カード名が異なるスキルカードを3枚選んで好きな順番でデッキの下に置く。その後、相手に2ダメージを与える。このユニットはこのターンが終わるまで攻撃できない。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-063", //ID
		"img/card/BT06-063.png", //SRC
		"夢の中の花嫁 エクリプス", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"7", //COST
		"UR", //RARE
		"5500", //POWER
		"3", //HIT
		"エフェクト / シュタイン", //BELONG
		"エントリー", //KEYWORD
		"【トリガー】／このカードを自分の手札に加える。", //JP_TRIGGER
		"【エントリー】自分のデッキの上からカードを5枚トラッシュできる。その後、この効果でトラッシュしたカードの中からスキルカードを1枚選んで効果を発動できる。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-064", //ID
		"img/card/BT06-064.png", //SRC
		"セレブリティ・バニー ロエン", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"8", //COST
		"UR", //RARE
		"8000", //POWER
		"3", //HIT
		"エフェクト / ヴォーパルラビット", //BELONG
		"ディフェンダー, アクティブ, ガーディアン, バフ", //KEYWORD
		"【トリガー】／このカードを自分の手札に加える。", //JP_TRIGGER
		"【?버프2】【アクティブ：メイン】自分のスキルゾーンにあるスキルが2枚以上の場合、相手のターンが終わるまで「【パッシブ】対向ユニットは**バーサーカー**を得る」を得る。<br>【ガーディアン】** 防壁[3]。**<br>【ディフェンダー】この防御が終わるまでパワー+2000。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-065", //ID
		"img/card/BT06-065.png", //SRC
		"水鉄砲バトルの時間！", //NAME
		"スキル", //TYPE
		"波濤", //ELEMENT
		"1", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"1枚ドローする。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-066", //ID
		"img/card/BT06-066.png", //SRC
		"スタンダップ、ミュージック・オン！", //NAME
		"スキル", //TYPE
		"波濤", //ELEMENT
		"1", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"自分のデッキの上からカードを1枚トラッシュする。この効果でトラッシュしたカードの中からスキルカードを1枚選んで効果を発動できる。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-067", //ID
		"img/card/BT06-067.png", //SRC
		"エレメンタルリバース", //NAME
		"スキル", //TYPE
		"波濤", //ELEMENT
		"1", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"フィールドにある自分のユニットを1枚選び、相手のターンが終わるまでパワー+2000。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-068", //ID
		"img/card/BT06-068.png", //SRC
		"ヨルムン・リバースモード", //NAME
		"スキル", //TYPE
		"波濤", //ELEMENT
		"1", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"自分の手札を1枚選んでトラッシュできる。その後、2枚ドローする。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-069", //ID
		"img/card/BT06-069.png", //SRC
		"タルタロスの門", //NAME
		"スキル", //TYPE
		"波濤", //ELEMENT
		"1", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"フィールドにある自分のユニットを1枚選ぶ。そのユニットは相手のターンが終わるまで「【パッシブ】対向ユニットは**バーサーカー**を得る」を得る。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-070", //ID
		"img/card/BT06-070.png", //SRC
		"ビースト・オーバードライブ", //NAME
		"スキル", //TYPE
		"波濤", //ELEMENT
		"1", //COST
		"R", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"フィールドにある相手のユニットを2枚まで選ぶ。選んだユニット全ては相手のターンが終わるまで「【アタッカー】相手は1枚ドローする」を得る。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-071", //ID
		"img/card/BT06-071.png", //SRC
		"応援します！", //NAME
		"スキル", //TYPE
		"波濤", //ELEMENT
		"2", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"自分のトラッシュゾーンから【トリガー】を持たず、パワーが4000以上のユニットカードを1枚選んで手札に加える。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-072", //ID
		"img/card/BT06-072.png", //SRC
		"古代の呪い", //NAME
		"スキル", //TYPE
		"波濤", //ELEMENT
		"2", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"フィールドにある自分のユニットを1枚選ぶ。そのユニットは相手のターンが終わるまで「【パッシブ】このユニットがあるレーンに相手のユニットが配置された場合、そのユニットのヒットは1になる」を得る。そのユニットの対向ユニットのヒットは相手のターンが終わるまで1になる。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-073", //ID
		"img/card/BT06-073.png", //SRC
		"浄化の祝福", //NAME
		"スキル", //TYPE
		"波濤", //ELEMENT
		"3", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"3枚ドローする。その後、相手は1枚ドローする。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-074", //ID
		"img/card/BT06-074.png", //SRC
		"くすくす、ターニャのお出ましだよっ！", //NAME
		"スキル", //TYPE
		"波濤", //ELEMENT
		"3", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"フィールドにある相手のユニットを1枚選ぶ。そのユニットは相手のターンが終わるまで攻撃できない。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-075", //ID
		"img/card/BT06-075.png", //SRC
		"真夏のシューター", //NAME
		"スキル", //TYPE
		"波濤", //ELEMENT
		"3", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"フィールドにある【エントリー】を持つ自分のユニットを1枚選ぶ。そのユニットが持つ【エントリー】効果を1つ選んで発動する。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-076", //ID
		"img/card/BT06-076.png", //SRC
		"露出こそ正義です", //NAME
		"スキル", //TYPE
		"波濤", //ELEMENT
		"3", //COST
		"R", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"フィールドにある相手のユニット全ては相手のターンが終わるまで**バーサーカー**を得る。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-077", //ID
		"img/card/BT06-077.png", //SRC
		"滅悪の閃光", //NAME
		"スキル", //TYPE
		"波濤", //ELEMENT
		"3", //COST
		"R", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"フィールドにある【ディフェンダー】を持つ自分のユニットの枚数分ドローする。相手のターンが終わるまで相手は【アタッカー】効果を発動できない。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-078", //ID
		"img/card/BT06-078.png", //SRC
		"真実の閃光", //NAME
		"スキル", //TYPE
		"波濤", //ELEMENT
		"4", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"自分の手札からスキルカードを1枚選んでトラッシュする。その後、相手に1ダメージを与える。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-079", //ID
		"img/card/BT06-079.png", //SRC
		"デイドリーム・コール", //NAME
		"スキル", //TYPE
		"波濤", //ELEMENT
		"4", //COST
		"R", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"自分のトラッシュゾーンから〈デイドリーム・コール〉以外の【トリガー】を持たず、カード名が異なるスキルカードを3枚選んで好きな順番でデッキの下に置く。その後、相手に1ダメージを与える。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-080", //ID
		"img/card/BT06-080.png", //SRC
		"妖力の嵐", //NAME
		"スキル", //TYPE
		"波濤", //ELEMENT
		"5", //COST
		"R", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"自分の手札を全てトラッシュする。手札が5枚になるまでドローする。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-081", //ID
		"img/card/BT06-081.png", //SRC
		"ハネムーンパッケージ", //NAME
		"スキル", //TYPE
		"波濤", //ELEMENT
		"7", //COST
		"R", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"フィールドにある相手のユニット全ては相手のターンが終わるまでパワー-5000。相手は1枚ドローする。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-082", //ID
		"img/card/BT06-082.png", //SRC
		"EMPフラッシュ", //NAME
		"スキル", //TYPE
		"波濤", //ELEMENT
		"8", //COST
		"SR", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"【トリガー】／このカードをトラッシュする。自分のトラッシュゾーンから自分のリーダーレベル以下のコストを持つユニットカードを1枚選んで自分の手札に加える。", //JP_TRIGGER
		"相手に2ダメージを与える。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-083", //ID
		"img/card/BT06-083.png", //SRC
		"魔手の加護", //NAME
		"アイテム", //TYPE
		"波濤", //ELEMENT
		"1", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"ディフェンダー", //KEYWORD
		"", //JP_TRIGGER
		"【装備条件：なし】<br><br>【ディフェンダー】この防御が終わるまでパワー+2000。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"BT06-084", //ID
		"img/card/BT06-084.png", //SRC
		"死神の寿衣", //NAME
		"アイテム", //TYPE
		"波濤", //ELEMENT
		"2", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"ガーディアン", //KEYWORD
		"", //JP_TRIGGER
		"【装備条件：コスト6以下のユニット】<br><br>【ガーディアン】**相殺〈死神の寿衣〉**(隣のレーンの相手のユニットが攻撃する場合、このユニットが装備している〈死神の寿衣〉を1枚選んでトラッシュしたなら、このユニットでその攻撃を防御する)。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaブースターパックBT06〈ゴールデン・タマゴ〉" //PRODUCT
		],
	[
		"ST10-001", //ID
		"img/card/ST10-001.png", //SRC
		"鋼の君主 ウィルヘルミナ", //NAME
		"リーダー", //TYPE
		"炎", //ELEMENT
		"", //COST
		"L", //RARE
		"", //POWER
		"", //HIT
		"ベイルーン", //BELONG
		"アクティブ", //KEYWORD
		"", //JP_TRIGGER
		"－ 基本面<br><br>【誓約】自分は炎のカードのみをデッキに入れることができる。<br>【覚醒】自分のリーダーレベルが5以上の場合、このカードを裏返す。<br><br>－ 覚醒面<br><br>【アクティブ：アタック】自分の手札を1枚選んでトラッシュする。その後、フィールドにあるコスト3以下の自分のユニットを1枚選ぶ。そのユニットはこのターンのアタックフェイズ中にもう１度攻撃できる。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaスターターデッキST10〈ベイルーン〉" //PRODUCT
		],
	[
		"ST10-002", //ID
		"img/card/ST10-002.png", //SRC
		"ロビンフッド ジェニス", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"1", //COST
		"C", //RARE
		"2000", //POWER
		"1", //HIT
		"エフェクト / 百発百中の狩人", //BELONG
		"エントリー", //KEYWORD
		"", //JP_TRIGGER
		"【エントリー】自分の手札を1枚選んでトラッシュできる。その後、1枚ドローする。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaスターターデッキST10〈ベイルーン〉" //PRODUCT
		],
	[
		"ST10-003", //ID
		"img/card/ST10-003.png", //SRC
		"砂漠の華 シルヴィア", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"1", //COST
		"C", //RARE
		"4000", //POWER
		"1", //HIT
		"エフェクト / アルデバラン傭兵団", //BELONG
		"エントリー, アタッカー, パッシブ", //KEYWORD
		"", //JP_TRIGGER
		"【パッシブ】このユニットが攻撃/防御した戦闘の終了時、このユニットをトラッシュする。<br>【エントリー】対向ユニットがある場合、このユニットで攻撃する。<br>【アタッカー】**デュエリスト**(対向ユニットは防御可能な状態であれば必ず防御しなければならない)。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaスターターデッキST10〈ベイルーン〉" //PRODUCT
		],
	[
		"ST10-004", //ID
		"img/card/ST10-004.png", //SRC
		"暗黒聖女 リベルタ", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"1", //COST
		"C", //RARE
		"1000", //POWER
		"1", //HIT
		"エフェクト / アクライト教団", //BELONG
		"エントリー", //KEYWORD
		"", //JP_TRIGGER
		"【エントリー】自分のデッキの上からカードを3枚公開し、その中の【?체인】を持つユニットカードを1枚選んで手札に加える。残りはトラッシュする。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaスターターデッキST10〈ベイルーン〉" //PRODUCT
		],
	[
		"ST10-005", //ID
		"img/card/ST10-005.png", //SRC
		"想像の金床 レイラ", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"1", //COST
		"C", //RARE
		"2000", //POWER
		"1", //HIT
		"エフェクト / 放浪の鍛冶屋", //BELONG
		"アタッカー", //KEYWORD
		"", //JP_TRIGGER
		"【アタッカー】この攻撃が終わるまでパワー+2000。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaスターターデッキST10〈ベイルーン〉" //PRODUCT
		],
	[
		"ST10-006", //ID
		"img/card/ST10-006.png", //SRC
		"使徒 ブレイド", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"2", //COST
		"C", //RARE
		"2500", //POWER
		"1", //HIT
		"エフェクト / コキュートス", //BELONG
		"アタッカー, チェイン", //KEYWORD
		"", //JP_TRIGGER
		"【?체인2】【アタッカー】このターン中、自分のユニットが攻撃した回数が2回以上の場合、この攻撃が終わるまで**略奪[1]**(このユニットが攻撃した戦闘で相手のユニットをトラッシュしたなら1枚ドローする)を得る。<br>【アタッカー】フィールドにある他の自分のユニットを1枚選び、このターンが終わるまでパワー+2000。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaスターターデッキST10〈ベイルーン〉" //PRODUCT
		],
	[
		"ST10-007", //ID
		"img/card/ST10-007.png", //SRC
		"砂漠の棘 ルヴィア", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"2", //COST
		"C", //RARE
		"3500", //POWER
		"1", //HIT
		"エフェクト / アルデバラン傭兵団", //BELONG
		"アクティブ, バフ", //KEYWORD
		"", //JP_TRIGGER
		"【?버프1】【アクティブ：メイン】自分のスキルゾーンにあるスキルが1枚以上の場合、相手のターンが終わるまで「【アタッカー】この攻撃が終わるまでパワー+2000」を得る。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaスターターデッキST10〈ベイルーン〉" //PRODUCT
		],
	[
		"ST10-008", //ID
		"img/card/ST10-008.png", //SRC
		"白い死神 ユースティア", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"2", //COST
		"R", //RARE
		"3000", //POWER
		"1", //HIT
		"エフェクト / 正体不明の旅人", //BELONG
		"アタッカー, チェイン", //KEYWORD
		"", //JP_TRIGGER
		"【?체인2】【アタッカー】このターン中、自分のユニットが攻撃した回数が2回以上の場合、このターンが終わるまで対向ユニットのパワー-3000。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaスターターデッキST10〈ベイルーン〉" //PRODUCT
		],
	[
		"ST10-009", //ID
		"img/card/ST10-009.png", //SRC
		"ロデブの星 リアトリス", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"3", //COST
		"C", //RARE
		"3500", //POWER
		"1", //HIT
		"エフェクト / ロデブ盗賊ギルド", //BELONG
		"エントリー", //KEYWORD
		"", //JP_TRIGGER
		"【エントリー】フィールドにある自分のユニット全てはこのターンが終わるまで「【アタッカー】この攻撃が終わるまでパワー+1000」を得る。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaスターターデッキST10〈ベイルーン〉" //PRODUCT
		],
	[
		"ST10-010", //ID
		"img/card/ST10-010.png", //SRC
		"ビーチの天使 テレーゼ", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"3", //COST
		"SR", //RARE
		"2500", //POWER
		"1", //HIT
		"エフェクト / 私立ラルカル幼稚園", //BELONG
		"アタッカー, チェイン", //KEYWORD
		"", //JP_TRIGGER
		"【?체인2】【アタッカー】このターン中、自分のユニットが攻撃した回数が2回以上の場合、この攻撃が終わるまでヒット+1。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaスターターデッキST10〈ベイルーン〉" //PRODUCT
		],
	[
		"ST10-011", //ID
		"img/card/ST10-011.png", //SRC
		"鋼の君主 ウィルヘルミナ", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"4", //COST
		"SR", //RARE
		"5000", //POWER
		"2", //HIT
		"エフェクト / ベイルーン", //BELONG
		"アタッカー, チェイン", //KEYWORD
		"【トリガー】／このカードを自分の手札に加える。", //JP_TRIGGER
		"【?체인3】【アタッカー】このターン中、自分のユニットが攻撃した回数が3回以上の場合、この攻撃が終わるまで**突破**(相手のユニットはこのユニットの攻撃を防御できない)を得る。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaスターターデッキST10〈ベイルーン〉" //PRODUCT
		],
	[
		"ST10-012", //ID
		"img/card/ST10-012.png", //SRC
		"迷宮の門番 ネブリス", //NAME
		"ユニット /", //TYPE
		"", //ELEMENT
		"6", //COST
		"C", //RARE
		"7000", //POWER
		"2", //HIT
		"エフェクト / 悪魔城", //BELONG
		"アタッカー", //KEYWORD
		"", //JP_TRIGGER
		"【アタッカー】**デュエリスト**(対向ユニットは防御可能な状態であれば必ず防御しなければならない)。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaスターターデッキST10〈ベイルーン〉" //PRODUCT
		],
	[
		"ST10-013", //ID
		"img/card/ST10-013.png", //SRC
		"我こそがベイルーンである", //NAME
		"スキル", //TYPE
		"炎", //ELEMENT
		"0", //COST
		"R", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"【トリガー】／このカードを自分の手札に加える。", //JP_TRIGGER
		"フィールドにある相手のユニットを1枚選び、このターンが終わるまでパワー-1000。フィールドにある自分のユニットを1枚選んでトラッシュできる。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaスターターデッキST10〈ベイルーン〉" //PRODUCT
		],
	[
		"ST10-014", //ID
		"img/card/ST10-014.png", //SRC
		"ど、堂々と肌を露わに！", //NAME
		"スキル", //TYPE
		"炎", //ELEMENT
		"3", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"【トリガー】／このカードをトラッシュする。自分のトラッシュゾーンから自分のリーダーレベル以下のコストを持つスキルカードを1枚選んで自分の手札に加える。", //JP_TRIGGER
		"コストの合計が自分の手札の枚数以下になるように、自分のトラッシュゾーンから〈ど、堂々と肌を露わに！〉以外のカードを2枚まで選んで手札に加える。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaスターターデッキST10〈ベイルーン〉" //PRODUCT
		],
	[
		"ST10-015", //ID
		"img/card/ST10-015.png", //SRC
		"深淵の凝視", //NAME
		"スキル", //TYPE
		"炎", //ELEMENT
		"4", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"自分のトラッシュゾーンからユニットカードを1枚選んで手札に加える。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaスターターデッキST10〈ベイルーン〉" //PRODUCT
		],
	[
		"ST10-016", //ID
		"img/card/ST10-016.png", //SRC
		"鮮血の騎士", //NAME
		"スキル", //TYPE
		"炎", //ELEMENT
		"5", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"【トリガー】／このカードを自分の手札に加える。", //JP_TRIGGER
		"自分はこのターンが終わるまで〈鮮血の騎士〉を発動できない。フィールドにある自分のユニットを1枚選ぶ。そのユニットはこのターンが終わるまで「【アタッカー】対向ユニットをトラッシュする」を得る。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaスターターデッキST10〈ベイルーン〉" //PRODUCT
		],
	[
		"ST10-017", //ID
		"img/card/ST10-017.png", //SRC
		"邪龍の魔剣", //NAME
		"アイテム", //TYPE
		"炎", //ELEMENT
		"1", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"パッシブ", //KEYWORD
		"", //JP_TRIGGER
		"【装備条件：なし】<br><br>【パッシブ】このユニットの効果で自分のユニットが攻撃した回数を数える時、攻撃を１回多く行ったものとして扱う。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaスターターデッキST10〈ベイルーン〉" //PRODUCT
		],
	[
		"ST11-001", //ID
		"img/card/ST11-001.png", //SRC
		"使徒 モルフェア", //NAME
		"リーダー", //TYPE
		"波濤", //ELEMENT
		"", //COST
		"L", //RARE
		"", //POWER
		"", //HIT
		"コキュートス", //BELONG
		"アクティブ", //KEYWORD
		"", //JP_TRIGGER
		"－ 基本面<br><br>【誓約】自分は波濤のカードのみをデッキに入れることができる。<br>【覚醒】自分のリーダーレベルが5以上の場合、このカードを裏返す。<br><br>－ 覚醒面<br><br>【アクティブ：メイン】自分のスキルゾーンにあるスキルが1枚以上の場合、自分のトラッシュゾーンから自分のスキルゾーンにあるスキルの枚数より低いコストを持つスキルカードを1枚選んで手札に加える。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaスターターデッキST11〈コキュートス〉" //PRODUCT
		],
	[
		"ST11-002", //ID
		"img/card/ST11-002.png", //SRC
		"呪いの星 セリア", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"1", //COST
		"C", //RARE
		"4000", //POWER
		"1", //HIT
		"エフェクト / 六魔星", //BELONG
		"ディフェンダー, パッシブ", //KEYWORD
		"", //JP_TRIGGER
		"【パッシブ】このユニットは攻撃できない。<br>【ディフェンダー】この防御が終わるまでパワー+1000。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaスターターデッキST11〈コキュートス〉" //PRODUCT
		],
	[
		"ST11-003", //ID
		"img/card/ST11-003.png", //SRC
		"貪欲の星 レピテア", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"1", //COST
		"C", //RARE
		"2000", //POWER
		"1", //HIT
		"エフェクト / 六魔星", //BELONG
		"エントリー", //KEYWORD
		"", //JP_TRIGGER
		"【エントリー】1枚ドローする。その後、自分の手札を1枚選んでトラッシュする。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaスターターデッキST11〈コキュートス〉" //PRODUCT
		],
	[
		"ST11-004", //ID
		"img/card/ST11-004.png", //SRC
		"トップアイドル ヘレナ", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"1", //COST
		"C", //RARE
		"1000", //POWER
		"1", //HIT
		"エフェクト / アイドル", //BELONG
		"エントリー", //KEYWORD
		"", //JP_TRIGGER
		"【エントリー】自分のデッキの上からカードを3枚公開し、その中の【?버프】を持つユニットカードを1枚選んで手札に加える。残りはトラッシュする。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaスターターデッキST11〈コキュートス〉" //PRODUCT
		],
	[
		"ST11-005", //ID
		"img/card/ST11-005.png", //SRC
		"堕落の星 アンジェリカ", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"2", //COST
		"C", //RARE
		"2000", //POWER
		"1", //HIT
		"エフェクト / 六魔星", //BELONG
		"ディフェンダー", //KEYWORD
		"", //JP_TRIGGER
		"【ディフェンダー】この防御が終わるまでパワー+3000。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaスターターデッキST11〈コキュートス〉" //PRODUCT
		],
	[
		"ST11-006", //ID
		"img/card/ST11-006.png", //SRC
		"蒼の魔女 シェラザード", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"2", //COST
		"C", //RARE
		"2500", //POWER
		"1", //HIT
		"エフェクト / スベルン", //BELONG
		"エントリー", //KEYWORD
		"", //JP_TRIGGER
		"【エントリー】1枚ドローする。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaスターターデッキST11〈コキュートス〉" //PRODUCT
		],
	[
		"ST11-007", //ID
		"img/card/ST11-007.png", //SRC
		"最後の希望 ロエン", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"3", //COST
		"C", //RARE
		"3000", //POWER
		"1", //HIT
		"エフェクト / 終末の求道者対敵部隊", //BELONG
		"パッシブ", //KEYWORD
		"", //JP_TRIGGER
		"【パッシブ】フィールドにある【ディフェンダー】を持つ自分のユニット全てのパワー+1500。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaスターターデッキST11〈コキュートス〉" //PRODUCT
		],
	[
		"ST11-008", //ID
		"img/card/ST11-008.png", //SRC
		"悪魔の娘 セイル", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"3", //COST
		"C", //RARE
		"4000", //POWER
		"1", //HIT
		"エフェクト / ゲナール", //BELONG
		"ガーディアン", //KEYWORD
		"", //JP_TRIGGER
		"【ガーディアン】**防壁[1]**(隣のレーンの相手のユニットが攻撃する場合、自分の手札を1枚選んでトラッシュしたなら、このユニットでその攻撃を防御する)。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaスターターデッキST11〈コキュートス〉" //PRODUCT
		],
	[
		"ST11-009", //ID
		"img/card/ST11-009.png", //SRC
		"明月 キュウビ", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"3", //COST
		"R", //RARE
		"3500", //POWER
		"1", //HIT
		"エフェクト / 西風閣", //BELONG
		"アクティブ, ガーディアン, バフ", //KEYWORD
		"【トリガー】／このカードを自分の手札に加える。", //JP_TRIGGER
		"【?버프1】【アクティブ：メイン】自分のスキルゾーンにあるスキルが1枚以上の場合、フィールドにある自分のユニット全ては相手のターンが終わるまで「【ディフェンダー】この防御が終わるまでパワー+2000」を得る。<br>【ガーディアン】**防壁[1]**(隣のレーンの相手のユニットが攻撃する場合、自分の手札を1枚選んでトラッシュしたなら、このユニットでその攻撃を防御する)。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaスターターデッキST11〈コキュートス〉" //PRODUCT
		],
	[
		"ST11-010", //ID
		"img/card/ST11-010.png", //SRC
		"大主教代行 ミカエラ", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"4", //COST
		"C", //RARE
		"3500", //POWER
		"2", //HIT
		"エフェクト / アクライト教団", //BELONG
		"ディフェンダー, アクティブ, バフ", //KEYWORD
		"", //JP_TRIGGER
		"【?버프1】【アクティブ：メイン】自分のスキルゾーンにあるスキルが1枚以上の場合、フィールドにあるヒットが1以下の相手のユニットを1枚選ぶ。そのユニットは相手のターンが終わるまで攻撃できない。<br>【ディフェンダー】この防御が終わるまでパワー+2000。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaスターターデッキST11〈コキュートス〉" //PRODUCT
		],
	[
		"ST11-011", //ID
		"img/card/ST11-011.png", //SRC
		"空間の魔女 エクリプス", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"5", //COST
		"SR", //RARE
		"6000", //POWER
		"2", //HIT
		"エフェクト / シュタインの塔", //BELONG
		"アクティブ, ガーディアン, バフ", //KEYWORD
		"", //JP_TRIGGER
		"【?버프1】【アクティブ：メイン】自分のスキルゾーンにあるスキルが1枚以上の場合、フィールドにある自分のユニット全ては相手のターンが終わるまでパワー+2000。<br>【ガーディアン】**防壁[2]**(隣のレーンの相手のユニットが攻撃する場合、自分の手札を2枚選んでトラッシュしたなら、このユニットでその攻撃を防御する)。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaスターターデッキST11〈コキュートス〉" //PRODUCT
		],
	[
		"ST11-012", //ID
		"img/card/ST11-012.png", //SRC
		"使徒 モルフェア", //NAME
		"ユニット", //TYPE
		"波濤", //ELEMENT
		"5", //COST
		"SR", //RARE
		"3000", //POWER
		"2", //HIT
		"エフェクト / コキュートス", //BELONG
		"アタッカー, アクティブ, バフ", //KEYWORD
		"【トリガー】／このカードをトラッシュする。フィールドにある一番低いコストを持つ相手のユニットを1枚選んで、そのユニットと装備しているアイテム全てを持ち主の手札に戻す。", //JP_TRIGGER
		"【?버프1】【アクティブ：メイン】自分のスキルゾーンにあるスキルが1枚以上の場合、相手のターンが終わるまで【アタッカー】**突破[コスト4以下](**コスト4以下の相手のユニットはこのユニットの攻撃を防御できない)を得る。<br>【アタッカー】**潜入[1]**(このユニットの攻撃を相手のユニットに防御されなかった場合、1枚ドローする)。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaスターターデッキST11〈コキュートス〉" //PRODUCT
		],
	[
		"ST11-013", //ID
		"img/card/ST11-013.png", //SRC
		"テラドレイン", //NAME
		"スキル", //TYPE
		"波濤", //ELEMENT
		"0", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"フィールドにある自分のユニットを1枚選び、相手のターンが終わるまでパワー+1000。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaスターターデッキST11〈コキュートス〉" //PRODUCT
		],
	[
		"ST11-014", //ID
		"img/card/ST11-014.png", //SRC
		"アクアブレイク", //NAME
		"スキル", //TYPE
		"波濤", //ELEMENT
		"3", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"2枚ドローする。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaスターターデッキST11〈コキュートス〉" //PRODUCT
		],
	[
		"ST11-015", //ID
		"img/card/ST11-015.png", //SRC
		"月夜狐談", //NAME
		"スキル", //TYPE
		"波濤", //ELEMENT
		"4", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"自分のトラッシュゾーンからユニットカードを1枚選んで手札に加える。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaスターターデッキST11〈コキュートス〉" //PRODUCT
		],
	[
		"ST11-016", //ID
		"img/card/ST11-016.png", //SRC
		"ブラック・オーダー", //NAME
		"スキル", //TYPE
		"波濤", //ELEMENT
		"4", //COST
		"R", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"", //KEYWORD
		"【トリガー】／このカードをトラッシュする。自分のトラッシュゾーンから自分のリーダーレベル以下のコストを持つユニットカードを1枚選んで自分の手札に加える。", //JP_TRIGGER
		"フィールドにある相手のユニットを1枚選ぶ。そのユニットはこのターンが終わるまで攻撃を防御できない。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaスターターデッキST11〈コキュートス〉" //PRODUCT
		],
	[
		"ST11-017", //ID
		"img/card/ST11-017.png", //SRC
		"毒蛇の手", //NAME
		"アイテム", //TYPE
		"波濤", //ELEMENT
		"1", //COST
		"C", //RARE
		"", //POWER
		"", //HIT
		"", //BELONG
		"アクティブ", //KEYWORD
		"【トリガー】／このカードをトラッシュする。フィールドにある一番低いコストを持つ相手のユニットを1枚選んで、そのユニットと装備しているアイテム全てを持ち主の手札に戻す。", //JP_TRIGGER
		"【装備条件：なし】<br><br>【アクティブ：メイン】1枚ドローする。その後、相手は1枚ドローする。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"ブラウンダスト2 NivelArenaスターターデッキST11〈コキュートス〉" //PRODUCT
		],
	[
		"PR01-001", //ID
		"img/card/PR01-001.png", //SRC
		"養護教諭 ユルハ", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"2", //COST
		"P", //RARE
		"3000", //POWER
		"1", //HIT
		"エフェクト / ナタロン学園", //BELONG
		"エントリー, アクティブ", //KEYWORD
		"【トリガー】／このカードをトラッシュする。自分のトラッシュゾーンから《ナタロン学園》を持つユニットカードを1枚選んで手札に加える。", //JP_TRIGGER
		"【エントリー】フィールドにある他の自分のユニットを1枚選び、このターンが終わるまでパワー+3000。そのユニットが持つ【アクティブ：メイン】効果を1つ選んで発動できる。<br>【アクティブ：メイン】このユニットのパワーによって以下の効果の内1つを選ぶ。<br>・6000以上: フィールドにある相手のユニットを1枚選び、このターンが終わるまでパワー-3000。<br>・9000以上: フィールドにある他の自分のユニットを1枚選んでトラッシュする。その後、自分のトラッシュゾーンからそのユニットとカード名が異なる〈養護教諭 ユルハ〉以外の《ナタロン学園》を持つユニットカードを1枚選んで空いている自分のユニットゾーンにサイズを無視して配置する。そのユニットはこのターンが終わるまでパワー+3000、ヒット+1。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"エピックセブン NivelArenaプロモーションパック 2026 PR01" //PRODUCT
		],
	[
		"PR01-002", //ID
		"img/card/PR01-002.png", //SRC
		"夏休みのシャルロッテ", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"2", //COST
		"P", //RARE
		"3000", //POWER
		"1", //HIT
		"エフェクト / サマースペシャル", //BELONG
		"エントリー", //KEYWORD
		"", //JP_TRIGGER
		"【エントリー】1枚ドローし、自分の手札を1枚選んでトラッシュできる。この効果で《サマースペシャル》を持つカードをトラッシュした場合、相手のターンが終わるまで自分の効果でダメージゾーンにあるカードを数える時、自分のダメージゾーンにそのカードのコスト分カードが多くあるものとして扱う。自分のダメージゾーンにあるカードの枚数によって以下の効果を全て選ぶ。<br>・8枚以上: 1枚ドローする。<br>・10枚以上: このターンが終わるまでパワー+3000、ヒット+1。<br>・12枚以上: 自分のリーダーの【覚醒】効果を発動する。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"エピックセブン NivelArenaプロモーションパック 2026 PR01" //PRODUCT
		],
	[
		"PR01-003", //ID
		"img/card/PR01-003.png", //SRC
		"快速の旗手 セクレット", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"3", //COST
		"P", //RARE
		"2000", //POWER
		"1", //HIT
		"エフェクト / ナタロン学園", //BELONG
		"エントリー, アクティブ", //KEYWORD
		"", //JP_TRIGGER
		"【エントリー】フィールドにある他の自分のユニットを1枚選び、このターンが終わるまでパワー+3000。そのユニットが持つ【アクティブ：メイン】効果を1つ選んで発動できる。<br>【アクティブ：メイン】このユニットのパワーによって以下の効果の内1つを選ぶ。<br>・5000以上: フィールドにある《ナタロン学園》を持つ他の自分のユニットを1枚選ぶ。そのユニットはこのターンが終わるまで「【アタッカー】このユニットのヒットが対向ユニットより高い場合、この攻撃終了後に続けて更に1度攻撃できる」を得る。<br>・8000以上: フィールドにある《ナタロン学園》を持つ自分のユニットを2枚まで選び、このターンが終わるまで【アタッカー】**貫通[1]**を得てパワー+3000。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"エピックセブン NivelArenaプロモーションパック 2026 PR01" //PRODUCT
		],
	[
		"PR01-004", //ID
		"img/card/PR01-004.png", //SRC
		"海辺のヴェローナ", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"4", //COST
		"P", //RARE
		"4000", //POWER
		"2", //HIT
		"エフェクト / サマースペシャル", //BELONG
		"パッシブ", //KEYWORD
		"", //JP_TRIGGER
		"【パッシブ】フィールドにある自分のユニット全ては自分のダメージゾーンにあるカードの枚数によって以下の効果を全て得る。<br>・4枚以上:【アタッカー】**略奪[1]。**<br>・8枚以上:【アタッカー】**貫通[1]。**<br>・12枚以上: パワー+3000、ヒット+1。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"エピックセブン NivelArenaプロモーションパック 2026 PR01" //PRODUCT
		],
	[
		"PR01-005", //ID
		"img/card/PR01-005.png", //SRC
		"アキ", //NAME
		"ユニット", //TYPE
		"炎", //ELEMENT
		"5", //COST
		"P", //RARE
		"5000", //POWER
		"2", //HIT
		"エフェクト / 継承者", //BELONG
		"エントリー, パッシブ", //KEYWORD
		"【トリガー】／このカードをトラッシュする。自分のトラッシュゾーンから《継承者》を持つユニットカードを1枚選んで手札に加える。", //JP_TRIGGER
		"【パッシブ】自分のスキルゾーンにある《聖約》を持つスキルより低いコストと《継承者》を持つ自分のユニット全てのパワー+2000、ヒット+1。<br>【エントリー】自分の手札を1枚選んでトラッシュする。その後、フィールドにある《継承者》を持つ他の自分のユニットを1枚選ぶ。そのユニットはこのターンが終わるまで以下の効果の内1つを選んで得る。そのユニットがコスト0の場合、全てを選ぶことができる。<br>・【アタッカー】**デュエリスト。**<br>・【アタッカー】相手のユニットがこのユニットの攻撃を防御した場合、相手に1ダメージを与える。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"エピックセブン NivelArenaプロモーションパック 2026 PR01" //PRODUCT
		],
	[
		"PR01-006", //ID
		"img/card/PR01-006.png", //SRC
		"封炎の儀式", //NAME
		"スキル", //TYPE
		"炎", //ELEMENT
		"2", //COST
		"P", //RARE
		"", //POWER
		"", //HIT
		"聖約", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"自分はこのターンが終わるまで《聖約》を持つスキルを発動できない。フィールドにある自分のユニットを1枚選ぶ。そのユニットはこのターンが終わるまで【アタッカー】**貫通[1]**と「【アタッカー】1枚ドローする」を得る。フィールドにある《継承者》を持つ自分のユニットを1枚選ぶ。そのユニットはこのターンが終わるまでコストが0になる。その後、1枚ドローする。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"エピックセブン NivelArenaプロモーションパック 2026 PR01" //PRODUCT
		],
	[
		"PR01-007", //ID
		"img/card/PR01-007.png", //SRC
		"バッドキャット アーミン", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"2", //COST
		"P", //RARE
		"2500", //POWER
		"1", //HIT
		"エフェクト / ランウェイファイター", //BELONG
		"エグジット, パッシブ", //KEYWORD
		"", //JP_TRIGGER
		"【パッシブ】フィールドにある他の自分のユニットがトラッシュされた場合、1枚ドローする。<br>【エグジット】フィールドにある相手のユニットを1枚選び、このターンが終わるまでパワー-2000。このユニットが自分の効果でトラッシュされ、自分のターンなら、この効果をこのターン中にフィールドから効果でトラッシュされた他の自分のユニットの枚数分、更に処理する。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"エピックセブン NivelArenaプロモーションパック 2026 PR01" //PRODUCT
		],
	[
		"PR01-008", //ID
		"img/card/PR01-008.png", //SRC
		"ユピネ：春色のつぼみ", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"2", //COST
		"P", //RARE
		"3000", //POWER
		"1", //HIT
		"エフェクト / 龍の谷", //BELONG
		"エントリー, パッシブ", //KEYWORD
		"", //JP_TRIGGER
		"【エントリー】自分のダメージゾーンに《龍の谷》を持つカードが5枚以上あるなら、自分のトラッシュゾーンからカードを1枚選んで手札に加える。8枚以上あるなら、代わりに自分のダメージゾーンからカードを1枚選んで手札に加えることができる。<br>【パッシブ】自分のターンの間、自分のダメージゾーンにある《龍の谷》を持つカード1枚につき、パワー+1000。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"エピックセブン NivelArenaプロモーションパック 2026 PR01" //PRODUCT
		],
	[
		"PR01-009", //ID
		"img/card/PR01-009.png", //SRC
		"悲嘆のロゼ", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"4", //COST
		"P", //RARE
		"5000", //POWER
		"2", //HIT
		"エフェクト / 酷寒の日々", //BELONG
		"エントリー", //KEYWORD
		"", //JP_TRIGGER
		"【エントリー】自分のデッキの上からカードを3枚公開する。その中のカードを1枚選んでダメージゾーンに置き、残りはトラッシュする。その後、このターンの終了時、ダメージゾーンから他のカードを1枚選んでトラッシュできる。この効果でダメージゾーンに置いたカードが《龍の谷》を持つ場合、更にダメージゾーンから他のカードを1枚選んでトラッシュできる。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"エピックセブン NivelArenaプロモーションパック 2026 PR01" //PRODUCT
		],
	[
		"PR01-010", //ID
		"img/card/PR01-010.png", //SRC
		"ヘカテ", //NAME
		"ユニット", //TYPE
		"嵐", //ELEMENT
		"4", //COST
		"P", //RARE
		"5000", //POWER
		"2", //HIT
		"エフェクト / 外部の地", //BELONG
		"エグジット", //KEYWORD
		"", //JP_TRIGGER
		"【エグジット】効果でトラッシュされた場合、自分のトラッシュゾーンからコスト3以下のユニットカードを1枚選んで空いている自分のユニットゾーンにサイズを無視して配置できる。自分のターンなら、更に手札を2枚選んでトラッシュできる。その後、この効果をもう1度だけ処理する。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"エピックセブン NivelArenaプロモーションパック 2026 PR01" //PRODUCT
		],
	[
		"PR01-011", //ID
		"img/card/PR01-011.png", //SRC
		"生命のゆりかご", //NAME
		"スキル", //TYPE
		"嵐", //ELEMENT
		"3", //COST
		"P", //RARE
		"", //POWER
		"", //HIT
		"ホムンクルス", //BELONG
		"", //KEYWORD
		"【トリガー】／このカードをトラッシュする。自分のトラッシュゾーンから《ホムンクルス》を持つスキルカードを1枚選んで手札に加える。", //JP_TRIGGER
		"自分のデッキの上からカードを4枚公開する。その中の《ホムンクルス》を持ち、カード名が異なるユニットカードを3枚選んで空いている自分のユニットゾーンにサイズを無視して配置し、残りはトラッシュする。この効果で配置したユニット全てはこのターンが終わるまで「【パッシブ】このユニットのヒット1につき、パワー+1000。このターンの終了時、このユニットをトラッシュする」を得る。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"エピックセブン NivelArenaプロモーションパック 2026 PR01" //PRODUCT
		],
	[
		"PR01-012", //ID
		"img/card/PR01-012.png", //SRC
		"アラバストロン", //NAME
		"スキル", //TYPE
		"嵐", //ELEMENT
		"3", //COST
		"P", //RARE
		"", //POWER
		"", //HIT
		"ホムンクルス", //BELONG
		"", //KEYWORD
		"", //JP_TRIGGER
		"自分のトラッシュゾーンから【アタッカー】を持つユニットカードを1枚選んで空いている自分のユニットゾーンにサイズを無視して配置し、このターンが終わるまでパワー+2000。このターンの終了時、そのユニットをトラッシュする。その後、1枚ドローする。", //JP_TEXT
		"", //TW_TRIGGER
		"", //TW_TEXT
		"エピックセブン NivelArenaプロモーションパック 2026 PR01" //PRODUCT
		]
	]
