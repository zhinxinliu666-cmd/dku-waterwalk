# 水岸昆杜 · DKU Waterwalk

[![水岸昆杜 · 昆山杜克大学湖心亭](docs/waterwalk.jpg)](https://zhinxinliu666-cmd.github.io/dku-waterwalk/)

[进入三维校园](https://zhinxinliu666-cmd.github.io/dku-waterwalk/)　·　[English tour](https://zhinxinliu666-cmd.github.io/dku-waterwalk/?lang=en)　·　[中文版](https://zhinxinliu666-cmd.github.io/dku-waterwalk/?lang=zh)

从湖心亭出发，在昆山杜克大学的 15 个地点间漫游。沿博学大道走到图书馆，切换到夕照，再把喜欢的视角保存成明信片。

<a href="https://zhinxinliu666-cmd.github.io/dku-waterwalk/"><img src="docs/qr.png" alt="扫码打开校园漫游" width="180"></a>

[下载体验二维码](https://zhinxinliu666-cmd.github.io/dku-waterwalk/qr.png)

Select **中 / EN** in the top right to change languages without leaving your current view. Start with **Campus map** to choose a landmark, **Orbit** to look around it, or **Auto tour** for a guided visit.

## 第一次打开

右上角的 **中 / EN** 可以随时切换语言。首次访问时页面跟随浏览器语言，手动选择会保存在当前浏览器中。分享时可用 `?lang=en` 或 `?lang=zh` 指定打开时的语言。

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

修改源码时使用 Node.js 20 或更新版本。首次安装依赖后，运行以下命令编译 WebAssembly 和 JavaScript、执行测试，并将通过测试的两个文件复制到 `docs/`。

```sh
pnpm install --frozen-lockfile
npm run pages
```

页面、样式、轻量图集及音频可直接在 `docs/` 下更新。修改建筑几何后，如需重新生成玻璃反射所用的环境贴图，依次运行 `npm run build`、`npm run bake` 和 `npm run pages`。

GitHub Pages 选择从分支发布，使用 `main` 下的 `/docs`。将源码和更新后的 `docs/` 一起提交，合并到 `main` 后由 Pages 发布同一网址。

## 项目说明

这是学生制作的非官方校园漫游。模型参考[校方地图](https://www.dukekunshan.edu.cn/about/maps-directions/)与[校园照片](https://www.dukekunshan.edu.cn/zh-hans/photo-gallery/)重建，建筑细节、植被与光照经过艺术化处理。实地通行请以校园标识与校方指引为准。

项目配乐为《水岸晨光》和《银杏慢舞》。程序使用 Three.js、fflate 和 AssemblyScript。[第三方许可说明](docs/THIRD-PARTY-NOTICES.txt)
