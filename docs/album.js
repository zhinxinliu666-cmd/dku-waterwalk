// Lightweight camera roll. Designed to work without modules, WebGL or WebAssembly.
(function (win, doc) {
  'use strict';
  var last = 0, panel, failed;
  // The lightweight gallery also runs when the main ES module cannot start.
  function english() { return doc.documentElement.lang === 'en'; }
  function t(zh,en) { return english() ? en : zh; }
  var captions={
    '湖心亭':['Water Pavilion','The pavilion stands just south of the bridge across the lake. Look south past it to see the Innovation Building.'],
    '学术楼':['Academic Building','The Academic Building (AB) sits on the east shore of the lake, with the Academic Quad just beyond it to the east.'],
    '会议中心':['Conference Center','The Conference Center (CC) follows the west shore of the lake, facing the Academic Building across the water.'],
    '创新楼':['Innovation Building','Look south from the Water Pavilion along the canal to the Innovation Building (IB) at the southern end of the lake.'],
    '学术广场':['Academic Quad','The quad lies east of the Academic Building. Follow Academic Avenue east to reach the Phase II campus.'],
    '图书馆':['Library','West of the main lawn, the Library (LIB) resembles two books stacked on top of one another.'],
    '昆杜广场':['Duke Kunshan Square','Walk north from the South Gate, past the sculpture and toward the main lawn. The Library is on your left. The Visitor Center and Administration Building are on your right.'],
    '社区中心':['Community Center','North of the main lawn, a third-floor skybridge connects the east and west wings of the Community Center (CCT).'],
    '综合体育馆':['Sports Complex','The Sports Complex (SPC) is east of the Community Center. Head north to reach the soccer field.'],
    '博学大道':['Academic Avenue','This east–west avenue links the Academic Quad with classrooms and sports facilities on the Phase II campus.'],
    '二期本科生公寓':['Undergraduate Residence Halls','North of the Community Center, eight residence halls surround four courtyards on the Phase II campus.'],
    '足球场':['Soccer Field','North of the Sports Complex, an eight-lane track encircles the soccer field.'],
    '访客中心':['Visitor Center','Enter through the South Gate to find the Visitor Center (VCT) on your right. Continue north to the Administration Building.'],
    '武大-杜克研究院':['WHU–Duke Research Institute','The institute (WDR) is east of the Innovation Building and south of the Academic Quad.'],
    '行政楼':['Administration Building','The Administration Building (ADB) sits east of the main lawn, just north of the Visitor Center.']
  };
  function translated(photo){ return (english() && captions[photo[0]]) || photo; }
  // Standalone captions and previews. The matching full-size file is fetched
  // only when its slide is selected, independently of the 3D application.
  var data=[
    ["湖心亭","一期湖区，横桥南侧。隔着湖心亭向南望，远处是创新楼。","data:image/webp;base64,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"],
    ["学术楼","湖东岸是学术楼（AB），东侧连接学术广场。","data:image/webp;base64,UklGRoIEAABXRUJQVlA4IHYEAACwEwCdASpdADYAPtVSo0woJKMiNrPNsQAaiWgAvgNtRoShjy+yL8jeo6AznhW9d3114XWS3WXZpyGokogU5TezWuPyCCL17OBjXHXPyvRv7uP8ebM9wZrrjHFoPmyXvbsqOIBrce+ljctPr+u2AWZ52lne6ZmWi9irO4Af/Eoc0MRZBGy6wocZyGvUWUmYbjzNgYpeMzDJ2oTSKufwdhwfRO5lhiUAAPxRhJIpp4kwG5bcpc+CqiH8Vl7BWe3o7Sxz4K9ZHP7U2PjBSn/9ba2uGQk1PkEGLeYWuiuXFA4IFCaZyNSO+/JxXwbutwUadzigMojf1rMWsgY2vcjxFqaP9lSRTgXCrTzhdCQRiO1cjdDX+X7BnmKvaKmm2bQZjLNYBt/o5eB8dL9NginTgdiCbkX1RGlEo/twOyAsZWvjyI3btQXh4rdcUW+ngPngdGJE/Qb4bq5hZnhW0+8sg9rTi8yGdkvoZZb8u3r10u9MKuq4UWutiwkBuxPc4dQBChYCsfJWGVJUwQeIIyxHUstNEiVYCxXrtlv9ZItlPWOecBGqBwKz0nBoQEMSW7wNfaIjgThs9/nLBb0wgSZlugnqFZ31m2YOqU4wquVpBAhS5segv9yxrNYROPsw89GpthM9VsVW9VtkfO9HJJYHuOPN8BuxB63zMfcn77yVZRZwOEiMTGub85ENNnAG0Bd38MGJItnxzRZj+fJC4RqRGtQi7vtgJqnB0pMk/80ckuNiEEesQT4oo1BCrmZ+P3YxhjU5lvdAHPBNeAOZpQafEXux8tg0LGuLWEvSN5xWQKezxxItkyTe4CxSJR+QTmHse0palCBUN9tGyNAxmU8UNvTW3ybVcVeqJdPSvjCd8d8kHVKWdD7XxR/4wY9Rs45R55Tc5UjI5Tw8jGokwasQv9k4CdheLtXVLsUgULRpuSNCuNCY/cbpDOHGR5u15jH9BGbmc0kRWqQt4Ags4h8wTY5nw7Sf00hZmdXQJo0tt94YkcOwMx5vjR3GCi/AT/ccm/uyWO3URbxrlIoH6rKzemOZJJKEUXTGbO6dn6W1YTO3dX5GsdaiE8mIK2VAX3gv1clMRB+YEAL1mYoiR0B1Ong8/QB5y7t5UN0ZTz84z0idENd+WUcFSv6ga0ZvPgoQBhx73qHETG9kBxtUzeIJPluUljOFQJlH7xxy1l4lnZi2VGpfHz5aCRrj6JjgYYdnKF0jF9t6mD0E+Zx6oxl96mTEX36eGHCF/14asX8f6jk8XDLpeZqwXd8QD1Ye3Ror4xE6JI9QVozffTsz5nadoE9vRseIRdaK/kwexx4lCgkPOv8RU6gO+4weFP8Vdiknq5NeslM9Ts01sKHkj4mbPozk8If0S5VkAK193KT6lMxM+07rhCJH+Z2rd0eI7R8hsiD1kIZpVnAcJCp1n0shx9tIbNNkpWLTryR+z30/Z8Z+Md5yQK/IoH0pm303LaRF7yvMAIi9bmPldszj0ATGhdrk0aMTNObrQAB7pdX0PXQGv+ZgvgAAAA=="],
    ["会议中心","会议中心（CC）沿湖西岸展开，与学术楼隔水相望。","data:image/webp;base64,UklGRgoEAABXRUJQVlA4IP4DAACQFQCdASpdADYAPt1gpU0opaOiLBcdURAbiWQAs7McjJgHtJMNHpE/0m7g55Wx3bV7a7ezGs1ygNpulS6jxtQPveYaFFyYg4W5FZJQ8jgf6InO1se0/xcFNT+ca/JVqjrOsggzR9MCpL1MILAvAmFBVr1ChRQMXW9+H7zy84nb+rlX5bzHpUXFaOib93y04C5JgDsb3Cr2JQGX6/RUt6t7rgPNQJtcy4ABQbr/Mkzb1u1VGWKgAP6UrTqJZ5gKuhtPFEFda8IPufw0Jz833r5iGCxcIBfu+SPJ1huZ92tQhKXnY1b3uDz17KVSmfcN0QvzQ/x0J6VYoz3pNxzCU5CFutDUZbantiTGkeaajFHPtP+qF9fg7IjuF5Qqi4y4hVQfVIedtR/vW3jsOxIYfIc6QCRiC3FjGUnqQY193+KE/V+tdw8v9GVS92mwumCQGe/NDtryfi8iac/gCMKJVkE1qsMZEinEWi4jvB5G6zc3H7yczKEH5qTPdlQ9KBAxEP8Gxk9/SAkbVQPVQjA+jbAc1c6BRAkdXjrb7R1w53ToSeHGNYoIGdGTacvudWNYWqqVfsaD/PHQScK3sZKJUxyNvLitOJTO9ZafIBuYiie4l9ABd6kJKyZUTmTkFwxFRoFUA9nGx4iy8n8xBvzdd0qhh0NhiYoUXP9Q0VCcC4Z/MpI2UKlyrqDla0caoxJVLDJIBreHmBK0OA3s0M7XsaFqcp28eWPJbhNTR6DzV79O0oVSGiJBRcO1Ogi5Kbo5JYXZmPf8m2dZiQR8P3dN+dzTCvO4zqFzCpRg9TmDXwbCs+34l7y+Iq89JdVSsDFdb8Db7KeOnhGTtdIu0Eg5LgXpoxZK/LqA4gMSR8yUWRCAI5HjlB5Tso12+NOb3x6v9dFvO0K05vEmUGnpzHYSSeIqvADv4gZjzAJ05Z8BB9WtOci+AspBfJvpLhMDd6tyd9Do+Sxm5S2lTvBSJynR5ntn58dVxziesBv5Phi2U2BK5A4348jO/fNB1+DvdFgd6kPDzL/iEPz7SLS9Kdd0JlT25YSciHuHmoe+2WrS4hVdR63eThBIxO5BE2NvN+OWR3joOEcYb7nRb/DZZtr4kjEZAQaw6sjcCxMg/RBA57vpwbMePI/MPQx55SNA5tUHWyuezyRO/W82X4KmPc9CUoAACvh3vZdGnO8AXK6gQPLJ/Wa05YB6a2Y5VmniTzQB4eXZd7K7z2AbkiqotowSFcrLjGvVP4v2bn6xOkSrvpE/u4x5//yRazfDR0+hbSFWAsXcWmJ2yIBdhVT4ZgELRQE1m5bew9Hyg8XrLe9vcbQxxxo0ocB7x9mP/nkFCHL87zoqiU3EgfyxaoHURyqwAA=="],
    ["创新楼","从湖心亭沿水道向南望，创新楼（IB）就在湖的南端。","data:image/webp;base64,UklGRrQDAABXRUJQVlA4IKgDAAAQEwCdASpdADYAPtFUoUwoJKMlN/VcAQAaCWQAyjP3Ehye8nv6fD/KQeo/+N9H/Y9tBNbrFIDuX0XhfqAZ5wpCUqasS7TxdGa75j7jp4OS/QtCmEfblPW/EGddsxotxI6W0ny1TydmsYEv2D3gSH78ZbQkzvwcxv79c+XCkXvjGLl86uydv0pjnnFY9dilDUJDSMdmI4KTotO6NibSs1VELAD3AvvqLTSJb9xnfhNJq/RQGOFShvvEVwnms8h84q7lf8T7VZcC39Con5UCsQ6gs/mNX7K/mN1i80c5UKtSsCKv86tYi26NgZsv0LJmXPmhnFO1EXs+rh+i0LeBI7wHjbXzFnORPdXQ07ReiZPhRYwFtQRFzLFJcqKr0fKmVR3wgBxAkyT79yXlwXs3/R3BYyLdZxtpNB0DwPKCNhYuoIYhWEYteLni5r90YM/pu+ePODWyrCguCpl26l67FPktJIedju5dfCMrgRvHqZCVROe5Uk6xlYc4AIh9v23r1nQkQbUlUTehAUhccj0S/ocC0kSYFh/SsvqGJuPZfF4Ddno30xqqEUgvL8B9oMW0cjRWu2xosjZ10Er6UcxNjWM9kcDEN+Ppjs1E0SivAORm0SKp5fqdFGt7iC4nY3UmjJBmEvgbN22PvTR+cDXtwcXImi03TCCmw7syw6WK1B7oKCiANzBSqh8jvCYk9rV6/m01VyuNbPn/bt67iTa5uo68jlUyGQi23h8fAkkoIvElL8f6BWmJNVYpYBY/yCMQwpFh3ddzwxdstQUjcIwZWRzGxuxhiiVN2bDnZ7eT4HVdlnUaNXJ1H+TX8X+kQIDuVZccZ31uu1mYA1ytIJ0uqyJ8wUsbuPCQ6EmatmGwv8ReOJjPeJ6pbYrJ9bR1iJohiPbKmXxJmwPLg7PI+KAqx/pEmquaQF0ULUiOghWA7gygRe3eGq58itiuetVOci8E7P0CQteI52DXHrS+mHMMMO46D72r3ftWENWx0xrVeMI7Ug+7rEXMxrDj8VqG/Wy4DvGGq1mI0eTgBceco25Dj6yL0C8BSx8P11UARMxUFSBMpGZJqevujkfD2msO0T5QGqknIzsBrSTLHdrVq5nSLcKlne+NaXOH3dhon1XbGhv86rSuiSiP9kaf3tY2jq0SSn7Xo6Y5qcF6FFagQWVUdh8K06t+WRdLdOt3I0JPUlrMDflKabx7MuahfFEW1ZV1fYv27NDobmm0ovJKiQkp1ob7iom1S5awAAA="],
    ["学术广场","学术广场位于学术楼东侧。沿博学大道向东可至二期。","data:image/webp;base64,UklGRtACAABXRUJQVlA4IMQCAADQEACdASpdADYAPsVUn0wnpSKoOrc4AQAYiUAYzoadtu703Jdd/e46uFO2/1zPdqZlgQSRmFtj1PAgy2y+fYhSqSoJmIF3haP84qMVeJCWk+FPoTA7FA5uNGeeVXHNpn52Lts6CGOMtiWmo2RQ42y0bG3REE4gfHKbq+ILUdVyvw+kDWbH9N1VQ6tTyI5QAAD+WTKeUaq37uqRjFS60wq6fMVgSa0ln731AFBiq145NlIkZ0MjkFAD6tlZH1iqFBM6eveZSeSbyfSJJAhWEjwW5rRUUvqPfkMcoYmrOUaVHZPRbWkQP2S67VxupWiZ9CVG0F1alxe79lJT4P/w2fZgpvUebpUcCCOAWH/w/lHfoPtGTHJTkARXPxoPiN5WI51lWn+edM2DoPiaGG94rtdczC6hORlMs0iQtCD+d+LSYPAUSAsYV+4/ukHwV94z+6lmtVAdnqdXx0f6sBwMG/srjZbmKiGpULePNYZDmGalypZLQL5HkTt2tZFN4rXmRRAwUTgZbvVzr2SjSqOdFjwS2dc2dszyhR0lxwiNuQ0YKWkgZrSYjUGw6mgsGATMirl5ns9D97NTY5bRCp5AekoXhBhzdJRGPJhnbfWlR/XuaB2DVweW+E3hWIxxECePLXM1HBN/OClg69NPK1q16AkSWC5nwoMlu9Sp+N/I5Hmzku4VbuCGdMlTFxysGsAxCXncrNHBcigjCYRDJjQIov2bgE5019uQrfyF6awnHQBUbfCwArfDMtlq/t7nurQx19O3Tq04sly9H7BISvftZemBPKbxs424tgkr14QzsNd+mVFWrOQFWmTlJQe6MSeeWtYbgEHuT9SxSPdg1FMeno/GOwm8lev51C9i5C1DpqM1xPr96LXH8bXbHKHPd1MO9VMdCkkzjZ0Rfg09EewaibQRRgPze9z4JtsJ+DWsV6tObIgAAAA="],
    ["图书馆","图书馆（LIB）位于主草坪西侧，立面取意于两本叠放的书。","data:image/webp;base64,UklGRvgCAABXRUJQVlA4IOwCAABQDwCdASpdADYAPt1cqk6opKQjKVScsRAbiWQAxyftjUDE/3du/n2DxFmRA75HJMLkHTJCLem0krZl422vncHUgWhojTtrL4tQhkkSQEwfZKsODxj/je7nDaV8kWTNmEwlCLG4spz1Cm2iAzd04Z5cRv3lJLV1IMe/DZZU/GNfLcL8AAD9zGFs+eHqJFPH+cxeoNvi0Kqo+Mo778lrYdGAH7LFWUONbA2RFrA4TOS35ik+xm80kefGZG7vM9A3u+KMVJeg7nOzDHzSA/ny+eqiDe/ngQW/QefnBfi7Aco0NIXgyQQvGl981RnrNyXIkGiQ0XLGAIlbUT7Mqd6051KSMdMqHbNcXToA+vMzdaSu8zzVZ+l4aya0EjmJn6olV+XWUDbLe5ckgYX40Mc5/K0upiF+SNapeMni3VogHSIM6QNYbUNkvOxWiKJr2ceJ4lgfvnUvNtkGPC2swuslf6VeRhd/dB8TLifoQx4F83rboAAUkUlWNCztBZFnYKSQbLseLR6TQy0ko+P2jXFxCHr3Gjxi5S0B4sKdElmJiykV5Dwgz76DwA8fL5d5pXMa+H+gleYSMzps9J0j9Xaw1oqyULg7TtPq05Zajv3e9t68Bwve2UYdPpkNYi3vwRZ0O1/MFPwjtqB60s4XtccU0VuGTUvN/k0ap/wiiv7LUvlX5I2RisL5b6MB0q/XJ5WciUjsgDcwnwo1hAHOqtk1ejiHG4iK5cODdWUASgnhmmKHZji7WWnZ6cSrEp/P+gZYLn0jC+UJMGNuz2APDsFSRrNMEdA3vqflYwsCmC3J1NqcNY6/6ToY3QLpPE8gpq7PlgJtVJrDbOsueWk4M/5CVS/meXXioeaIBteYsH5798xaL4yv//kAIsUw+W+LB/LuA3ZRaJNqqGQMF3LETGc2k+XX3cDOq1X2nBwKGVY9031cn0phxY2ssVgeVpV6RuQ2X/OGp+buFB8wMPJ6eX/MxGbi8HwBsZgiBNy6wAAA"],
    ["昆杜广场","南门向北，先经过雕塑，再到主草坪。左手是图书馆，右手是访客中心和行政楼。","data:image/webp;base64,UklGRkwDAABXRUJQVlA4IEADAABQEQCdASpdADYAPt1eqE+opKOjKVScsRAbiWIAuRg5jCiyKu8/czXQQHaZEkEdBWeKaGfQDoLv2Jr7M5UB1moY4IzKeGmT7KiE0xgcNOC0c+IefSfi80jB8EIALhHKYbUit/yKCCzexJW8uteGwopnyBj6Ow3WyzJ3XzUT6I5+sFhPTPUZvuGK4Kp8L9cHpkOJeUgA0cXDgtZx03dA6PkeQSQmOfCr/A2Qr0r/FzHdGAW4+vr/RsLt0rg0lqRZAEsRwOpQzokmslBR27boaVANxQj2PNQCFUBMBm//9CGaBnZUgP8WHwftY5xdeK0IEt2VbGUTk3/fBo8CG1AiXTuVSwswh4m9wIr6/WUzuIJEHwuOhVpn3X+89IKRaDPiYzsujBb0obrgjl8TCl6inTiSaMPhsYZRdwlpM5Z37zawyYuIiFyV9hUcmMAymHC8KKUqNI4JWvCTfh/aQAEol+PeCyZ5enKEqOOwBp4Z+km/D9ieaqB6QGchfzjjL/T4ux2cT77X0qlIX2fhJJoVlb04HpvFja2eUandDFgARbcFvdSpQzKDeaQ9fi8pdEK2UT9GuxO0aDjjo8tEXpFvV7ILZNChajgahWkUohx/Gm1rQ4AZa1ENUrVfDeOozKaTHHQ1rk7GR4VRY9hj/X0f1uuvN0dIY4pj1qkHnlNuPfkTEN8wRidA7ueNPv3t9dojr3hoUvEkk6oNqRenzfneenAoay7+vps9ou0KFosT+/J+9pSflzV+9bKMycPHGf3ejS1ST2aoNBbH77XRQtwj9PTAE6dES8yUS4iIBNOpaOBxHvdKzwmBQizriPNDXRBimr0qpx32yLFcUVyuFFsHbaIKwoJyh7nYEs0vuY1kmrIavFW9XWDXHMfXLGE65jitIJbn7eURZqsDMpX1xZ2IakDp0JkR2Ny8Soqj/dkvG2BUw3dis511JyRZdYTXB6xfFsA7LKMjHmAlW9/NP8ZQTDKG076rMZBYb8kHOajuBPgbR61zNPqdOOIveo8Ye7lW5gnpj+EqxRuz1YJTvDJazlb9jOTaVJvbzSm1AgcGHaBMTIeVuEHzJjHtV8WzryucqGfK2bqWe6Fon/IPv7xQAAAA"],
    ["社区中心","社区中心（CCT）在主草坪北侧，三楼的廊桥连接东西两翼。","data:image/webp;base64,UklGRq4DAABXRUJQVlA4IKIDAAAQEQCdASpdADYAPsVYoUwnpaMitrackPAYiWIAxnN20JSdsZ4N+OZt/ueTU6ircfN+i8ItOqwDV9k2OxAhdsWL6E3DYn6HSv/D/nHv48u5EDaVABYm660Xm0Aa/3wTPcohU88AVK0VAjdBhknb+ucFtFSCPgj+ai58yyn7LxChaACvqWhFHfW3tacLePPuj0vgAP7hKiy0BDSxl9i79M6uZUucGxrmf9/qbG/nv2PNM5ZUwV8UPKRXPfWDfecwCv88JvBEqNjjFf1bGhrggFg4iUR91JX7zVr/7AgpRHK+p+aFQNgyEe/1eyF5RNvXssgpJVdmIapSlLqXJFFp6UpElxnTjggmt2dXoHF2xeSsT8DfmlPsteY2f3CMWS2Wonju8hS4I0oaCRGeLik+TU+bjxih2F7ImE22wW/3V/mCb/OD8ybHc5dpxUuSdsODfXOVKhVOGU37YZAqvggIdg/JY9Rxtr3z5Mwoi00UREZ5aY+Xa9g7ry3GzUhy10QcjSqULLsTWzJUyQ1tJfGrV1d5J2br9zfljGS8czcbfdsw5YqAtMoDiCsuieGJ5SCjhUO7t4z9zytJ5k9EYOqZwlsl7azByE7I5jdcQjUVIKukxbTEq84qXHss1cGAKTxuwnBg9IWTCotOV51lCiK6V26irtg91RiJfrMVNWaHDpNxcIfkomiCeOV+T/UMd685GtmnpHPKBerQibnPvvlMz5NVh/HUPHUt9RqIqn7GyrUF6Msxw7WYUZ2FyLL1Q+8x8u+3zfc+ODKqdofTkr+mX7Le5J3riwW91wdUrVefm2FTkazRnAvubfosZKat4+otuCVMenvSI8cIdg2z1/0WLYUG7HCQC+3IlJpuzjE1LhtY0hi6yw0pZZh6SncI4co//agTaIKJSY3iI9mMqV/M9102xKhX/2fsJ0ZTHBuIDs5nefIMhThJJu8Pzqvdy+rbEHmKfYT85I/4FirKOwUgwAW/9ErWtXveJ+rzxKmlwkz3gRX18kcjTWYJiZLhehnjVVXCgd66wSmHeQ6/8tzM32d8xyX2S4uTQikm83rHlMPfViqphkZY9ErU6++AtdNovm9RjdTqPU9nrpTHD9x4eBbQlSHinLVryzPw1fX3VWdPggfDB3YRmlm9FYp1gMa8QoJngHy/9SDBcseEXmAKAqBKMDcPtyCEDGAc38SBpaW3pnMb1o5CmPvNEQiwHltXBCvtIi7Mllh5hGkRFvm8xQaSAAA="],
    ["综合体育馆","综合体育馆（SPC）在社区中心东侧，向北可到足球场。","data:image/webp;base64,UklGRroDAABXRUJQVlA4IK4DAACwEQCdASpdADYAPt1YpU4opKMjM/EccRAbiWIAz9P7PrrXwRNwNz2LNu8kxq15Mt3TftMo3k7ChfxLbniC11wkl3suRqUbQ1uzwIT7xe5X6EmFP6VjsTrVRN+kiR8+IeNClJRziDrHU+J0BXv2+iOYlMp+QrFm6f9PP1cQRXAysikvQhufRDSL28BAiJmOhfKmSWnRegAA/u31NaeUt/6Xbpz4OMT22vuubdUfn5U2NmRY7bq+5bl4OEUymLcIgUZu7/GCQOa2xiEUE8jNceSZHL3H5JL9UY6zL5BLTp8t/cxUFX49BCCKKD0zxEnFL2y4ddhQFTDI4iPvXRY5NvDYrAiCIOfQDiPIBEOdJZRC8AC1XOJ8j0YDtOH6V9C0QuF+qr3TBCaqieyYYNVnmcbZt6KkmKCvpZnF7nrGUc+RwqzSUEenbXDdukN56KHpVqTKOI5ePtr50ojjMSRQrszVBG17gVVsIwWWpheWI75RgIG5ItnDFc2MOL1ybmUJTXMjktFjzq0/KinuEQE4VKCK8Su1l0+xDNTW9Oik3xcXvA1DRYpoiOrNWVOcomE4tUvHxQCGVrCq+KkH8cljMgcEufUHpjzTZduAIYPz5slEiKIxmMIAE76R6uP5KQHCBOVSvVAkktwBqRF3ZSuQKYmw1uDyZ5uVD8JT3Julxi2PllNu2Kb3qtS/MIUjql0inLx1pJM44iImeBRFt1hyu9pTYUpZt2DoOr7RjGlYd8SaVXo4wL5WEatbTDb7CW0zU9fSV9BcWo8aZNQrxeLACwYvDj8qRW6atbj3O+dUNx7bQ/f86Hn/1ObupN0IkVnKWj3s1YgQtbwHhb+VWgj5LIOqSEOFI6+EzVeCX/mX/xx3qPmN0Znj6cAgVP/JjiOms+aXBaQQTjY9AwmWSh/5bbDiTnvvKZM9rcqRp3PqkNIQet+ohG6F+0bMGYZULlzKlN4z4xZIrdMC9qXFMxGQRuaZd2RBF2kELAOlMUZ7PA0b6PnIBXiG7jv7LG1nHgQvFeBhtHyGBYZEstj/pYqaIgWuLLJigHDEcsXd1It7LygiXHiY5p8uphSqN2DR5Qow7LTNuhq7Vb+2aPqbdl6zSQqEA2JShdgXDn1Fk4/PgWttCE51RWwLRQMIaGXXhldVEfRq6YlIJV4A61AXPCvjg79Gb8zBC9ePWLYESvMGBxtBICJ34SXRpx49Q8S9ExSBZoBx96cDZOZS0YhHd214b5pQDhu6TyCamr6uefBoAAA="],
    ["博学大道","博学大道贯穿东西，连接学术广场与二期的学习和运动空间。","data:image/webp;base64,UklGRjoDAABXRUJQVlA4IC4DAABQEACdASpdADYAPt1gqk8opSQjKBgMARAbiWRqoFlX6+lAKlrBI42+/PSs3CxXHAXr3PabhtFlc2dG+k2WYOv5oGZ17yyIZcnzxkcIOrJpRY5cLbVgTwrAPsMGI6kKdJtk8SpbF4e6yi75jqdJTPDhKUDgO0cmssg2JzV6UyLZ6KSOuOML95cHh0IAAPffVnBOiguOJ6ig3SuokM1YUb7fx2UdDlJ0vVVt8CDoX6LrAycy2buVl4BvYC+LqUrWwTGSG8dsb/7vbJk+6V0Ha5VsmO2e/y7aTHrF1UZWvUsRdO8KJtWKcyuefkdeUITGdKuNJX8ERtRnF8k24ubcmvzBEP8BNFpBQ9LKtJsJIE72wlBN3SE1w6qmeyMttoyiBQ0DNpmjOYyByqsh7i5KFeo14ZSOxEAXWiyyEjFDU+VNQXgUZUDZLQFYsoSpLxAB9fpbINwsqNoPcPOoVwpMVyr0qiIGAX5P90kLKH5i0xrkS0sO6iU5LQ2ckNHceXlSQi+O27ZkeMuT758VD6rp6gZK59gQLOAOEU690TpAM7Atp40+MEiOjKf5CRgnv5pk1ore0Ic+75DvvRcKDn/cQcl79obioIbz5A0ZUnsf7HnJUmhoi8GV6sZl4bV66zqFKDZH5gm52GMZsGpU/GEYlG4bKvUFdIE85pEzzW2dq2iG7l9+7dAcW8Kjlfyt5CIctHL3I5HOx651S+71NbzLvG4Jceid+cpgRJx4W3CiSoKVcj/VgogFo/sLk0d41F+hOgCC60pcZ8VCo9Ky5KcH8RO0WNCskr66+eG9ctlNAp9oLvliNIT6JVOaEq7sK85SeUJIwflDJOdNgiF+DpZchA5HbQ36NA0MdBjC2ktr8doZ+7JgzwT04T38hiuG9GPSfOu2HrGbhGBHesLz+f3cAoFboxp0NfesqXJbZg+pJmmo3Dkh2P0mNh3916xR3HXf63ZiMRVnfiDt1ITSc3cHvHot3YI6M3raBWFo6uxSEEmO4bEc6W/A6171kyeZ4aekJRg0cA3z12FncK4NsWtLXg4+mw/i7qOKGRs1rcP1334WnUas7YCCYuGUqq8AAAAA"],
    ["二期本科生公寓","社区中心往北是二期本科生公寓，八栋楼围合成四个院落。","data:image/webp;base64,UklGRsYEAABXRUJQVlA4ILoEAABQFgCdASpdADYAPtVWn0woJKKiM/maqQAaiWwAsR/RET/HYAd1a/76GNvNzw+m07tvQO+gkROrieO+Z8KNNs1Ef6ClTC3IznYg4/w63rews1Stv/huH2/iuTrDHs88CPvFNYyj4B1NHXuKeMyruvLx658AWc6sDcB5C0Rwv9b7LU2xOv7sxf/ug/9NfqIEV/DSRfj3nvgC8Q3YTHtnk3gaO0Dfh2XtDA7uklmPzhfOUHndF7t/5jOcgtQwANDp/3BYriivPCjSrDCslZ+7RFzBkjXP+tJ+APfKE+iiU//wj+R+lMXav3CEAiC3fYcyDgRsmP32B4nls51YTukzuswEv0F+XGz0vqLK+0xCv2QH0FU1vY4n+fN4ph24FGIIZNySMzoGG1jxngz9LUCuQHNkpQCXBh+qZ90o0Bds5lald4AlKmRomqdEFEiKRgTu+j/NIKuanZrlSHa0NQ/mrZZuN9BT0rgJfT3ViUpHMVZqB1YIrcupTI7gPVJWWvrf9NSX/EVbn8TyTN4rOBHxVaVbGLJXNc/R8h/+OZpYrXLCIPWnnyx+rzWjo8SGTIDT2azk5wVwc1xaWGQvAzCyb8bhZmMNCU8BAJ6pCNiViu0ULmkUyiONsFY1fyyc2w0sMQ5zKAQ10jIWzWb03AmWvqUkDS2bkEWx5/GHfBPajKi/Lv1jIH8uTQIxwLaq/Y7xCXXJ6VpzTxpYLjEzwEJzCnZfb3499ZLRlZ70ffRXc49CMn7MLFCtC1wIW7jGVzh8OfQGSaILYGgAHIVCuC13yVUGkJXzCvORfTbaFs4P8TC/E2Eyivi5cd57bSxsQUVYVfRge8Vm56p7CtGhF1pc/8tTENL1mW8JfBNmteoQQuELLFijkiFbz6pid4CRmYFNVLAOu3Y6tBxZDt2bDIIaOEJLQXWpTzIlxuaRLJDi1C8Wz+zi6FCcAjbbjDcdF4TflxEPboRg5F4DCUvt7wZIcaTwQhtHXwHsnIP//Xvcj+xsMUwOkv15zxwKNOp0HH3BzZWDRX3exDbnWhnsjWBxd7ieud4jfPNS/UESr9ktYxwEYBvJyFKVam3kzHIkFYJEbIGXcr0AfK+2A37++uekw1b7mP5waIDxXVxy09pVbAyTqxmx1o50PCd7vtfjfiVKNjWJUBdKXp6JTt2GMt4fNTugEaHGbmil7FssYw2NpVYjFnqES8wxQJuCCLW5S1agxgHkwMeuLbc59Lr/tUZI/Gu85EBY8vjsCYzozmbymwJo6D/qsEgoDkeSEJSyW1Ig/rx9qhM07ndBlVPRXHdRhg6U2h9lUXsXCKROub7w3ibjFuEEhsG0qdG/dDeSFrRAY0F0nu4VGP4ljbIJX2zzqvwUfAzlqblPbmG/wyHg4jgzWbuFv57/nTGzKfon8gScX8X92/NAfEUMn8dcfksb4LF77TKGd+G49E3Mxcfpk54zMn1hhScDCf+y776CWSDGaCLYxicIaGccG7/MWauhx5j10PsgQMgcm9b7ZgiDDglPFNoBU7zu+MRW3Bwo+cGE+FhxSdN48USoDsKQHcAadGYoYB0GkVXO5UbAxF1SpMZhjwefrLmD8RBtEBlUxL1MmFN8rfWDVW0wAAAA"],
    ["足球场","综合体育馆以北，八道田径跑道环绕足球场。","data:image/webp;base64,UklGRowDAABXRUJQVlA4IIADAACQFACdASpdADYAPt1kpk6opaMiLVTa2RAbiWYYn6wAG0r0WAafDc37A4cs/5z/9jt2rE2Qdv7TP2u5h7Lb8zCb/B4W6bQ6VdP+ZVez+1M7mXgsJOQn2oind3y7f/8vv0RgI0pX2JufMP9CjTL6ZnO/D16HSXAyQRn9GP9lPS41ay7LbvhdgFpzQdx5AC+UCfiSFcpDFdXv7DvTiFJf8pXaHDhDPYhmrdrjU0jBAAD+89UxTd7K8bSDADAGJWyI6/todwKjBjwS8sv6QmGL//5j7/UFLiquAD8eYXnLaGp4YF9n9k+LTuW0qJV3RrV8pC4cU3VIbJrt7mVXaxbCGzyUjaa66S22Jwpj2glHlX3Too6Pc2MJP2J+VP40rezwEHHEXRU5CZxmmnirjGx1a2Wrh45KUIfVfOvUH2Bty+iMSFdpM9RscHlH5X/aUGAsnHvF3bNB8F6u9Rp+4Px/LJVUil7omz3Be6RFM6mL/zZ7wXjIkOLM08FWveXC99ITM+yH0hp54dIf7VsgQNo1QhyftRjFiSXGSXEInNVg3tnWyQB82JrTcyaHe91J+qCXHyL6A4taNzIAB4DGmIG8dni8aKRbuuB2CRrnHWpDRfS4NC9m97cJQ2AA+/kGF9mFgil00RtJ9QdQexuY2FQ+jeykNbSUGnZOcJRoHfcXr/KnK48un3U6OQ/LO+pg+/LlXyqbu/K/bHL5CR+jXqIcRHUBXvwUtVKtFcaXxGQxFyq467qo4fc52stSzqv4JDVrVWlERIy/vb2YzQ3ixOlkhM6w9xFpa/qs5a6p7MeduRPDzlKY0eVJL1bQZP8YVteGzWgcwbowNN+d5M5HJirDMt9gQO3XZBj7h+knv+Pw/wb/gVzce3ezo0F5YPpsB2PKYRxRL83MXH2n7LfHab4LBSrFny/2Szlb6tcsuO28zsYWIkIujRIJBLvztZzeea4PNOkYZfmDW6VvWnm8ilA+JduKowILrt3RvO8nyeqs2mdocWb30VroEN8BbU7k2AlIRyHDGiHf8I2Ye8J+zYBCFR0+RtS35GB9NQsZdKA61iqrhBLaCJludaLAq1w+gEItxT8VQEm1l5ZjhAACyuUGI4E0Erg0ScD1laAEnnzefNP811BLuMwtC5yyiqcGoFNwarIzSAnzHzbfADyHDcbw29j6It1MN41EFBL8Ns5KXAOAAA=="],
    ["访客中心","从南门进校，右侧是访客中心（VCT），再向北是行政楼。","data:image/webp;base64,UklGRtwDAABXRUJQVlA4INADAADwEgCdASpdADYAPtlcqEwoJSQiLrXcSQAbCWQAyFRfijENvY7fzndmbI4RjlbubpxNo/DGKjf+reEPBEb/Od1y+9ZVV6H+djDhJhvMtC0Ca/Bmhw+++zsS9gvgi2TQWXj5v1ra0b4FhUJkZNtvgtj157GeE8nKHqMg2/UFt+0p6VdyGWwzMp4SoR3gOubDUP44KyXXsdkJLrfUcv6Nst3qAP6yL+KG4oyzTyYfwQZiUD5WN6tPK8q2E+wtOMYTwY08Zj5r94AeG3nb/8+0SaOnewycVfXSsruISLltP9csTEVrn/hXOO9xz7UAM2rzqh4HnKoKxyPVecG8sSrYHjMwhvd/7z+IS6FDz0eulF6E6OptuNz8vsWrupM27I8tiOL3/zlLwpmooLXpdk+V7Mnp/c1uT1HL4M3sBV229jEendk/Oez6SMXcwCuZ2uCTgMAgQzoXjbdZ49aCAqWiEkWLO/UCb5g6UVCCOX+aP1Oh9EvFmjk35id53znAawcrSpD2oGebvpgEg0Isepwz+MBvhra4zLDPP+O6KzbfVa/dm4sFZ3STIWouIEyJGx/4+OEmjdt/B9mq3oENpQv24jZ2nw0EQJ7dkx0bifyVxQ0YBcAcxQMuxCLVQAqR3UR1lQ0ZCIMnzas/XlM00NSgNWtH3iw8xwhDr8WJ/HRq/z0pn/WfT+fYxo/QNVk71I+PlM3TPZaHic+o5jVb3/qnTAQD28VixGBCjLs4X4659kUIDdUByR3g7oXPtHNatIaypX9dOMWYo3Pn/L5tHt6d6dxmuXfBBbq7NYPsCuP9koBVE3bQfpf/XG6E8rcxqh9fGDrSbRCS5jaHfJ4lDAJIcjjha5E54GOkFpqAVQEeZyHSeCpeWKB0ooe29YWi1JjIURblkCH24vr67QMaKW4kDV6BgjmB37HiOf1A1mJj6bm9iSkarwe8iAB5g9K7dhYH1fLpVyp2k5bFpkcxS8q6lKpdcCRLwRbPMe9UKsdfwTr1+GCTPhZoAh10XssUQez5uJVZECF7GumJPfZSrZ88xAyNuwrsdmtSDEtbNLUmci7J8VZ3XEr9kxN6sjeNSg833U5J/QT+hk3g87AM1PXf99U/viuYbNTpmVq7omnO7mPkhoZdfH6Zku1dn/CxnnptiuhQ1s1DcxPbRO6gDqTUwkB1R93i+EYf6ncSATHZT6QpHQ21SHvYghVrt9MnJjeH0SozGDbCwrfCRTZheUBfNDHcXO23kUA46QLTIx/DRnJVnzW3nItfuGoD7I6FOQswGe38f6qZc2DJXIXhyxCwAAAA"],
    ["武大-杜克研究院","武大-杜克研究院（WDR）位于创新楼东侧、学术广场南侧。","data:image/webp;base64,UklGRj4DAABXRUJQVlA4IDIDAACQDwCdASpdADYAPt1cqU6opKOjLVGskRAbiWIAu+ggioa7a9TrQd+h5D03bJiJJURwzXvkzxmLjesgrPN7X1veBNNt1dL/HmPeAsvxcpBVp43mL18i+HEebhaWHRlEJb5DHDoUJgNUA87+bFi7jKU/D5+0eTjx8rfNJyj5CXeMvzv0urmAAP3Ocwimm1RJhvY5Yp8/J25TDTzk+MU3nW1hLdvG4s4dJ38jnaSSZ/r7ihO+BscefinlMPGbk52LrIwLmR4pEn6b8UIxoa7GwzxImcU3uGKQFbeprR31bTFXi+y4makgAOtWiXoqycTgzX7HyuaCaGz6sie0msnRy9zAvRnnSEZCowCEOSiGN1cgasJssBLE0yUCAEcbNBQDSz1JCm8/N7toR2m/jdzhZtZKRN4qSuOqlHER+0xx1ZCirB7snafblmBkUJJSct+b3CcV0V4pVQdGuvRzK1GVuTxTM4DTF5hFW1uNz65uhhaqAlisEzvo7JnOS0e4NbBbLgPn6lnVHzQVTjnyjQcHR4wWULA2rAdKbCDhPigGbB1/pgdSBeo8oecEKxcIjrKKkinARAtreZneOLuHMqxqVk1p1J6kaC2liBujUFRdEXV6AwZjbbcG5e4DCIbHdy9WQIWGIgIr8u3RPC3PcI3mN9MI3rUO4xjtkYUjO+EDIfIpD9BAHAGN4AvFPW1XHmr/DpfCOp9dBGfjiU78TZiAMWzTJit7U/OBB5K0RgreTRw+cOl5adbTQJaljPiiPgwL3d/HHxDjq0yRvtRbYjkRxNXF9egQd9Jl4Qv6mD+f+g+nAKKeiafD+cu/w8MiAW75CGClFVNPEfSesAqpWnt2RD9iToS0ro11To7sXB4TIxcSK77Tfh1n2DZmM6rf42MIIGEdGvdga8dzwyqwN+xYh7VAej50bxsROleHxBcWVfTiWL4+4rsLh2vQgH1p1AB6P+ydN3U4BrXhmFfdhfTR2dhLDvNyPeoAZpO62Uv8jqLr7wEPcqL4WEwdaUdYSnmRT/vuPu3VJl8OQ5LlJDJz8ZFrQcRK3OLwCPLJg0F6or2Bx4GPOFceLW3FWIuKTyIhVwAAAA=="],
    ["行政楼","行政楼（ADB）在主草坪东侧，南面是访客中心。","data:image/webp;base64,UklGRgQEAABXRUJQVlA4IPgDAABwEgCdASpdADYAPs1aoUwnpaMlNVn6APAZiWIAxygzhm3gYVAzWDDe0fZinI2JHUmk/cyY8z4QP38PTGF2wct0TNKxULMNXWzok2wTM5yZw75AiBmB5JlT8SL20CcTvK6cDFvJXeSV9Y9Twx5oAaQEh2akCpVrZchFekVCyzjPyS8PNBPWR7Ha7R8ubRl+tzGqf8HJM8MgTEv0kAAA/vJ7WQ6HfbwFC6u/pTenXUEiIMpNUE+xy5+u7zgM/TWus0bNTdC6lXFUPBaRxPWJPr0/cTS+nTGA+c01k8bYwN8qJIXFR/GFnYyyPp4uWajRJREQFG775Qoj5XYDu3MPsttc4lJDU7F6yyz4lh/qEOp52WOffoSWOPHU9pY3vVn0g5E9JO21Lczx8raGXK2IwBJnn0JrkQFZHxG0r8J37Kr+VtlMnJnE9KV199ShDvtSEMkxOGuF/aFp8Sd6DhiZtzfy37ELoCDyowoofWyJ9whUfE+r15n2HBchq/I4lYffPStNVh+lmCCQ1eReDZLYmFsRrYUmo7WELa9UJlTSxqaPYYfoOUlKbg5JI6nFfmxXDzEHot+q7bU1vuo1Pl5ytOxh3E+MyOiQjpqLT5tnAYt8i0xJ+tse38oOTeX6xgRJhlmbA3u/9JLmN/wlTrflh4jSdsy/2ixbk8exgppnTisnHJELkPao6fnA8rRe9FcbIWjMsasRlXJavUc2zN3sbynnEeJK1izhSW7OkzMSe/ZeOMV5MC7l54e5cTKCcr9D9hr1Y+Lu+icqOthMumHOC3mie4sePVad9+hTHw8fe/E1D8E/HxIkA8yqdLCyqEvyPF1096e7kIQ6oYlJfy7pdRxVzfz155fr5nwJnthze90MUDP71gvMH4faHRjKCHzvNZbrCUL3NZfc6fF4P4ergrLaF33cFyhSoSpjmsEnMx+SJnhb3vbzr9vGP6cV28GwBscuzVwooHI7kbKFsGQ7Y/Ye9LmrN97kPjd7ExgJpWtHaZs7Svpz8eXqLZ0H4fnD8DL4TFqMQSezGyGF/Dg97c0QCBMTPUFhqTkOlATnyeVl0+FFaW3izUTPbmfFmJIhEMcd1woBmLYaI88shv/Gg1/UrPiNri77Wl5T7P4YNe5Hk81zr4yXs4ImHgpzxOkWunCKp6arJZQ8YlxVGUq/BdToGC0ZJd0K8rrzgjQaUpmCaZkhC73CT3sxawGnu7fVujT4Grg0uTGcPKPMeIffMJZkZcNsaLVFEHzfljl1bHhl85WF00o3SWz8EY24NghT671fnx0S+IhoLIo1tH0Ej/rDAM0dwNAAXjvbjcBmjDGQ/SQHVe11YShCZRqh6TB0AA+OdkjuQAAAAA=="]
  ];
  win.openAlbum = function (unavailable) {
    if (panel) {
      panel.update(unavailable);
      return;
    }
    if (!doc.body) {
      doc.addEventListener('DOMContentLoaded', function () { win.openAlbum(unavailable); });
      return;
    }
    var menu = doc.getElementById('sheet'), oldFocus = doc.activeElement;
    if (menu && menu.open && menu.close) { menu.close(); oldFocus = doc.getElementById('quality'); }
    var root = doc.createElement('section'), items = [], startX, startY;
    function make(parent,tag,cls,txt) {
      var node = doc.createElement(tag);
      if(cls) node.className=cls;
      if(txt) node.textContent=txt;
      parent.appendChild(node);
      return node;
    }
    function button(parent,cls,txt,action) {
      var el = make(parent,'button',cls,txt);
      el.type='button';el.onclick=action;
      return el;
    }
    root.id='dkuAlbum';
    root.setAttribute('role','dialog');
    root.setAttribute('aria-modal','true');
    root.tabIndex=-1;
    make(root,'style','',[
      '#dkuAlbum{position:fixed;top:0;left:0;right:0;bottom:0;z-index:2147483600;background:#061b30;background:radial-gradient(ellipse at top,#1e4660,#081f35 65%,#041729);color:white;display:flex;flex-direction:column;align-items:stretch;padding:14px 3.5vw 16px;padding-top:max(14px,env(safe-area-inset-top));padding-bottom:max(16px,env(safe-area-inset-bottom));overflow:auto;font:16px/1.45 Arial,"PingFang SC","Microsoft YaHei",sans-serif}',
      '#dkuAlbum .da-head,#dkuAlbum .da-foot,#dkuAlbum .da-info{display:flex;align-items:center;justify-content:space-between;flex:none;gap:16px}',
      '#dkuAlbum .da-brand{font-size:18px;letter-spacing:2px;font-weight:600}#dkuAlbum .da-status{color:#acdeda;font-size:14px;letter-spacing:1px;margin:2px 0 0}',
      '#dkuAlbum button{font-size:14px;color:#fff;border:1px solid #7895a8;background:#1a3b55;border-radius:25px;height:44px;min-width:70px;padding:0 16px;flex:none}',
      '#dkuAlbum button:hover{background:#285372}#dkuAlbum button:focus{outline:2px solid #adf0e3;outline-offset:1px}',
      '#dkuAlbum .da-frame{position:relative;flex:1 1 auto;min-height:150px;margin:13px 0;touch-action:pan-y}',
      '#dkuAlbum .da-image{position:absolute;width:100%;height:100%;object-fit:contain;object-position:center;top:0;left:0;display:block;user-select:none;-webkit-user-drag:none}',
      '#dkuAlbum .da-retry{position:absolute;bottom:6px;left:50%;transform:translateX(-50%);background:#061b30df;white-space:nowrap}#dkuAlbum .da-retry[hidden]{display:none}',
      '#dkuAlbum .da-info{margin-bottom:13px}#dkuAlbum .da-name{font-size:24px;font-weight:600;letter-spacing:1px}#dkuAlbum .da-place{font-size:16px;color:#d6e5ef;margin-top:2px;max-width:54em}',
      '#dkuAlbum .da-count{font-size:16px;color:#bceae4;white-space:nowrap;letter-spacing:1px;font-variant-numeric:tabular-nums}',
      '#dkuAlbum .da-reel{display:flex;max-width:100%;min-width:0;overflow-x:auto;overflow-y:hidden;padding:4px 0;scrollbar-width:thin;scrollbar-color:#578199 transparent}',
      '#dkuAlbum .da-shot{background:none;min-width:0;width:82px;height:50px;padding:2px;border-radius:7px;border:2px solid transparent;margin:0 2px;opacity:.63}',
      '#dkuAlbum .da-shot img{display:block;width:100%;height:100%;border-radius:4px;object-fit:cover}#dkuAlbum .da-shot[aria-pressed=true]{border-color:#acf1e6;opacity:1}#dkuAlbum .da-shot:hover,#dkuAlbum .da-shot:focus{opacity:1}',
      '@media(max-width:640px){#dkuAlbum .da-frame{margin:10px 0;flex-basis:54vw;max-height:82vw}#dkuAlbum .da-image{border-radius:8px}#dkuAlbum .da-info{flex:1 0 auto;align-items:flex-start;margin:12px 0}#dkuAlbum .da-name{font-size:22px}#dkuAlbum .da-place{line-height:1.65}#dkuAlbum button{min-width:58px;padding:0 10px}#dkuAlbum .da-brand{font-size:16px}#dkuAlbum .da-foot{gap:6px}#dkuAlbum .da-shot{width:65px;height:44px}}',
      '#dkuAlbum .da-tools{display:flex;align-items:center;gap:8px}#dkuAlbum .da-language{min-width:58px;padding:0 12px;color:#acf1e6}',
      'html:lang(en) #dkuAlbum .da-brand,html:lang(en) #dkuAlbum .da-status,html:lang(en) #dkuAlbum .da-name{letter-spacing:normal}',
      '@media(max-width:480px){#dkuAlbum .da-head{gap:6px}#dkuAlbum .da-tools{gap:5px}#dkuAlbum .da-head button{min-width:47px;padding:0 9px}#dkuAlbum .da-brand{letter-spacing:normal}#dkuAlbum .da-status{font-size:12px;letter-spacing:normal}#dkuAlbum .da-name{font-size:20px}}',
      '@media(max-height:510px){#dkuAlbum{padding:7px 2vw}#dkuAlbum .da-brand,#dkuAlbum .da-name{font-size:16px}#dkuAlbum .da-frame{margin:5px 0;min-height:100px;flex-basis:auto}#dkuAlbum .da-info{flex:none;align-items:center;margin:0 0 4px}#dkuAlbum .da-place{font-size:14px;display:inline;margin-left:10px}#dkuAlbum .da-name{display:inline}#dkuAlbum .da-count{font-size:14px}#dkuAlbum button{height:36px}#dkuAlbum .da-shot{width:58px;height:34px}#dkuAlbum .da-status{margin:0;font-size:13px}#dkuAlbum .da-brand{display:inline;margin-right:12px}#dkuAlbum .da-status{display:inline}}'
    ].join(''));
    var head=make(root,'div','da-head'), brand=make(head,'div');
    var logo=make(brand,'div','da-brand'), status=make(brand,'div','da-status');
    status.setAttribute('role','status');
    var tools=make(head,'div','da-tools');
    function close() {
      if(win.dkuLite||failed) {
        var query=win.location.search.slice(1).split('&');
        var rest=query.filter(function(item){return item!=='lite=1';});
        if(rest.length===query.length)win.location.reload();
        else win.location.assign(win.location.pathname+(rest.length?'?'+rest.join('&'):'')+win.location.hash);
        return;
      }
      clearFullSize();
      win.removeEventListener('keydown',keys,true);
      win.removeEventListener('keyup',block,true);
      win.removeEventListener('dku-language',refreshLanguage);
      win.removeEventListener('dku-ready',refreshLanguage);
      if(root.parentNode)root.parentNode.removeChild(root);
      panel=null;
      if(oldFocus && oldFocus.focus)oldFocus.focus();
    }
    var leave=button(tools,'da-close','',close);
    var language=button(tools,'da-language','',function(){
      if(win.dkuSetLanguage)win.dkuSetLanguage(english()?'zh':'en');
      else if(doc.getElementById('language'))doc.getElementById('language').click();
    });
    panel={update:function(unavailable){if(unavailable)failed=true;refreshLanguage();}};
    failed=!!unavailable;
    var frame=make(root,'div','da-frame'), preview=make(frame,'img','da-image da-preview');
    var image=null,current=-1;
    preview.draggable=false;
    var retry=button(frame,'da-retry','',function(){loadFullSize(last);});
    retry.hidden=true;
    function clearFullSize(){
      if(!image)return;
      image.onload=image.onerror=null;
      image.removeAttribute('src');
      frame.removeChild(image);
      image=null;
    }
    function loadFullSize(index){
      clearFullSize();
      current=index;
      retry.hidden=true;
      preview.style.visibility='visible';
      preview.src=data[index][2];
      var full=doc.createElement('img');
      image=full;
      full.className='da-image da-full';
      full.alt=preview.alt;full.draggable=false;
      full.style.visibility='hidden';
      full.onload=function(){
        if(image!==full)return;
        full.style.visibility='visible';
        preview.style.visibility='hidden';
      };
      full.onerror=function(){if(image===full)retry.hidden=false;};
      frame.insertBefore(full,retry);
      full.src='./gallery/'+('0'+(index+1)).slice(-2)+'.jpg';
    }
    var info=make(root,'div','da-info'), caption=make(info,'div');
    info.setAttribute('aria-live','polite');
    var name=make(caption,'div','da-name'), place=make(caption,'div','da-place'), count=make(info,'div','da-count');
    var foot=make(root,'div','da-foot');
    var back=button(foot,'da-back','',function(){show(last-1);});
    var reel=make(foot,'div','da-reel');
    reel.setAttribute('role','group');
    var next=button(foot,'da-next','',function(){show(last+1);});
    function thumb(i) {
      var el=button(reel,'da-shot','',function(){show(i);});
      var img=make(el,'img');img.alt='';img.src=data[i][2];
      items.push(el);
    }
    for(var i=0;i<data.length;i++)thumb(i);
    function refreshLanguage(){
      root.setAttribute('aria-label',t('昆山杜克大学校园图集','Duke Kunshan University gallery'));
      logo.textContent=t('昆山杜克大学','Duke Kunshan University');
      if(failed) {
        status.textContent=t('三维场景未能载入，已切换到图集','3D view unavailable. Showing gallery.');
        leave.textContent=t('重试 3D','Retry 3D');
      } else if(!win.dkuLite && doc.body.classList.contains('boot')) {
        status.textContent=t('3D 正在后台加载','3D is loading');
        leave.textContent=t('查看进度','View progress');
      } else {
        status.textContent=t('校园图集 · 模型渲染','Campus gallery · 3D renderings');
        leave.textContent=win.dkuLite?t('进入 3D','Enter 3D'):t('返回漫游','Back to 3D');
      }
      retry.textContent=t('重试高清图','Retry full image');
      language.textContent=t('EN','中文');
      language.title=t('切换到英文','Switch to Chinese');
      language.setAttribute('aria-label',language.title);
      reel.setAttribute('aria-label',t('选择地点','Choose a location'));
      back.textContent=t('上一张','Previous');
      next.textContent=t('下一张','Next');
      for(var i=0;i<items.length;i++){
        items[i].title=translated(data[i])[0];
        items[i].setAttribute('aria-label',items[i].title);
      }
      show(last);
    }
    function show(i) {
      last=(i+items.length)%items.length;
      var cur=translated(data[last]);
      preview.alt=cur[0]+t(' · 校园模型渲染',' · 3D campus rendering');
      if(current!==last)loadFullSize(last);
      else if(image)image.alt=preview.alt;
      name.textContent=cur[0];place.textContent=cur[1];
      count.textContent=(last+1)+' / '+items.length;
      for(var k=0;k<items.length;k++)items[k].setAttribute('aria-pressed',k===last?'true':'false');
      var a=items[last].getBoundingClientRect(),b=reel.getBoundingClientRect();
      reel.scrollLeft+=(a.left+a.right-b.left-b.right)*.5;
    }
    function block(e){e.stopPropagation();}
    function keys(e) {
      if(e.altKey || e.ctrlKey || e.metaKey)return;
      block(e);
      var k=e.keyCode;
      if(k===37 || e.key==='ArrowLeft')show(last-1);
      else if(k===39 || e.key==='ArrowRight')show(last+1);
      else if(k===27 || e.key==='Escape'){if(!failed&&!win.dkuLite)close();}
      else if(k===9 || e.key==='Tab'){
        var first=doc.activeElement===leave, end=items.length?next:language;
        if(e.shiftKey && first) end.focus();
        else if(!e.shiftKey && doc.activeElement===end)leave.focus();
        else return;
      }else return;
      e.preventDefault();
    }
    frame.ontouchstart=function(e){var p=e.touches[0];startX=p.clientX;startY=p.clientY;};
    frame.ontouchend=function(e){
      var p=e.changedTouches[0], dx=p.clientX-startX,dy=p.clientY-startY;
      if(Math.abs(dx)>33 && Math.abs(dx)>1.5*Math.abs(dy))show(last+(dx<0?1:-1));
    };
    (doc.fullscreenElement||doc.body).appendChild(root);
    refreshLanguage();leave.focus();
    win.addEventListener('dku-language',refreshLanguage);
    win.addEventListener('dku-ready',refreshLanguage);
    win.addEventListener('keydown',keys,true);
    win.addEventListener('keyup',block,true);
  };
})(window,document);
