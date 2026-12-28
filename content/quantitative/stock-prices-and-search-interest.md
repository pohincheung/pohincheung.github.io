---
title: "股價與搜尋指數的關係"
date: 2026-12-28
category: quantitative
tags: [行为金融, 投资者关注度, 抖音指数, A股]
description: "从厄尔尼诺、猴子和招商银行三组图出发，把 12 个抖音搜索词与 269 个标的逐一配对。比较搜索峰与股价高点的先后，检验电力、创新药和显示面板的行业差异。"
---

<style>
.search-plates{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1.3rem 1.5rem;margin:1.4rem auto 1.2rem;align-items:start}
.search-plates figure{margin:0;min-width:0}
.search-plates figure:first-child{grid-row:span 2}
.search-plates a{display:block;cursor:zoom-in}
#board .search-plates img{display:block;width:100%;height:auto;margin:0;border-radius:4px}
.search-plates figcaption{margin-top:.65rem;line-height:1.75;font-size:.9em}
.search-plates strong{display:block;margin-bottom:.18rem}
.search-plates small{display:block;margin-top:1.1rem;padding-top:.75rem;border-top:1px solid #9099a650;font-size:.91em;opacity:.84}
.search-results :is(th,td){white-space:nowrap}
.search-results td small{font-size:.88em;opacity:.79}
#board .markdown-body:has(.search-plates) table{display:table;width:100%;font-size:.9em;line-height:1.6;margin:1rem 0 1.4rem}
.markdown-body:has(.search-plates) th{font-weight:600}
@media(max-width:650px){
.search-plates{gap:1rem .75rem}
.search-results td small{display:block}
#board .markdown-body .search-results table{font-size:clamp(11px,3.4vw,13px)}
.search-plates figcaption{font-size:.8em;line-height:1.6}
#board .markdown-body:has(.search-plates) table{font-size:.8em}
.markdown-body:has(.search-plates) :is(td,th){padding:.55rem .16rem}
}
.peak-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1.35rem 1.1rem;margin:1.3rem 0 1.8rem}
#board .peak-grid a{min-width:0;display:flex;align-items:center;flex-wrap:wrap;justify-content:space-between;font-size:14px;line-height:1.6;gap:.24rem .3rem;color:inherit;text-decoration:none;cursor:zoom-in}
#board .peak-grid img{width:100%;height:auto;margin:0 0 .15rem;display:block;box-shadow:none;border-radius:5px}
#board .peak-grid a:is(:hover,:focus-visible) img{outline:2px solid #478eaa;outline-offset:2px}
.peak-grid b{font-variant-numeric:tabular-nums;font-size:.94em}
#board details.peak-group{padding:.6rem 0;margin:0;border-top:1px solid #95a4b43d}
#board details.peak-group summary{font-size:15px;font-weight:500;color:inherit}
@media(max-width:600px){.peak-grid{gap:1rem .65rem}#board .peak-grid a{font-size:12px;align-content:start}#board .peak-grid b{margin-left:auto}}
#peak-inspector{padding:0;border:0;border-radius:12px;color:#172c41;background:#fff;width:min(680px,96vw);max-width:96vw;max-height:94vh;max-height:94dvh;overscroll-behavior:contain;font-size:14px;line-height:1.5;font-variant-numeric:tabular-nums;box-shadow:0 24px 70px #0a1a3640}
#peak-inspector::backdrop{background:#0c162aba}
html:has(#peak-inspector[open]){overflow:hidden}
#peak-inspector .peak-toolbar{display:flex;position:sticky;top:0;z-index:1;align-items:center;justify-content:center;gap:.65rem;padding:8px 14px;background:inherit;border-bottom:1px solid #8995a735}
#peak-inspector button{background:transparent;color:inherit;font:inherit;cursor:pointer;border:1px solid #859db574;border-radius:7px;min-height:40px;padding:5px 12px}
#peak-inspector button:hover{background:#85acc629}
#peak-inspector button:last-child{margin-left:auto}
#peak-inspector .peak-panel{padding:12px 18px}
#peak-inspector h2{font-size:19px;margin:0;color:inherit}
#peak-inspector p{font-size:13px;margin:5px 0 9px}
#peak-inspector .peak-key{opacity:.8}
#peak-inspector .peak-file{display:block;max-width:min(100%,64vh);margin:auto}
#peak-inspector img{width:100%;height:auto;display:block;border-radius:7px}
#peak-inspector table{display:table;width:100%;color:inherit;font-size:14px;line-height:1.35}
#peak-inspector :is(td,th){padding:5px 2px;text-align:center;color:inherit;border-color:#8299b335}
#peak-inspector .peak-miss{opacity:.68}
html[data-theme="dark"] #peak-inspector{color:#e7f0fa;background:#1c2532}
@media(max-width:540px){
#peak-inspector .peak-toolbar{padding:6px 9px;gap:.4rem;font-size:13px}
#peak-inspector button{padding:4px 8px}
#peak-inspector .peak-panel{padding:10px}
#peak-inspector h2{font-size:16px}
#peak-inspector p,#peak-inspector table{font-size:12px}
}

.study-jump{border-block:1px solid #95a4b449;padding:.76rem 0;font-size:.9em;line-height:2.1}
.study-jump a{display:inline-block}
:where(#sector-update,#sector-peers,#signal-check){display:block;height:1px;scroll-margin-top:6rem}
#board .peer-grid a{align-items:flex-start}
#board .markdown-body:has(.search-plates) details.peak-group summary{line-height:1.75;cursor:pointer}
@media(max-width:480px){.study-jump strong{display:block}.study-jump a{margin-right:.4rem}.study-jump{font-size:.84em}}
</style>

<div class="search-plates">
<figure>
<a href="/images/search-interest/el-nino.png" target="_blank" rel="noopener" aria-label="查看厄尔尼诺、中粮糖业与海南橡胶对照原图"><img src="/images/search-interest/el-nino.png" alt="上图为厄尔尼诺抖音搜索指数，下方依次为中粮糖业、海南橡胶股价。三条曲线在九月初都有突出的高点。" width="676" height="1184" /></a>
<figcaption><strong>图 1　厄尔尼诺与两只农业股</strong>9 月 8 日，厄尔尼诺的搜索指数超过 166 万。中粮糖业和海南橡胶的股价也在这几天触及半年高位。三张图里，这组重合最醒目。<small>图源为抖音指数与 Google 财经。各图的起止日期和纵轴不同，下文按日期重新对齐。点击图片可查看原图。</small></figcaption>
</figure>
<figure>
<a href="/images/search-interest/monkey.png" target="_blank" rel="noopener" aria-label="查看猴子与昭衍新药对照原图"><img src="/images/search-interest/monkey.png" alt="上图为昭衍新药股价，下图为猴子抖音搜索指数。八月有三个密集的搜索高点。" width="666" height="786" /></a>
<figcaption><strong>图 2　猴子与昭衍新药</strong>8 月的三个搜索峰挨得很近，股价随后也出现局部高点。</figcaption>
</figure>
<figure>
<a href="/images/search-interest/cmb.png" target="_blank" rel="noopener" aria-label="查看招商银行与同名搜索指数对照原图"><img src="/images/search-interest/cmb.png" alt="上图为招商银行股价，下图绿色为招商银行搜索指数，蓝色为银行股搜索指数。" width="652" height="710" /></a>
<figcaption><strong>图 3　招商银行及其同名搜索</strong>股价在下半年逐步抬升，搜索指数在多数日子里变化很小。</figcaption>
</figure>
</div>

<p class="study-jump"><strong>扩展研究</strong>　<a href="#sector-update">新增 217 只股票的结果</a>　<a href="#sector-peers">电力、创新药与京东方</a>　<a href="#signal-check">每日提醒的覆盖率</a>　<a href="#retail-check">个人投资者的买卖</a></p>

## 一、问题的发现

我最初把这三组图放在一起时，按高点重合的程度给它们排了个顺序。厄尔尼诺与中粮糖业、海南橡胶的关系看起来最紧，猴子与昭衍新药次之，招商银行与自己的搜索指数最弱。最直接的公司名称，反而排在了最后。

重新核对第一张图时，我发现了一个会改变结果的细节。图上的光标停在 9 月 8 日，厄尔尼诺的搜索指数是 1,665,589。**这轮搜索的最高值其实出现在 9 月 4 日，达到 1,722,898。** 两家公司的最高收盘价都出现在 9 月 9 日。如果只容许相差两个交易日，选 8 日就能配上，选 4 日就配不上。

这让我把最初的问题拆成两层。一次消息引发的高关注期内，相关股票是否集中见顶？隔一段时间再出现一波搜索，仍然是这些股票在附近见顶吗？

前一个问题可以从一张图开始。后一个问题需要把每一次没有对上的日期也列出来。

第一轮我查了 52 个标的。后来又添了 217 只日线完整的股票，沿用相同的搜索词和筛选条件。**在新增样本里，同主题配对有 32.6% 通过初筛，背景组有 16.9%。** 两组之间有差距，不过要判断某一对究竟有多特别，还得看看那些没有明显业务联系的股票。半导体与泸州老窖就重合了 5 次，和第一轮最显眼的两只种业股一样多。

## 二、研究假设

投资者每天能分配给信息的时间有限。气候新闻可能先把注意力引向白糖、天然橡胶等商品，随后才有人去查相关的上市公司。个股名称还会出现在另一条路径上，股价先有显著变化，投资者再去搜索这家公司。两种路径都能让曲线看起来很像。

我先写下三条可以用数据检验的假设，再对全部标的做同一轮筛选。

1. **主题关联。** 如果搜索内容与某个产业有关，同主题股票的局部高点应当比其他股票更常出现在搜索峰附近。按最初的直觉，两组农业股配对应当强于招商银行与同名搜索。
2. **重复性。** 如果关系能够重复，拿掉最大的那次搜索峰，余下的高点仍应多次重合。若搜索峰与股价低点也同样频繁地重合，搜索热度可能只和波动有关。
3. **个股差异。** 如果一个词能帮助区分同一行业里的公司，用股价除以行业 ETF 价格后，部分重合应当保留下来。若重合大幅减少，行业整体的涨跌就是更简单的解释。

还有一种解释贯穿全文。新闻可能同时引发搜索和交易。即便搜索日期较早，单凭两条日线也很难确定谁影响了谁。

## 三、样本与日期对齐

2026 年 12 月 28 日，我从[抖音指数](https://trendinsight.oceanengine.com/arithmetic-index)取得全国范围的关键词日表。首轮查询的 20 个词中，12 个有完整的 180 天记录，覆盖 6 月 30 日至 12 月 26 日，共 2,160 个观测值。其余 8 个词当次未收录，全部保留为缺失。这里使用平台的**搜索指数**，单位为指数点。综合指数、热榜排名和实际搜索人数各有不同的含义。

| 主题 | 具备完整日表的搜索词 |
|---|---|
| 银行 | 银行股、招商银行 |
| 厄尔尼诺与农业 | 厄尔尼诺、中粮糖业、海南橡胶 |
| 半导体 | 半导体、芯片股、中芯国际 |
| 有色金属 | 有色、有色金属、铜价、紫金矿业 |

首轮行情样本事先选定了 48 只 A 股和 4 只行业 ETF，合计 52 个标的。每个词都与全部标的配对，共得到 **624 对**，其中 128 对归入同主题，496 对用作跨主题对照。猴子只有截图，单独复核，不计入这 624 对。

搜索数据每天都有，A 股在周末和节假日休市。我按[交易所休市安排](https://www.sse.com.cn/disclosure/announcement/general/c/c_20260915_10832273.shtml)整理出 123 个交易日，将休市期间的搜索归到下一个交易日。同一交易日对应多个自然日时，保留最大的搜索值以及它原本的日期。12 月 26 日是周六，下一交易日已经超出样本，价格比较截至 12 月 25 日。

首轮使用 Yahoo Finance 的收盘价字段（Close）。扩大样本时，我发现其中两条价格序列包含拆分或转增调整，核对过程见第八节。四只 ETF 在 12 月 18 日和 21 日出现数据缺口，按相同代码核对并用腾讯行情补齐开、高、低、收，成交量仍留空。另抽取 12 只股票，逐日核对两处来源的 1,476 个收盘价，差异都在 0.0006 元以内。股价会受除权除息影响，行业 ETF 也只能近似反映公司的业务暴露。

<details>
<summary>展开查看 52 个标的及其分组</summary>

- 银行组有招商银行、工商银行、农业银行、建设银行、中国银行、江苏银行、兴业银行、平安银行和银行 ETF 华宝（512800）。
- 农业相关组有中粮糖业、海南橡胶、\*ST广糖、新赛股份、新农开发、北大荒、隆平高科、登海种业、辉隆股份、华鲁恒升和农业 ETF（159825）。
- 半导体组有中芯国际、北方华创、中微公司、兆易创新、长电科技、通富微电、华天科技、澜起科技、海光信息、豪威集团和半导体 ETF（512480）。
- 有色金属组有紫金矿业、洛阳钼业、江西铜业、云南铜业、铜陵有色、西部矿业、神火股份、中国铝业、山东黄金、北方稀土和有色金属 ETF（512400）。
- 医药组有昭衍新药、药明康德、康龙化成、泰格医药和美迪西。
- 其他对照股为贵州茅台、宁德时代、比亚迪、长江电力和中远海控。

分组依据是研究前设想的产业关联。医药组和其他对照股参与了 12 词的跨主题计算。这些标的按研究问题选取，样本对全市场的代表性有限。

</details>

## 四、局部高点的识别与配对

### 4.1 从整条曲线到几个日期

皮尔逊相关系数用到了每一个交易日。两条线只要在大部分时间里一起抬升，系数就可能很高。要判断几个格外突出的高点是否反复靠近，我借鉴了 Donges 等人的[事件重合分析](https://arxiv.org/abs/1508.03534)，先分别找出两条曲线上的事件日期，再比较日期之间的距离。

具体来说，一个候选峰必须至少和前后三个交易日内的其他点一样高。为了把一次突然的跃升和持续上涨中的小波动区分开，我再看这个峰比两侧较高的那个谷底高出多少。这个高度差称为[峰突出度](https://docs.scipy.org/doc/scipy/reference/generated/scipy.signal.peak_prominences.html)。

- 搜索指数先加 1 再取对数，股价直接取对数。计算突出度时向左右各看至多 10 个交易日。
- 每条曲线单独保留至多 6 个最突出的峰。峰与峰至少间隔 7 个交易日，平顶取中间，突出度相同时先选较早的日期。首尾各 3 天不选峰。
- 搜索峰和收盘峰相差 **不超过 2 个交易日** 就算一次重合。每个峰只配一次。用收盘峰的交易日序号减去搜索峰的交易日序号，正数表示股价更晚见顶，负数表示股价更早见顶。
- 用相同方法在取反后的对数价格中找低点。再用个股收盘价除以对应行业 ETF 收盘价，在这条相对价格曲线上独立选峰。

### 4.2 次数、距离与偶然重合

假设两条曲线各有 6 个峰。每个价格峰连同前后各两天覆盖 5 个交易日，6 个互不重叠的窗口一共覆盖 30 天。即使把搜索峰在 123 个交易日上整体平移，平均也会碰上约 $6 \times 30 / 123 = 1.46$ 次。一次重合并不稀奇。

为了区分同日和相差两天，我还计算了一项考虑距离的分数。设搜索峰和价格峰各有 $m$ 和 $n$ 个，$M$ 是成功配对的日期集合，$i$ 和 $j$ 是交易日序号。

$$
S=\frac{\sum_{(i,j)\in M}(3-|j-i|)}{3\sqrt{mn}}
$$

同日得 3 分，差一天得 2 分，差两天得 1 分。表格保留原始次数，后面的平移检验用这个分数。

我固定价格峰，把整组搜索峰逐日向后挪，超出样本末尾的日期从开头接续。这样能保留搜索峰之间的间距。算完包括原位在内的 123 种排列，再看有多少种得分至少和真实日期一样高。这个比例提供了一个衡量巧合的参照。

### 4.3 预先设定的筛选条件

同主题配对中，两条曲线各至少有 4 个峰，至少重合 3 次，去掉最大搜索峰且不补选后仍重合至少 2 次，同时与股价高点重合的次数多于低点，才进入观察名单。我还把允许的间隔改成 1 天、3 天，分别尝试选取 4 个和 8 个峰，检查结果对参数的依赖。

三张图在研究前就已经看过。预先固定规则可以减少逐只股票调整参数的空间，原始发现仍需要新日期来验证。

## 五、对三组原始观察的复核

### 5.1 厄尔尼诺与农业股

将图 1 的光标移开，逐日数下去，可以看到两个相隔很近的搜索高点。9 月 8 日海南橡胶收于 7.87 元，次日升至 8.15 元。中粮糖业在 9 月 9 日收于 19.80 元。两只股票都在这天创下样本最高收盘价。

从 9 月 4 日星期五开始算，7 日、8 日、9 日分别是第一、第二、第三个交易日。按原先的规则，**图里最醒目的那次重合，两只股票都没有配上**。整段样本内，中粮糖业重合 3 次，海南橡胶 1 次。把窗口放宽一天，两者分别变成 5 次和 2 次。

两张图都用同一条厄尔尼诺日线。上方蓝线是搜索指数，下方棕线是收盘价。实心圆标出配对成功的峰，空心圆标出未配上的峰。浅绿色区域是已重合的搜索峰前后各两个交易日。点击图表可以放大，逐次查看日期，也可用左右方向键切换配对。

<div class="peak-grid">
<a href="/posts/search-interest-plots/el-nino-600737.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/el-nino-600737.svg" width="680" height="434" loading="lazy" alt=""/><span>厄尔尼诺 × 中粮糖业</span><b>3/6</b></a>
<a href="/posts/search-interest-plots/el-nino-601118.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/el-nino-601118.svg" width="680" height="434" loading="lazy" alt=""/><span>厄尔尼诺 × 海南橡胶</span><b>1/6</b></a>
</div>

这也暴露了单日选峰的代价。一条消息持续发酵几天，最高的那一天会挤掉附近的另一个高点。我在初筛之后补做了一项按高热时段计算的检查。

我把每个词对齐后的 123 个值从低到高排列，选取达到或超过第 95 百分位的日期。相邻入选日间隔不超过 3 个交易日时合成一波。只用真正入选的高热日和收盘峰配对，仍限前后 2 个交易日，每波和每个价格峰都只能用一次。

| 厄尔尼诺高热日 | 中粮糖业收盘峰 | 海南橡胶收盘峰 |
|---|---|---|
| 7 月 14 日 | 7 月 10 日 | 未重合 |
| 8 月 18 日 | 8 月 20 日 | 未重合 |
| 9 月 3、4、8 日 | 9 月 9 日 | 9 月 9 日 |
| 10 月 9、12 日 | 10 月 13 日 | 10 月 12 日 |

按交易日对齐后的 4 波高热期中，中粮糖业重合 **4 波**，海南橡胶重合 **2 波**。其中 7 月那次，中粮糖业先见顶。10 月 12 日对应的搜索实际发生在 10 月 10 日星期六。按整波计算时，可选择的日期更多，4/4 和单日法的 3/6 不能直接比较。

还有一个细节改变了我对这张图的理解。只看 9 月 8 日与 9 日，农业相关组的 10 只股票里有 **8 只**在这两天达到样本最高收盘价。其余 38 只股票只有 1 只，ETF 均未计入。这两个日期来自最初的图片，比例只描述这次事件。

[9 月 8 日的市场报道](https://finance.sina.cn/2026-09-08/detail-inirauhw9280806.d.html?wm=3049_0015)已经把厄尔尼诺、白糖和农业股行情放在一起讨论。[中粮糖业 9 月 15 日的公告](https://static.cninfo.com.cn/finalpage/2026-09-15/1225562729.PDF)记录了随后三个交易日的异常波动。这一周的行情很可能带有行业共同因素。只选糖和橡胶两张图，容易高估这两家公司的特殊性。

### 5.2 猴子与昭衍新药

昭衍新药的[非临床研究业务](https://www.joinnlabs.com/service_detail.php?id=231)涉及非人灵长类动物模型，因此这个联想值得核实。但搜猴子的人也可能在找动物视频、游戏或新闻。这个词的含义远比实验用猴宽泛。

我只能依据图 2 的横轴估读日期。6 月 30 日至 12 月 26 日之间，五个红圈约落在 7 月 19 日、8 月 9 日、8 月 12 日、8 月 14 日和 10 月 25 日。把 8 月的三个点合成一波后，得到三次观察。

| 每波最高点的估计日期 | 最近的昭衍新药收盘峰 | 相差交易日 |
|---|---|---:|
| 7 月 19 日 | 7 月 16 日 | −2 |
| 8 月 12 日 | 8 月 18 日 | +4 |
| 10 月 25 日 | 11 月 9 日 | +10 |

把三个估计日期各自前移一天、保持不变或后移一天，一共有 27 种组合。每一种都只有 **1 波**落在两天范围内。如果允许同一波内任一红圈参与配对，8 月 14 日也能配到，结果变为 **2 波**。

我把同样的日期放到另外四家医药公司上，结果如下。

| 公司 | 取每波最高点 | 取波内任一红圈 |
|---|---:|---:|
| 昭衍新药 | 1/3 | 2/3 |
| 泰格医药 | 2/3 | 2/3 |
| 美迪西 | 1/3 | 1/3 |
| 康龙化成 | 0/3 | 1/3 |
| 药明康德 | 0/3 | 0/3 |

泰格医药在第一种口径下还多对上了一次。现有三波观察无法把猴子的搜索热度特别归到昭衍新药，也不足以计算完整日线的相关系数。下一轮需要分别保留猴子、实验猴、食蟹猴、实验猴价格的日表，以及平台未收录的记录。

### 5.3 招商银行与同名搜索

招商银行的水平相关系数只有 0.24，图里两条线整体相似度较低的直觉得到了支持。但 6 个局部搜索峰中有 3 个与收盘峰重合，次数高于海南橡胶。

按日期逐个拆开看，7 月 8 日和 9 月 14 日的收盘峰分别早于搜索峰两天和一天，10 月 19 日两者同日。三个配对中，搜索没有一次先出现。改看相对银行 ETF 华宝的价格，重合次数降至 0。按高热时段计算，3 波中有 1 波重合。

图中还有两个容易误读的位置。10 月 7 日的搜索峰处在国庆休市期间。12 月 25 日的最高收盘恰好落在样本末端，后面缺少确认局部峰所需要的交易日。12 月 26 日又是周六，不能把当天的搜索值拿来和前一天收盘价直接配对。

## 六、扩大到 624 组配对

### 6.1 重合次数与先后顺序

128 个同主题组合中有 **43 对**通过初筛，其中 12 对至少重合 4 次。下面选取 11 组，包括原图中有完整日表的组合。表中“先后顺序”的三个数字依次为**搜索先见峰、同日、股价先见峰**的次数。最后一列是对齐后的搜索指数与收盘价的皮尔逊相关系数。

<div class="search-results">

| 搜索词 | 股票 | 重合 | 先后顺序 | 相关系数 |
|---|---|---:|:---:|---:|
| 厄尔尼诺 | 登海种业 <small>002041</small> | 5/6 | 4 / 1 / 0 | 0.49 |
| 厄尔尼诺 | 隆平高科 <small>000998</small> | 5/6 | 2 / 2 / 1 | 0.56 |
| 有色 | 西部矿业 <small>601168</small> | 4/6 | 1 / 2 / 1 | 0.64 |
| 有色 | 中国铝业 <small>601600</small> | 5/6 | 2 / 2 / 1 | 0.65 |
| 有色 | 神火股份 <small>000933</small> | 4/6 | 2 / 1 / 1 | 0.41 |
| 半导体 | 中微公司 <small>688012</small> | 4/6 | 1 / 2 / 1 | 0.67 |
| 中粮糖业 | 辉隆股份 <small>002556</small> | 4/6 | 2 / 0 / 2 | 0.54 |
| 铜价 | 江西铜业 <small>600362</small> | 4/6 | 1 / 0 / 3 | −0.48 |
| 厄尔尼诺 | 中粮糖业 <small>600737</small> | 3/6 | 2 / 0 / 1 | 0.55 |
| 厄尔尼诺 | 海南橡胶 <small>601118</small> | 1/6 | 1 / 0 / 0 | 0.48 |
| 招商银行 | 招商银行 <small>600036</small> | 3/6 | 0 / 1 / 2 | 0.24 |

</div>

最值得回头看的是**厄尔尼诺与登海种业**。六次搜索高峰中，只有 8 月 18 日那一次没找到相邻的股价高点。两条曲线的整体相关系数为 0.49，单看这个数字，很难看出五次重合里有四次是搜索日期更早。

| 厄尔尼诺搜索峰 | 登海种业收盘峰 | 先后关系 |
|---|---|---|
| 7 月 14 日 | 7 月 15 日 | 搜索早 1 个交易日 |
| 8 月 5 日 | 8 月 6 日 | 搜索早 1 个交易日 |
| 8 月 18 日 | 未重合 | — |
| 9 月 4 日 | 9 月 8 日 | 搜索早 2 个交易日 |
| 10 月 9 日 | 10 月 9 日 | 同日 |
| 11 月 4 日 | 11 月 6 日 | 搜索早 2 个交易日 |

隆平高科同样重合了 5 次，却有 1 次股价先见顶、2 次同日。两家种业公司共同对上了 8 月 5 日、9 月 4 日、10 月 9 日和 11 月 4 日这四个搜索峰。观察两只股票有助于看清行业的共同反应，独立发生的气候事件并没有因此翻倍。

### 6.2 最大搜索峰、价格低点与行业对照

沿用上表中的搜索词，依次做三次检查。第一个检验拿掉最大的搜索峰，不补选新的峰。第二个检验统计搜索高峰附近出现了几次股价低点。最后一列在股价与行业 ETF 的比值上重新找高点，因此可能配到不同的日期。

| 股票 | 去掉最大峰后 | 配到低点 | 相对行业高点 |
|---|---:|---:|---:|
| 登海种业 | 4/5 | 1 | 4 |
| 隆平高科 | 4/5 | 0 | 3 |
| 西部矿业 | 3/5 | 0 | 3 |
| 中国铝业 | 4/5 | 1 | 0 |
| 神火股份 | 3/5 | 0 | 1 |
| 中微公司 | 3/5 | 2 | 2 |
| 辉隆股份 | 3/5 | 2 | 3 |
| 江西铜业 | 4/5 | 3 | 3 |
| 中粮糖业 | 3/5 | 0 | 3 |
| 海南橡胶 | 1/5 | 0 | 1 |
| 招商银行 | 3/5 | 2 | 0 |

**有色与中国铝业、西部矿业。** 两组水平相关系数分别为 0.65 和 0.64。中国铝业按原价重合 5 次，改用相对行业价格后降到 0 次。西部矿业按原价重合 4 次，相对行业仍有 3 次。再看搜索指数与股价各自对数变化的斯皮尔曼秩相关，两者分别只有 −0.07 和 −0.11。半年走势相似、每天同向变化、在相近日期见顶，是三种不同的观察。

**铜价与江西铜业。** 整体相关系数为 −0.48，局部高点仍重合 4 次。这个例子最能说明为什么值得单独研究高点。它也提醒我补上另一半比较，搜索峰还对上了 3 次股价低点。四次高点中有三次股价更早见顶。仅凭重合次数，很容易把市场波动吸引来的关注误读成方向明确的关系。

### 6.3 选峰规则的影响

把窗口从前后 2 个交易日收紧到 1 个，登海种业的重合次数从 5 降到 3，中粮糖业从 3 降到 0，西部矿业仍为 4。另一次检查直接去掉所有休市日的搜索值，登海种业仍有 5 次。不同配对对时间误差的敏感程度差别很大。

<details>
<summary>展开比较 11 组配对在不同规则下的重合次数</summary>

前三列均选至多 6 个峰，分别改变允许的日期差。后两列维持前后 2 个交易日，同时调整两条曲线可选的峰数上限。表内均为次数。

| 股票 | ±1 日 | ±2 日 | ±3 日 | 取 4 峰 | 取 8 峰 |
|---|---:|---:|---:|---:|---:|
| 登海种业 | 3 | 5 | 5 | 2 | 5 |
| 隆平高科 | 2 | 5 | 5 | 3 | 6 |
| 西部矿业 | 4 | 4 | 4 | 2 | 5 |
| 中国铝业 | 5 | 5 | 5 | 2 | 6 |
| 神火股份 | 4 | 4 | 4 | 2 | 4 |
| 中微公司 | 3 | 4 | 4 | 2 | 5 |
| 辉隆股份 | 4 | 4 | 5 | 1 | 5 |
| 江西铜业 | 2 | 4 | 4 | 3 | 4 |
| 中粮糖业 | 0 | 3 | 5 | 2 | 4 |
| 海南橡胶 | 1 | 1 | 2 | 1 | 3 |
| 招商银行 | 2 | 3 | 4 | 1 | 5 |

</details>

### 6.4 局部高点对照图

下面列出首轮通过初筛的全部 43 组配对，共有 144 次峰值重合。同一个搜索峰可以在多只股票上出现，因此这里的次数包含同一事件在不同股票上的重复观察。每张图使用相同的 123 个交易日，两个纵轴分别按各自的最小值和最大值线性缩放，取值范围列在右上角。横向可以对照日期，纵向高度只在同一条曲线内有意义。

**重合 4 次或 5 次的 12 组。** 可以先看两只种业股，再把有色对应的几家公司放在一起比较。实心圆代表重合，空心圆保留未重合的高点。点击任一图可查看六次搜索峰的逐次记录。

<div class="peak-grid">
<a href="/posts/search-interest-plots/el-nino-002041.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/el-nino-002041.svg" width="680" height="434" loading="lazy" alt=""/><span>厄尔尼诺 × 登海种业</span><b>5/6</b></a>
<a href="/posts/search-interest-plots/el-nino-000998.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/el-nino-000998.svg" width="680" height="434" loading="lazy" alt=""/><span>厄尔尼诺 × 隆平高科</span><b>5/6</b></a>
<a href="/posts/search-interest-plots/metals-601600.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/metals-601600.svg" width="680" height="434" loading="lazy" alt=""/><span>有色 × 中国铝业</span><b>5/6</b></a>
<a href="/posts/search-interest-plots/rubber-159825.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/rubber-159825.svg" width="680" height="434" loading="lazy" alt=""/><span>海南橡胶 × 农业ETF</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/sugar-002556.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/sugar-002556.svg" width="680" height="434" loading="lazy" alt=""/><span>中粮糖业 × 辉隆股份</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/metals-601168.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/metals-601168.svg" width="680" height="434" loading="lazy" alt=""/><span>有色 × 西部矿业</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/metals-000933.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/metals-000933.svg" width="680" height="434" loading="lazy" alt=""/><span>有色 × 神火股份</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/metals-601899.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/metals-601899.svg" width="680" height="434" loading="lazy" alt=""/><span>有色 × 紫金矿业</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/copper-600362.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/copper-600362.svg" width="680" height="434" loading="lazy" alt=""/><span>铜价 × 江西铜业</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/copper-000878.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/copper-000878.svg" width="680" height="434" loading="lazy" alt=""/><span>铜价 × 云南铜业</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/copper-000933.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/copper-000933.svg" width="680" height="434" loading="lazy" alt=""/><span>铜价 × 神火股份</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/chips-688012.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/chips-688012.svg" width="680" height="434" loading="lazy" alt=""/><span>半导体 × 中微公司</span><b>4/6</b></a>
</div>

**重合 3 次的 31 组。** 展开下方行业即可查看。部分搜索词本身是公司名称，上方始终是这个名称的搜索指数，下方才是与它配对的证券价格。

<details class="peak-group">
<summary>厄尔尼诺与农业 · 12 组</summary>
<div class="peak-grid">
<a href="/posts/search-interest-plots/el-nino-002556.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/el-nino-002556.svg" width="680" height="434" loading="lazy" alt=""/><span>厄尔尼诺 × 辉隆股份</span><b>3/6</b></a>
<a href="/posts/search-interest-plots/el-nino-600598.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/el-nino-600598.svg" width="680" height="434" loading="lazy" alt=""/><span>厄尔尼诺 × 北大荒</span><b>3/6</b></a>
<a href="/posts/search-interest-plots/el-nino-600737.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/el-nino-600737.svg" width="680" height="434" loading="lazy" alt=""/><span>厄尔尼诺 × 中粮糖业</span><b>3/6</b></a>
<a href="/posts/search-interest-plots/rubber-002041.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/rubber-002041.svg" width="680" height="434" loading="lazy" alt=""/><span>海南橡胶 × 登海种业</span><b>3/6</b></a>
<a href="/posts/search-interest-plots/rubber-002556.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/rubber-002556.svg" width="680" height="434" loading="lazy" alt=""/><span>海南橡胶 × 辉隆股份</span><b>3/6</b></a>
<a href="/posts/search-interest-plots/rubber-000998.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/rubber-000998.svg" width="680" height="434" loading="lazy" alt=""/><span>海南橡胶 × 隆平高科</span><b>3/6</b></a>
<a href="/posts/search-interest-plots/rubber-000911.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/rubber-000911.svg" width="680" height="434" loading="lazy" alt=""/><span>海南橡胶 × *ST广糖</span><b>3/6</b></a>
<a href="/posts/search-interest-plots/rubber-601118.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/rubber-601118.svg" width="680" height="434" loading="lazy" alt=""/><span>海南橡胶 × 海南橡胶</span><b>3/6</b></a>
<a href="/posts/search-interest-plots/rubber-600737.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/rubber-600737.svg" width="680" height="434" loading="lazy" alt=""/><span>海南橡胶 × 中粮糖业</span><b>3/6</b></a>
<a href="/posts/search-interest-plots/sugar-000998.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/sugar-000998.svg" width="680" height="434" loading="lazy" alt=""/><span>中粮糖业 × 隆平高科</span><b>3/6</b></a>
<a href="/posts/search-interest-plots/sugar-600540.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/sugar-600540.svg" width="680" height="434" loading="lazy" alt=""/><span>中粮糖业 × 新赛股份</span><b>3/6</b></a>
<a href="/posts/search-interest-plots/sugar-600598.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/sugar-600598.svg" width="680" height="434" loading="lazy" alt=""/><span>中粮糖业 × 北大荒</span><b>3/6</b></a>
</div>
</details>

<details class="peak-group">
<summary>有色金属 · 11 组</summary>
<div class="peak-grid">
<a href="/posts/search-interest-plots/metals-603993.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/metals-603993.svg" width="680" height="434" loading="lazy" alt=""/><span>有色 × 洛阳钼业</span><b>3/6</b></a>
<a href="/posts/search-interest-plots/metals-000878.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/metals-000878.svg" width="680" height="434" loading="lazy" alt=""/><span>有色 × 云南铜业</span><b>3/6</b></a>
<a href="/posts/search-interest-plots/metals-600362.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/metals-600362.svg" width="680" height="434" loading="lazy" alt=""/><span>有色 × 江西铜业</span><b>3/6</b></a>
<a href="/posts/search-interest-plots/metals-600111.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/metals-600111.svg" width="680" height="434" loading="lazy" alt=""/><span>有色 × 北方稀土</span><b>3/6</b></a>
<a href="/posts/search-interest-plots/metals-600547.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/metals-600547.svg" width="680" height="434" loading="lazy" alt=""/><span>有色 × 山东黄金</span><b>3/6</b></a>
<a href="/posts/search-interest-plots/nonferrous-512400.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/nonferrous-512400.svg" width="680" height="434" loading="lazy" alt=""/><span>有色金属 × 有色金属ETF</span><b>3/6</b></a>
<a href="/posts/search-interest-plots/nonferrous-600111.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/nonferrous-600111.svg" width="680" height="434" loading="lazy" alt=""/><span>有色金属 × 北方稀土</span><b>3/6</b></a>
<a href="/posts/search-interest-plots/copper-603993.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/copper-603993.svg" width="680" height="434" loading="lazy" alt=""/><span>铜价 × 洛阳钼业</span><b>3/6</b></a>
<a href="/posts/search-interest-plots/copper-601899.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/copper-601899.svg" width="680" height="434" loading="lazy" alt=""/><span>铜价 × 紫金矿业</span><b>3/6</b></a>
<a href="/posts/search-interest-plots/zijin-601168.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/zijin-601168.svg" width="680" height="434" loading="lazy" alt=""/><span>紫金矿业 × 西部矿业</span><b>3/6</b></a>
<a href="/posts/search-interest-plots/zijin-601600.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/zijin-601600.svg" width="680" height="434" loading="lazy" alt=""/><span>紫金矿业 × 中国铝业</span><b>3/6</b></a>
</div>
</details>

<details class="peak-group">
<summary>银行 · 4 组</summary>
<div class="peak-grid">
<a href="/posts/search-interest-plots/cmb-000001.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/cmb-000001.svg" width="680" height="434" loading="lazy" alt=""/><span>招商银行 × 平安银行</span><b>3/6</b></a>
<a href="/posts/search-interest-plots/cmb-512800.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/cmb-512800.svg" width="680" height="434" loading="lazy" alt=""/><span>招商银行 × 银行ETF华宝</span><b>3/6</b></a>
<a href="/posts/search-interest-plots/cmb-600036.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/cmb-600036.svg" width="680" height="434" loading="lazy" alt=""/><span>招商银行 × 招商银行</span><b>3/6</b></a>
<a href="/posts/search-interest-plots/banks-000001.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/banks-000001.svg" width="680" height="434" loading="lazy" alt=""/><span>银行股 × 平安银行</span><b>3/6</b></a>
</div>
</details>

<details class="peak-group">
<summary>半导体 · 4 组</summary>
<div class="peak-grid">
<a href="/posts/search-interest-plots/chips-600584.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/chips-600584.svg" width="680" height="434" loading="lazy" alt=""/><span>半导体 × 长电科技</span><b>3/6</b></a>
<a href="/posts/search-interest-plots/smic-688008.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/smic-688008.svg" width="680" height="434" loading="lazy" alt=""/><span>中芯国际 × 澜起科技</span><b>3/6</b></a>
<a href="/posts/search-interest-plots/smic-512480.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/smic-512480.svg" width="680" height="434" loading="lazy" alt=""/><span>中芯国际 × 半导体ETF</span><b>3/6</b></a>
<a href="/posts/search-interest-plots/smic-600584.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/smic-600584.svg" width="680" height="434" loading="lazy" alt=""/><span>中芯国际 × 长电科技</span><b>3/6</b></a>
</div>
</details>

## 七、同主题与跨主题的比较

跨行业也能找到看起来很漂亮的例子。海南橡胶的搜索峰与中国铝业的收盘峰就对上了 5 次。496 个跨主题组合中，有 11 对至少重合 4 次。若只展示得分最高的几对，读者很难判断这样的巧合有多常见。

<details class="peak-group">
<summary>跨主题对照 · 也重合了 4 次或 5 次 · 11 组</summary>
<div class="peak-grid">
<a href="/posts/search-interest-plots/rubber-601600.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/rubber-601600.svg" width="680" height="434" loading="lazy" alt=""/><span>海南橡胶 × 中国铝业</span><b>5/6</b></a>
<a href="/posts/search-interest-plots/rubber-000933.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/rubber-000933.svg" width="680" height="434" loading="lazy" alt=""/><span>海南橡胶 × 神火股份</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/rubber-601168.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/rubber-601168.svg" width="680" height="434" loading="lazy" alt=""/><span>海南橡胶 × 西部矿业</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/rubber-601899.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/rubber-601899.svg" width="680" height="434" loading="lazy" alt=""/><span>海南橡胶 × 紫金矿业</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/nonferrous-600584.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/nonferrous-600584.svg" width="680" height="434" loading="lazy" alt=""/><span>有色金属 × 长电科技</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/copper-600359.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/copper-600359.svg" width="680" height="434" loading="lazy" alt=""/><span>铜价 × 新农开发</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/copper-600540.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/copper-600540.svg" width="680" height="434" loading="lazy" alt=""/><span>铜价 × 新赛股份</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/zijin-601118.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/zijin-601118.svg" width="680" height="434" loading="lazy" alt=""/><span>紫金矿业 × 海南橡胶</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/chip-stocks-000998.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/chip-stocks-000998.svg" width="680" height="434" loading="lazy" alt=""/><span>芯片股 × 隆平高科</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/chip-stocks-002594.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/chip-stocks-002594.svg" width="680" height="434" loading="lazy" alt=""/><span>芯片股 × 比亚迪</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/chip-stocks-601899.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/chip-stocks-601899.svg" width="680" height="434" loading="lazy" alt=""/><span>芯片股 × 紫金矿业</span><b>4/6</b></a>
</div>
</details>

我把每个搜索词与本组所有标的的重合次数取平均，再与它在其他组的平均次数比较。农业和有色金属的差异最大，半导体则呈现相反的结果。

| 搜索词所属组 | 同主题 | 跨主题 | 平均次数差 |
|---|---:|---:|---:|
| 厄尔尼诺与农业 | 2.58 | 1.73 | +0.84 |
| 有色金属 | 2.48 | 1.64 | +0.84 |
| 银行 | 1.67 | 1.24 | +0.42 |
| 半导体 | 1.18 | 1.73 | −0.55 |
| 全部配对 | 2.05 | 1.62 | +0.44 |

全部配对一行按两组各自的配对数加权，差值由未舍入的数计算。换成股价低点，同主题平均重合 1.26 次，跨主题为 1.60 次。

半导体和中微公司单独看重合了 4 次，整个半导体组却落后于跨主题对照。即便指向同一行业，搜索词的措辞也会改变结果。有色在本组平均重合 3.27 次，有色金属只有 2.09 次。后续应当分别保存这两个词的历史。

### 7.1 九月行情对结果的影响

在整理这篇文章时，我又做了一次补充检查。保留原来选出的峰，依次去掉 7 月至 12 月中某一个月涉及的全部重合记录。只要搜索峰或价格峰有一端落在该月，就从计数中扣除，不重新选峰。每组仍按原有配对数求平均，包括扣除后重合次数变成零的组合。

**去掉 9 月后，农业组相对跨主题的平均优势从 0.84 次缩小到 0.41 次。** 全部组合的差值从 0.44 次降至 0.31 次。逐月去掉任何一个月，整体差值都为正，介于 0.23 与 0.49 次之间。半导体组在六次检查中都为负。

9 月那一轮行情确实贡献了农业组约一半的差值。其余月份也有重合，但这些计算仍然共用同一批历史数据。

### 7.2 多重比较与证据强度

同一则新闻可以推动很多词和很多只股票。12 个搜索词选出的峰合起来只覆盖 49 个不同的交易日。624 个配对之间有大量重复信息。

我把所有搜索词一起平移，保持不同词彼此之间的时间关系，也让全部股票保留在原来的日期。比较每一次平移下同主题与跨主题的平均重合次数差。真实日期上的差值在 123 个位置里排第一。去掉同名配对、行业 ETF 和风险警示股票后，差值仍约为 0.40 次。这是初筛后补做的行业层面检查。

单个配对要面对更严格的问题。首轮一次检查 624 对，即使毫无关系也会出现几个高分。对每一对的距离加权分数做平移检验，再把 624 个结果一起做 Benjamini–Hochberg 多重比较校正，最小的调整后 $p$ 值为 **0.534**，没有一对达到 0.05 的阈值。

平移检验假设不同时间位置大致可以互换，季节性和市场状态变化会削弱这一假设。123 个位置也限制了能分辨的最小概率。现有数据支持继续研究主题差异，单个配对的稳定性仍待验证。

<span id="sector-update"></span>

## 八、扩大行业样本后的检验

### 8.1 新增股票与对照组

第一轮有一个明显的局限。我因为想到白糖和橡胶，才去找中粮糖业和海南橡胶。选股时已经带着预期。换一批选股理由与搜索曲线无关的公司，还能看到相同的差别吗？

这一次，我先按照[中证全指行业指数的分类](https://oss-ch.csindex.com.cn/static/html/csindex/public/uploads/indices/detail/files/zh_CN/20260817141755-932077_cn.pdf)和部分主题指数挑选公司，再计算重合。94 份名单里有不少公司重复出现，按代码去重得到 241 家。加上首轮标的、京东方 A 等指定观察对象，共有 267 只股票和 4 只行业 ETF。

[拉卡拉](https://static.cninfo.com.cn/finalpage/2026-10-17/1225609620.PDF)和[拓荆科技](https://www.sse.com.cn/disclosure/fund/announcement/c/new/2026-08-31/588170_20260831_ADJ2.pdf#page=36)在样本期内有停牌记录。我保留了两家公司在名单里的位置，未用前一天的价格补齐空缺。最终进入比较的是 **269 个标的，12 个搜索词，共 3,228 对**。下表单看新增的 217 只股票，避免让第一轮已经见过的结果影响判断。

<details class="peak-group">
<summary>选股依据、停牌记录与价格核对</summary>

每份名单只取沪深股票。先取 2026 年 12 月 25 日成分与 11 月 30 日权重表的交集，再按 11 月权重排序。一般取前三名。电力、电网设备、银行、农业、半导体、有色各取前 12 名，创新药产业取前 15 名。权重同分时按证券代码排序。这里的排名说明股票在相应指数中的位置。用年末名单回看上半年会有幸存者偏差。

我在计算前把银行、农业、半导体和有色各自选出的公司配给原来的四组词。另外单列了三项跨行业检验，分别看厄尔尼诺与发电及空调企业、铜价与电网设备企业、半导体和芯片股与显示面板企业。其他组合用作背景。背景组也可能包含实际的产业联系。

新增个股用腾讯未复权日线。抽取 13 只股票用 Yahoo Finance 日线逐日核对，包括两只停牌股。共同交易日的开、高、低、收差异都小于 0.0006 元。拉卡拉缺 7 个交易日，拓荆科技缺 9 个，两处来源一致。

重新核对首轮收盘价时，华鲁恒升在 7 月 10 日前的 8 个交易日，两处报价相差 1.3 倍，与[每股转增 0.30 股](https://static.cninfo.com.cn/finalpage/2026-07-04/1225408734.PDF)的比例一致。半导体 ETF 在 7 月 3 日前的两天相差 2 倍，对应[基金份额拆分](https://www.kysec.cn/uploadfile/2026/0701/1782885319259946.pdf)。我保留首轮原序列，又统一用腾讯价格复算一次。按个股收盘价统计的重合次数和初筛名单均相同，按相对行业价格计算时有两对的次数发生变化。

</details>

| 新增股票的配对 | 过筛数 / 总数 | 过筛比例 | 平均重合次数 |
|---|---:|---:|---:|
| 同主题 | 29 / 89 | 32.6% | 2.07 |
| 事先列出的跨行业组合 | 3 / 34 | 8.8% | 1.65 |
| 背景组 | 419 / 2,481 | 16.9% | 1.64 |

我又剔除了原搜索日或收盘峰落在 9 月的重合，保留原配对数作为分母。同主题平均重合 1.72 次，背景组 1.37 次。把所有搜索峰一起平移，123 个位置中有 3 个位置的组间差值达到或超过原值，其中包括原位置。

同主题组的 29 对合计有 96 次重合，涉及 39 个不同的对齐交易日。同一天的新闻能让好几家公司一起波动。把两轮共 3,228 对放在一起做多重比较校正，最小的调整后 $p$ 值为 **0.838**。两轮共用这半年的日期，只增加了股票数量。能否在另一段时间重复，仍然没有答案。

### 8.2 同样重合五次，日期差别有多大

<div class="peak-grid">
<a href="/posts/search-interest-plots/metals-000807.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/metals-000807.svg" width="680" height="434" loading="lazy" alt=""/><span>有色 × 云铝股份</span><b>5/6</b></a>
<a href="/posts/search-interest-plots/el-nino-002385.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/el-nino-002385.svg" width="680" height="434" loading="lazy" alt=""/><span>厄尔尼诺 × 大北农</span><b>5/6</b></a>
</div>

看左图，有色与云铝股份重合的五次中，两次同日，另外三次只差一个交易日。看右图，厄尔尼诺与大北农也重合了五次，其中四次刚好踩在两个交易日的边界上。将窗口缩到前后一天，左图保留五次，右图只剩一次。

换一个问题，两者的顺序又变了。以各自行业 ETF 为参照，云铝股份的相对价格只对上两次，大北农对上三次。**日期贴得近，和一家公司的表现能否区别于同行，是两项不同的检验。**

| 搜索词与股票 | ±2 日 | ±1 日 | 配到低点 | 相对行业 |
|---|---:|---:|---:|---:|
| 有色 × 云铝股份 | 5 | 5 | 0 | 2 |
| 厄尔尼诺 × 大北农 | 5 | 1 | 2 | 3 |
| 有色 × 中金黄金 | 4 | 4 | 0 | 1 |
| 中粮糖业 × 新希望 | 4 | 3 | 1 | 3 |
| 海南橡胶 × 牧原股份 | 4 | 2 | 1 | 1 |
| 银行股 × 宁波银行 | 4 | 2 | 1 | 1 |
| 紫金矿业 × 云铝股份 | 4 | 2 | 0 | 3 |

新增同主题配对中，农业组通过 16/36，有色组 9/24，银行组 2/8，半导体组 2/21。农业组包括养殖、饲料和化肥公司。把它们归在一起便于比较，也会让中粮糖业与新希望这样的组合进入同主题组。两家公司真正共同面对的事件还要逐次核实。

**其余 27 组同主题配对**按搜索词所属行业列在下方。点开任一图可以核对每个峰的日期和先后顺序。

<details class="peak-group">
<summary>新增厄尔尼诺与农业 · 15 组</summary>
<div class="peak-grid">
<a href="/posts/search-interest-plots/sugar-000876.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/sugar-000876.svg" width="680" height="434" loading="lazy" alt=""/><span>中粮糖业 × 新希望</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/rubber-002714.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/rubber-002714.svg" width="680" height="434" loading="lazy" alt=""/><span>海南橡胶 × 牧原股份</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/rubber-600486.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/rubber-600486.svg" width="680" height="434" loading="lazy" alt=""/><span>海南橡胶 × 扬农化工</span><b>3/6</b></a>
<a href="/posts/search-interest-plots/rubber-000408.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/rubber-000408.svg" width="680" height="434" loading="lazy" alt=""/><span>海南橡胶 × 藏格矿业</span><b>3/6</b></a>
<a href="/posts/search-interest-plots/rubber-000792.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/rubber-000792.svg" width="680" height="434" loading="lazy" alt=""/><span>海南橡胶 × 盐湖股份</span><b>3/6</b></a>
<a href="/posts/search-interest-plots/el-nino-000876.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/el-nino-000876.svg" width="680" height="434" loading="lazy" alt=""/><span>厄尔尼诺 × 新希望</span><b>3/6</b></a>
<a href="/posts/search-interest-plots/sugar-002157.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/sugar-002157.svg" width="680" height="434" loading="lazy" alt=""/><span>中粮糖业 × 正邦科技</span><b>3/6</b></a>
<a href="/posts/search-interest-plots/rubber-002157.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/rubber-002157.svg" width="680" height="434" loading="lazy" alt=""/><span>海南橡胶 × 正邦科技</span><b>3/6</b></a>
<a href="/posts/search-interest-plots/sugar-002311.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/sugar-002311.svg" width="680" height="434" loading="lazy" alt=""/><span>中粮糖业 × 海大集团</span><b>3/6</b></a>
<a href="/posts/search-interest-plots/rubber-300498.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/rubber-300498.svg" width="680" height="434" loading="lazy" alt=""/><span>海南橡胶 × 温氏股份</span><b>3/6</b></a>
<a href="/posts/search-interest-plots/el-nino-600486.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/el-nino-600486.svg" width="680" height="434" loading="lazy" alt=""/><span>厄尔尼诺 × 扬农化工</span><b>3/6</b></a>
<a href="/posts/search-interest-plots/el-nino-600873.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/el-nino-600873.svg" width="680" height="434" loading="lazy" alt=""/><span>厄尔尼诺 × 梅花生物</span><b>3/6</b></a>
<a href="/posts/search-interest-plots/rubber-000876.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/rubber-000876.svg" width="680" height="434" loading="lazy" alt=""/><span>海南橡胶 × 新希望</span><b>3/6</b></a>
<a href="/posts/search-interest-plots/el-nino-002714.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/el-nino-002714.svg" width="680" height="434" loading="lazy" alt=""/><span>厄尔尼诺 × 牧原股份</span><b>3/6</b></a>
<a href="/posts/search-interest-plots/sugar-002714.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/sugar-002714.svg" width="680" height="434" loading="lazy" alt=""/><span>中粮糖业 × 牧原股份</span><b>3/6</b></a>
</div>
</details>

<details class="peak-group">
<summary>新增有色金属 · 8 组</summary>
<div class="peak-grid">
<a href="/posts/search-interest-plots/metals-600489.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/metals-600489.svg" width="680" height="434" loading="lazy" alt=""/><span>有色 × 中金黄金</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/zijin-000807.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/zijin-000807.svg" width="680" height="434" loading="lazy" alt=""/><span>紫金矿业 × 云铝股份</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/metals-000975.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/metals-000975.svg" width="680" height="434" loading="lazy" alt=""/><span>有色 × 山金国际</span><b>3/6</b></a>
<a href="/posts/search-interest-plots/metals-603799.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/metals-603799.svg" width="680" height="434" loading="lazy" alt=""/><span>有色 × 华友钴业</span><b>3/6</b></a>
<a href="/posts/search-interest-plots/nonferrous-000807.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/nonferrous-000807.svg" width="680" height="434" loading="lazy" alt=""/><span>有色金属 × 云铝股份</span><b>3/6</b></a>
<a href="/posts/search-interest-plots/nonferrous-000975.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/nonferrous-000975.svg" width="680" height="434" loading="lazy" alt=""/><span>有色金属 × 山金国际</span><b>3/6</b></a>
<a href="/posts/search-interest-plots/copper-000807.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/copper-000807.svg" width="680" height="434" loading="lazy" alt=""/><span>铜价 × 云铝股份</span><b>3/6</b></a>
<a href="/posts/search-interest-plots/copper-600988.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/copper-600988.svg" width="680" height="434" loading="lazy" alt=""/><span>铜价 × 赤峰黄金</span><b>3/6</b></a>
</div>
</details>

<details class="peak-group">
<summary>新增银行 · 2 组</summary>
<div class="peak-grid">
<a href="/posts/search-interest-plots/banks-002142.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/banks-002142.svg" width="680" height="434" loading="lazy" alt=""/><span>银行股 × 宁波银行</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/cmb-601328.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/cmb-601328.svg" width="680" height="434" loading="lazy" alt=""/><span>招商银行 × 交通银行</span><b>3/6</b></a>
</div>
</details>

<details class="peak-group">
<summary>新增半导体 · 2 组</summary>
<div class="peak-grid">
<a href="/posts/search-interest-plots/chips-688120.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/chips-688120.svg" width="680" height="434" loading="lazy" alt=""/><span>半导体 × 华海清科</span><b>3/6</b></a>
<a href="/posts/search-interest-plots/smic-688361.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/smic-688361.svg" width="680" height="434" loading="lazy" alt=""/><span>中芯国际 × 中科飞测</span><b>3/6</b></a>
</div>
</details>

### 8.3 没有明显业务联系的高分配对

<div class="peak-grid">
<a href="/posts/search-interest-plots/chips-000568.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/chips-000568.svg" width="680" height="434" loading="lazy" alt=""/><span>半导体 × 泸州老窖</span><b>5/6</b></a>
<a href="/posts/search-interest-plots/nonferrous-688256.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/nonferrous-688256.svg" width="680" height="434" loading="lazy" alt=""/><span>有色金属 × 寒武纪</span><b>5/6</b></a>
</div>

半导体和泸州老窖的五次重合全都在前后一天之内，其中三次同日。单看日期，这个例子和云铝股份一样整齐。两条曲线为什么会同时见顶，单凭这些日期无从判断。

为方便对照，沿用首轮画图的标准，把新增背景组里重合至少四次的 93 对全部列出。其中 8 对重合五次，另有 85 对重合四次。这里按次数收录，即便和股价低点也常常重合，图仍保留。

<details class="peak-group">
<summary>其余重合五次的背景对照 · 6 组</summary>
<div class="peak-grid">
<a href="/posts/search-interest-plots/rubber-600754.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/rubber-600754.svg" width="680" height="434" loading="lazy" alt=""/><span>海南橡胶 × 锦江酒店</span><b>5/6</b></a>
<a href="/posts/search-interest-plots/metals-600968.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/metals-600968.svg" width="680" height="434" loading="lazy" alt=""/><span>有色 × 海油发展</span><b>5/6</b></a>
<a href="/posts/search-interest-plots/metals-001979.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/metals-001979.svg" width="680" height="434" loading="lazy" alt=""/><span>有色 × 招商蛇口</span><b>5/6</b></a>
<a href="/posts/search-interest-plots/el-nino-601877.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/el-nino-601877.svg" width="680" height="434" loading="lazy" alt=""/><span>厄尔尼诺 × 正泰电器</span><b>5/6</b></a>
<a href="/posts/search-interest-plots/el-nino-002517.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/el-nino-002517.svg" width="680" height="434" loading="lazy" alt=""/><span>厄尔尼诺 × 恺英网络</span><b>5/6</b></a>
<a href="/posts/search-interest-plots/chip-stocks-601877.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/chip-stocks-601877.svg" width="680" height="434" loading="lazy" alt=""/><span>芯片股 × 正泰电器</span><b>5/6</b></a>
</div>
</details>

<details class="peak-group">
<summary>厄尔尼诺与农业相关搜索词 · 重合四次 · 28 组</summary>
<div class="peak-grid">
<a href="/posts/search-interest-plots/el-nino-002832.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/el-nino-002832.svg" width="680" height="434" loading="lazy" alt=""/><span>厄尔尼诺 × 比音勒芬</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/rubber-600489.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/rubber-600489.svg" width="680" height="434" loading="lazy" alt=""/><span>海南橡胶 × 中金黄金</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/rubber-000807.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/rubber-000807.svg" width="680" height="434" loading="lazy" alt=""/><span>海南橡胶 × 云铝股份</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/rubber-000338.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/rubber-000338.svg" width="680" height="434" loading="lazy" alt=""/><span>海南橡胶 × 潍柴动力</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/sugar-002517.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/sugar-002517.svg" width="680" height="434" loading="lazy" alt=""/><span>中粮糖业 × 恺英网络</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/sugar-002602.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/sugar-002602.svg" width="680" height="434" loading="lazy" alt=""/><span>中粮糖业 × 世纪华通</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/rubber-600989.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/rubber-600989.svg" width="680" height="434" loading="lazy" alt=""/><span>海南橡胶 × 宝丰能源</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/el-nino-601601.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/el-nino-601601.svg" width="680" height="434" loading="lazy" alt=""/><span>厄尔尼诺 × 中国太保</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/el-nino-603087.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/el-nino-603087.svg" width="680" height="434" loading="lazy" alt=""/><span>厄尔尼诺 × 甘李药业</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/rubber-001979.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/rubber-001979.svg" width="680" height="434" loading="lazy" alt=""/><span>海南橡胶 × 招商蛇口</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/rubber-002266.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/rubber-002266.svg" width="680" height="434" loading="lazy" alt=""/><span>海南橡胶 × 浙富控股</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/sugar-300475.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/sugar-300475.svg" width="680" height="434" loading="lazy" alt=""/><span>中粮糖业 × 香农芯创</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/rubber-300957.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/rubber-300957.svg" width="680" height="434" loading="lazy" alt=""/><span>海南橡胶 × 贝泰妮</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/rubber-600150.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/rubber-600150.svg" width="680" height="434" loading="lazy" alt=""/><span>海南橡胶 × 中国船舶</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/rubber-600309.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/rubber-600309.svg" width="680" height="434" loading="lazy" alt=""/><span>海南橡胶 × 万华化学</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/rubber-600871.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/rubber-600871.svg" width="680" height="434" loading="lazy" alt=""/><span>海南橡胶 × 石化油服</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/sugar-601100.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/sugar-601100.svg" width="680" height="434" loading="lazy" alt=""/><span>中粮糖业 × 恒立液压</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/el-nino-601933.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/el-nino-601933.svg" width="680" height="434" loading="lazy" alt=""/><span>厄尔尼诺 × 永辉超市</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/el-nino-002202.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/el-nino-002202.svg" width="680" height="434" loading="lazy" alt=""/><span>厄尔尼诺 × 金风科技</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/sugar-300144.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/sugar-300144.svg" width="680" height="434" loading="lazy" alt=""/><span>中粮糖业 × 宋城演艺</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/el-nino-600196.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/el-nino-600196.svg" width="680" height="434" loading="lazy" alt=""/><span>厄尔尼诺 × 复星医药</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/sugar-600885.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/sugar-600885.svg" width="680" height="434" loading="lazy" alt=""/><span>中粮糖业 × 宏发股份</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/sugar-600893.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/sugar-600893.svg" width="680" height="434" loading="lazy" alt=""/><span>中粮糖业 × 航发动力</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/sugar-688017.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/sugar-688017.svg" width="680" height="434" loading="lazy" alt=""/><span>中粮糖业 × 绿的谐波</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/rubber-688235.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/rubber-688235.svg" width="680" height="434" loading="lazy" alt=""/><span>海南橡胶 × 百济神州</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/sugar-000568.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/sugar-000568.svg" width="680" height="434" loading="lazy" alt=""/><span>中粮糖业 × 泸州老窖</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/el-nino-000963.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/el-nino-000963.svg" width="680" height="434" loading="lazy" alt=""/><span>厄尔尼诺 × 华东医药</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/el-nino-600859.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/el-nino-600859.svg" width="680" height="434" loading="lazy" alt=""/><span>厄尔尼诺 × 王府井</span><b>4/6</b></a>
</div>
</details>

<details class="peak-group">
<summary>有色金属相关搜索词 · 重合四次 · 33 组</summary>
<div class="peak-grid">
<a href="/posts/search-interest-plots/nonferrous-000685.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/nonferrous-000685.svg" width="680" height="434" loading="lazy" alt=""/><span>有色金属 × 中山公用</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/zijin-300957.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/zijin-300957.svg" width="680" height="434" loading="lazy" alt=""/><span>紫金矿业 × 贝泰妮</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/metals-600089.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/metals-600089.svg" width="680" height="434" loading="lazy" alt=""/><span>有色 × 特变电工</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/nonferrous-601138.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/nonferrous-601138.svg" width="680" height="434" loading="lazy" alt=""/><span>有色金属 × 工业富联</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/nonferrous-688002.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/nonferrous-688002.svg" width="680" height="434" loading="lazy" alt=""/><span>有色金属 × 睿创微纳</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/nonferrous-688120.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/nonferrous-688120.svg" width="680" height="434" loading="lazy" alt=""/><span>有色金属 × 华海清科</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/copper-002831.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/copper-002831.svg" width="680" height="434" loading="lazy" alt=""/><span>铜价 × 裕同科技</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/nonferrous-300274.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/nonferrous-300274.svg" width="680" height="434" loading="lazy" alt=""/><span>有色金属 × 阳光电源</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/metals-600256.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/metals-600256.svg" width="680" height="434" loading="lazy" alt=""/><span>有色 × 广汇能源</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/zijin-600406.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/zijin-600406.svg" width="680" height="434" loading="lazy" alt=""/><span>紫金矿业 × 国电南瑞</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/metals-600754.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/metals-600754.svg" width="680" height="434" loading="lazy" alt=""/><span>有色 × 锦江酒店</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/zijin-600795.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/zijin-600795.svg" width="680" height="434" loading="lazy" alt=""/><span>紫金矿业 × 国电电力</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/nonferrous-000100.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/nonferrous-000100.svg" width="680" height="434" loading="lazy" alt=""/><span>有色金属 × TCL科技</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/nonferrous-000725.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/nonferrous-000725.svg" width="680" height="434" loading="lazy" alt=""/><span>有色金属 × 京东方A</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/metals-002648.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/metals-002648.svg" width="680" height="434" loading="lazy" alt=""/><span>有色 × 卫星化学</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/zijin-003816.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/zijin-003816.svg" width="680" height="434" loading="lazy" alt=""/><span>紫金矿业 × 中国广核</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/zijin-600690.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/zijin-600690.svg" width="680" height="434" loading="lazy" alt=""/><span>紫金矿业 × 海尔智家</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/metals-600873.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/metals-600873.svg" width="680" height="434" loading="lazy" alt=""/><span>有色 × 梅花生物</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/metals-600989.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/metals-600989.svg" width="680" height="434" loading="lazy" alt=""/><span>有色 × 宝丰能源</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/nonferrous-688538.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/nonferrous-688538.svg" width="680" height="434" loading="lazy" alt=""/><span>有色金属 × 和辉光电</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/metals-000338.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/metals-000338.svg" width="680" height="434" loading="lazy" alt=""/><span>有色 × 潍柴动力</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/zijin-000568.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/zijin-000568.svg" width="680" height="434" loading="lazy" alt=""/><span>紫金矿业 × 泸州老窖</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/copper-000876.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/copper-000876.svg" width="680" height="434" loading="lazy" alt=""/><span>铜价 × 新希望</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/nonferrous-300604.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/nonferrous-300604.svg" width="680" height="434" loading="lazy" alt=""/><span>有色金属 × 长川科技</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/nonferrous-600010.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/nonferrous-600010.svg" width="680" height="434" loading="lazy" alt=""/><span>有色金属 × 包钢股份</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/zijin-600011.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/zijin-600011.svg" width="680" height="434" loading="lazy" alt=""/><span>紫金矿业 × 华能国际</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/zijin-600989.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/zijin-600989.svg" width="680" height="434" loading="lazy" alt=""/><span>紫金矿业 × 宝丰能源</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/zijin-601985.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/zijin-601985.svg" width="680" height="434" loading="lazy" alt=""/><span>紫金矿业 × 中国核电</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/metals-688235.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/metals-688235.svg" width="680" height="434" loading="lazy" alt=""/><span>有色 × 百济神州</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/copper-002202.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/copper-002202.svg" width="680" height="434" loading="lazy" alt=""/><span>铜价 × 金风科技</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/copper-002517.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/copper-002517.svg" width="680" height="434" loading="lazy" alt=""/><span>铜价 × 恺英网络</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/metals-600150.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/metals-600150.svg" width="680" height="434" loading="lazy" alt=""/><span>有色 × 中国船舶</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/metals-688506.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/metals-688506.svg" width="680" height="434" loading="lazy" alt=""/><span>有色 × 百利天恒</span><b>4/6</b></a>
</div>
</details>

<details class="peak-group">
<summary>银行相关搜索词 · 重合四次 · 6 组</summary>
<div class="peak-grid">
<a href="/posts/search-interest-plots/banks-600583.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/banks-600583.svg" width="680" height="434" loading="lazy" alt=""/><span>银行股 × 海油工程</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/banks-601857.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/banks-601857.svg" width="680" height="434" loading="lazy" alt=""/><span>银行股 × 中国石油</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/banks-000661.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/banks-000661.svg" width="680" height="434" loading="lazy" alt=""/><span>银行股 × 长春高新</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/banks-300184.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/banks-300184.svg" width="680" height="434" loading="lazy" alt=""/><span>银行股 × 力源信息</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/banks-600018.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/banks-600018.svg" width="680" height="434" loading="lazy" alt=""/><span>银行股 × 上港集团</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/banks-600795.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/banks-600795.svg" width="680" height="434" loading="lazy" alt=""/><span>银行股 × 国电电力</span><b>4/6</b></a>
</div>
</details>

<details class="peak-group">
<summary>半导体相关搜索词 · 重合四次 · 18 组</summary>
<div class="peak-grid">
<a href="/posts/search-interest-plots/chip-stocks-300144.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/chip-stocks-300144.svg" width="680" height="434" loading="lazy" alt=""/><span>芯片股 × 宋城演艺</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/chip-stocks-300957.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/chip-stocks-300957.svg" width="680" height="434" loading="lazy" alt=""/><span>芯片股 × 贝泰妮</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/chips-600690.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/chips-600690.svg" width="680" height="434" loading="lazy" alt=""/><span>半导体 × 海尔智家</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/smic-600048.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/smic-600048.svg" width="680" height="434" loading="lazy" alt=""/><span>中芯国际 × 保利发展</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/chip-stocks-600475.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/chip-stocks-600475.svg" width="680" height="434" loading="lazy" alt=""/><span>芯片股 × 华光环能</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/chip-stocks-601318.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/chip-stocks-601318.svg" width="680" height="434" loading="lazy" alt=""/><span>芯片股 × 中国平安</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/chips-688271.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/chips-688271.svg" width="680" height="434" loading="lazy" alt=""/><span>半导体 × 联影医疗</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/chip-stocks-600690.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/chip-stocks-600690.svg" width="680" height="434" loading="lazy" alt=""/><span>芯片股 × 海尔智家</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/chips-600754.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/chips-600754.svg" width="680" height="434" loading="lazy" alt=""/><span>半导体 × 锦江酒店</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/smic-600871.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/smic-600871.svg" width="680" height="434" loading="lazy" alt=""/><span>中芯国际 × 石化油服</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/chip-stocks-601111.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/chip-stocks-601111.svg" width="680" height="434" loading="lazy" alt=""/><span>芯片股 × 中国国航</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/chips-000400.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/chips-000400.svg" width="680" height="434" loading="lazy" alt=""/><span>半导体 × 许继电气</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/chips-000598.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/chips-000598.svg" width="680" height="434" loading="lazy" alt=""/><span>半导体 × 兴蓉环境</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/chip-stocks-002385.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/chip-stocks-002385.svg" width="680" height="434" loading="lazy" alt=""/><span>芯片股 × 大北农</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/chips-600025.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/chips-600025.svg" width="680" height="434" loading="lazy" alt=""/><span>半导体 × 华能水电</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/chip-stocks-600031.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/chip-stocks-600031.svg" width="680" height="434" loading="lazy" alt=""/><span>芯片股 × 三一重工</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/chip-stocks-601601.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/chip-stocks-601601.svg" width="680" height="434" loading="lazy" alt=""/><span>芯片股 × 中国太保</span><b>4/6</b></a>
<a href="/posts/search-interest-plots/chips-600027.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/chips-600027.svg" width="680" height="434" loading="lazy" alt=""/><span>半导体 × 华电国际</span><b>4/6</b></a>
</div>
</details>

<span id="sector-peers"></span>

## 九、电力、创新药和显示面板的同行比较

扩大股票池以后，我最想查的是长江电力、恒瑞医药和京东方 A。偏偏这三家公司需要的一些关键词还没有日表。手头的 12 个词可以拿来检验相邻行业的联想，也可以先用行情判断应该找谁作对照。

### 9.1 从天气、电网和芯片到个股

<div class="peak-grid">
<a href="/posts/search-interest-plots/el-nino-600900.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/el-nino-600900.svg" width="680" height="434" loading="lazy" alt=""/><span>厄尔尼诺 × 长江电力</span><b>2/6</b></a>
<a href="/posts/search-interest-plots/el-nino-600795.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/el-nino-600795.svg" width="680" height="434" loading="lazy" alt=""/><span>厄尔尼诺 × 国电电力</span><b>2/6</b></a>
</div>

**电力。** 我原先设想厄尔尼诺的新闻也许会引起人们对用电、来水和发电的关注。用同一条搜索曲线去比较四家水电和四家火电企业，没有一家达到初筛条件。长江电力配到两次股价高点，配到低点反而有三次。下一轮，水电组应当单看三峡水位和长江来水，火电组则要把用电高峰和动力煤价格分开。

<div class="peak-grid">
<a href="/posts/search-interest-plots/chips-000725.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/chips-000725.svg" width="680" height="434" loading="lazy" alt=""/><span>半导体 × 京东方A</span><b>2/6</b></a>
<a href="/posts/search-interest-plots/chip-stocks-000725.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/chip-stocks-000725.svg" width="680" height="434" loading="lazy" alt=""/><span>芯片股 × 京东方A</span><b>1/6</b></a>
</div>

**显示面板。** 京东方 A 在电子指数两期名单的交集中按权重排第三。我用半导体和芯片股分别对照，前者命中两个高点、两个低点，后者各一个。我更想比较面板涨价、折叠屏与京东方三个词。一个对应产品价格，一个对应新品发布，还有一个直接指向公司。三个词可能在完全不同的日期受到关注。

把厄尔尼诺与发电及空调企业、铜价与电网设备企业、芯片相关词与面板厂商这三项检验放在一起，有 35 对。其中长江电力已在首轮作为对照，另外 34 对来自本轮新增股票。只有芯片股与维信诺、厄尔尼诺与海尔智家、铜价与宏发股份达到初筛条件，各重合三次。宏发股份还配到了两次价格低点。

<div class="peak-grid">
<a href="/posts/search-interest-plots/chip-stocks-002387.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/chip-stocks-002387.svg" width="680" height="434" loading="lazy" alt=""/><span>芯片股 × 维信诺</span><b>3/6</b></a>
<a href="/posts/search-interest-plots/el-nino-600690.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/el-nino-600690.svg" width="680" height="434" loading="lazy" alt=""/><span>厄尔尼诺 × 海尔智家</span><b>3/6</b></a>
<a href="/posts/search-interest-plots/copper-600885.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/copper-600885.svg" width="680" height="434" loading="lazy" alt=""/><span>铜价 × 宏发股份</span><b>3/6</b></a>
</div>

<details class="peak-group">
<summary>水电、火电与空调 · 8 组</summary>
<div class="peak-grid">
<a href="/posts/search-interest-plots/el-nino-600023.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/el-nino-600023.svg" width="680" height="434" loading="lazy" alt=""/><span>厄尔尼诺 × 浙能电力</span><b>1/6</b></a>
<a href="/posts/search-interest-plots/el-nino-600886.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/el-nino-600886.svg" width="680" height="434" loading="lazy" alt=""/><span>厄尔尼诺 × 国投电力</span><b>1/6</b></a>
<a href="/posts/search-interest-plots/el-nino-600011.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/el-nino-600011.svg" width="680" height="434" loading="lazy" alt=""/><span>厄尔尼诺 × 华能国际</span><b>1/6</b></a>
<a href="/posts/search-interest-plots/el-nino-600025.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/el-nino-600025.svg" width="680" height="434" loading="lazy" alt=""/><span>厄尔尼诺 × 华能水电</span><b>1/6</b></a>
<a href="/posts/search-interest-plots/el-nino-600027.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/el-nino-600027.svg" width="680" height="434" loading="lazy" alt=""/><span>厄尔尼诺 × 华电国际</span><b>1/6</b></a>
<a href="/posts/search-interest-plots/el-nino-600674.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/el-nino-600674.svg" width="680" height="434" loading="lazy" alt=""/><span>厄尔尼诺 × 川投能源</span><b>1/6</b></a>
<a href="/posts/search-interest-plots/el-nino-000333.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/el-nino-000333.svg" width="680" height="434" loading="lazy" alt=""/><span>厄尔尼诺 × 美的集团</span><b>0/6</b></a>
<a href="/posts/search-interest-plots/el-nino-000651.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/el-nino-000651.svg" width="680" height="434" loading="lazy" alt=""/><span>厄尔尼诺 × 格力电器</span><b>0/6</b></a>
</div>
</details>

<details class="peak-group">
<summary>铜价与电网设备 · 11 组</summary>
<div class="peak-grid">
<a href="/posts/search-interest-plots/copper-300001.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/copper-300001.svg" width="680" height="434" loading="lazy" alt=""/><span>铜价 × 特锐德</span><b>3/6</b></a>
<a href="/posts/search-interest-plots/copper-002028.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/copper-002028.svg" width="680" height="434" loading="lazy" alt=""/><span>铜价 × 思源电气</span><b>2/6</b></a>
<a href="/posts/search-interest-plots/copper-600089.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/copper-600089.svg" width="680" height="434" loading="lazy" alt=""/><span>铜价 × 特变电工</span><b>2/6</b></a>
<a href="/posts/search-interest-plots/copper-600522.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/copper-600522.svg" width="680" height="434" loading="lazy" alt=""/><span>铜价 × 中天科技</span><b>2/6</b></a>
<a href="/posts/search-interest-plots/copper-601208.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/copper-601208.svg" width="680" height="434" loading="lazy" alt=""/><span>铜价 × 东材科技</span><b>2/6</b></a>
<a href="/posts/search-interest-plots/copper-000400.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/copper-000400.svg" width="680" height="434" loading="lazy" alt=""/><span>铜价 × 许继电气</span><b>2/6</b></a>
<a href="/posts/search-interest-plots/copper-600312.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/copper-600312.svg" width="680" height="434" loading="lazy" alt=""/><span>铜价 × 平高电气</span><b>2/6</b></a>
<a href="/posts/search-interest-plots/copper-600487.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/copper-600487.svg" width="680" height="434" loading="lazy" alt=""/><span>铜价 × 亨通光电</span><b>2/6</b></a>
<a href="/posts/search-interest-plots/copper-601179.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/copper-601179.svg" width="680" height="434" loading="lazy" alt=""/><span>铜价 × 中国西电</span><b>2/6</b></a>
<a href="/posts/search-interest-plots/copper-601877.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/copper-601877.svg" width="680" height="434" loading="lazy" alt=""/><span>铜价 × 正泰电器</span><b>1/6</b></a>
<a href="/posts/search-interest-plots/copper-600406.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/copper-600406.svg" width="680" height="434" loading="lazy" alt=""/><span>铜价 × 国电南瑞</span><b>0/6</b></a>
</div>
</details>

<details class="peak-group">
<summary>半导体、芯片股与面板厂商 · 9 组</summary>
<div class="peak-grid">
<a href="/posts/search-interest-plots/chips-000100.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/chips-000100.svg" width="680" height="434" loading="lazy" alt=""/><span>半导体 × TCL科技</span><b>2/6</b></a>
<a href="/posts/search-interest-plots/chips-688538.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/chips-688538.svg" width="680" height="434" loading="lazy" alt=""/><span>半导体 × 和辉光电</span><b>2/6</b></a>
<a href="/posts/search-interest-plots/chip-stocks-688538.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/chip-stocks-688538.svg" width="680" height="434" loading="lazy" alt=""/><span>芯片股 × 和辉光电</span><b>2/6</b></a>
<a href="/posts/search-interest-plots/chips-000050.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/chips-000050.svg" width="680" height="434" loading="lazy" alt=""/><span>半导体 × 深天马A</span><b>2/6</b></a>
<a href="/posts/search-interest-plots/chip-stocks-000050.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/chip-stocks-000050.svg" width="680" height="434" loading="lazy" alt=""/><span>芯片股 × 深天马A</span><b>2/6</b></a>
<a href="/posts/search-interest-plots/chips-600707.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/chips-600707.svg" width="680" height="434" loading="lazy" alt=""/><span>半导体 × 彩虹股份</span><b>2/6</b></a>
<a href="/posts/search-interest-plots/chip-stocks-600707.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/chip-stocks-600707.svg" width="680" height="434" loading="lazy" alt=""/><span>芯片股 × 彩虹股份</span><b>2/6</b></a>
<a href="/posts/search-interest-plots/chip-stocks-000100.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/chip-stocks-000100.svg" width="680" height="434" loading="lazy" alt=""/><span>芯片股 × TCL科技</span><b>1/6</b></a>
<a href="/posts/search-interest-plots/chips-002387.svg" target="_blank" rel="noopener"><img src="/posts/search-interest-plots/chips-002387.svg" width="680" height="434" loading="lazy" alt=""/><span>半导体 × 维信诺</span><b>1/6</b></a>
</div>
</details>

### 9.2 指数权重和同行联动

**创新药。** 最初研究猴子与昭衍新药时，我把几家研发服务商放在一起比较。现在加入[中证创新药产业指数](https://oss-ch.csindex.com.cn/static/html/csindex/public/uploads/indices/detail/files/zh_CN/931152factsheet.pdf)中的代表公司，同一份名单里既有恒瑞医药、百济神州，也有药明康德、康龙化成。新药获批、海外授权和实验动物价格对应不同的业务环节。我把药企和研发服务商分开，先看组内公司平时是否一起波动。

我为七个细分组做了同一项检查。对 265 只股票分别计算每日收盘价的对数变化，减去当天 265 只股票的中位数。然后把目标公司从同行中拿掉，计算其余同行当天变化的中位数。最后比较目标公司和这条同行序列的斯皮尔曼秩相关。122 个日变化按时间平分，前后各 61 个。

**下图只比较股价。** 蓝色圆点表示前半段，棕色方点表示后半段。两点相隔越远，两段时间里这家公司跟随同行变化的程度差别越大。

<div class="peak-grid peer-grid">
<a href="/posts/search-interest-plots/peers-power.svg" target="_blank" rel="noopener" aria-label="放大电力、电网与储能同行联动图"><img src="/posts/search-interest-plots/peers-power.svg" width="680" height="496" loading="lazy" alt="电力、电网与储能各公司与同行的价格变化秩相关，前后各 61 个交易日。"/></a>
<a href="/posts/search-interest-plots/peers-medicine-display.svg" target="_blank" rel="noopener" aria-label="放大创新药、研发服务与面板同行联动图"><img src="/posts/search-interest-plots/peers-medicine-display.svg" width="680" height="496" loading="lazy" alt="创新药、研发服务与面板各公司与同行的价格变化秩相关，前后各 61 个交易日。"/></a>
</div>

国电南瑞在电网设备组的权重排第一，与其余 11 家公司的相关系数却从 0.22 变成了 −0.12。中国西电在同一组中为 0.62 和 0.65。如果只看指数第一大权重股，可能漏掉行业里其他公司的共同变化。电网设备还值得按具体设备和招标品类再分组。

京东方 A 与其余五家面板企业的相关系数为 0.61 和 0.58。TCL 科技的两段数值是 0.64 和 0.11。两家公司都可以用来比较面板事件，但在样本后半段，选哪一家作参照会明显改变结果。

<details class="peak-group">
<summary>七个分组的全部 46 家公司与同行的价格变化相关性</summary>

| 分组 | 公司 | 前半段 | 后半段 |
|---|---|---:|---:|
| 水电 | 川投能源 | 0.87 | 0.88 |
| 水电 | 华能水电 | 0.85 | 0.91 |
| 水电 | 长江电力 | 0.85 | 0.89 |
| 水电 | 国投电力 | 0.79 | 0.94 |
| 火电 | 华电国际 | 0.69 | 0.76 |
| 火电 | 华能国际 | 0.61 | 0.73 |
| 火电 | 国电电力 | 0.59 | 0.72 |
| 火电 | 浙能电力 | 0.65 | 0.58 |
| 电网设备 | 中国西电 | 0.62 | 0.65 |
| 电网设备 | 特锐德 | 0.56 | 0.49 |
| 电网设备 | 思源电气 | 0.42 | 0.35 |
| 电网设备 | 特变电工 | 0.56 | 0.14 |
| 电网设备 | 平高电气 | 0.56 | 0.07 |
| 电网设备 | 中天科技 | 0.36 | 0.27 |
| 电网设备 | 正泰电器 | 0.34 | 0.27 |
| 电网设备 | 亨通光电 | 0.36 | 0.27 |
| 电网设备 | 许继电气 | 0.40 | 0.08 |
| 电网设备 | 宏发股份 | 0.27 | 0.15 |
| 电网设备 | 东材科技 | 0.15 | 0.25 |
| 电网设备 | 国电南瑞 | 0.22 | −0.12 |
| 创新药企 | 艾力斯 | 0.61 | 0.48 |
| 创新药企 | 科伦药业 | 0.63 | 0.46 |
| 创新药企 | 百济神州 | 0.59 | 0.49 |
| 创新药企 | 甘李药业 | 0.57 | 0.48 |
| 创新药企 | 华东医药 | 0.67 | 0.37 |
| 创新药企 | 信立泰 | 0.54 | 0.42 |
| 创新药企 | 百利天恒 | 0.56 | 0.36 |
| 创新药企 | 复星医药 | 0.66 | 0.21 |
| 创新药企 | 长春高新 | 0.48 | 0.26 |
| 创新药企 | 海思科 | 0.44 | 0.33 |
| 创新药企 | 恒瑞医药 | 0.47 | 0.23 |
| 研发服务 | 凯莱英 | 0.86 | 0.75 |
| 研发服务 | 康龙化成 | 0.79 | 0.70 |
| 研发服务 | 美迪西 | 0.68 | 0.76 |
| 研发服务 | 昭衍新药 | 0.75 | 0.65 |
| 研发服务 | 药明康德 | 0.74 | 0.65 |
| 研发服务 | 泰格医药 | 0.62 | 0.57 |
| 显示面板 | 京东方A | 0.61 | 0.58 |
| 显示面板 | 彩虹股份 | 0.62 | 0.50 |
| 显示面板 | 深天马A | 0.47 | 0.62 |
| 显示面板 | TCL科技 | 0.64 | 0.11 |
| 显示面板 | 维信诺 | 0.41 | 0.32 |
| 显示面板 | 和辉光电 | 0.14 | 0.36 |
| 储能设备 | 亿纬锂能 | 0.58 | 0.50 |
| 储能设备 | 宁德时代 | 0.47 | 0.58 |
| 储能设备 | 德业股份 | 0.51 | 0.35 |

同行中位数排除了目标公司，计算全体股票的中位数时保留了它。对两条序列扣除同一项会改变相关系数。储能组只有三家公司，每只股票的对照仅有另外两家。这里的结果用于选择后续的对照公司。

</details>

### 9.3 下一批需要核验的搜索词

整理行业名、公司名和事件词后，共有 491 个不重复的候选词。目前取得了 12 个词的完整日表，余下 479 个还要核实平台是否收录、日期是否齐全。我先列了七组各五个词，方便用同样的地域和时间范围逐组比较。

| 分组 | 优先核实的 35 个词 |
|---|---|
| 水电 | 水电、三峡水位、长江来水、长江电力、华能水电 |
| 火电 | 火电、用电高峰、动力煤价格、华能国际、国电电力 |
| 电网设备 | 特高压、电网投资、变压器出口、国电南瑞、中国西电 |
| 储能设备 | 储能、储能招标、储能电池、阳光电源、亿纬锂能 |
| 创新药企 | 创新药、创新药出海、医保谈判、恒瑞医药、百济神州 |
| 研发服务 | 医药外包、实验猴、猴子、药明康德、昭衍新药 |
| 显示面板 | 京东方、面板涨价、液晶面板、折叠屏、TCL科技 |

同一个热点下，我会记录事件词、行业词和公司名各自第一次异常的日期。比如先搜折叠屏，再搜京东方，与京东方股价先异常、投资者随后搜索公司名，是两种不同的时间顺序。要分清它们，还得把股价、成交量和新闻首次发布的时间一起放进来。

<span id="signal-check"></span>

## 十、每日提醒与事后高点的差距

有色与云铝股份的五次重合给我留下了另一个问题。如果每天只在搜索指数创 60 日新高时记录异常，我能看到其中几次？

**一次也看不到。** 在有足够历史可供判断的日期里，有色这个词没有一天严格超过此前 60 个自然日的最高值。一个搜索峰可以比附近几天高出很多，同时低于一个月前的极端值。

我对 12 个词逐日复算。日期从 8 月 29 日开始，确保每一天都有完整的前 60 天记录，截止 12 月 22 日，给样本末尾留出三个交易日。原来的 72 个搜索峰中，有 46 个落在这个可比较的范围里。每个词每天最多计一次，按原始搜索日核对。

| 条件 | 词次 | 命中峰数 | 覆盖率 |
|---|---:|---:|---:|
| 严格创 60 日新高 | 28 | 14 / 46 | 30.4% |
| 达到此前 28 日中位数的 3 倍 | 86 | 21 / 46 | 45.7% |
| 过去 60 日 Z 分数大于 3 | 43 | 16 / 46 | 34.8% |
| 连续 3 天上涨 | 109 | 20 / 46 | 43.5% |
| 前三项任一满足 | 100 | 28 / 46 | 60.9% |

把前三条合并，整段样本需要检查的异常从 28 词次增加到 100 词次，多找回 14 个搜索峰。这里统计的是**搜索峰**。提前一天发出的提醒即使落在同一波热度里，也不会算作同日命中。这正是我想同时保留逐日记录和完整事件经过的原因。

还有一个更直接的限制。12 月 28 日我才第一次拿到这些历史日表。表中的 28 次严格新高，是拿到日表后按原日期复算出来的。要研究当时能否据此行动，必须从每次实际看见数据的时刻重新计时。

<span id="retail-check"></span>

## 十一、从搜索热度到个人投资者的买卖

把搜索量解释成散户买盘，中间还缺一次独立的核对。最有用的对照来自交易所披露的投资者分类。这里举一个研究样本之外的例子。

[上交所公布的 *ST 亿晶严重异常波动记录](https://www.sse.com.cn/disclosure/diclosure/ycjyxx/main/detail.shtml?refType=Z6&secAbbr=%2AST%E4%BA%BF%E6%99%B6&secCode=600537&tradeDate=20261222)列出了 2026 年 12 月 14 日至 22 日各类投资者在竞价交易中的累计买卖金额。我用买入减去卖出，单位为万元。

| 投资者分类 | 买入 | 卖出 | 净买入 |
|---|---:|---:|---:|
| 中小投资者 | 11,686.89 | 9,945.97 | +1,740.92 |
| 其他自然人 | 3,032.28 | 4,762.84 | −1,730.56 |
| 自然人合计 | 14,719.17 | 14,708.81 | +10.36 |

只看合计，自然人买卖几乎相抵。拆开以后，中小投资者在净买入，其他自然人在净卖出。选择哪一类人来定义散户，足以改变对同一段行情的解释。这个例子只说明分类的重要性。交易所在特定条件下才公布这类数据，异常期间的合计也无法拆成每天的买卖。

对普通交易日，我会把[股吧](https://guba.eastmoney.com/list%2C600036.html)里新增的讨论者人数、[融资买入额](https://www.sse.com.cn/market/othersdata/margin/detail/index.shtml)占成交额的比例，以及随后披露的[股东户数](https://data.eastmoney.com/gdhs/?type=sza)分开记录。这三项分别描述讨论范围、杠杆交易和持股户数的变化。股东户数要以公告日期判断何时可用，不能回填到统计截止日。

行业 ETF 也有可查的持有人结构。例如[华宝中证银行 ETF 2025 年年报第 64 页](https://www.sse.com.cn/disclosure/fund/announcement/c/new/2026-03-31/512800_20260331_88RL.pdf#page=64)显示，年末个人投资者持有 31.04% 的份额。这个比例适合做低频对照。若某天银行股搜索突然升温，单凭 ETF 当天的份额变化，仍然无法确定买方是谁。

<span id="八结论与后续验证"></span>

## 十二、结论与后续验证

最初的排序只得到部分支持。厄尔尼诺与农业股最引人注意的地方，是一批公司集中在同一周创下半年收盘高点。若要求每次都在最突出的搜索峰附近出现局部高点，登海种业和隆平高科比最初选中的中粮糖业、海南橡胶更常重合。招商银行虽然整体相关性较低，按单日局部高点计算却超过海南橡胶。猴子一组还缺逐日数据，暂时无法给它排位。

读完第一轮结果后，我在 43 对观察对象里加了三个条件。原价至少重合 4 次，相对行业价格至少重合 3 次，股价低点至多重合 1 次。以下三对同时满足。条件是看过结果后选的，下一轮要用时间上完全不重叠的数据检验。

| 优先复核的配对 | 下一轮要核实的现象 |
|---|---|
| 厄尔尼诺与登海种业 | 搜索日期早一至两个交易日的现象能否重复 |
| 厄尔尼诺与隆平高科 | 离开同一轮农业行情后，是否仍常见高点、少见低点 |
| 有色与西部矿业 | 相对行业 ETF 的高点能否继续与搜索峰重合 |

把这三个条件原样用在新增的 29 对上，还留下了两对，分别是**中粮糖业与新希望、紫金矿业与云铝股份**。两对都是一家公司的名称配上另一家公司的价格。下一步我会优先查重合当天是否有两家公司共同面对的行业消息，再核对公司名搜索究竟发生在价格变化之前还是之后。

我会保留有色与中国铝业、招商银行与同名搜索作为对照。对同一轮行业新闻，只算一次独立事件。如果去掉最大峰就看不到重合，价格低点同样常见，或者相对行业的重合消失，就降低相应配对的跟踪优先级。

除了第九节的 35 个优先词，我还保留了第一轮整理的事件清单。其中厄尔尼诺已有日表，其余联想可在后续逐一复核。

<details>
<summary>展开查看下一批候选搜索词及关联公司</summary>

| 搜索词 | 待核实的关联公司 |
|---|---|
| 实验猴、食蟹猴、实验猴价格 | 昭衍新药、康龙化成 |
| 厄尔尼诺、拉尼娜 | 登海种业、隆平高科、中粮糖业 |
| 高温、极端高温 | 格力电器、美的集团、长江电力 |
| 猪瘟、猪肉价格 | 牧原股份、温氏股份 |
| 禽流感、鸡苗价格 | 益生股份、圣农发展 |
| 草甘膦、化肥涨价 | 兴发集团、云天化 |
| 存储芯片涨价 | 兆易创新、江波龙 |
| 减肥针、司美格鲁肽 | 华东医药、恒瑞医药 |
| 以旧换新 | 海尔智家、美的集团 |
| 海运费、红海危机 | 中远海控、招商轮船 |

</details>

回到最初那张图。9 月 4 日的搜索指数更高，9 月 8 日的第二波却离两只股票的最高收盘价更近。这两个日期我都会保留。下一次再碰到类似的事件，我想知道的是，在第二波人开始搜索时，第一波的热度有没有传到行业和公司名上，股价又已经走到了哪里。

<script type="module" src="/posts/search-interest-plots/viewer.js?v=sector-212"></script>
