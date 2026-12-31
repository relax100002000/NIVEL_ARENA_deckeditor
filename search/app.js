/* NIVEL ARENA カード検索 — 統一規則：沒選＝不限制、選了＝只要這些；同組 OR、跨組 AND */
'use strict';
(function(){
var LANG_KEY = 'nasearch_lang', THEME_KEY = 'nasearch_theme', PAGE_SIZE = 60, CMT = '_NAcomment';
var results = [], shown = 0, currentIdx = -1;
function el(id){ return document.getElementById(id); }
function lang(){ return localStorage.getItem(LANG_KEY) || 'JP'; }
function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
function norm(s){ return String(s).normalize('NFKC').toUpperCase(); }
function img(p){ return '../' + p; }

/* ===== 每張卡預先算好各條件組的值 ===== */
var TYPE_KINDS = ['ベース','エフェクト','ユニーク'];
function typeGroup(t){ return String(t).replace(/[\s\/]+$/, '').split(' ')[0]; }   // 「ユニット /」→ ユニット
function splitList(s, sep){ return String(s).split(sep).map(function(x){ return x.trim(); }).filter(Boolean); }
function setKey(id){ return id.split('-')[0]; }
var ALT = (typeof ALT_ART !== 'undefined') ? ALT_ART : {};
var CARDS = cardData.map(function(c, i){
	var T = typeGroup(c[TYPE]), bel = splitList(c[BELONG], '/'), isLeader = T == 'リーダー';
	return {
		c: c, idx: i,
		v: {
			type: [T],
			element: c[ELEMENT] ? [c[ELEMENT]] : [],
			cost: c[COST] !== '' ? [c[COST]] : [],
			hit: c[HIT] !== '' ? [c[HIT]] : [],
			keyword: splitList(c[KEYWORD], /[、,]/),
			trigger: isLeader ? [] : [c[JP_TRIGGER] ? 'トリガーあり' : 'トリガーなし'],
			kind: bel.filter(function(b){ return TYPE_KINDS.indexOf(b) != -1; }),
			belong: bel.filter(function(b){ return TYPE_KINDS.indexOf(b) == -1; }),
			set: [setKey(c[ID])]
		},
		power: c[POWER] !== '' ? +c[POWER] : null,
		cost: c[COST] !== '' ? +c[COST] : null,
		hay: {}
	};
});

/* ===== 條件組定義 ===== */
function ordered(pref, all){ return pref.filter(function(v){ return all.indexOf(v) != -1; }).concat(all.filter(function(v){ return pref.indexOf(v) == -1; })); }
function allValues(key){ var a = []; CARDS.forEach(function(x){ x.v[key].forEach(function(v){ if(a.indexOf(v) == -1) a.push(v); }); }); return a; }
var SET_NAME = {};
cardData.forEach(function(c){ var k = setKey(c[ID]); if(!SET_NAME[k] && c[PRODUCT]) SET_NAME[k] = c[PRODUCT]; });
var SET_ORDER = allValues('set').sort(function(a, b){
	var pa = a.slice(0, 2), pb = b.slice(0, 2), na = +a.replace(/\D/g, ''), nb = +b.replace(/\D/g, '');
	return pa == pb ? nb - na : (pa < pb ? -1 : 1);
});
var ELEM_CLASS = {'炎':'e-red','大地':'e-green','嵐':'e-violet','波濤':'e-blue','稲妻':'e-yellow'};
var ELEM_ICON = {'炎':'ico_red_m.jpg','大地':'ico_green_m.jpg','嵐':'ico_violet_m.jpg','波濤':'ico_blue.jpg','稲妻':'ico_yellow.jpg'};
var KW_PREF = ['エントリー','アタッカー','ディフェンダー','エグジット','パッシブ','アクティブ','レベルリンク','戦線維持','ガーディアン','アームド','クレジット','エスケープ','ミックス','バフ','チェイン'];
var KW_ICON = {'エントリー':'ico_ent.png','アタッカー':'ico_atc.png','ディフェンダー':'ico_dfd.png','エグジット':'ico_exit.png','パッシブ':'ico_psv.png','アクティブ':'ico_active.png','ガーディアン':'ico_gud.png','アームド':'ico_amd.png','ミックス':'ico_mix.gif','エスケープ':'ico_escape.gif'};
var labelHtmlE = {}, labelHtmlK = {};
Object.keys(ELEM_ICON).forEach(function(k){ labelHtmlE[k] = '<img src="' + img('img/' + ELEM_ICON[k]) + '" alt="">' + k; });
Object.keys(KW_ICON).forEach(function(k){ labelHtmlK[k] = '<img src="' + img('img/' + KW_ICON[k]) + '" alt="">' + k; });
function numSort(a, b){ return +a - +b; }

function typesSel(){ return state.sel.type; }
function typeAllows(list){ var s = typesSel(); return !s.length || s.some(function(t){ return list.indexOf(t) != -1; }); }

var FACETS = [
	{key:'type', label:'カード種類', values:['リーダー','ユニット','スキル','アイテム']},
	{key:'element', label:'属性', values:['炎','大地','嵐','波濤','稲妻'], elemMode:true, labelHtml:labelHtmlE},
	{key:'cost', label:'コスト', values: allValues('cost').sort(numSort), show:function(){ return typeAllows(['ユニット','スキル','アイテム']); }, ctx:'ユニット・スキル・アイテム'},
	{key:'hit', label:'ヒット', values: allValues('hit').sort(numSort), show:function(){ return typeAllows(['ユニット']); }, ctx:'ユニット'},
	{key:'power', label:'パワー', range:true, show:function(){ return typeAllows(['ユニット']); }, ctx:'ユニット'},
	{key:'keyword', label:'キーワード', values: ordered(KW_PREF, allValues('keyword')), scroll:true, labelHtml:labelHtmlK, modal:'km'},
	{key:'trigger', label:'トリガー', values:['トリガーあり','トリガーなし'], show:function(){ return typeAllows(['ユニット','スキル','アイテム']); }, ctx:'リーダー以外'},
	{key:'kind', label:'種別', values: TYPE_KINDS, show:function(){ return typeAllows(['ユニット']); }, ctx:'ベース・エフェクト・ユニーク'},
	{key:'belong', label:'所属', values: allValues('belong'), scroll:true, modal:'bm'},
	{key:'set', label:'商品', values: SET_ORDER, scroll:true, labelOf:function(v){ return esc(v) + (SET_NAME[v] ? ' <small>' + esc(SET_NAME[v]) + '</small>' : ''); }}
];
/* ===== 稀有度（只在搜尋頁）：沒勾＝每張卡只顯示最低版本（同原本）；勾了＝搜尋結果改列出所選稀有度的各個版本（異圖各自一格） ===== */
function variantsOf(c){
	var list = [{rarity: c[RARE]}];
	(ALT[c[ID]] || []).forEach(function(a){ list.push({src: a[1], rarity: a[2]}); });
	return list;
}
var RARITY_ORDER = ["C", "R", "SR", "UR", "L", "SPR", "SPL", "P"];
CARDS.forEach(function(x){
	x.vars = variantsOf(x.c).filter(function(r){ return r; });
	if(x.vars.length) x.vars[0].base = true;
	x.v.rarity = [];
	x.vars.forEach(function(r){ if(r.rarity && x.v.rarity.indexOf(r.rarity) == -1) x.v.rarity.push(r.rarity); });
});
(function(){
	var f = {key:'rarity', label:'稀有度', values: ordered(RARITY_ORDER, allValues('rarity')), scroll: allValues('rarity').length > 12};
	var at = FACETS.map(function(f){ return f.key; }).indexOf("set");
	if(at >= 0) FACETS.splice(at, 0, f); else FACETS.push(f);
})();
function variantRow(c, r){
	var row = c.slice();
	if(r.id) row[ID] = r.id;   // 有獨立卡號的異圖用自己的卡號；沒有的維持原卡號、只換卡圖
	if(r.src != null) row[SRC] = r.src;
	if(typeof RARE !== 'undefined') row[RARE] = r.rarity;
	row.baseId = c[ID];
	return row;
}
function expandRarity(out){
	var sel = state.sel.rarity;
	if(!sel || !sel.length) return out;
	var res = [];
	out.forEach(function(x){
		x.vars.forEach(function(r){
			if(sel.indexOf(r.rarity) == -1) return;
			res.push(r.base ? x : Object.assign({}, x, {c: variantRow(x.c, r), variant: true}));
		});
	});
	return res;
}
var MODE_HINT = {any:'任一：具有任一個所選項目即可。', all:'全部：所選項目都要有，可以多出其他項目。', exact:'完全一致：剛好就是所選項目，不能多也不能少。'};
function facet(key){ return FACETS.filter(function(f){ return f.key == key; })[0]; }
function visible(f){ return !f.show || f.show(); }

/* ===== 狀態（同步到網址） ===== */
var state = {q:'', sel:{}, mode:{keyword:'any', belong:'any'}, range:{power:[null,null]}, sort:'id', dir:1};
FACETS.forEach(function(f){ if(!f.range) state.sel[f.key] = []; });

function toURL(){
	var p = new URLSearchParams();
	if(state.q) p.set('q', state.q);
	FACETS.forEach(function(f){
		if(f.range){ var r = state.range[f.key]; if(r[0] != null || r[1] != null) p.set(f.key, (r[0] != null ? r[0] : '') + '~' + (r[1] != null ? r[1] : '')); }
		else if(state.sel[f.key].length) p.set(f.key, state.sel[f.key].join(','));
	});
	FACETS.forEach(function(f){ if(f.modal && state.mode[f.key] != 'any') p.set(f.modal, state.mode[f.key]); });
	if(state.sort != 'id') p.set('sort', state.sort);
	if(state.dir < 0) p.set('dir', 'desc');
	var s = p.toString();
	history.replaceState(history.state, '', location.pathname + (s ? '?' + s : ''));
}
function fromURL(){
	var p = new URLSearchParams(location.search);
	state.q = p.get('q') || '';
	FACETS.forEach(function(f){
		var v = p.get(f.key); if(!v) return;
		if(f.range){ var m = v.split('~'); state.range[f.key] = [m[0] ? +m[0] : null, m[1] ? +m[1] : null]; }
		else state.sel[f.key] = v.split(',').filter(function(x){ return f.values.indexOf(x) != -1; });
	});
	FACETS.forEach(function(f){ if(f.modal){ var mv = p.get(f.modal); state.mode[f.key] = (mv == 'all' || mv == 'exact') ? mv : 'any'; } });
	state.sort = p.get('sort') || 'id';
	state.dir = p.get('dir') == 'desc' ? -1 : 1;
}

/* ===== 關鍵字＋語法（類 Scryfall） =====
 * 一般字：空格＝且、-字＝排除、"片語"
 * 欄位：名:/name:/n:  文:/o:/text:  ID:  註:/memo:
 * 屬性 e：炎/大地/嵐/波濤/稲妻（或 r g v b y）  e:炎  e!=炎
 * 數值 cost / pow / hit：= : > >= < <=
 * t:ユニット / t:エフェクト（種類＋所屬）  s:BT01（商品）  k:エントリー（キーワード）  b:テトラ（所屬）
 * is:/has: trigger notrigger
 */
var FIELD_ALIAS = {'名':'name','NAME':'name','N':'name','文':'text','TEXT':'text','O':'text','ID':'id','註':'memo','MEMO':'memo'};
var ELEM_WORD = {'R':'炎','炎':'炎','G':'大地','大地':'大地','V':'嵐','嵐':'嵐','B':'波濤','波濤':'波濤','Y':'稲妻','稲妻':'稲妻'};
var KEY_ALIAS = {'E':'element','ELEMENT':'element','属性':'element','COST':'cost','POW':'power','POWER':'power','P':'power','HIT':'hit','H':'hit',
	'T':'type','TYPE':'type','S':'set','SET':'set','K':'keyword','KW':'keyword','KEYWORD':'keyword','B':'belong','BELONG':'belong','IS':'is','HAS':'is'};
function numCompare(op, v, n){
	if(v == null || isNaN(v)) return false;
	if(op == ':' || op == '=') return v == n;
	if(op == '!=') return v != n;
	if(op == '>') return v > n; if(op == '>=') return v >= n;
	if(op == '<') return v < n; if(op == '<=') return v <= n;
	return false;
}
function buildSyntax(key, op, val){
	var k = KEY_ALIAS[norm(key)];
	if(!k) return null;
	var w = norm(val);
	if(k == 'element'){ var e = ELEM_WORD[w]; if(!e || (op != ':' && op != '=' && op != '!=')) return null; return function(x){ var h = x.c[ELEMENT] == e; return op == '!=' ? !h : h; }; }
	if(k == 'cost' || k == 'power' || k == 'hit'){
		var n = +val; if(isNaN(n) || val === '') return null;
		return function(x){ var v = k == 'cost' ? x.cost : k == 'hit' ? (x.c[HIT] === '' ? null : +x.c[HIT]) : x.power; return numCompare(op, v, n); };
	}
	if(op != ':' && op != '=') return null;
	if(k == 'type') return function(x){ return norm(x.c[TYPE] + '/' + x.c[BELONG]).indexOf(w) != -1; };
	if(k == 'set') return function(x){ return x.v.set[0].toUpperCase() == w || norm(x.c[ID]).indexOf(w) == 0; };
	if(k == 'keyword') return function(x){ return x.v.keyword.some(function(s){ return norm(s).indexOf(w) != -1; }); };
	if(k == 'belong') return function(x){ return x.v.belong.concat(x.v.kind).some(function(s){ return norm(s).indexOf(w) != -1; }); };
	if(k == 'is'){
		var IS = {'TRIGGER': function(x){ return x.v.trigger[0] == 'トリガーあり'; }, 'NOTRIGGER': function(x){ return x.v.trigger[0] == 'トリガーなし'; }};
		IS['トリガー'] = IS.TRIGGER;
		return IS[w] || null;
	}
	return null;
}
function parseQuery(q){
	var out = [], re = /(-?)(?:"([^"]*)"|(\S+))/g, m;
	while((m = re.exec(q))){
		var neg = m[1] == '-';
		if(m[2] != null){ var ph = norm(m[2]); if(ph) out.push({neg: neg, field: null, word: ph}); continue; }
		var tok = m[3];
		var sm = tok.match(/^([^\s:：=<>!]+)(>=|<=|!=|=|:|：|>|<)(.+)$/);
		if(sm){
			var op = sm[2] == '：' ? ':' : sm[2], val = sm[3].replace(/^"|"$/g, '');
			var test = buildSyntax(sm[1], op, val);
			if(test){ out.push({neg: neg, test: test}); continue; }
			var field = (op == ':') ? FIELD_ALIAS[norm(sm[1])] : null;
			if(field){ out.push({neg: neg, field: field, word: norm(val)}); continue; }
		}
		var word = norm(tok);
		if(word) out.push({neg: neg, field: null, word: word});
	}
	return out;
}
function bodyOf(c, lg){ return lg == 'TW' && c[TW_TEXT] ? c[TW_TEXT] : c[JP_TEXT]; }
function trigOf(c, lg){ return lg == 'TW' && c[TW_TRIGGER] ? c[TW_TRIGGER] : c[JP_TRIGGER]; }
function hay(x, field, lg, comments){
	var c = x.c;
	if(field == 'name') return norm(c[NAME]);
	if(field == 'id') return norm(c[ID]);
	if(field == 'memo') return norm(comments[c[ID]] || '');
	if(field == 'text') return x.hay['t' + lg] || (x.hay['t' + lg] = norm(bodyOf(c, lg) + '\u0001' + trigOf(c, lg)));
	var k = 'a' + lg;
	if(!x.hay[k]) x.hay[k] = norm([c[ID], c[NAME], c[TYPE], c[ELEMENT], c[BELONG], c[KEYWORD], trigOf(c, lg), bodyOf(c, lg), c[PRODUCT]].join('\u0001'));
	return x.hay[k] + '\u0001' + norm(comments[c[ID]] || '');
}
function textPass(x, terms, lg, comments){
	for(var i = 0; i < terms.length; i++){
		var t = terms[i], hit;
		if(t.test) hit = t.test(x);
		else hit = hay(x, t.field, lg, comments).indexOf(t.word) != -1;
		if(hit == t.neg) return false;
	}
	return true;
}

/* ===== 篩選（含各選項的張數） ===== */
function facetPass(f, x){
	if(f.range){
		var r = state.range[f.key], v = x[f.key];
		if(r[0] == null && r[1] == null) return true;
		if(v == null) return false;
		return (r[0] == null || v >= r[0]) && (r[1] == null || v <= r[1]);
	}
	var sel = state.sel[f.key];
	if(!sel.length) return true;
	var vals = x.v[f.key];
	if(f.modal && state.mode[f.key] == 'all') return sel.every(function(s){ return vals.indexOf(s) != -1; });
	if(f.modal && state.mode[f.key] == 'exact') return vals.length == sel.length && sel.every(function(s){ return vals.indexOf(s) != -1; });
	return sel.some(function(s){ return vals.indexOf(s) != -1; });
}
function isActive(f){
	if(!visible(f)) return false;
	if(f.range){ var r = state.range[f.key]; return r[0] != null || r[1] != null; }
	return state.sel[f.key].length > 0;
}
var counts = {};
function compute(){
	var terms = parseQuery(state.q), lg = lang(), comments = {};
	if(terms.length){ for(var k = 0; k < localStorage.length; k++){ var key = localStorage.key(k); if(key && key.slice(-CMT.length) == CMT) comments[key.slice(0, -CMT.length)] = localStorage.getItem(key) || ''; } }
	var act = FACETS.filter(isActive), out = [];
	counts = {}; FACETS.forEach(function(f){ counts[f.key] = {}; });
	function add(f, x){ if(f.range) return; x.v[f.key].forEach(function(v){ counts[f.key][v] = (counts[f.key][v] || 0) + 1; }); }
	CARDS.forEach(function(x){
		if(terms.length && !textPass(x, terms, lg, comments)) return;
		var fails = [];
		for(var i = 0; i < act.length && fails.length < 2; i++) if(!facetPass(act[i], x)) fails.push(act[i]);
		if(!fails.length){ out.push(x); FACETS.forEach(function(f){ add(f, x); }); }
		else if(fails.length == 1) add(fails[0], x);
	});
	var s = state.sort, d = state.dir;
	if(s != 'id' || d < 0){
		var key = {id:function(x){ return x.idx; }, cost:function(x){ return x.cost; }, power:function(x){ return x.power; }, name:function(x){ return x.c[NAME]; }}[s];
		out.sort(function(a, b){
			var va = key(a), vb = key(b);
			if(va == null && vb == null) return a.idx - b.idx;
			if(va == null) return 1; if(vb == null) return -1;
			var r = typeof va == 'string' ? va.localeCompare(vb, 'ja') : (va == vb ? 0 : va < vb ? -1 : 1);
			return r ? r * d : a.idx - b.idx;
		});
	}
	return expandRarity(out);
}

/* ===== 畫面 ===== */
function chipHtml(f, v){
	var on = state.sel[f.key].indexOf(v) != -1, n = counts[f.key][v] || 0;
	var label = f.labelHtml && f.labelHtml[v] ? f.labelHtml[v] : f.labelOf ? f.labelOf(v) : esc(v);
	var cls = 'chip' + (f.elemMode ? ' ' + ELEM_CLASS[v] : '') + (!n && !on ? ' zero' : '');
	return '<label class="' + cls + '"><input type="checkbox" data-f="' + f.key + '" value="' + esc(v) + '"' + (on ? ' checked' : '') + '><span>' + label + ' <span class="n">' + n + '</span></span></label>';
}
function renderFacets(){
	var scrolls = {}; document.querySelectorAll('#facets .chips.scroll').forEach(function(e){ scrolls[e.dataset.f] = e.scrollTop; });
	var html = '<div class="helpbox">每一組：<b>沒選＝不限制</b>，選了＝只要這些。同組任一符合，不同組要同時符合。數字＝符合其他條件、且具有該選項的張數（0 的選項會變淡）。<br>' +
		'<details><summary><b>搜尋框語法</b>（可和下方條件一起用）</summary>' +
		'空格＝且，<code>-字</code>＝排除，<code>"…"</code>＝片語；<code>名:</code> <code>文:</code> <code>ID:</code> <code>註:</code> 指定欄位<br>' +
		'<b>屬性</b> <code>e</code>：<code>e:炎</code> <code>e:大地</code> <code>e:嵐</code> <code>e:波濤</code> <code>e:稲妻</code>（也可用 r g v b y），<code>e!=炎</code> 排除<br>' +
		'<b>數值</b> <code>cost</code> <code>pow</code> <code>hit</code>：<code>= > >= < <=</code>，例 <code>cost<=2</code> <code>pow>=5000</code><br>' +
		'<code>t:ユニット</code> <code>t:エフェクト</code> 種類／所屬　<code>s:BT01</code> 商品　<code>k:エントリー</code> キーワード　<code>b:テトラ</code> 所屬　<code>r:SR</code> 稀有度<br>' +
		'<code>is:trigger</code> <code>is:notrigger</code>（前面加 <code>-</code> 為否定）</details></div>';
	FACETS.forEach(function(f){
		if(!visible(f)) return;
		var sub = f.ctx ? '<span class="sub">（' + f.ctx + '）</span>' : '';
		var clr = isActive(f) ? '<button data-clear="' + f.key + '">清除</button>' : '';
		html += '<div class="fgroup' + (f.ctx && typesSel().length ? ' ctx' : '') + '"><div class="hd"><h3>' + f.label + sub + '</h3>' + clr + '</div>';
		if(f.range){
			var r = state.range[f.key];
			html += '<div class="range"><input type="number" inputmode="numeric" data-r="' + f.key + '" data-i="0" placeholder="最小" value="' + (r[0] != null ? r[0] : '') + '">〜' +
				'<input type="number" inputmode="numeric" data-r="' + f.key + '" data-i="1" placeholder="最大" value="' + (r[1] != null ? r[1] : '') + '"></div>';
		} else {
			html += '<div class="chips' + (f.scroll ? ' scroll' : '') + '" data-f="' + f.key + '">' + f.values.map(function(v){ return chipHtml(f, v); }).join('') + '</div>';
			if(f.modal){ var md = state.mode[f.key]; html += '<div class="coloropts"><div class="seg small"><span class="seglabel">比對</span><button data-mf="' + f.key + '" data-mode="any" class="' + (md == 'any' ? 'on' : '') + '">任一</button><button data-mf="' + f.key + '" data-mode="all" class="' + (md == 'all' ? 'on' : '') + '">全部</button><button data-mf="' + f.key + '" data-mode="exact" class="' + (md == 'exact' ? 'on' : '') + '">完全一致</button></div></div>' + '<div class="note">' + MODE_HINT[md] + '</div>'; }
		}
		html += '</div>';
	});
	el('facets').innerHTML = html;
	document.querySelectorAll('#facets .chips.scroll').forEach(function(e){ if(scrolls[e.dataset.f]) e.scrollTop = scrolls[e.dataset.f]; });
}
function renderActive(){
	var html = '', n = 0;
	FACETS.forEach(function(f){
		if(!isActive(f)) return;
		var txt;
		if(f.range){ var r = state.range[f.key]; txt = (r[0] != null ? r[0] : '') + '〜' + (r[1] != null ? r[1] : ''); }
		else { var md = f.modal ? state.mode[f.key] : 'any'; txt = state.sel[f.key].map(esc).join(md == 'any' ? '／' : '＋') + (md == 'exact' ? ' のみ' : ''); }
		html += '<button class="achip" data-rm="' + f.key + '"><i>' + f.label + '</i><b>' + txt + '</b><span class="x">✕</span></button>'; n++;
	});
	if(n > 1) html += '<button class="achip clearall" id="chipClearAll">全部清除</button>';
	el('activeChips').innerHTML = html;
	var b = el('filterBadge'); b.hidden = !n; b.textContent = n;
}
function banCls(c){ return LIMIT_LIST[c[ID]] ? ' banned2' : ''; }
function cardTile(x, i){
	var c = x.c;
	var dn = deckCopies(c);
	return '<button class="card" data-idx="' + i + '"><div class="imgwrap' + banCls(c) + '"><img loading="lazy" decoding="async" src="' + esc(img(c[SRC])) + '" alt="">' + (dn ? '<span class="inDeck">×' + dn + '</span>' : '') + '</div>' +
		'<div class="cap"><div class="cid">' + esc(c[ID]) + '</div><div class="cname">' + esc(c[NAME]) + '</div></div></button>';
}
var RES = [];
function renderMore(){
	if(shown >= results.length) return;
	var end = Math.min(shown + PAGE_SIZE, results.length), html = '';
	for(var i = shown; i < end; i++) html += cardTile(RES[i], i);
	el('grid').insertAdjacentHTML('beforeend', html);
	shown = end;
}
function run(keepScroll){
	RES = compute();
	results = RES.map(function(x){ return x.c; });
	shown = 0;
	el('grid').innerHTML = results.length ? '' : '<div class="empty">沒有符合條件的卡片</div>';
	renderMore();
	el('count').textContent = results.length + ' / ' + cardData.length + ' 張';
	el('count2').textContent = results.length;
	el('sort').value = state.sort; el('dir').textContent = state.dir > 0 ? '↑' : '↓';
	renderActive();
	if(el('filterSheet').classList.contains('open')) renderFacets();
	toURL();
	if(!keepScroll) window.scrollTo(0, 0);
}
var timer = null;
function runLater(){ clearTimeout(timer); timer = setTimeout(run, 200); }

function clearFacet(key){ var f = facet(key); if(f.range) state.range[key] = [null, null]; else state.sel[key] = []; if(f.modal) state.mode[key] = 'any'; }
function clearAll(){ FACETS.forEach(function(f){ clearFacet(f.key); }); }

/* ===== 事件 ===== */
el('facets').addEventListener('change', function(e){
	var t = e.target;
	if(t.dataset.f){
		var s = state.sel[t.dataset.f], i = s.indexOf(t.value);
		if(t.checked && i == -1) s.push(t.value);
		if(!t.checked && i != -1) s.splice(i, 1);
		var f = facet(t.dataset.f); s.sort(function(a, b){ return f.values.indexOf(a) - f.values.indexOf(b); });
		run(true);
	} else if(t.dataset.r){
		state.range[t.dataset.r][+t.dataset.i] = t.value === '' ? null : +t.value;
		run(true);
	}
});
el('facets').addEventListener('click', function(e){
	var m = e.target.closest('[data-mode]'), c = e.target.closest('[data-clear]');
	if(m){ state.mode[m.dataset.mf] = m.dataset.mode; run(true); }
	if(c){ clearFacet(c.dataset.clear); run(true); }
});
el('activeChips').addEventListener('click', function(e){
	var b = e.target.closest('.achip'); if(!b) return;
	if(b.id == 'chipClearAll') clearAll(); else clearFacet(b.dataset.rm);
	run();
});
el('clearAll').addEventListener('click', function(){ clearAll(); run(true); });
el('q').addEventListener('input', function(){ state.q = this.value; el('searchbox').classList.toggle('has', !!this.value); runLater(); });
el('q').addEventListener('keydown', function(e){ if(e.key == 'Enter'){ this.blur(); run(); } });
el('clearText').addEventListener('click', function(){ el('q').value = state.q = ''; el('searchbox').classList.remove('has'); run(); });
el('sort').addEventListener('change', function(){ state.sort = this.value; state.dir = (this.value == 'power') ? -1 : 1; run(); });
el('dir').addEventListener('click', function(){ state.dir = -state.dir; run(); });
el('shareBtn').addEventListener('click', function(){
	var b = this;
	(navigator.clipboard ? navigator.clipboard.writeText(location.href) : Promise.reject()).then(function(){ b.textContent = '✓'; }, function(){ prompt('網址', location.href); }).then(function(){ setTimeout(function(){ b.textContent = '🔗'; }, 1200); });
});
el('filterBtn').addEventListener('click', function(){ renderFacets(); openSheet('filterSheet'); });
new IntersectionObserver(function(en){ if(en[0].isIntersecting) renderMore(); }, {rootMargin: '800px'}).observe(el('sentinel'));

var openStack = [];
function openSheet(id){ var s = el(id); if(!s.classList.contains('open')){ s.classList.add('open'); openStack.push(id); history.pushState({sheet: id}, '', location.href); document.body.style.overflow = 'hidden'; } }
function closeTop(){ var id = openStack.pop(); if(id) el(id).classList.remove('open'); if(!openStack.length) document.body.style.overflow = ''; }
window.addEventListener('popstate', closeTop);
document.querySelectorAll('[data-close]').forEach(function(b){ b.addEventListener('click', function(){ if(openStack.length) history.back(); }); });

function applyLang(){ document.querySelectorAll('#langSeg button').forEach(function(b){ b.classList.toggle('on', b.dataset.lang == lang()); }); }
document.querySelectorAll('#langSeg button').forEach(function(b){ b.addEventListener('click', function(){ localStorage.setItem(LANG_KEY, b.dataset.lang); applyLang(); run(true); }); });
function applyTheme(){ var t = localStorage.getItem(THEME_KEY); if(t) document.documentElement.dataset.theme = t; else delete document.documentElement.dataset.theme; }
el('themeBtn').addEventListener('click', function(){
	var dark = document.documentElement.dataset.theme ? document.documentElement.dataset.theme == 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
	localStorage.setItem(THEME_KEY, dark ? 'light' : 'dark'); applyTheme();
});

/* ===== 效果文字圖示（取自 ../js/function.js，圖片路徑改為 ../img/） ===== */
var JP_ICON_MAP = {
	"アタッカー": "ico_atc.png", "エントリー": "ico_ent.png", "アクティブ：メイン": "ico_atv_main.png",
	"アクティブ：アタック": "ico_atv_atc.gif", "アクティブ": "ico_active.png", "パッシブ": "ico_psv.png",
	"エグジット": "ico_exit.png", "ミックス": "ico_mix.gif", "エスケープ": "ico_escape.gif",
	"クレジット1": "ico_credit_1.gif", "クレジット2": "ico_credit_2.gif", "トリガー": "ico_trigger.png",
	"戦線構築": "ico_line.png", "誓約": "ico_vow.jpg", "覚醒": "ico_awk.jpg", "アームド": "ico_amd.png",
	"アームド：ユニーク": "ico_amd_uq.png", "ガーディアン": "ico_gud.png", "ディフェンダー": "ico_dfd.png"
};

var JP_LV_ICON = { "4": "gif", "6": "png", "7": "gif", "8": "gif", "9": "gif", "10": "png" };

function jp_icon_tag(file)
{
	return "<img class='icon_img' src='../img/" + file + "'></img>";
}

function jp_eq_icon(cond)
{
	var m;
	if(cond == "なし") return "ico_eq_none.png";
	if(cond == "エグジット") return "ico_eq_exit.png";
	if(m = cond.match(/^コスト(\d+)以上/))
	{
		if(m[1] == "3") return "ico_eq_3cost_more.png";
		if(m[1] == "4") return "ico_eq_4cost.png";
		if(m[1] == "5") return "ico_eq_5cost_more.png";
	}
	if(m = cond.match(/^コスト(\d+)以下/))
	{
		if(m[1] == "3") return "ico_eq_3cost.png";
		if(m[1] == "4") return "ico_eq_4cost_dw.png";
		if(m[1] == "6") return "ico_eq_6cost_dw.png";
	}
	if(/^ベース/.test(cond)) return "ico_eq_base.png";
	if(/^ガーディアン/.test(cond)) return "ico_eq_gud.png";
	if(/^ディフェンダー/.test(cond)) return "ico_eq_dfd.png";
	if(/^アームド/.test(cond)) return "ico_eq_amd.png";
	if(/^アタッカー/.test(cond)) return "ico_eq_att.png";
	if(/^ナタロン学園/.test(cond)) return "ico_eq_natal.png";
	if(/^夏スペシャル/.test(cond)) return "ico_eq_spsum.png";
	if(/아이템/.test(cond) || /^アイテム/.test(cond)) return "ico_eq_item.png";
	return "";
}

// 韓版新彈數的圖示 (scraper 輸出為 【?韓文alt】)
var KR_ALT_ICON = {
	"ex": "ico_ex.png", "ex1": "ico_ex1.png", "ex2": "ico_ex2.png", "ex3": "ico_ex3.png", "ex4": "ico_ex4.png", "ex8": "ico_ex8.png", "ex9": "ico_ex9.png",
	"커넥트": "ico_connect.png", "서포트": "ico_support.png", "스위치": "ico_switch.png", "룰 효과": "ico_star.png",
	"포지션: 센터": "ico_position_center.png", "포지션: 사이드": "ico_position_side.png",
	"버프": "ico_buff.png", "버프1": "ico_buff_1.png", "버프2": "ico_buff_2.png", "버프: 1": "ico_buff_1.png", "버프: 2": "ico_buff_2.png",
	"체인": "ico_chain.png", "체인2": "ico_chain_2.png", "체인3": "ico_chain_3.png", "체인: 2": "ico_chain_2.png", "체인: 3": "ico_chain_3.png",
	"레벨링크": "ico_lvlink.png", "크레딧": "ico_credit.png", "크레딧: 1": "ico_credit_1.png",
	"스트라이커를 가진 유닛": "ico_eq_striker.png", "EX를 가진 유닛": "ico_eq_ex.png", "원래 수치가 2 이상인 EX를 가진 유닛": "ico_eq_ex_point2.png",
	"광전사를 가진 유닛": "ico_eq_berserker.png", "어태커 관통을 가진 유닛": "ico_eq_att_pen.png", "디펜더 종결을 가진 유닛": "ico_eq_dfd_end.png",
	"디펜더나 가디언을 가진 유닛": "ico_eq_dfd_gud.png", "암드를 가지지 않은 유닛": "ico_eq_amd_not.png",
	"다른 스포츠용 장갑을 장착하지 않은 유닛": "ico_eq_not_glove.png", "다른 방수 디지털 시계를 장착하지 않은 유닛": "ico_eq_not_watch.png",
	"다른 교통안전 부적을 장착하지 않은 유닛": "ico_eq_not_amulet.png"
};

function jp_str_to_img(x)
{
	x = x.replace(/【\?([^】]+)】(<br><br>)?/g, function(all, a, br){
		var f = KR_ALT_ICON[a];
		if(!f) return all;
		return jp_icon_tag(f) + (/유닛$/.test(a) ? "<br><br>" : "");
	});
	x = x.replace(/【装備条件：([^】]*)】(<br><br>)?/g, function(all, cond, br){
		var f = jp_eq_icon(cond);
		return f ? jp_icon_tag(f) + "<br><br>" : all;
	});
	x = x.replace(/【レベルリンク：(\d+)】/g, function(all, n){
		return JP_LV_ICON[n] ? jp_icon_tag("ico_lv" + n + "_link." + JP_LV_ICON[n]) : all;
	});
	x = x.replace(/【([^】]+)】/g, function(all, k){
		return JP_ICON_MAP[k] ? jp_icon_tag(JP_ICON_MAP[k]) : all;
	});
	return x;
}

function str_to_img(x)
{
	x = jp_str_to_img(x);
	x = x.replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>");
	x = x.replace(/장착조건 없음/g, "<img class='icon_img' src='../img/ico_eq_none.png'></img>");
	x = x.replace(/장착 조건: 없음/g, "<img class='icon_img' src='../img/ico_eq_none.png'></img>");
	x = x.replace(/장착조건 엑시트/g, "<img class='icon_img' src='../img/ico_eq_exit.png'></img>");
	x = x.replace(/장착조건 4코스트이상/g, "<img class='icon_img' src='../img/ico_eq_4cost.png'></img>");
	x = x.replace(/장착 조건: 4코스트 이상인 유닛/g, "<img class='icon_img' src='../img/ico_eq_4cost.png'></img>");
	x = x.replace(/장착조건 4코스트이하/g, "<img class='icon_img' src='../img/ico_eq_4cost_dw.png'></img>");
	x = x.replace(/장착 조건: 3코스트 이하인 유닛/g, "<img class='icon_img' src='../img/ico_eq_3cost.png'></img>");
	x = x.replace(/장착 조건: 베이스를 가진 유닛/g, "<img class='icon_img' src='../img/ico_eq_base.png'></img>");
	x = x.replace(/장착 조건: 가디언을 가진 유닛/g, "<img class='icon_img' src='../img/ico_eq_gud.png'></img>");
	x = x.replace(/암드: 유니크/g, "<img class='icon_img' src='../img/ico_amd_uq.png'></img>");

	x = x.replace(/장착 조건: 디펜더를 가진 유닛/g, "<img class='icon_img' src='../img/ico_eq_dfd.png'></img>");
	x = x.replace(/장착 조건: 암드를 가진 유닛/g, "<img class='icon_img' src='../img/ico_eq_amd.png'></img>");

	x = x.replace(/화염/g, "<img class='icon_img' src='../img/ico_red_m.jpg'></img>");
	x = x.replace(/대지/g, "<img class='icon_img' src='../img/ico_green_m.jpg'></img>");
	x = x.replace(/폭풍/g, "<img class='icon_img' src='../img/ico_violet_m.jpg'></img>");
	x = x.replace(/파도/g, "<img class='icon_img' src='../img/ico_blue.jpg'></img>");
	x = x.replace(/번개/g, "<img class='icon_img' src='../img/ico_yellow.jpg'></img>");

	x = x.replace(/炎/g, "<img class='icon_img' src='../img/ico_red_m.jpg'></img>");
	x = x.replace(/大地/g, "<img class='icon_img' src='../img/ico_green_m.jpg'></img>");
	x = x.replace(/嵐/g, "<img class='icon_img' src='../img/ico_violet_m.jpg'></img>");
	x = x.replace(/波濤/g, "<img class='icon_img' src='../img/ico_blue.jpg'></img>");
	x = x.replace(/稲妻/g, "<img class='icon_img' src='../img/ico_yellow.jpg'></img>");

	x = x.replace(/서약/g, "<img class='icon_img' src='../img/ico_vow.jpg'></img>");
	x = x.replace(/각성/g, "<img class='icon_img' src='../img/ico_awk.jpg'></img>");
	x = x.replace(/엑시트/g, "<img class='icon_img' src='../img/ico_exit.png'></img>");
	x = x.replace(/패시브/g, "<img class='icon_img' src='../img/ico_psv.png'></img>");
	x = x.replace(/엔트리/g, "<img class='icon_img' src='../img/ico_ent.png'></img>");
	x = x.replace(/액티브메인/g, "<img class='icon_img' src='../img/ico_atv_main.png'></img>");
	x = x.replace(/액티브: 메인/g, "<img class='icon_img' src='../img/ico_atv_main.png'></img>");
	x = x.replace(/어태커/g, "<img class='icon_img' src='../img/ico_atc.png'></img>");
	x = x.replace(/디펜더/g, "<img class='icon_img' src='../img/ico_dfd.png'></img>");
	x = x.replace(/가디언/g, "<img class='icon_img' src='../img/ico_gud.png'></img>");
	x = x.replace(/암드/g, "<img class='icon_img' src='../img/ico_amd.png'></img>");

	// 以關鍵字圖示起頭的效果,與前一句空一行
	x = x.replace(/([。！!」）)])(?:\s*<br>)*\s*(<img class='icon_img' src='img\/ico_(?:atc|ent|atv_main|atv_atc|active|psv|exit|mix|escape|credit_\d|line|vow|awk|amd|amd_uq|gud|dfd|lv\d+_link)\.[a-z]+'><\/img>)/g, "$1<br><br>$2");

	x = x.replace(/<br><br>覚醒面<br><br>/g, "</tr><tr><td colspan=2>覚醒面<br><br>");
	x = x.replace(/<br><br>覺醒面<br><br>/g, "</tr><tr><td colspan=2>覺醒面<br><br>");

	return x;
}

/* ===== 詳情 ===== */
function infoTable(d, art){
	var rows = [], T = typeGroup(d[TYPE]), lg = lang();
	function r(label, val){ if(val !== '' && val != null) rows.push('<tr><th>' + label + '</th><td>' + val + '</td></tr>'); }
	r('番号', esc(d[ID]));
	r('カード名', esc(d[NAME]));
	if(d[ELEMENT]) r('属性', str_to_img(d[ELEMENT]));
	r('種類', esc(T));
	if(T == 'ユニット'){ r('コスト', esc(d[COST])); r('パワー', esc(d[POWER])); r('ヒット', esc(d[HIT])); }
	else if(T == 'スキル' || T == 'アイテム') r('コスト', esc(d[COST]));
	r('所属', esc(d[BELONG]));
	if(LIMIT_LIST[d[ID]]) rows.push('<tr class="ban"><th>制限</th><td>制限カード(' + LIMIT_LIST[d[ID]] + ')：デッキに' + LIMIT_LIST[d[ID]] + '枚まで</td></tr>');
	var body = bodyOf(d, lg);
	if(body) rows.push('<tr><td colspan="2">' + str_to_img(body) + '</td></tr>');
	var trig = trigOf(d, lg);
	if(trig) rows.push('<tr style="background:#E0E0E0"><td colspan="2">' + str_to_img(trig) + '</td></tr>');
	return '<table class="info">' + rows.join('') + '</table>';
}

/* 異圖：../js/alt_art.js（同卡號的 P／SPL／SPR… 版本） */
function artsOf(c){
	var list = [{key: c[ID], src: img(c[SRC]), obtain: c[PRODUCT]}];
	(ALT[c[ID]] || []).forEach(function(a){ list.push({key: c[ID] + '@' + a[0], src: img(a[1]), obtain: a[3]}); });
	return list;
}
function showDetail(idx){
	currentIdx = idx;
	var d = results[idx], arts = artsOf(d);
	el('detailTitle').textContent = d[ID];
	var cm = localStorage.getItem(d[ID] + CMT) || '';
	el('detailBody').innerHTML =
		'<div class="navrow"><button class="btn" id="prevCard"' + (idx <= 0 ? ' disabled' : '') + '>‹ 上一張</button>' +
		'<span class="note">' + (idx + 1) + ' / ' + results.length + '</span>' +
		'<button class="btn" id="nextCard"' + (idx >= results.length - 1 ? ' disabled' : '') + '>下一張 ›</button></div>' +
		'<img class="detail-img" id="detailImg" src="' + esc(arts[0].src) + '" alt="' + esc(d[ID]) + '">' +
		altArtBlock(arts) +
		deckRowHtml() +
		infoTable(d, arts[0]) +
		'<div class="comment"><h3>註解（與 deckeditor 共用，可被關鍵字搜尋）</h3><textarea id="comment">' + esc(cm) + '</textarea>' +
		'<button class="btn" id="saveComment">更新</button></div>';
	el('detailBody').scrollTop = 0;
	wireAltArt(arts);
	wireDetailDeck(d);
	el('prevCard').onclick = function(){ if(idx > 0) showDetail(idx - 1); };
	el('nextCard').onclick = function(){ if(idx < results.length - 1) showDetail(idx + 1); };
	el('saveComment').onclick = function(){
		var v = el('comment').value;
		if(v != '') localStorage.setItem(d[ID] + CMT, v); else localStorage.removeItem(d[ID] + CMT);
		this.textContent = '已儲存 ✓'; var b = this; setTimeout(function(){ b.textContent = '更新'; }, 1200);
	};
	openSheet('detailSheet');
}
function altArtBlock(arts){
	if(arts.length <= 1) return '';
	return '<div class="altart"><button class="btn" id="altArtBtn">🖼 看所有異圖（' + arts.length + ' 張）</button>' +
		'<div class="note" id="altArtNow" hidden></div>' +
		'<div class="altart-grid" id="altArtGrid" hidden>' + arts.map(function(a, k){
			return '<button class="altart-item' + (k == 0 ? ' on' : '') + '" data-k="' + k + '">' +
				'<img loading="lazy" src="' + esc(a.src) + '" alt="" onerror="this.style.opacity=.3"><span>' + esc(a.key) + '</span></button>';
		}).join('') + '</div></div>';
}
function wireAltArt(arts){
	var btn = el('altArtBtn'); if(!btn) return;
	var grid = el('altArtGrid'), now = el('altArtNow'), n = arts.length;
	btn.onclick = function(){
		grid.hidden = !grid.hidden;
		btn.textContent = grid.hidden ? '🖼 看所有異圖（' + n + ' 張）' : '收起異圖';
	};
	grid.onclick = function(e){
		var it = e.target.closest('.altart-item'); if(!it) return;
		var a = arts[+it.dataset.k];
		detailArt = a.key.indexOf('@') > -1 ? a.key.split('@').slice(1).join('@') : null;
		grid.querySelectorAll('.altart-item').forEach(function(x){ x.classList.toggle('on', x === it); });
		el('detailImg').src = a.src;
		el('detailTitle').textContent = a.key;
		el('detailBody').querySelectorAll('table.info tr').forEach(function(tr){
			var th = tr.querySelector('th'), td = tr.querySelector('td'); if(!th || !td) return;
			if(th.textContent == '製品') td.textContent = a.obtain;
		});
		now.hidden = +it.dataset.k == 0;
		now.textContent = '上方顯示：' + a.key;
		el('detailBody').scrollTo({top: 0, behavior: 'smooth'});
	};
}

/* ===== 組牌：NIVEL ARENA 設定 ===== */
var BYID = {}; cardData.forEach(function(c){ BYID[c[ID]] = c; });
function t2n(t){ t = typeGroup(t); return t == 'ユニット' ? 0 : t == 'スキル' ? 1 : 2; }
var GAME = {
	deckKey: 'nasearch_deck', ZONES: ['l','m'], ZHEAD: {l:'ldeck', m:'mdeck'}, ZLABEL: {l:'リーダー', m:'デッキ'}, ZMAX: {l:1, m:40},
	namesKey: 'NADeckNameList', codeKey: function(n){ return n; },
	invalidName: function(n){ return /_WXcomment|_HOLOcomment|_NAcomment/.test(n); },
	zoneOf: function(c){ return typeGroup(c[TYPE]) == 'リーダー' ? 'l' : 'm'; },
	check: function(c, z){
		if(deck[z].length >= GAME.ZMAX[z]) return GAME.ZLABEL[z] + '已滿（' + GAME.ZMAX[z] + ' 張）';
		if(z == 'm' && deck.m.filter(function(e){ return e.c[ID] == c[ID]; }).length >= copyLimitOf(c)) return copyLimitOf(c) == 3 ? '同一張卡最多 3 張' : '制限カード：同一張卡最多 ' + copyLimitOf(c) + ' 張';
		return '';
	},
	add: function(c, art, z){ deck[z].push({c: c, art: art || null}); },
	sort: function(z){
		if(z != 'm') return;
		deck.m.sort(function(a, b){ return t2n(a.c[TYPE]) - t2n(b.c[TYPE]) || (+a.c[COST] || 0) - (+b.c[COST] || 0) || (a.c[ID] < b.c[ID] ? -1 : a.c[ID] > b.c[ID] ? 1 : 0); });
	},
	codeId: function(e){ return e.art ? e.c[ID] + '@' + e.art : e.c[ID]; },
	entrySrc: function(e){ var k = e.art && (ALT[e.c[ID]] || []).filter(function(a){ return a[0] == e.art; })[0]; return k ? img(k[1]) : img(e.c[SRC]); },
	resolve: function(code){
		var p = String(code).split('@'), c = BYID[p[0]]; if(!c) return null;
		var art = p.length > 1 && (ALT[c[ID]] || []).some(function(a){ return a[0] == p.slice(1).join('@'); }) ? p.slice(1).join('@') : null;
		return {c: c, art: art};
	},
	artsOf: function(c){ return artsOf(c).map(function(a){ return {key: a.key, src: a.src}; }); },
	applyArt: function(e, key){ e.art = key.indexOf('@') > -1 ? key.split('@').slice(1).join('@') : null; },
	same: function(e, c){ return e.c[ID] == c[ID]; },
	base: function(c){ return c; }
};
/* ===== 組牌（與 ../index.html 共用 localStorage 的牌組清單與 Deck Code） ===== */
/* 需要先定義 GAME：ZONES / ZHEAD / ZLABEL / ZMAX / namesKey / codeKey(name) / zoneOf(c) / check(c, z) / add(c, art, z)
 * sort(z) / codeId(e) / entrySrc(e) / resolve(id) / artsOf(c) → [{key, src}] / applyArt(e, key) / same(e, c) / base(c) / invalidName(name) */
var DECK_KEY = GAME.deckKey, ZONES = GAME.ZONES, ZHEAD = GAME.ZHEAD, ZMAX = GAME.ZMAX, ZLABEL = GAME.ZLABEL;
var deck = {name: '', dirty: false};   // 各區 deck[z] = [{c: 卡, art: 異圖或 null}]
ZONES.forEach(function(z){ deck[z] = []; });
function codeId(e){ return GAME.codeId(e); }
function deckCount(){ return ZONES.reduce(function(t, z){ return t + deck[z].length; }, 0); }
function deckCopies(c){ var z = GAME.zoneOf(c); return z ? deck[z].filter(function(e){ return GAME.same(e, c); }).length : 0; }
// 回傳空字串＝成功，否則是失敗原因
function deckAdd(c, art){
	var z = GAME.zoneOf(c);
	if(!z) return '這類卡不能加入牌組';
	var r = GAME.check(c, z); if(r) return r;
	GAME.add(c, art, z); GAME.sort(z); deckChanged(); return '';
}
function deckRemove(c){
	var z = GAME.zoneOf(c); if(!z) return;
	for(var i = deck[z].length - 1; i >= 0; i--) if(GAME.same(deck[z][i], c)){ deck[z].splice(i, 1); deckChanged(); return; }
}
function deckCode(){ return ZONES.map(function(z){ return [ZHEAD[z]].concat(deck[z].map(codeId)).join(','); }).join('\n'); }
function loadCode(code){
	var rows = {};
	String(code || '').replace(/\r/g, '').split('\n').forEach(function(ln){ var p = ln.trim().split(','); rows[p[0]] = p.slice(1); });
	ZONES.forEach(function(z){ deck[z] = (rows[ZHEAD[z]] || []).map(function(id){ return GAME.resolve(id.trim()); }).filter(Boolean); GAME.sort(z); });
}

/* 與 index.html 共用的牌組清單 */
function readNames(){
	var raw = localStorage.getItem(GAME.namesKey); if(!raw) return [];
	try { var j = JSON.parse(raw); if(Array.isArray(j)) return j; } catch(e){}
	return raw.split(',').filter(Boolean);
}
function writeNames(a){ localStorage.setItem(GAME.namesKey, JSON.stringify(a)); }
function persistDeck(){ try { localStorage.setItem(DECK_KEY, JSON.stringify({name: deck.name, dirty: deck.dirty, code: deckCode()})); } catch(e){} }
function toast(msg){
	var t = el('toast'); t.textContent = msg; t.classList.add('show');
	clearTimeout(toast.t); toast.t = setTimeout(function(){ t.classList.remove('show'); }, 1600);
}
function deckChanged(){ deck.dirty = true; persistDeck(); renderDock(); refreshBadges(); refreshDetailDeck(); }
function refreshBadges(){
	document.querySelectorAll('#grid .card').forEach(function(t){
		var c = results[+t.dataset.idx]; if(!c) return;
		var n = deckCopies(c), b = t.querySelector('.inDeck');
		if(n){ if(!b){ b = document.createElement('span'); b.className = 'inDeck'; t.querySelector('.imgwrap').appendChild(b); } b.textContent = '×' + n; }
		else if(b) b.remove();
	});
}

function renderDock(){
	el('dockName').textContent = (deck.name || '（未命名）') + (deck.dirty ? ' *' : '');
	el('dockCounts').textContent = ZONES.map(function(z){ return deck[z].length + '/' + ZMAX[z]; }).join('　');
	if(!el('dockPanel').classList.contains('open')) return;
	var names = readNames();
	el('deckSel').innerHTML = '<option value="">（目前工作中的牌組）</option>' + names.map(function(n){ return '<option value="' + esc(n) + '"' + (n == deck.name ? ' selected' : '') + '>' + esc(n) + '</option>'; }).join('');
	var html = '<div class="note" style="margin:0 0 4px">點上方卡庫的卡＝加入牌組，長按＝看詳細；長按（電腦：右鍵）牌組裡的卡圖可換卡圖</div>';
	ZONES.forEach(function(z){
		var groups = [];
		deck[z].forEach(function(e, i){ var k = codeId(e), g = groups[groups.length - 1]; if(g && g.k == k) g.n++; else groups.push({k: k, e: e, i: i, n: 1}); });
		html += '<div class="dzone"><h4>' + ZLABEL[z] + ' <span>' + deck[z].length + ' / ' + ZMAX[z] + '</span></h4><div class="dgrid">' +
			(groups.length ? groups.map(function(g){
				return '<div class="dcard"><img loading="lazy" src="' + esc(GAME.entrySrc(g.e)) + '" alt="" data-z="' + z + '" data-i="' + g.i + '" data-key="' + esc(g.k) + '">' +
					(g.n > 1 ? '<span class="inDeck">×' + g.n + '</span>' : '') +
					'<div class="dbtn"><button data-dm="' + z + ':' + g.i + '">−</button><button data-dp="' + z + ':' + g.i + '">＋</button></div></div>';
			}).join('') : '<div class="note">尚無卡片</div>') + '</div></div>';
	});
	el('dockBody').innerHTML = html;
}
function setDockOpen(open){
	el('dockPanel').classList.toggle('open', open);
	el('dockArrow').textContent = open ? '▼' : '▲';
	document.body.classList.toggle('dockOpen', open);
	if(open) renderDock();
}
function entryAt(s){ var p = s.split(':'); return {z: p[0], e: deck[p[0]][+p[1]]}; }
el('dockBar').addEventListener('click', function(){ setDockOpen(!el('dockPanel').classList.contains('open')); });
el('dockBody').addEventListener('click', function(e){
	var m = e.target.closest('[data-dm]'), p = e.target.closest('[data-dp]'), r;
	if(m){ r = entryAt(m.dataset.dm); if(r.e){ deck[r.z].splice(+m.dataset.dm.split(':')[1], 1); deckChanged(); } }
	else if(p){ r = entryAt(p.dataset.dp); if(r.e){ var msg = deckAdd(r.e.c, r.e.art); if(msg) toast(msg); } }
	else if(e.target.tagName == 'IMG'){ r = entryAt(e.target.dataset.z + ':' + e.target.dataset.i); var b = r.e && GAME.base(r.e.c), i = results.indexOf(b); if(b && i != -1) showDetail(i); else if(b) toast('此卡不在目前搜尋結果中'); }
});
function confirmDiscard(){ return !deck.dirty || deckCount() == 0 || confirm('目前牌組有未儲存的變更，要放棄嗎？'); }
function afterLoad(){ persistDeck(); renderDock(); refreshBadges(); refreshDetailDeck(); }
el('deckSel').addEventListener('change', function(){
	var n = this.value;
	if(!n || !confirmDiscard()){ renderDock(); return; }
	loadCode(localStorage.getItem(GAME.codeKey(n)) || ''); deck.name = n; deck.dirty = false; afterLoad();
});
function saveAs(name){
	if(!name){ toast('請輸入牌組名稱'); return; }
	if(GAME.invalidName(name)){ toast('名稱不可用'); return; }
	var names = readNames(), exist = names.indexOf(name) != -1;
	if(exist && name != deck.name && !confirm('已有同名牌組，要覆蓋嗎？')) return;
	localStorage.setItem(GAME.codeKey(name), deckCode());
	if(!exist){ names.push(name); writeNames(names); }
	deck.name = name; deck.dirty = false; persistDeck(); renderDock(); toast('已儲存「' + name + '」（index.html 也看得到）');
}
el('deckSave').addEventListener('click', function(){ if(deck.name) saveAs(deck.name); else { var n = prompt('牌組名稱'); if(n) saveAs(n.trim()); } });
el('deckSaveAs').addEventListener('click', function(){ var n = prompt('另存為（牌組名稱）', deck.name); if(n) saveAs(n.trim()); });
el('deckClear').addEventListener('click', function(){ if(!confirm('清空目前牌組？（不會刪除已儲存的牌組）')) return; ZONES.forEach(function(z){ deck[z] = []; }); deck.name = ''; deck.dirty = false; afterLoad(); });
if(el('deckDelete')) el('deckDelete').addEventListener('click', function(){   // 刪除已儲存的牌組（與 deckeditor 主頁共用）
	var n = el('deckSel').value || deck.name, names = readNames();
	if(!n || names.indexOf(n) == -1){ toast('請先在上方選擇要刪除的已儲存牌組'); return; }
	if(!confirm('刪除已儲存的牌組「' + n + '」？\n（deckeditor 主頁也會一起刪除，無法復原）')) return;
	localStorage.removeItem((typeof GAME !== 'undefined' && GAME.codeKey) ? GAME.codeKey(n) : n);
	writeNames(names.filter(function(x){ return x != n; }));
	if(deck.name == n){ deck.name = ''; deck.dirty = ZONES.some(function(z){ return deck[z].length; }); persistDeck(); }
	renderDock(); toast('已刪除「' + n + '」');
});
el('deckCopy').addEventListener('click', function(){ el('codeText').value = deckCode(); el('codeCopy').textContent = '複製'; openSheet('codeSheet'); });
el('codeCopy').addEventListener('click', function(){
	var t = el('codeText'), b = this; t.select();
	(navigator.clipboard ? navigator.clipboard.writeText(t.value) : Promise.reject()).then(function(){ b.textContent = '已複製 ✓'; }, function(){ try { document.execCommand('copy'); b.textContent = '已複製 ✓'; } catch(e){ toast('請手動複製'); } });
});
el('deckImport').addEventListener('click', function(){
	var code = prompt('貼上 Deck Code'); if(!code) return;
	if(!confirmDiscard()) return;
	loadCode(code.replace(/\\n/g, '\n')); deck.name = ''; deck.dirty = true; afterLoad();
});
(function restoreDeck(){
	try { var s = JSON.parse(localStorage.getItem(DECK_KEY) || 'null'); if(s){ loadCode(s.code); deck.name = s.name || ''; deck.dirty = !!s.dirty; } } catch(e){}
	renderDock();
})();

/* 長按（或右鍵）牌組裡的卡 → 換卡圖 */
var artPick = null;
function openArtPick(c, key){
	var arts = GAME.artsOf(c);
	if(arts.length <= 1){ toast('這張卡沒有其他卡圖'); return; }
	artPick = {c: c, key: key};
	el('artPickTitle').textContent = c[NAME];
	var n = ZONES.reduce(function(t, z){ return t + deck[z].filter(function(e){ return codeId(e) == key; }).length; }, 0);
	el('artPickAll').parentNode.hidden = n < 2;
	el('artPickAll').checked = false;
	el('artPickGrid').innerHTML = arts.map(function(a){
		return '<button class="altart-item' + (a.key == key ? ' on' : '') + '" data-key="' + esc(a.key) + '"><img loading="lazy" src="' + esc(a.src) + '" alt="" onerror="this.style.opacity=.3"><span>' + esc(a.key) + '</span></button>';
	}).join('');
	openSheet('artSheet');
}
el('artPickGrid').addEventListener('click', function(e){
	var it = e.target.closest('.altart-item'); if(!it || !artPick) return;
	var key = artPick.key, all = el('artPickAll').checked, done = 0;
	ZONES.forEach(function(z){
		deck[z].forEach(function(en){
			if(codeId(en) != key) return;
			if(done && !all) return;
			GAME.applyArt(en, it.dataset.key); done++;
		});
	});
	if(done){ ZONES.forEach(GAME.sort); deckChanged(); }
	if(openStack.length) history.back();
	toast('已更換卡圖' + (done > 1 ? '（' + done + ' 張）' : ''));
});
(function(){
	var timer = null, fired = false;
	function clear(){ clearTimeout(timer); timer = null; }
	el('dockBody').addEventListener('pointerdown', function(e){
		var img = e.target.closest('.dcard img'); if(!img || e.button === 2) return;
		fired = false; clear();
		timer = setTimeout(function(){ fired = true; var r = entryAt(img.dataset.z + ':' + img.dataset.i); if(r.e) openArtPick(r.e.c, img.dataset.key); }, 1000);
	});
	['pointerup','pointerleave','pointercancel','pointermove'].forEach(function(ev){ el('dockBody').addEventListener(ev, clear); });
	el('dockBody').addEventListener('contextmenu', function(e){
		var img = e.target.closest('.dcard img'); if(!img) return;
		e.preventDefault(); clear(); fired = true; var r = entryAt(img.dataset.z + ':' + img.dataset.i); if(r.e) openArtPick(r.e.c, img.dataset.key);
	});
	el('dockBody').addEventListener('click', function(e){ if(fired && e.target.closest('.dcard img')){ e.stopImmediatePropagation(); e.preventDefault(); fired = false; } }, true);
})();

/* 卡庫：牌組列收起＝點卡看詳細；展開＝點卡加入牌組、長按看詳細 */
(function(){
	var timer = null, fired = false;
	function dockOpen(){ return el('dockPanel').classList.contains('open'); }
	function clear(){ clearTimeout(timer); timer = null; }
	el('grid').addEventListener('pointerdown', function(e){
		var t = e.target.closest('.card'); if(!t || !dockOpen() || e.button === 2) return;
		fired = false; clear();
		timer = setTimeout(function(){ fired = true; showDetail(+t.dataset.idx); }, 1000);
	});
	['pointerup','pointerleave','pointercancel','pointermove'].forEach(function(ev){ el('grid').addEventListener(ev, clear); });
	el('grid').addEventListener('contextmenu', function(e){ if(dockOpen() && e.target.closest('.card')) e.preventDefault(); });
	el('grid').addEventListener('click', function(e){
		var t = e.target.closest('.card'); if(!t) return;
		if(fired){ fired = false; return; }
		if(dockOpen()){ var r = deckAdd(results[+t.dataset.idx], null); if(r) toast(r); return; }
		showDetail(+t.dataset.idx);
	});
})();

/* 詳情頁的加入／移除 */
var detailArt = null, detailCard = null;
function deckRowHtml(){ return '<div class="deckrow"><button class="btn" id="dkMinus">－</button><span id="dkInfo"></span><button class="btn primary" id="dkPlus">＋ 加入牌組</button></div>'; }
function refreshDetailDeck(){
	if(!detailCard || !el('dkInfo')) return;
	var z = GAME.zoneOf(detailCard);
	el('dkInfo').textContent = z ? '牌組內 ' + deckCopies(detailCard) + ' 張（' + ZLABEL[z] + ' ' + deck[z].length + '/' + ZMAX[z] + '）' : '此類卡不能加入牌組';
}
function wireDetailDeck(d){
	detailCard = d; detailArt = null;
	if(!el('dkPlus')) return;
	el('dkPlus').onclick = function(){ var r = deckAdd(d, detailArt); if(r) toast(r); };
	el('dkMinus').onclick = function(){ deckRemove(d); };
	refreshDetailDeck();
}

/* ===== 安裝 App / service worker ===== */
var deferredPrompt = null;
// 安裝 App：瀏覽器支援時直接跳出安裝視窗；不支援（iPhone Safari 等）或已被關過時，顯示手動安裝步驟
(function(){
  var btn = el('installBtn'); if(!btn) return;
  var standalone = (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true;
  if(standalone){ btn.hidden = true; return; }
  window.addEventListener('beforeinstallprompt', function(e){ e.preventDefault(); deferredPrompt = e; });
  window.addEventListener('appinstalled', function(){ deferredPrompt = null; btn.hidden = true; });
  btn.addEventListener('click', function(){
    if(deferredPrompt){
      var p = deferredPrompt; deferredPrompt = null; p.prompt();
      if(p.userChoice) p.userChoice.then(function(r){ if(r && r.outcome == 'accepted') btn.hidden = true; });
      return;
    }
    showInstallHelp();
  });
  function showInstallHelp(){
    var ua = navigator.userAgent;
    var ios = /iPad|iPhone|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
    var android = /Android/.test(ua);
    var steps, note = '';
    if(ios){
      steps = ['用 Safari 開啟這一頁', '點下方工具列的「分享」按鈕（方框加向上箭頭）', '往下找到「加入主畫面」，再點「新增」'];
      note = 'iOS 16.4 以上的 Chrome／Edge 也可從分享選單加入主畫面。';
    } else if(android){
      steps = ['用 Chrome 開啟這一頁', '點右上角的「⋮」選單', '選「安裝應用程式」或「加到主畫面」，再點「安裝」'];
      note = '若選單裡沒有這個選項，可能已經安裝過了，請到手機主畫面或應用程式列表找。';
    } else {
      steps = ['用 Chrome 或 Edge 開啟這一頁', '點網址列右側的「安裝」圖示', '或從右上角選單選「投放、儲存及分享」→「安裝網頁應用程式」（Edge：「應用程式」→「安裝此網站為應用程式」）'];
      note = 'macOS Safari 可用選單「檔案」→「加入 Dock」。';
    }
    var box = el('installHelp');
    if(!box){
      box = document.createElement('div'); box.id = 'installHelp';
      box.addEventListener('click', function(e){ if(e.target === box || e.target.className == 'close') box.hidden = true; });
      document.body.appendChild(box);
    }
    box.innerHTML = '<div class="box" role="dialog" aria-label="安裝 App"><h3>安裝 App</h3><ol>' +
      steps.map(function(s){ return '<li>' + s + '</li>'; }).join('') + '</ol>' +
      (note ? '<p>' + note + '</p>' : '') + '<button class="close" type="button">知道了</button></div>';
    box.hidden = false;
  }
})();
if('serviceWorker' in navigator) window.addEventListener('load', function(){ navigator.serviceWorker.register('sw.js'); });
window.__proto = {state: state, compute: compute, run: run, parseQuery: parseQuery, deck: deck, deckAdd: deckAdd, deckRemove: deckRemove, deckCode: deckCode, loadCode: loadCode, saveAs: saveAs, readNames: readNames};
fromURL(); el('q').value = state.q; el('searchbox').classList.toggle('has', !!state.q);
applyTheme(); applyLang(); run();
})();

/* ===== 卡片詳細：左右滑切換上一張／下一張（手機） ===== */
(function(){
	var body = document.getElementById('detailBody'); if(!body) return;
	var sx = 0, sy = 0, st = 0, track = false;
	function scrollsSideways(node){   // 從手指位置往上找：有可以左右捲動的區塊（例如異圖列）就交給它，不切換卡片
		for(; node && node !== body; node = node.parentElement){
			if(node.scrollWidth > node.clientWidth + 1){ var ox = getComputedStyle(node).overflowX; if(ox == 'auto' || ox == 'scroll') return true; }
		}
		return false;
	}
	body.addEventListener('touchstart', function(e){
		track = e.touches.length == 1 && !e.target.closest('input, textarea, select') && !scrollsSideways(e.target);
		if(!track) return;
		sx = e.touches[0].clientX; sy = e.touches[0].clientY; st = Date.now();
	}, {passive: true});
	body.addEventListener('touchmove', function(e){ if(track && e.touches.length > 1) track = false; }, {passive: true});
	body.addEventListener('touchend', function(e){
		if(!track) return; track = false;
		var t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy;
		if(Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.5 || Date.now() - st > 800) return;   // 要夠長、夠水平、夠快
		var b = document.getElementById(dx < 0 ? 'nextCard' : 'prevCard');   // 往左滑＝下一張、往右滑＝上一張
		if(b && !b.disabled) b.click();
	}, {passive: true});
})();

/* ===== 卡圖讀取失敗自動重試（手機快速捲動時，官網圖片偶爾會載入失敗） =====
 * 只處理搜尋結果的卡圖與詳細頁大圖：失敗後隔 1.5／4／8 秒重試；仍失敗就等它下次捲回畫面時再試。 */
(function(){
	var DELAYS = [1500, 4000, 8000];
	function target(img){ return img && img.tagName === 'IMG' && img.closest && (img.closest('#grid') || img.id === 'detailImg'); }
	function withRetry(url, n){
		if(/^data:/.test(url)) return url;
		var base = url.replace(/([?&])_r=\d+(&|$)/, function(m, a, b){ return b ? a : ''; });
		return base + (base.indexOf('?') == -1 ? '?' : '&') + '_r=' + n;
	}
	var io = ('IntersectionObserver' in window) ? new IntersectionObserver(function(en){
		en.forEach(function(e){
			if(!e.isIntersecting) return;
			io.unobserve(e.target);
			var img = e.target; img._retryN = 0;
			img.setAttribute('src', withRetry(img._retryOrig || img.getAttribute('src'), Date.now() % 100000));
		});
	}, {rootMargin: '200px'}) : null;
	document.addEventListener('error', function(e){
		var img = e.target;
		if(!target(img)) return;
		var failed = img.getAttribute('src') || '';
		if(!failed) return;   // 取消讀取（src 被拿掉）不算失敗
		setTimeout(function(){
			if(!img.isConnected || (img.getAttribute('src') || '') !== failed) return;   // 已換成別的圖（例如縮圖改原圖、切換到下一張）就不管
			var n = img._retryN || 0;
			if(!img._retryOrig) img._retryOrig = failed;
			if(n < DELAYS.length){
				img._retryN = n + 1;
				setTimeout(function(){
					if(img.isConnected && (img.getAttribute('src') || '') === failed) img.setAttribute('src', withRetry(img._retryOrig, n + 1));
				}, DELAYS[n]);
			} else if(io){ io.observe(img); }
		}, 0);
	}, true);
	document.addEventListener('load', function(e){ var img = e.target; if(target(img)){ img._retryN = 0; img._retryOrig = null; } }, true);
})();

/* ===== 卡圖依捲動位置優先讀取 =====
 * 搜尋結果的卡圖先不給 src，進入畫面（上下各預留 300px）才開始讀；
 * 快速捲過、還沒讀完就離開畫面的卡圖會取消讀取，讓頻寬留給目前看得到的卡。 */
(function(){
	var grid = document.getElementById('grid');
	if(!grid || !('IntersectionObserver' in window) || !('MutationObserver' in window)) return;
	var io = new IntersectionObserver(function(entries){
		entries.forEach(function(e){
			var img = e.target, want = img.getAttribute('data-src');
			if(e.isIntersecting){
				if(want){ img.setAttribute('src', want); img.removeAttribute('data-src'); }
			} else if(!img.complete && img.getAttribute('src')){   // 還沒讀完就捲走：取消，回到畫面時再讀
				img.setAttribute('data-src', img.getAttribute('src'));
				img.removeAttribute('src');
			}
		});
	}, {rootMargin: '300px 0px'});
	function adopt(img){
		if(img.__vis) return; img.__vis = true;
		var s = img.getAttribute('src');
		if(s){ img.setAttribute('data-src', s); img.removeAttribute('src'); }
		io.observe(img);
	}
	function scan(node){
		if(node.nodeType != 1) return;
		if(node.tagName == 'IMG') adopt(node);
		else node.querySelectorAll('img').forEach(adopt);
	}
	scan(grid);
	new MutationObserver(function(ms){
		ms.forEach(function(m){
			m.addedNodes.forEach(scan);
			m.removedNodes.forEach(function(n){ if(n.nodeType == 1) (n.tagName == 'IMG' ? [n] : n.querySelectorAll('img')).forEach(function(i){ io.unobserve(i); }); });
		});
	}).observe(grid, {childList: true, subtree: true});
})();
