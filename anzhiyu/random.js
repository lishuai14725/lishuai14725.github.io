var posts=["2026/01/08/字数统计/","2026/01/08/安知鱼主题配置/","2026/01/12/hello-world/","2026/01/08/搜索/","2026/01/08/添加今日诗词/","2026/01/08/hexo本地环境配置/","2026/01/08/永久链接/"];function toRandomPost(){
    pjax.loadUrl('/'+posts[Math.floor(Math.random() * posts.length)]);
  };