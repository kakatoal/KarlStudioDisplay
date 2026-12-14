// ============================================================
//  轮播内容配置：只需要改这个文件
//  - image:  photos 文件夹里的照片（matched/ 里是统一过底色的版本）
//  - tag:    蓝色小字：家具名称和参数，用 \n 分成两行
//  - title:  黑色大标题：主要信息，用 \n 换行；太长会自动缩小
//  - badge:  可选，方框强调信息，可留空 ""
//  - background: 可选，单独给某张指定背景色（一般不用）
// 信息来源：KARL STUDIO 2077 Selection 证书（Certificate of Authenticity）
// ============================================================

window.DISPLAY_CONFIG = {
  brand: "KARL STUDIO",       // 左上角品牌名
  collection: "2077 Collection", // 右下角系列名
  qr: "assets/qr.png",        // 右下角二维码图片；不要二维码就写 ""
  qrLabel: "Scan here",       // 二维码上方的小字
  background: "#ccc279",      // 背景色（照片已统一校正到这个底色）
  seconds: 8,                 // 每张停留秒数

  slides: [
    // ---------------- CHAIR—28 ----------------
    {
      image: "matched/椅子细节3.png",
      tag: "CHAIR—28\n2077 Collection · Designed by Karl Liu",
      title: "Open for\nPre-order",
    },
    {
      image: "matched/椅子细节1.png",
      tag: "CHAIR—28\nOCMO Metal / Skin-like Material",
      title: "Ships\nin 2077",
    },
    {
      image: "matched/椅子细节2.png",
      tag: "CHAIR—28\nW × D × H  60 × 62 × 83 cm",
      title: "Limited to\n10 Pieces",
    },

    // ---------------- SIDE TABLE—29 ----------------
    {
      image: "matched/桌子黄色细节3.png",
      tag: "SIDE TABLE—29\n2077 Collection · Designed by Karl Liu",
      title: "Open for\nPre-order",
    },
    {
      image: "matched/桌子黄色细节2.png",
      tag: "SIDE TABLE—29\nOCMO Metal / Skin-like Material / Synthetic Gold",
      title: "Ships\nin 2077",
    },
    {
      image: "matched/桌子黄色细节.png",
      tag: "SIDE TABLE—29\nW × D × H  45 × 45 × 52 cm",
      title: "Limited to\n10 Pieces",
    },

    // ---------------- FLOOR LAMP—01 ----------------
    // （分体细节.png、分体细节2.png 不展示）
    {
      image: "matched/分体细节3.png",
      tag: "FLOOR LAMP—01\n2077 Collection · Designed by Karl Liu",
      title: "Open for\nPre-order",
    },
    {
      image: "matched/分体细节5.png",
      tag: "FLOOR LAMP—01\nOCMO Metal / Skin-like Material / Liquid Glass",
      title: "Ships\nin 2077",
    },
    {
      image: "matched/分体细节4.png",
      tag: "FLOOR LAMP—01\nW × D × H  35 × 35 × 155 cm",
      title: "Limited to\n10 Pieces",
    },
  ],
};
