// 禁止・制限カード (日版公式: http://nivelarena.jp/bbs/board.php?bo_table=rule&wr_id=18  2026年7月16日適用)
// 制限カード(n): 識別番号が同じカードをデッキに n 枚まで (一般は3枚まで)。禁止カード / 禁止ペアは現時点でなし
const LIMIT_LIST = {
	"BT03-041": 1	// ミハラ：ボンディングチェーン
};
function copyLimitOf(c){ return (typeof LIMIT_LIST !== 'undefined' && LIMIT_LIST[c[ID]]) || 3; }
