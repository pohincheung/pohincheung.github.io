---
title: "從零構建最小 Alpha 研究閉環：一次 5 分鐘超跌反彈策略的完整實驗與複盤"
date: 2026-12-09
updated: 2026-12-09
category: quantitative
tags: [Quantitative, Alpha, Backtest, Crypto]
description: "记录在加密货币 5 分钟数据上从零搭建最小 Alpha 研究闭环的全过程：市场假设与信号定义、因果对齐与停机缺口处理、时序切分与盲测封存、IC/RankIC/分位评估、真实成本与滑点撮合回测，以及 V1/V2 策略的完整图表与诚实否决复盘。"
---

这篇文章完整复盘我在加密 5 分钟 K 线数据上，从零亲手搭建并跑通一套**最小 Alpha 研究闭环**的全过程：从盘面直觉、数学公式纠错、K 线时间戳对齐、防前视与防过拟合、纯信号排序评估（`IC` / `RankIC` / `RankICIR` / 分位），到最终写入带硬止损、滑点与队列约束的撮合回测器。

整个实验严格遵守一条底线：**只使用开发集做探索与诊断，盲测区间 100% 封存不触碰，实盘 0 成交。** 最终 V1 与 V2 在扣完真实交易成本后均在开发集阶段诚实否决——在量化研究里，用干净的实验代码尽早证伪一条走不通的路，与跑出赚钱曲线同等重要。

> **完整实验代码与图表仓库**：[pohincheung/quant-lab](https://github.com/pohincheung/quant-lab)（包含本篇所有数据对齐、信号评估、V1 诊断与 V2 撮合回测脚本）

## 研究闭环总览

一套最小但不自欺的 Alpha 研究流水线，由六个前后依赖的环节组成：

1. **市场假设与信号定义**：先回答“对手盘是谁、凭什么赚、何时结构性失效”，再写连续无量纲公式，把**信号分数**与**下游交易框架（Harness）**解耦。
2. **数据对齐与防前视自检**：弄清 K 线闭合可用时间、规范处理停机缺口（宁可留 `NaN` 跳过，绝不插值或前向填充），并用黑盒扰动测试机械证明无未来函数。
3. **样本切分与防过拟合**：按严格时间顺序划分开发集与盲测集，警惕多重检验极值效应（$\sqrt{2\ln N}$），用参数高原与去极值测试代替事后调参。
4. **纯信号质量评估**：先不设止盈止损，用 `IC`、`RankIC`、分位收益单调性、月度 `RankICIR` 和剔除 Top5 极端样本，看清“统计方向性”和“能否覆盖成本”之间的鸿沟。
5. **真实撮合回测**：加入硬止损、止盈、超时、同柱先止损保守准则、止损滑点、跳空低开、资金冻结上限，把毛利拉回真实交易所环境里称重。
6. **评估指标、归因与决策**：区分非复利与复利（波动拖累）、理解夏普与杠杆缩放关系，按事前否决标准做出清晰裁决。

---

## 第一步：市场假设与信号定义

### 1.1 盘面直觉背后的零和对手盘

最初的直觉很常见：**“5 分钟内币价急跌后，往往会反弹。”**

但交易市场扣除手续费后是负和博弈。动笔写公式前，必须先追问：**同样是一根 5 分钟大阴线，为什么有时候跌完反弹，有时候却直接砸穿接在半山腰？**

本质上取决于此刻的卖盘属于哪一类：

1. **非信息型流动性冲击（可赚的钱）**：高杠杆多头触发连环强平，或大额市价单急着平仓砸穿较薄盘口。卖家并不是发现资产基本面永久贬值，而是被迫不计价格立刻成交；卖压释放完毕后，做市商与短线承接资金回补盘口，价格向短期公允水平修复。策略赚的是**承接短期流动性冲击的补偿**。
2. **信息型重定价（失效场景）**：项目出现漏洞、突发监管或下架新闻、黑天鹅事件，旧价格已经永久失效；或者是知情大户掌握利空、手里还有大量筹码，为了降低冲击成本采用 TWAP/VWAP **分批拆单出货**——他们先砸一根大阴线后刻意放缓卖出节奏、等买盘稍微回补再继续砸，在 K 线上同样会制造出“缩量、跌速变慢”的假象。

> **核心原则**：任何抄底反转策略，都是在赌“对面是**被迫急卖者**，而不是**知情拆单卖家**”。失效情形必须写成具体的市场机制（信息重定价、拆单出货、流动性枯竭），而不能写成“回撤超过 15%”（那是亏钱后的结果，不是原因）。

### 1.2 从错漏百出的公式到无量纲连续信号

刚开始把“大跌后减速”直接翻译成布尔条件时，我连续踩过四个极具代表性的数学坑：

- **坑 1：连涨也会触发的符号反转**  
  若写成 `(close_{t-1} - close_t) * 2 < close_{t-2} - close_{t-1}`，看似在检查“跌幅减半”。但把连涨序列 `(100, 102, 105)` 代入：左边 `-6 < 右边 -2` 照样成立；若漏加下跌幅度下限，把 `(100, 99.9, 99.89)` 代入也会误触发，这种 `0.01%` 的噪音连手续费的零头都覆盖不了。
- **坑 2：绝对价差无法跨币种比较**  
  `90,000 USDT` 的 BTC 波动几十美元很平常，而 `0.000009 USDT` 的 PEPE 必须使用相对收益率 $r_{i,t}$。此外若不小心写成 `close_{t-2} / close_{t-1} > 3% / sigma`，一旦把 `1` 和分子分母颠倒，小跌 `0.01%` 左边 `1.0001` 也会大于右边，导致条件永远为真。
- **坑 3：强行引入 BTC 波动率或 Beta 的放大失真**  
  最初我想过把阈值按 `3% * Beta` 或 `3% * (sigma_i / sigma_BTC)` 缩放。但一旦某币走独立行情（相关系数 $\rho \approx 0$），`Beta` 会接近 `0`；而若写成 $r_i / \sigma_i < -3\% / \sigma_{\text{BTC}}$，每逢周末 BTC 极度横盘、$\sigma_{\text{BTC}}$ 从 `0.2%` 掉到 `0.05%` 时，右边门槛暴涨 4 倍，会把正常波动的山寨币全部卡死。直接用币种自身的滚动波动率标准化 $\frac{r_{i,t}}{\sigma_{i,t}}$，就彻底消除了外部基准波动率带来的扭曲。
- **坑 4：单位差 100 倍的隐形 Bug**  
  手算验证 `close_{t-12}=100 -> close_t=94`、已知 $\sigma_{i,t} = 0.015$ 时，曾把公式错写成 `6% / 0.015% = 400`，把小数 `0.015`（即 `1.5%`）当成了 `0.015%`，结果差出 100 倍；统一单位后正确结果是 `+4`（若从 `100` 涨到 `106` 则为 `-4`）。

### 1.3 信号与交易框架（Harness）解耦

研究初期最忌讳还没验证信号本身是否有预测力，就先拍脑袋写死一堆阈值（`S > 3`）和止盈止损规则。一旦回测亏损，你分不清是“超跌反弹这个想法本身无效”，还是“只是 `3` 这个阈值或止盈止损写歪了”。

因此 V1 只定义一个**纯连续 Alpha 分数**，令 $t$ 为刚收盘的第 $t$ 根 5 分钟 K 线，仅使用截至时刻 $t$ 已知的数据：

$$
r_{i,t} = \frac{\text{close}_{i,t} - \text{close}_{i,t-1}}{\text{close}_{i,t-1}}
$$

$$
\sigma_{i,t} = \text{std}\left(r_{i,t-47},\, r_{i,t-46},\, \dots,\, r_{i,t}\right)
$$

$$
S_{i,t} = -\frac{r_{i,t}}{\sigma_{i,t}}
$$

其中 $\sigma_{i,t}$ 必须是过去 48 根 **5 分钟收益率 $r$** 的因果滚动标准差（不能取收盘价标准差，否则分子无量纲、分母带价格单位），负号使“跌得越狠、$S_{i,t}$ 越正”。

- **预测窗口**：第 $t$ 根收盘后未来 5 根 5 分钟 K 线（`25 分钟`，区间 `(t, t+5]`）的收益率。
- **事前否决标准**：① 按 $S_{i,t}$ 分位统计未来收益缺乏单调性，或 `IC`/`RankIC` 接近零；② 样本外或扣真实成本（双边 `0.075% = 15 bps` 手续费 + 滑点）后净期望非正；③ 收益高度集中于极少数一两次极端行情（剔除后失效）或近期明显衰减。

---

## 第二步：数据对齐、停机缺口与防前视自检

### 2.1 时间戳语义与两类隐蔽泄漏

以本机 `BTCUSDT-5m.parquet` 的真实前两行为例：

```text
timestamp                  open     high     low      close    volume
2020-01-01 00:00:00+00:00  7195.24  7196.25  7178.64  7179.78  95.5091
2020-01-01 00:05:00+00:00  7179.76  7191.77  7178.20  7191.07  59.3652
```

交易所 K 线的索引 `00:00:00` 是**开盘时刻**，覆盖 `[00:00:00, 00:05:00)`。因此第 0 行的 `close_0 = 7179.78` 和信号 $S_0$ 最早要到 **`00:05:00`** 才能算出来：

- **同柱收益泄漏**：若拿到 $S_0$ 后把单柱收益写成 `(close_0 - open_0) / open_0`，相当于在 `00:05:00` 拿着答案倒回去按 `00:00:00` 的价格买入，属于典型前视泄漏。
- **未来收益标签对齐**：未来 5 根（`25 分钟`）收益率必须写成 `close_{t+5} / close_t - 1`（用 `df["close"].shift(-5)` 向上对齐到第 `t` 行；注意不能直接拿未归一化的价格 `close_{t+5}` 算相关性，否则 BTC 从 `7,000` 涨到 `90,000` 会严重扭曲统计）。
- **特征窗口泄漏**：`df["ret"].std()` 会用到整段历史全部未来数据；`df["ret"].rolling(48, center=True).std()` 会向左右各取一半窗口，从 `T - 23` 处就开始泄漏未来值；只有默认 `center=False` 的 `rolling(48).std()` 才是严格因果的。

### 2.2 停机缺口的真实对比：为什么“留 `NaN`”才是唯一诚实做法

检查两份原始数据后，发现：
- `BTCUSDT-5m`（`2020-01-01 ~ 2026-11-24`）：共 `725,298` 行，存在 **`15` 处非 5 分钟时间缺口**（共缺 `462` 根 K 线），原始 `NaN` 与 `close <= 0` 均为 `0`。其中第 2 处缺口在 `2020-02-19 11:35 -> 17:30`（交易所停机维护 `5 小时 55 分钟`）。
- `PEPEUSDT-5m` 与 `1000PEPEUSDT-5m`（`2024-04-01 ~ 2026-10-31`）：各 `271,872` 行，`0` 缺口、`0` 原始 `NaN`。

面对停机缺口，常见的三种处理方式在同一窗口下的真实表现如下：

```text
1) 处理前（原始跳行，11:35 -> 17:30 被当成连续 5m）:
                              close       ret  fwd_ret_5
2020-02-19 11:35:00+00:00  10148.93 -0.000105  -0.001008
2020-02-19 17:30:00+00:00  10202.37  0.005266  -0.004257

2) 处理后 A（严格 5m 网格 + 缺口留 NaN，正式研究口径）:
                              close       ret  fwd_ret_5
2020-02-19 11:35:00+00:00  10148.93 -0.000105        NaN
2020-02-19 11:40:00+00:00       NaN       NaN        NaN
   -> 缺口边界(12:00)因果自检: PASS

3) 处理后 B（线性插值反例，禁止用于回测）:
                                  close       ret  fwd_ret_5
2020-02-19 11:35:00+00:00  10148.930000 -0.000105   0.000371
2020-02-19 11:40:00+00:00  10149.682676  0.000074   0.000371
   -> 缺口边界(12:00)因果自检: FAIL（未来涨跌泄漏进 11:40~12:00）
```

- **原始跳行**会把 6 小时的停机跳空伪装成 5 分钟涨跌；
- **线性插值**在 `11:40` 就偷用了 `17:30` 的未来价格，造出停机期间根本无法成交的连续 `+0.000074` 假柱，因果自检直接失败；
- **前向填充（`ffill`）**虽不偷看未来，但会让停机期间连续 48 根收益全为 `0`，导致 `sigma = 0`（除零爆炸）并伪造无法成交的 `fwd_ret_5 = 0`；
- **严格 5m 网格重索引 + 缺口留 `NaN`** 让跨缺口样本自动变 `NaN` 并跳过（72 万行里仅损失不到 `0.15%` 边缘样本），保证其余 `724,450` 行全部严格对齐且可成交。

### 2.3 黑盒防前视自动化测试（`02_prepare_data.py` 核心代码）

不靠人眼看代码，直接从黑盒外部机械验证因果性：把 `split_pos` 之后的全部收盘价做**乘 `10` 再加 `114514` 的仿射扰动**（防止全零输入下纯乘法失效），再断言 `[0..split_pos]` 的信号输出必须逐位相等。完整实现见 [`02_prepare_data.py`](https://github.com/pohincheung/quant-lab/blob/main/02_prepare_data.py)。

```python
import pandas as pd


def compute_signal(close: pd.Series, vol_window: int = 48) -> pd.Series:
    """严格因果地计算连续信号 S_t = -ret_t / sigma_t。"""
    # fill_method=None 确保跨停机缺口不自动前向填补，保持缺失边界为 NaN
    ret = close.pct_change(fill_method=None)
    # center 默认 False，rolling(48) 仅回看 [t-47, t]；将 0 标准差替换成 NaN 防除零
    sigma = ret.rolling(vol_window).std().replace(0.0, float("nan"))
    return -ret / sigma


def test_no_lookahead(close: pd.Series, split_pos: int = 2000) -> bool:
    """未来扰动不变性自检：改写 split_pos 之后的数据，检查 [0..split_pos] 输出是否逐位一致。"""
    sample = close.iloc[: split_pos + 500].copy()
    s_orig = compute_signal(sample)

    sample_pert = sample.copy()
    # 仿射扰动（* 10 + 114514）：避免全零输入时乘法扰动退化为无变化
    sample_pert.iloc[split_pos + 1 :] = sample_pert.iloc[split_pos + 1 :] * 10.0 + 114514.0
    s_pert = compute_signal(sample_pert)

    # equals() 会把相同位置的 NaN 也判定为相等
    return bool(s_orig.iloc[: split_pos + 1].equals(s_pert.iloc[: split_pos + 1]))


def prepare_5m(path: str) -> tuple[pd.DataFrame, pd.DataFrame]:
    """读取任意 5m K 线，返回 (原始数据, 严格 5m 网格对齐且缺口留 NaN 的研究数据)。"""
    raw = pd.read_parquet(path).sort_index()

    # 严格按 5 分钟完整时间网格重索引；停机缺口保留 NaN，绝不插值
    full_grid = pd.date_range(raw.index[0], raw.index[-1], freq="5min", tz=raw.index.tz)
    df = raw.reindex(full_grid)
    df["ret"] = df["close"].pct_change(fill_method=None)
    df["sigma"] = df["ret"].rolling(48).std()
    df["S"] = compute_signal(df["close"], vol_window=48)
    df["fwd_ret_5"] = df["close"].shift(-5) / df["close"] - 1.0
    return raw, df
```

---

## 第三步：样本切分纪律与防过拟合

如果写程序生成 **200 个纯随机抛硬币策略**（真实期望严格为 `0`），把它们全在 7 年历史数据上跑一遍并挑出夏普最高的那一个，统计极值近似满足：

$$
\mathbb{E}\left[\max_{1 \le k \le N} Z_k\right] \approx \sqrt{2 \ln N}
$$

当 $N = 200$ 时，$\sqrt{2 \ln 200} \approx 3.25$——光靠抽最大值就能从纯噪声里抽到超过 3 倍标准差的“历史冠军”，但上实盘扣费后必亏无疑。因此研究过程中必须守住四条纪律：

1. **按时间顺序切分，严禁随机打乱**：金融时间序列随机洗牌不仅破坏宏观与波动率结构，还会把相邻行的 48 根滚动窗口和重叠的未来 5 根收益标签泄漏进验证集。
2. **切分边界防跨期偷看**：本轮规定 `BTCUSDT-5m` 开发集为 `2020-01-01 ~ 2024-12-31`（`2025-01-01+` 盲测封存），`PEPEUSDT-5m` 与 `1000PEPEUSDT-5m` 开发集为 `2024-04-01 ~ 2025-12-31`（`2026-01-01+` 盲测封存）。截取开发集后，**必须在开发集内部重算 `fwd_ret_5`**，强制让最后 5 根变成 `NaN`，杜绝跨边界偷看盲测集。
3. **盲测集只能开封一次**：如果拿着开发集策略去盲测集跑不理想，又回头调参数反复跑 20 次直到曲线变漂亮，盲测集就退化成了训练集，失去样本外检验意义。
4. **用参数高原替代参数尖峰**：例如调 `vol_window` 时，若 `24/36/48/60/72` 得分平稳在 `1.7 ~ 2.0`，这才是稳健高原；若只有 `48` 处孤立暴起至 `2.8`、左右跌回 `0`，属于典型的过拟合尖峰，必须直接淘汰。

---

## 第四步：纯信号质量评估与 V1 诚实否决

### 4.1 手算理解 `IC` 与 `RankIC`

用 3 个样本点 $(S_k, y_k)$ 手算即可直观看出两者差别（其中第 3 点是一根极端插针）：
- 样本 1：$S_1 = 1,\; y_1 = 1\%$
- 样本 2：$S_2 = 2,\; y_2 = 0\%$（实际逆序）
- 样本 3：$S_3 = 10,\; y_3 = 20\%$

按原始数值算 **Pearson `IC`**：极端点偏差在点积和平方和里权重极高，算出 **`IC ≈ +0.989`**，被单点硬拉到接近满分；先将双方各自换成大小排名（`rank(S)=(1,2,3)`，`rank(y)=(2,1,3)`）再算 **Spearman `RankIC`**：极端插针被压到与普通点同等权重，算出 **`RankIC = +0.500`**，诚实暴露了前两个样本的逆序。

### 4.2 仅开发集纯信号评估（`03_signal_eval.py` 核心代码）

完整信号评估脚本见 [`03_signal_eval.py`](https://github.com/pohincheung/quant-lab/blob/main/03_signal_eval.py)：

```python
def eval_dev_signal(name: str, path: str, dev_end: str) -> None:
    _, full_df = _prep.prepare_5m(path)

    # 严格封存盲测期：先截取开发集，再在内部重算未来 5 根收益，防止边界最后 5 根跨期泄漏
    dev = full_df.loc[:dev_end].copy()
    assert _prep.test_no_lookahead(dev["close"]), f"{name} 开发集因果自检失败！"
    dev["fwd_ret_5"] = dev["close"].shift(-5) / dev["close"] - 1.0

    valid = dev[["S", "fwd_ret_5"]].dropna()
    ic = valid["S"].corr(valid["fwd_ret_5"], method="pearson")
    rank_ic = valid["S"].corr(valid["fwd_ret_5"], method="spearman")

    # 5 分位收益检验（单位 bps，1 bps = 0.01%）
    q_labels = ["Q1", "Q2", "Q3", "Q4", "Q5"]
    bins = pd.qcut(valid["S"], 5, labels=q_labels)
    q_bps = valid.groupby(bins, observed=True)["fwd_ret_5"].mean() * 10000.0

    # 月度 RankIC 稳定性（RankICIR = 月均 / 月度标准差）
    months = valid.index.tz_localize(None).to_period("M")
    monthly_ric = valid.groupby(months).apply(
        lambda g: g["S"].corr(g["fwd_ret_5"], method="spearman")
    )
    rank_icir = float(monthly_ric.mean() / monthly_ric.std())

    # 尾部 S > 3.0 离群依赖检查（对比均值、中位数与剔除 Top5 笔后均值）
    tail_bps_s = valid.loc[valid["S"] > 3.0, "fwd_ret_5"] * 10000.0
    ex_top5 = float(tail_bps_s.sort_values().iloc[:-5].mean())
```

### 4.3 真实开发集数字与 V1 诊断图

本轮采用确认的真实交易费率基线：Maker 与 Taker 均为单边 **`0.075%`（`7.5 bps`，双边 `15.00 bps`）**。三套数据集在**仅开发集**上的纯信号统计结果如下：

| 数据集（仅开发集） | 样本数 `N` | `IC` | `RankIC` | 月均 `RankIC` / `RankICIR` (正月份) | `Q1 -> Q5` 平均毛收益 (`bps`) |
|---|---:|---:|---:|---|---|
| `BTCUSDT-5m` (`2020-01 ~ 2024-12`) | `524,866` | `+0.01431` | `+0.04632` | `+0.0486` / `+2.38` (`60/60`) | `-0.60 \| -0.40 \| +0.18 \| +0.89 \| +1.68` |
| `PEPEUSDT-5m` (`2024-04 ~ 2025-12`) | `184,267` | `+0.01671` | `+0.04413` | `+0.0461` / `+1.79` (`21/21`) | `-1.97 \| -1.12 \| +0.05 \| +1.95 \| +2.36` |
| `1000PEPEUSDT-5m` (`2024-04 ~ 2025-12`) | `184,267` | `+0.00093` | `+0.02140` | `+0.0220` / `+1.80` (`20/21`) | `+0.71 \| -0.77 \| +0.28 \| +0.93 \| +0.06` |

最初未去重计数时，`PEPEUSDT-5m` 上 `S > 3.0` 的 803 笔表面算术均值达到 `+18.28 bps`，看似刚好跨过 `15.00 bps` 成本线；但把其中最大的 5 笔（最大一笔 25 分钟反弹 `+98.4%`）剔除后，均值瞬间跌到 **`+0.73 bps`**。

进一步写好不重叠持仓模拟器（[`04_visualize_v1.py`](https://github.com/pohincheung/quant-lab/blob/main/04_visualize_v1.py)：触发 `S > 3.0` 后固定持有 5 根 5m K 线才允许下次开仓，`100 USDT` 固定本金非复利），剔除连续 K 线对同一根极端插针的重复计数后，真实结局立刻水落石出：

| 数据集（仅开发集，100U 固定本金） | 非重叠笔数 | 毛均值 / 中位数 / 去 Top5 (`bps`) | `0 bps` 终值 | `去 Top5` 终值 | `15 bps` 扣费终值 (`MDD`) | `30 bps` 严苛终值 |
|---|---:|---|---:|---:|---|---:|
| `BTCUSDT-5m` | `3,234` | `+0.60` / `+5.32` / `-0.62` | `119.25U` | `79.83U` | `-365.85U` (`-465.86%`) | `-850.95U` |
| `PEPEUSDT-5m` | `726` | `+0.74` / `+13.13` / `-3.49` | `105.34U` | `74.65U` | `-3.56U` (`-103.39%`) | `-112.46U` |
| `1000PEPEUSDT-5m` | `848` | `-1.51` / `+9.52` / `-5.36` | `87.23U` | `54.55U` | `-39.97U` (`-139.33%`) | `-167.17U` |

![PEPEUSDT-5m V1 诊断面板](/posts/alpha-research-loop/figures/PEPEUSDT_5m_v1_dev.png)

![BTCUSDT-5m V1 诊断面板](/posts/alpha-research-loop/figures/BTCUSDT_5m_v1_dev.png)

![1000PEPEUSDT-5m V1 诊断面板](/posts/alpha-research-loop/figures/1000PEPEUSDT_5m_v1_dev.png)

看图能把看似矛盾的现象一次看穿——**为什么 `PEPE` `21/21` 个月 `RankIC` 全绿，扣费资金曲线却一路向南？**

1. **统计方向性 ≠ 经济可盈利性**：`RankIC = +0.046` 在噪声极大的 5m 序列里已属稳健，但它只保证“全样本排序越靠前越偏反弹”，不保证“幅度足以覆盖 `15 bps` 双边手续费”。`PEPE` 高频触发 `726` 笔，光手续费就硬扣掉 `108.90 USDT`，直接烧穿本金。
2. **重叠加仓假象与极端值依赖**：去掉重叠触发后，`PEPE` 毛均值从 `+18.28 bps` 骤降至 `+0.74 bps`，剔除 Top5 笔后更是转负（`-3.49 bps`），触发事前否决标准第 3 条。
3. **无止损硬扛左尾断崖**：图 3 中位数 `+13.13 bps` 远高于均值 `+0.74 bps`，说明多数时候小赚，但全被左尾硬扛吞噬；`2025-10-10` 暴跌期间无止损直接把净值砸穿，最大回撤 `-103.39%`。

---

## 第五步：真实撮合回测与 V2 改造复盘

### 5.1 写入回测器的四条撮合底线

吸取 V1 教训，着手搭建带止盈、硬止损与滑点的 [`05_backtest.py`](https://github.com/pohincheung/quant-lab/blob/main/05_backtest.py) 前，先明确四条真实交易所约束：

1. **同柱双触必须先止损、且禁止同柱止盈**：手里只有 5m OHLC（`open, high, low, close`），没有逐笔成交。如果持仓期间某根剧烈插针同时满足 `low <= 止损价` 和 `high >= 止盈价`，必须按最保守原则先结算止损；并且入场那一根 K 线不允许直接按同柱 `high` 止盈（`allow_same_bar_tp=False`）。
2. **保命止损绝对不能用原价限价单（Stop-Limit）**：假如在 `1.000` 买入、设 `-3%`（`0.970`）止损，闪崩瞬间价格跳到 `0.850`。若下的是“低于 `0.970` 不卖”的限价单，只会挂在盘口变成无法成交的 **Maker 挂单**，价格继续砸到 `0.600` 只能硬扛。保命必须用**市价止损**，回测里要按跳空低开价与额外止损滑点结算。
3. **区分静态挂单冻结与动态追单滑点**：若只有 `100 USDT`（单笔 `30 USDT`），静态挂限价单会被交易所冻结对应保证金，全市场最多挂 3 单；而若用 WebSocket 动态监测并追发市价/吃单，则必须在回测中扣除入场滑点与执行价差。
4. **同步核算多档成本**：`Base`（`7.5 bps` 手续费 + 入场 `10` / 止损 `10` / 超时 `5 bps` 滑点）与压力测试 `Harsh`（`7.5 bps` + `15/15/10 bps` 滑点）。

### 5.2 V2 策略规则与核心撮合引擎（`05_backtest.py`）

针对 V1 三处死穴，我为 V2 选了更极端的入场门槛（`V2-A: S > 5.0`、`V2-B: 5m ret <= -5%`、`V2-C: S > 5.0 & ret <= -5%`），搭配 **`TP +3%`、`SL -3%`、超时 `1h（12 根）`、单持仓排队跳过新触发**（完整撮合回测与出图代码见 [`05_backtest.py`](https://github.com/pohincheung/quant-lab/blob/main/05_backtest.py)）。

```python
def run_backtest(
    dev: pd.DataFrame,
    trigger_mask: pd.Series,
    tp: float = 0.03,
    sl: float = 0.03,
    max_hold_bars: int = 12,
    fee_bps: float = 7.5,
    entry_slip_bps: float = 10.0,
    sl_slip_bps: float = 10.0,
    to_slip_bps: float = 5.0,
    allow_same_bar_tp: bool = False,
    init_cap: float = 100.0,
) -> dict:
    """单仓位真实撮合回测器：先止损保守准则、跳空低开止损、禁止同柱止盈与止损滑点。"""
    o, h, l, c = (dev[col].to_numpy() for col in ("open", "high", "low", "close"))
    trig = trigger_mask.fillna(False).to_numpy(dtype=bool)
    idx, n = dev.index, len(dev)

    trades = []
    i = 0
    while i < n - 1:
        if not trig[i]:
            i += 1
            continue

        ent_idx = i + 1  # i 收盘已知信号，最早在下一根开盘入场
        if not np.isfinite(o[ent_idx]):
            i += 1
            continue

        # 买单滑点向不利方向偏移（买得更贵）
        entry_px = float(o[ent_idx]) * (1.0 + entry_slip_bps / 10000.0)
        sl_px = entry_px * (1.0 - sl)
        tp_px = entry_px * (1.0 + tp)

        end_k = min(ent_idx + max_hold_bars - 1, n - 1)
        exit_idx, exit_px, reason = end_k, float(c[end_k]) * (1.0 - to_slip_bps / 10000.0), "TIMEOUT"

        for k in range(ent_idx, end_k + 1):
            if not np.isfinite(c[k]):  # 遇停机缺口，按上一有效收盘平仓退出
                exit_idx = max(ent_idx, k - 1)
                last_c = c[exit_idx] if np.isfinite(c[exit_idx]) else entry_px
                exit_px = float(last_c) * (1.0 - to_slip_bps / 10000.0)
                reason = "GAP_EXIT"
                break

            # 1. 最保守止损优先：先判跳空开盘跌穿，再判盘中最低价跌穿
            if o[k] <= sl_px:
                exit_idx, exit_px, reason = k, float(o[k]) * (1.0 - sl_slip_bps / 10000.0), "SL_GAP"
                break
            if l[k] <= sl_px:
                exit_idx, exit_px, reason = k, float(sl_px) * (1.0 - sl_slip_bps / 10000.0), "SL"
                break

            # 2. 止盈检查：禁止入场同根 K 线直接止盈
            if (k > ent_idx or allow_same_bar_tp) and h[k] >= tp_px:
                exit_idx, exit_px, reason = k, float(tp_px), "TP"
                break

            if k == end_k:
                exit_idx, exit_px, reason = k, float(c[k]) * (1.0 - to_slip_bps / 10000.0), "TIMEOUT"

        # 扣除双边手续费：买入多付 (1+f)，卖出实收 (1-f)
        f = fee_bps / 10000.0
        net_ret = (exit_px * (1.0 - f)) / (entry_px * (1.0 + f)) - 1.0
        trades.append({
            "entry_time": idx[ent_idx], "exit_time": idx[exit_idx],
            "reason": reason, "net_ret": net_ret,
        })
        i = exit_idx + 1  # 单持仓排队：平仓后下一根才恢复接收新信号
```

### 5.3 V2 开发集真实结果与否决归因

| 策略与成本口径（仅开发集，100U 本金） | 笔数 (`TP/SL/TO`) | 胜率 | 单笔均净 | 非复利 | 复利 | `MDD` | 日频 `Sh` | `去 Top1` |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| `PEPE V2-A (S>5.0)` `[0 bps]` | `50` (`14/12/24`) | `62.0%` | `+38.6 bps` | `+19.30%` | `+19.65%` | `-7.60%` | `+0.91` | `+16.30%` |
| `PEPE V2-A (S>5.0)` `[Base 7.5+10/10/5]` | `50` (`12/13/25`) | `58.0%` | `+4.2 bps` | `+2.11%` | `+0.75%` | `-11.43%` | `+0.10` | `-0.74%` |
| `PEPE V2-A (S>5.0)` `[Harsh 7.5+15/15/10]` | `50` (`12/13/25`) | `58.0%` | `-2.1 bps` | `-1.03%` | `-2.38%` | `-13.31%` | `-0.05` | `-3.87%` |
| `PEPE V2-B (ret<=-5%)` `[Base]` | `16` (`8/6/2`) | `56.2%` | `+20.3 bps` | `+3.25%` | `+2.64%` | `-6.81%` | `+0.25` | `+0.40%` |
| `PEPE V2-C (S>5 & ret<=-5%)` `[Base]` | `12` (`7/4/1`) | `66.7%` | `+59.9 bps` | `+7.19%` | `+6.92%` | `-3.82%` | `+0.69` | `+4.34%` |
| `PEPE V2-C (S>5 & ret<=-5%)` `[Harsh]` | `12` (`7/4/1`) | `66.7%` | `+57.4 bps` | `+6.89%` | `+6.60%` | `-3.96%` | `+0.66` | `+4.05%` |
| `BTC V2-A (S>5.0)` `[Base]` | `386` (`12/26/348`) | `35.0%` | `-29.9 bps` | `-115.50%` | `-69.44%` | `-120.49%` | `-2.11` | `-118.34%` |

![PEPEUSDT-5m V2 真实撮合回测](/posts/alpha-research-loop/figures/PEPEUSDT_5m_v2_dev.png)

虽然硬止损成功把最大回撤压回了 `-3.82% ~ -11.43%`、不再发生爆仓级断崖，但从上面这张图和表格仍能看出三个拒绝开封 `2026` 盲测集的硬理由：

1. **成本把名义 `1:1` 止盈止损压成了负盈亏比**：看 `PEPE V2-A Base` 左下角柱状图，12 笔止盈平均每笔净赚 **`+2.85%`**（合计 `+34.15U`），而 13 笔止损平均每笔净亏 **`-3.24%`**（合计 `-42.15U`）。因为手续费和入场/止损滑点会同时削薄盈利、放大亏损，只要滑点加到 `Harsh` 档，`V2-A` 就立刻转负（`-1.03%`），且 `去 Top1` 为 `-0.74%`，毫无安全边际。
2. **单币样本量严重不足**：`V2-C` 哪怕在 `Harsh` 档仍保持 `+6.89%`，但 21 个月一共才触发 **`12` 笔**（7 赢 4 输 1 超时），统计检验力过弱，完全可能是小样本幸运分布。
3. **波动拖累（Volatility Drag）与夏普优先**：注意 `V2-A Base` 非复利是 `+2.11%`、复利反而降到了 **`+0.75%`**。数学上因为 $(1+r)(1-r) = 1 - r^2 < 1$，长期复利增长率近似为 $\mu - \frac{1}{2}\sigma^2$。即便存在正期望 Alpha，重仓或高杠杆也会被波动率的平方项反噬（类似 50% 概率 `+60% / -40%` 满仓玩最终趋近归零，而降到 `10%` 轻仓就能稳步增长，这正是凯利公式与“先拼高夏普、再做仓位缩放”的根本原因）。

---

## 第六步：开封盲测前的硬前置清单与下一步

哪怕在开发集跑出漂亮净值，**按下“单次开封盲测集”按钮之前，必须逐条检查完以下前置门槛，缺一条都不开封**：

1. **防前视与撮合真实性**：`test_no_lookahead` 仿射扰动通过；无同柱 `open_0 -> close_0` 收益泄漏；无同柱入场止盈；严控硬止损、跳空低开与 `100 USDT` 资金冻结上限；`Harsh` 严苛滑点压力下仍稳健为正。
2. **去极值与广度稳健性**：样本量充足；剔除 Top5 笔极端交易后仍然成立；多币场景下剔除贡献最高的前 5/10 个币种（或分折去币测试）仍然达标，不靠一两个幸运币撑场。
3. **参数高原与非对称风险**：候选参数邻域小幅微调形成宽阔高原，不是孤立尖峰；同时报告固定本金非复利与复利结果，绝不为了刷高盲测数字而在事后删币调参。

**下一步方向**：保持 `2025+ / 2026+` 盲测区间继续封存，后续将“低频深跌反弹 + 硬止损”从单币扩展到多币永续合约开发集，先解决样本量不足的问题，通过上述全套前置检查后再冻结参数做一次真正的样本外盲测。

---

## 实验代码仓库

本实验全部可复现脚本、报告与图表已开源至 [pohincheung/quant-lab](https://github.com/pohincheung/quant-lab)：

- 仓库地址：[https://github.com/pohincheung/quant-lab](https://github.com/pohincheung/quant-lab)
- [`01_hypothesis.md`](https://github.com/pohincheung/quant-lab/blob/main/01_hypothesis.md) — 市场假设与事前否决标准
- [`02_prepare_data.py`](https://github.com/pohincheung/quant-lab/blob/main/02_prepare_data.py) — 5 分钟网格对齐、停机缺口处理与黑盒防前视自检
- [`03_signal_eval.py`](https://github.com/pohincheung/quant-lab/blob/main/03_signal_eval.py) — 仅开发集 `IC` / `RankIC` / 分位与去极值评估
- [`04_visualize_v1.py`](https://github.com/pohincheung/quant-lab/blob/main/04_visualize_v1.py) — V1 非重叠持仓模拟与诊断面板出图
- [`05_backtest.py`](https://github.com/pohincheung/quant-lab/blob/main/05_backtest.py) — V2 真实撮合回测引擎与成本压力测试
- [`06_research_report.md`](https://github.com/pohincheung/quant-lab/blob/main/06_research_report.md) — 完整实验记录与复盘报告
