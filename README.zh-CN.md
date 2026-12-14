# 八大山人艺术全览图志

[English](README.md) · **简体中文**

[![在线体验](https://img.shields.io/badge/Demo-tools.xiaosang.cc-9E2A22)](https://tools.xiaosang.cc/bada-shanren-art/)

![八大山人艺术全览图志截图](assets/screenshot.png)

一份以图表为主的八大山人（朱耷，1626–1705）专题网页：白眼向天的禽鸟、十笔孤鱼、八成留白。页面里的每幅画都是博物馆原作扫描，每个数字都来自对这些扫描图的实测。

**在线体验：** https://tools.xiaosang.cc/bada-shanren-art/  
**源码仓库：** https://github.com/holynova/bada-shanren-art

<img src="assets/qr.png" alt="在线体验二维码" width="120">

## 内容

- **八个章节**的 SVG 图表：八十年年表、名号演变、白眼解剖、留白与重心实测、五种构图法、六维风格雷达、画史星图、馆藏分布。
- **数据实测：** 15 幅原作平均留白率 80.5%；《鱼鸭图卷》墨迹密度采样为 90 点波形。
- **长卷展柜：** 自右向左拖动 9712 像素长的《鱼鸭图卷》，与波形联动。
- **构图透视仪：** 在原作上叠加重心、张力线、款印配重、九宫格。
- **鉴赏室：** 支持键盘翻页与放大，收录 17 幅真迹。

## 本地运行

```bash
python3 -m http.server 8765
# 打开 http://127.0.0.1:8765/
```

无需构建与依赖，纯 HTML、CSS、JavaScript。

## 来源与局限

图片来自 Wikimedia Commons 上的公有领域博物馆扫描。测量基于缩小后图像的简单亮度阈值，百分比仅作示意，不是学术结论；馆藏数量为估算。

版本 1.0.0 · MIT
