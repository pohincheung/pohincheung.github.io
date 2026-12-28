---
title: "股價與搜尋指數的關係"
date: 2026-12-28
category: quantitative
tags: [行为金融, 投资者关注度, 抖音指数, A股]
description: "从厄尔尼诺、猴子和招商银行三组图出发，用 12 个抖音搜索词与 52 个证券的日线，研究搜索高峰与股价高点的重合、先后顺序和行业差异。"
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

## 一、问题的发现

我最初把这三组图放在一起时，按高点重合的程度给它们排了个顺序。厄尔尼诺与中粮糖业、海南橡胶的关系看起来最紧，猴子与昭衍新药次之，招商银行与自己的搜索指数最弱。最直接的公司名称，反而排在了最后。

重新核对第一张图时，我发现了一个会改变结果的细节。图上的光标停在 9 月 8 日，厄尔尼诺的搜索指数是 1,665,589。**这轮搜索的最高值其实出现在 9 月 4 日，达到 1,722,898。** 两家公司的最高收盘价都出现在 9 月 9 日。如果只容许相差两个交易日，选 8 日就能配上，选 4 日就配不上。

这让我把最初的问题拆成两层。一次消息引发的高关注期内，相关股票是否集中见顶？隔一段时间再出现一波搜索，仍然是这些股票在附近见顶吗？

前一个问题可以从一张图开始。后一个问题需要把每一次没有对上的日期也列出来。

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

行情样本事先选定了 48 只 A 股和 4 只行业 ETF，合计 52 个标的。每个词都与全部标的配对，共得到 **624 对**，其中 128 对归入同主题，496 对用作跨主题对照。猴子只有截图，单独复核，不计入这 624 对。

搜索数据每天都有，A 股在周末和节假日休市。我按[交易所休市安排](https://www.sse.com.cn/disclosure/announcement/general/c/c_20260915_10832273.shtml)整理出 123 个交易日，将休市期间的搜索归到下一个交易日。同一交易日对应多个自然日时，保留最大的搜索值以及它原本的日期。12 月 26 日是周六，下一交易日已经超出样本，价格比较截至 12 月 25 日。

行情采用 Yahoo Finance 未复权收盘价。四只 ETF 在 12 月 18 日和 21 日出现数据缺口，按相同代码核对并用腾讯行情补齐开、高、低、收，成交量仍留空。另抽取 12 只股票，逐日核对两处来源的 1,476 个收盘价，差异都在 0.0006 元以内。未复权价格会受除权除息影响，行业 ETF 也只能近似反映公司的业务暴露。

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

下面列出通过初筛的全部 43 组配对，共有 144 次峰值重合。同一个搜索峰可以在多只股票上出现，因此这里的次数包含同一事件在不同股票上的重复观察。每张图使用相同的 123 个交易日，两个纵轴分别按各自的最小值和最大值线性缩放，取值范围列在右上角。横向可以对照日期，纵向高度只在同一条曲线内有意义。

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

单个配对要面对更严格的问题。一次检查 624 对，即使毫无关系也会出现几个高分。对每一对的距离加权分数做平移检验，再把 624 个结果一起做 Benjamini–Hochberg 多重比较校正，最小的调整后 $p$ 值为 **0.534**，没有一对达到 0.05 的阈值。

平移检验假设不同时间位置大致可以互换，季节性和市场状态变化会削弱这一假设。123 个位置也限制了能分辨的最小概率。现有数据支持继续研究主题差异，单个配对的稳定性仍待验证。

## 八、结论与后续验证

最初的排序只得到部分支持。厄尔尼诺与农业股最引人注意的地方，是一批公司集中在同一周创下半年收盘高点。若要求每次都在最突出的搜索峰附近出现局部高点，登海种业和隆平高科比最初选中的中粮糖业、海南橡胶更常重合。招商银行虽然整体相关性较低，按单日局部高点计算却超过海南橡胶。猴子一组还缺逐日数据，暂时无法给它排位。

读完第一轮结果后，我在 43 对观察对象里加了三个条件。原价至少重合 4 次，相对行业价格至少重合 3 次，股价低点至多重合 1 次。以下三对同时满足。条件是看过结果后选的，下一轮要用时间上完全不重叠的数据检验。

| 优先复核的配对 | 下一轮要核实的现象 |
|---|---|
| 厄尔尼诺与登海种业 | 搜索日期早一至两个交易日的现象能否重复 |
| 厄尔尼诺与隆平高科 | 离开同一轮农业行情后，是否仍常见高点、少见低点 |
| 有色与西部矿业 | 相对行业 ETF 的高点能否继续与搜索峰重合 |

我会保留有色与中国铝业、招商银行与同名搜索作为对照。对同一轮行业新闻，只算一次独立事件。如果去掉最大峰就看不到重合，价格低点同样常见，或者相对行业的重合消失，就降低相应配对的跟踪优先级。

下一批词还可以沿着具体事件扩展。以下清单只记录待检验的联想，未纳入本轮结果。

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

最后还要分清两个时间。**搜索发生的日期，和研究者第一次能看到数据的日期，可能相差好几天。** 这次我在 12 月 28 日取得的日表，最新完整日是 12 月 26 日。当天收盘后发生的搜索也可能计入当天，局部高点更需要后续数据才能确认。回头看，登海种业有四次在搜索峰后一两天见顶。站在当时，连那天的搜索指数都未必已经公布。这也是我把研究先停在配对与时间关系上的原因。

<script type="module" src="/posts/search-interest-plots/viewer.js"></script>
