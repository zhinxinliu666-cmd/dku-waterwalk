# 水岸昆杜 · DKU Waterwalk

[![水岸昆杜 · 昆山杜克大学湖心亭](docs/waterwalk.jpg)](https://zhinxinliu666-cmd.github.io/dku-waterwalk/)

[进入三维校园](https://zhinxinliu666-cmd.github.io/dku-waterwalk/)　·　[轻量图集](https://zhinxinliu666-cmd.github.io/dku-waterwalk/?lite=1)　·　[English tour](https://zhinxinliu666-cmd.github.io/dku-waterwalk/?lang=en)　·　[中文版](https://zhinxinliu666-cmd.github.io/dku-waterwalk/?lang=zh)

[手机和电脑均可直接打开 Hugging Face 版](https://zhixinjasmineliu-dku-waterwalk.static.hf.space/)

从湖心亭出发，在昆山杜克大学的 15 个地点间漫游。沿博学大道走到图书馆，切换到夕照，再把喜欢的视角保存成明信片。

<a href="https://zhinxinliu666-cmd.github.io/dku-waterwalk/"><img src="docs/qr.png" alt="扫码打开校园漫游" width="180"></a>

[下载体验二维码](https://zhinxinliu666-cmd.github.io/dku-waterwalk/qr.png)

Select **中 / EN** in the top right to change languages without leaving your current view. Start with **Campus map** to choose a landmark, **Orbit** to look around it, or **Auto tour** for a guided visit.

## 弱网与手机访问

- 在微信或手机浏览器里打开原链接，加载时可以点「先看轻量图集」。如果 3D 在 10 秒后还没准备好，页面会自动展示图集，3D 继续在后台加载。点击「返回漫游」就能接着逛。
- 在链接后加 `?lite=1` 可直接看图，选「进入 3D」才会下载漫游程序。英文图集可用 [English gallery](https://zhinxinliu666-cmd.github.io/dku-waterwalk/?lite=1&lang=en)。
- 首个 HTML 响应已包含 15 张预览和双语说明。高清图只加载当前选中的一张。完整漫游将渲染程序和 WebAssembly 合并下载，首帧后才补充完整的玻璃反射贴图，开启省流量模式时可跳过该贴图。音乐在首次互动后加载。
- 两个入口都需要能访问网站域名。若首页本身无法打开，可以把 `docs/` 下的完整内容部署到其他可访问的静态网站。

## 第一次打开

电脑和手机打开漫游时，镜头会从校园上空飞到湖心亭。点右上角「跳过」或按 Esc 可直接到湖边。开启「减少动态效果」时会跳过开场。

电脑上用鼠标左键拖动平移，右键拖动转向，滚轮缩放。触控板双指横滑可以原地转头。

手机默认开启「高清」和「转向」。单指滑动可以环顾四周，双指平移或捏合缩放。选择「拖动」可改为单指平移。重新打开时默认回到「转向」，手动选择的画质会在当前浏览器中保留。

New visitors start in Chinese. Use **中 / EN** or open the [English tour](https://zhinxinliu666-cmd.github.io/dku-waterwalk/?lang=en). The tour opens with a flight to the Water Pavilion on desktop and mobile. Select **Skip** or press **Esc** to go straight to the lake. The flight is skipped when reduced motion is enabled.

On touchscreens, the tour starts in **Turn** mode with **HD** as the default quality. Drag with one finger to look around, drag with two to pan, or pinch to zoom. Choose **Pan** for one-finger panning. Your browser remembers your quality setting.

右上角的 **中 / EN** 可以随时切换语言。首次访问时默认显示中文，手动选择会保存在当前浏览器中。分享时可用 `?lang=en` 或 `?lang=zh` 指定打开时的语言。

- **选地点**　打开校园地图，点「全校鸟瞰」，再点空中的地名。也可以点「自动导览」逐站游览。
- **转头看**　用触控板双指左右滑动。使用鼠标时，按住右键拖动还能调整俯仰。
- **换位置**　默认「漫游」模式下，按住触控板或鼠标左键拖动。双击地面可以沿路走过去。
- **看细节**　双指捏合或滚动鼠标滚轮可缩放。选择「环绕」后，拖动可从不同方向观察同一栋建筑。
- **听音乐**　首次点击或拖动后开始播放。右上角的音乐按钮可以换曲或暂停。

触屏设备可用左侧摇杆移动，双指平移或捏合缩放。点击右上角的问号可查看其他操作。

## 本地预览与更新

`docs/` 是完整的静态网站。预览现有版本无需安装项目依赖，在仓库根目录运行以下命令并打开 [本地页面](http://localhost:8000/)。

```sh
python3 -m http.server 8000 --directory docs --bind 127.0.0.1
```

修改源码时使用 Node.js 20 或更新版本。首次安装依赖后，运行以下命令编译 WebAssembly 和 JavaScript、执行测试，并生成可发布的 `docs/`。

```sh
pnpm install --frozen-lockfile
npm run pages
```

页面源文件为 `shell.html`。修改它、`docs/style.css` 或 `docs/album.js` 后，运行 `npm run pages` 重新生成内嵌样式和图集预览的 `docs/index.html`。高清图和音频位于 `docs/gallery/` 和 `docs/`。修改建筑几何后，如需重新生成玻璃反射所用的环境贴图，依次运行 `npm run build`、`npm run bake` 和 `npm run pages`。

GitHub Pages 选择从分支发布，使用 `main` 下的 `/docs`。将源码和更新后的 `docs/` 一起提交，合并到 `main` 后由 Pages 发布同一网址。

## 项目说明

这是学生制作的非官方校园漫游。模型参考[校方地图](https://www.dukekunshan.edu.cn/about/maps-directions/)与[校园照片](https://www.dukekunshan.edu.cn/zh-hans/photo-gallery/)重建，建筑细节、植被与光照经过艺术化处理。实地通行请以校园标识与校方指引为准。

项目配乐为《水岸晨光》和《银杏慢舞》。程序使用 Three.js、fflate 和 AssemblyScript。[第三方许可说明](docs/THIRD-PARTY-NOTICES.txt)

## Copyright & Attribution · 版权与署名

《水岸昆杜》是由刘芷欣独立创作的非官方三维校园漫游项目。

我相信知识与技术的分享能够激发更多创造力。欢迎大家学习、交流，并在此基础上探索新的可能。

使用本项目的代码或原创资源进行二次开发时，请保留原作者署名及项目来源，并明确说明自己的修改与贡献。

未经许可，请勿将本项目完整复制或仅作表面修改后重新发布，亦不得将其作为个人原创成果用于竞赛、学术提交、作品集或商业展示。

**将本项目的代码或原创资源用于商业用途，须事先获得作者的书面同意。注明来源或保留署名不能替代授权。**

欢迎从这里获得灵感，也期待看到属于你自己的创造。

### English Version

DKU Waterwalk is an independent, student-created 3D campus experience by Zhixin (Jasmine) Liu.

I believe that sharing knowledge and technology inspires creativity. You are welcome to learn from this project, explore its implementation, and build upon its ideas.

When developing derivative works, please retain the original attribution, credit this repository, and clearly distinguish your own contributions.

Reproducing or republishing this project in its entirety or with merely superficial changes requires prior permission. Presenting it as your own original work in competitions, academic submissions, portfolios, or commercial showcases is prohibited.

**Any commercial use of this project’s code or original assets requires the author’s prior written permission. Crediting the source or retaining the author’s name does not replace that permission.**

Take inspiration from this work, and make something uniquely yours.
