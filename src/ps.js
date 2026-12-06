const PS_CSS = `
.ps-ui{background:#535353;color:#eee;font:12px/1.28 "Segoe UI",Arial,sans-serif;letter-spacing:normal;text-align:left;font-weight:400;color-scheme:dark;isolation:isolate}
.ps-ui *{box-sizing:border-box}
.ps-ui .ps-pad{padding:7px 8px}
.ps-ui .ps-row,.ps-ui .ps-foot,.ps-ui .ps-listline,.ps-ui .ps-control,.ps-ui .ps-check{display:flex;align-items:center}
.ps-ui .ps-row{gap:6px;min-height:25px}
.ps-ui .ps-row+.ps-row{margin-top:2px}
.ps-ui .ps-grow{flex:1;min-width:0}
.ps-ui .ps-control{min-width:0;justify-content:space-between;gap:6px;min-height:18px;padding:1px 5px;background:#383838;border:1px solid #666;border-radius:3px;overflow:hidden;white-space:nowrap}
.ps-ui .ps-control.ps-small{min-width:48px}
.ps-ui .ps-caret{display:inline-block;width:0;height:0;border:3px solid transparent;border-top-color:currentColor;transform:translateY(2px);flex:none;opacity:.92}
.ps-ui .ps-listline{gap:7px;min-height:21px;padding:2px 7px;border-bottom:1px solid #424242}
.ps-ui .ps-nested{padding-left:28px}
.ps-ui .ps-lit{background:#696969;color:#fff}
.ps-ui .ps-dim{color:#c1c1c1}
.ps-ui .ps-ic{width:15px;height:15px;display:inline-block;flex:none;vertical-align:middle;fill:none;stroke:currentColor;stroke-width:1.45;stroke-linecap:round;stroke-linejoin:round}
.ps-ui .ps-twisty{width:9px;display:inline-block;font-size:14px;line-height:1;text-align:center;color:#d4d4d4;flex:none}
.ps-ui .ps-foot{justify-content:flex-end;gap:12px;min-height:26px;padding:3px 8px;border-top:1px solid #373737;background:#4a4a4a;color:#ddd}
.ps-ui .ps-foot .ps-ic{width:13px;height:13px}
.ps-ui .ps-divider{height:1px;background:#414141;margin:5px 0}
.ps-ui .ps-search{display:flex;align-items:center;gap:6px;background:#3a3a3a;border:1px solid #656565;border-radius:4px;height:21px;margin:5px 7px;color:#c4c4c4;padding:1px 6px}
.ps-ui .ps-search .ps-ic{width:12px;height:12px}
.ps-ui .ps-check{gap:4px}
.ps-ui .ps-box{display:inline-grid;place-items:center;height:11px;width:11px;flex:none;border:1px solid #9d9d9d;border-radius:2px;color:#272727;font-size:10px;line-height:1}
.ps-ui .ps-box.on{background:#c9c9c9;color:#303030}
.ps-ui .ps-scale{position:relative;display:block;height:10px;flex:1;min-width:30px;margin:0 2px}
.ps-ui .ps-scale:before{content:"";position:absolute;left:0;right:0;top:5px;border-top:2px solid #a9a9a9}
.ps-ui .ps-scale:after{content:"";position:absolute;left:var(--pos,55%);top:2px;width:7px;height:7px;transform:translateX(-50%);border-radius:50%;background:#d2d2d2;border:1px solid #434343}
.ps-ui .ps-thumb{display:block;width:39px;height:27px;flex:none;background:#bcbcbc;border:1px solid #aaa;object-fit:contain}
.ps-ui .ps-picture{display:block;width:100%;height:100%}
.ps-ui .ps-tabs{display:flex;gap:15px;border-bottom:1px solid #696969;min-height:29px;align-items:stretch}
.ps-ui .ps-tabs span{display:flex;align-items:center;padding:1px 0;color:#d5d5d5}
.ps-ui .ps-tabs .chosen{box-shadow:inset 0 -2px #ededed;color:#fff}
.ps-ui .ps-adjust{display:grid;grid-template-columns:1fr 1fr;gap:1px 6px;margin:5px 0}
.ps-ui .ps-adj{display:flex;align-items:center;gap:6px;min-height:23px;font-size:11px}
.ps-ui .ps-soft{background:#454545}
.ps-ui .ps-brush-settings{display:grid;grid-template-columns:43% 57%}
.ps-ui .ps-brush-settings>div{padding:5px 6px}
.ps-ui .ps-brush-settings>div:first-child{background:#474747;border-right:1px solid #333}
.ps-ui .ps-criterion{display:flex;align-items:center;gap:4px;font-size:10.5px;min-height:18px}
.ps-ui .ps-criterion .ps-box{width:9px;height:9px}
.ps-ui .ps-tipgrid{display:grid;grid-template-columns:repeat(5,1fr);border:1px solid #393939;margin-bottom:5px}
.ps-ui .ps-tipgrid b{display:grid;place-items:center;height:17px;border:1px solid #666;background:#d5d5d5}
.ps-ui .ps-tipgrid b:after{content:"";width:var(--size,9px);height:var(--size,9px);background:#252525;filter:blur(var(--blur,0px));border-radius:50%}
.ps-ui .ps-mini-line{display:flex;align-items:center;justify-content:space-between;gap:3px;font-size:10.5px;min-height:17px}
.ps-ui .ps-brush-preview{height:34px;background:#c5c5c5;color:#252525;display:grid;place-items:center;border-top:1px solid #363636}
.ps-ui .ps-brush-preview svg,.ps-ui .ps-stroke{width:100%;height:25px;display:block}
.ps-ui .ps-brushcard{flex:1;min-width:0;display:grid;align-content:center;justify-items:center;gap:1px;padding:3px 5px;background:#434343;color:#eee;border:1px solid #717171;font-size:10px}
.ps-ui .ps-brushcard.chosen{border:2px solid #6fa4d8;padding:2px 4px}
.ps-ui .ps-brushcard svg{color:#d4d4d4;height:18px}
.ps-ui .ps-two{display:grid;grid-template-columns:1fr 1fr;gap:5px 9px}
.ps-ui .ps-pair{display:flex;gap:6px;align-items:center;min-width:0}
.ps-ui .ps-pair>span:first-child{display:inline-grid;place-items:center;min-width:20px;color:#ddd;font-size:11px}
.ps-ui .ps-pair .ps-control{flex:1}
.ps-ui .ps-toolstrip{display:flex;align-items:center;justify-content:space-between;padding:3px 2px;gap:3px;font-size:14px}
.ps-ui .ps-well{height:120px;display:flex;gap:7px;position:relative}
.ps-ui .ps-fgbg{position:relative;width:23px;flex:none}
.ps-ui .ps-fgbg:before,.ps-ui .ps-fgbg:after{content:"";position:absolute;width:14px;height:14px;border:1px solid #aaa;box-shadow:0 0 0 1px #2a2a2a}
.ps-ui .ps-fgbg:before{top:12px;left:11px;background:#f6ecd2}
.ps-ui .ps-fgbg:after{top:3px;left:2px;background:#24756b}
.ps-ui .ps-huecube{flex:1;position:relative;background:linear-gradient(0deg,#000,transparent),linear-gradient(90deg,#fff,#00ffcf)}
.ps-ui .ps-huecube:after{content:"";position:absolute;left:70%;top:52%;width:8px;height:8px;border:1px solid #fff;border-radius:50%;box-shadow:0 0 0 1px #333}
.ps-ui .ps-huebar{width:14px;background:linear-gradient(#f00,#f0f,#00f,#0ff,#0f0,#ff0,#f00);position:relative}
.ps-ui .ps-huebar:after{content:"";position:absolute;left:-2px;right:-2px;top:51%;height:3px;border:1px solid white;box-shadow:0 0 0 1px #555}
.ps-ui .ps-prsw{display:flex;gap:2px;flex-wrap:wrap;padding:3px 7px}
.ps-ui .ps-prsw i{width:20px;height:18px;display:block;border:1px solid #393939}
.ps-ui .ps-presets{display:flex;flex-wrap:wrap;gap:3px;align-items:center;padding:5px 9px 7px 21px}
.ps-ui .ps-presets>i{display:block;width:34px;height:28px;border:1px solid #777}
.ps-ui .ps-fontgrid{display:grid;grid-template-columns:repeat(8,1fr);background:#454545;border-top:1px solid #313131;border-left:1px solid #313131}
.ps-ui .ps-fontgrid>span{display:grid;place-items:center;min-height:27px;background:#535353;border-bottom:1px solid #373737;border-right:1px solid #373737;font:20px/1.25 Georgia,serif;color:#eee}
.ps-ui .ps-fontgrid>.chosen{outline:1px solid #72a8dd;outline-offset:-2px}
.ps-ui .ps-numbers{display:grid;grid-template-columns:1fr 1fr;gap:1px 10px;font-size:11px}
.ps-ui .ps-hist{display:block;width:100%;height:66px;background:#c3c3c3;border:1px solid #333;margin:5px 0 3px}
.ps-ui .ps-channel .ps-ic{width:13px}
.ps-ui .ps-channel .ps-thumb{margin:0 4px 0 1px}
.ps-ui .ps-key{color:#d2d2d2;letter-spacing:.01em;font-size:10px}
.ps-ui .ps-layer{min-height:32px}
.ps-ui .ps-tile{display:grid;place-items:center;flex:none;width:37px;height:25px;border:1px solid #292929;background:#eee;color:#242424;font:bold 19px Georgia,serif}
.ps-ui .ps-stack{display:flex;gap:1px;align-items:center}
.ps-ui .ps-tile.ps-tilesmall{width:29px;height:22px}
.ps-ui .ps-tile.ps-mask{background:linear-gradient(135deg,#101010 37%,#686868 43%,#eee 50%);color:transparent}
.ps-ui .ps-filtericons{display:flex;align-items:center;gap:7px}
.ps-ui .ps-filtericons .ps-ic{width:12px}
.ps-ui .ps-nav{height:136px;background:#3f3f3f;display:grid;place-items:center}
.ps-ui .ps-map{height:100%;width:75%;position:relative}
.ps-ui .ps-map:after{content:"";position:absolute;left:25%;top:16%;width:48%;height:48%;border:2px solid #ed3030;box-sizing:border-box}
.ps-ui .ps-comp{width:28px;border-right:1px solid #494949;flex:none}
.ps-ui .ps-seg{display:flex;gap:3px;padding:4px 0}
.ps-ui .ps-seg>i{height:23px;flex:1;display:grid;place-items:center}
.ps-ui .ps-seg>i.chosen{background:#383838;border:1px solid #262626;border-radius:3px}
.ps-ui .ps-maskhead{display:flex;gap:7px;align-items:center;border-bottom:1px solid #414141;padding:7px 0}
.ps-ui .ps-maskhead .ps-tile{width:23px;height:20px}
.ps-ui .ps-pbtn{display:grid;place-items:center;border:1px solid #797979;border-radius:3px;background:#585858;min-height:21px;padding:1px 7px;color:#eee}
.ps-ui .ps-frames{display:flex;gap:6px;min-height:77px;align-items:center;overflow:hidden;padding:4px 6px;background:#414141}
.ps-ui .ps-frame{padding:1px 3px 2px;border:1px solid #8a8a8a;font-size:10px;text-align:center;color:#eee;flex:none}
.ps-ui .ps-frame.chosen{border:2px solid #c3c3c3;padding:0 2px 1px;background:#666}
.ps-ui .ps-frame sup{display:block;text-align:left;font-size:10px;line-height:12px}
.ps-ui .ps-frame .ps-thumb{width:38px;height:32px}
.ps-ui .ps-timelinefoot{justify-content:flex-start;gap:10px}
.ps-ui .ps-timelinefoot .ps-ic{width:11px}
.ps-ui .ps-act-check{width:11px;text-align:center;opacity:.92}
.ps-ui .ps-act-gutter{width:8px;height:9px;border:1px solid #7b7b7b;margin:0 2px}
.ps-ui .ps-stamp{display:inline-grid;place-items:center;width:28px;height:23px}
.ps-ui .ps-stamp.chosen{border:1px solid #252525;background:#3f3f3f;border-radius:3px}
.ps-ui .ps-info-grid{display:grid;grid-template-columns:1fr 1fr}
.ps-ui .ps-info-grid>div{padding:6px 7px;border:1px solid #424242;border-width:0 1px 1px 0}
.ps-ui .ps-info-grid b{font-weight:400;display:inline-block;min-width:16px}
/* Photoshop's medium-dark desktop theme, shown at one interface scale. */
.ps-ui{background:#535353;color:#ededed;font:11.5px/1.28 "Segoe UI",Arial,sans-serif}
.ps-ui :is(b,strong){font-weight:600}
.ps-ui .ps-pad{padding:6px 7px}
.ps-ui .ps-control{border-radius:2px;min-height:18px;background:#414141;border-color:#696969;gap:4px}
.ps-ui .ps-row{gap:7px;min-height:22px}
.ps-ui .ps-listline{background:#454545;border-bottom:1px solid #393939;gap:6px}
.ps-ui .ps-listline.ps-lit{background:#686868}
.ps-ui .ps-ic{width:14px;height:14px}
.ps-ui .ps-native{fill:currentColor;stroke:none}
.ps-ui .ps-twisty{width:9px;height:10px;display:inline-grid;place-items:center}
.ps-ui .ps-twisty svg{width:6px;height:9px;stroke:currentColor;stroke-width:1.15;fill:none}
.ps-ui .ps-twisty.open svg{transform:rotate(90deg)}
.ps-ui .ps-foot{gap:11px;padding:3px 8px;min-height:24px;background:#505050}
.ps-ui .ps-foot .ps-ic{width:12px;height:12px}
.ps-ui .ps-slider-ends{display:flex;align-items:center;gap:8px;padding:2px 7px}
.ps-ui .ps-scale{height:13px}
.ps-ui .ps-scale:before{top:4px;border-top:2px solid #777}
.ps-ui .ps-scale:after{border:0;background:transparent;border-left:4px solid transparent;border-right:4px solid transparent;border-bottom:6px solid #d9d9d9;width:0;height:0;top:6px;border-radius:0;filter:drop-shadow(0 1px #393939)}
.ps-ui .ps-box{border-radius:2px;background:#4d4d4d;color:#393939;font-size:0}
.ps-ui .ps-box.on{background:#cdcdcd}
.ps-ui .ps-box .ps-ic{width:7px;height:7px}
.ps-ui .ps-toolstrip{justify-content:flex-start;gap:2px;min-height:26px}
.ps-ui .ps-toolstrip .ps-ic{width:16px;height:15px;margin:0 3px;max-width:7.5%}
.ps-ui .ps-search{background:transparent;border:0;border-radius:0;height:20px;margin:5px 7px;padding:0;color:#d2d2d2;gap:5px}
.ps-ui .ps-search>span{background:#404040;color:#b9b9b9;font-style:italic;border:1px solid #696969;border-radius:2px;padding:1px 4px;flex:1;line-height:16px}
.ps-ui .ps-prsw{padding:3px 7px 6px;gap:1px}
.ps-ui .ps-prsw i{width:19px;height:18px;border-color:#555}
.ps-ui .ps-presets{gap:2px;padding:4px 6px 7px 21px}
.ps-ui .ps-presets>i{height:28px;width:30px;border-color:#434343}
.ps-ui .ps-recent{padding:1px 8px 5px;display:flex;gap:2px;min-height:23px}
.ps-ui .ps-recent>i{width:19px;height:19px;border:1px solid #555}
.ps-ui .ps-folder-line{background:#414141;min-height:25px;border-bottom-color:#484848}
.ps-ui .ps-folder-line .ps-ic{width:13px;height:13px}
.ps-ui .ps-fill-space{background:#494949;height:26px}
.ps-ui .ps-swatch-grid{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:1px;padding:4px 7px 6px 20px}
.ps-ui .ps-swatch-grid i{height:22px}
.ps-ui .ps-brush-settings{grid-template-columns:39% 61%;background:#535353;padding:5px 4px;gap:0}
.ps-ui .ps-brush-settings>div{padding:2px 4px}
.ps-ui .ps-brush-settings>div:first-child{background:transparent;border:0}
.ps-ui .ps-criterion{min-height:17px;background:#505050;border-bottom:1px solid #454545;font-size:10px;gap:2px;padding:1px 1px;white-space:nowrap}
.ps-ui .ps-criterion .ps-check{gap:3px}
.ps-ui .ps-criterion>svg{margin-left:auto;width:9px;color:#c1c1c1}
.ps-ui .ps-criterion.ps-lit{background:#696969;padding-left:5px}
.ps-ui .ps-tipgrid{grid-template-columns:repeat(5,1fr);gap:1px;background:#464646;border:0;padding-right:3px;margin-top:1px}
.ps-ui .ps-tipgrid b{height:23px;position:relative;border:0;background:#515151;color:#e3e3e3;font:8px/1 "Segoe UI",Arial,sans-serif;align-content:end;padding-bottom:1px}
.ps-ui .ps-tipgrid b:after{position:absolute;left:50%;top:31%;transform:translate(-50%,-50%);background:#eee}
.ps-ui .ps-tipgrid b.chosen{outline:1.5px solid #83acd6;outline-offset:-1px}
.ps-ui .ps-brush-preview{height:49px;background:#606060;border:1px solid #3d3d3d;margin:4px 5px 3px;color:#eee}
.ps-ui .ps-brush-preview svg{width:95%;height:33px}
.ps-ui .ps-rotation-grid{display:grid;grid-template-columns:minmax(0,1fr) 47px;gap:3px;align-items:center;margin:4px 0}
.ps-ui .ps-rotate{position:relative;display:block;aspect-ratio:1;border:1px solid #6c6c6c;background:#454545}
.ps-ui .ps-rotate svg{width:100%;height:100%}
.ps-ui .ps-size-control{width:70%;min-width:155px;padding:4px 7px 2px}
.ps-ui .ps-size-control .ps-row{justify-content:space-between;min-height:18px}
.ps-ui .ps-size-control .ps-ic{width:12px;height:12px}
.ps-ui .ps-brushes-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:2px;padding:4px 8px 5px 19px}
.ps-ui .ps-brushcard{border:1px solid transparent;background:#474747;justify-items:stretch;text-align:left;gap:0;padding:2px 4px;min-height:38px}
.ps-ui .ps-brushcard.chosen{border:2px solid #e29243;padding:1px 3px}
.ps-ui .ps-brushcard svg{color:#ededed;height:17px}.ps-ui .ps-brushcard>span{font-size:10px;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}
.ps-ui .ps-tabs{gap:14px;min-height:26px;border-bottom:1px solid #414141;padding:0 7px;background:#414141}
.ps-ui .ps-tabs span{font-weight:600}.ps-ui .ps-tabs span:last-child:not(.chosen){color:#d1d1d1}
.ps-ui .ps-adjust-section{padding:4px 7px;border-bottom:1px solid #414141}
.ps-ui .ps-adjust-title{display:flex;align-items:center;gap:4px;margin-bottom:5px;font-size:11px}
.ps-ui .ps-adjust-tiles{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:3px}
.ps-ui .ps-adjust-tiles>i{display:grid;height:31px;place-items:center;background:#666;border:1px solid #5d5d5d;border-radius:2px}
.ps-ui .ps-adjust-icon{display:block;width:21px;height:21px;background-image:var(--ps-adjust-sprite);background-repeat:no-repeat;background-size:168px 42px;background-position:var(--sx) var(--sy)}
.ps-ui .ps-filtericons{gap:7px;align-items:center}
.ps-ui .ps-filtericons .ps-ic{width:12px;height:12px}
.ps-ui .ps-filter-toggle{display:inline-block;background:#666;width:7px;height:14px;border-radius:5px;position:relative;border:1px solid #676767}
.ps-ui .ps-filter-toggle:before{content:"";display:block;background:#c1c1c1;width:5px;height:5px;border-radius:50%}
.ps-ui .ps-channels .ps-listline,.ps-ui .ps-layer,.ps-ui .ps-path-row{min-height:30px;padding:1px 6px;gap:5px}
.ps-ui .ps-layer {background:#525252}
.ps-ui .ps-layer>svg:first-child,.ps-ui .ps-channel>svg:first-child{width:13px;margin:0 2px}
.ps-ui .ps-filterbar>.ps-row{min-height:20px}.ps-ui .ps-filterbar .ps-control{min-height:16px;font-size:10.5px}
.ps-ui .ps-filterbar{padding:4px 6px;border-bottom:1px solid #3d3d3d}
.ps-ui .ps-layer .ps-stack{gap:2px}.ps-ui .ps-layer .ps-stack>.ps-ic{width:7px;height:12px}
.ps-ui .ps-selected-thumb{display:flex;outline:1px solid #efefef;outline-offset:1px;margin:2px}
.ps-ui .ps-channel .ps-thumb{width:36px;height:26px;margin-right:2px}
.ps-ui .ps-channels .ps-lit{background:#666}
.ps-ui .ps-eye-space{display:inline-block;width:17px;flex:none}
.ps-ui .ps-fontgrid{grid-template-columns:repeat(8,minmax(0,1fr));border-color:#888;background:#bbb;gap:1px}
.ps-ui .ps-fontgrid>span,.ps-ui .ps-recent-glyphs>span{min-height:26px;background:#ddd;color:#222;font:18px Georgia,serif;border:0;display:grid;place-items:center}
.ps-ui .ps-fontgrid>.chosen{outline:0;background:#bbd6f1}
.ps-ui .ps-recent-glyphs{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:1px;background:#8b8b8b;border-bottom:1px solid #444}
.ps-ui .ps-glyph-foot{gap:7px;justify-content:flex-end;padding:4px 7px}.ps-ui .ps-glyph-foot .ps-scale{max-width:90px}
.ps-ui .ps-sample-col{display:flex;align-items:flex-start;gap:7px}
.ps-ui .ps-sample-col .ps-ic{width:11px;height:12px}.ps-ui .ps-sample-col .ps-caret{position:absolute;top:8px;left:8px;border-width:2px}
.ps-ui .ps-sample-col>.ps-info-icon{position:relative;min-width:13px}
.ps-ui .ps-info-grid>div{min-height:42px}
.ps-ui .ps-sample-lines{font-size:11px;line-height:1.27}.ps-ui .ps-sample-lines b{min-width:15px}
.ps-ui .ps-frame .ps-thumb{width:44px;height:38px}
.ps-ui .ps-frame{background:#505050;border:1px solid transparent}.ps-ui .ps-frame.chosen{border:2px solid #bcbcbc}
.ps-ui .ps-frame .ps-caret{margin-left:3px}
.ps-ui .ps-timelinefoot{gap:8px;justify-content:flex-start;flex-wrap:wrap}
.ps-ui .ps-timelinefoot .ps-control{background:transparent;border:0;padding:0 3px}
.ps-ui .ps-type-fields{align-items:center;grid-template-columns:minmax(0,1fr) minmax(0,1fr)}
.ps-ui .ps-type-fields .ps-control{padding-left:4px;min-height:18px}
.ps-ui .ps-type-fields .ps-pair>span:first-child{min-width:21px}
.ps-ui .ps-color-chip{width:100%;height:13px;display:block;border:1px solid #303030;background:#244949}
.ps-ui .ps-seg{gap:0;padding:2px 0}.ps-ui .ps-seg>i{flex:0 1 13%;height:23px}.ps-ui .ps-seg>i:nth-child(4){margin-left:6px}
.ps-ui .ps-seg .ps-native{width:14px;height:14px}
.ps-ui .ps-actrow{gap:0;min-height:20px;padding:0 7px 0 0;background:#525252}
.ps-ui .ps-act-check,.ps-ui .ps-act-cell{width:21px;align-self:stretch;border-right:1px solid #464646;display:grid;place-items:center;flex:none}
.ps-ui .ps-act-check .ps-ic{width:10px;height:11px}.ps-ui .ps-act-cell svg{width:11px;color:#c1c1c1}
.ps-ui .ps-act-label{display:inline-flex;align-items:center;gap:4px;padding-left:var(--nest);min-height:19px}
.ps-ui .ps-action-foot{justify-content:center}
.ps-ui .ps-gutter-source{width:17px;flex:none;display:grid;place-items:center}
.ps-ui .ps-gutter-source:empty:before,.ps-ui .ps-comp:empty:before{content:"";width:10px;height:10px;border:1px solid #626262;display:block}
.ps-ui .ps-snapshot{padding-block:5px;background:#505050;border-bottom:2px solid #404040}
.ps-ui .ps-hist-row{min-height:21px;background:#525252}.ps-ui .ps-hist-row .ps-ic{width:13px}
.ps-ui .ps-comp{width:18px;min-height:16px;display:grid;place-items:center;border-right:0}
.ps-ui .ps-comp-props{display:flex;gap:4px;color:#d6d6d6}.ps-ui .ps-comp-props .ps-ic{width:11px;height:11px}
.ps-ui .ps-nav{height:145px;background:#4d4d4d;padding:4px 8px}
.ps-ui .ps-map{height:100%;width:auto;max-width:100%;aspect-ratio:100/72}
.ps-ui .ps-map:after{left:20%;top:15%;width:57%;height:57%;border-width:1px}
.ps-ui .ps-well{height:137px;gap:6px}
.ps-ui .ps-huecube,.ps-ui .ps-huebar{border:1px solid #373737}
.ps-ui .ps-huebar:after{left:-2px;right:-2px;top:45%;height:3px}
.ps-ui .ps-huecube{background:linear-gradient(0deg,#000,transparent),linear-gradient(90deg,#fff,#00ffdf)}
.ps-ui .ps-huecube:after{left:69%;top:54%}
.ps-ui .ps-maskhead{border:0;gap:6px;padding:7px 0}
.ps-ui .ps-mask-id{display:flex;align-items:center;gap:7px;font-weight:600;padding:1px 0 7px;border-bottom:1px solid #404040}
.ps-ui .ps-pbtn{border-radius:13px;background:transparent;border-color:#888;min-width:122px}
.ps-ui .ps-clone-top{display:flex;gap:3px;align-items:center;margin:0 0 8px}.ps-ui .ps-stamp{width:27px;height:22px}
.ps-ui .ps-clone-grid{display:grid;grid-template-columns:max-content 1fr max-content 1fr 13px;align-items:center;gap:3px 4px}
.ps-ui .ps-clone-grid .ps-control{padding:1px 3px}.ps-ui .ps-clone-overlay{display:grid;grid-template-columns:1fr auto;gap:4px 7px;align-items:center}
.ps-ui .ps-section-title{margin:5px 0 3px}
.ps-ui .ps-hist-rows{font-size:10.5px;line-height:1.35}
.ps-ui .ps-handles{display:flex;justify-content:space-between;align-items:center;gap:6px}
.ps-ui .ps-adjustbar{display:flex;align-items:center;gap:10px;padding:4px 8px;background:#505050;border-bottom:1px solid #3f3f3f}
.ps-ui .ps-adjustbar .ps-ic{width:11px;height:11px}
.ps-ui .ps-adjust-catalog{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));column-gap:2px;row-gap:8px;padding:9px 5px 12px;background:#535353}
.ps-ui .ps-adjust-catalog>div{display:flex;align-items:center;flex-direction:column;text-align:center;gap:2px;font-size:9px;line-height:1.15;color:#ededed;min-width:0}
.ps-ui .ps-reference-button{margin:0 auto 5px;border:1px solid #696969;background:#454545;border-radius:2px;padding:2px 4px;text-align:center;max-width:62px;font-size:10px}
.ps-ui .ps-open-type{border-top:1px solid #484848;color:#ccc}
.ps-ui .ps-clone-doc{font-size:10px;color:#d8d8d8;margin-bottom:9px}
.ps-ui .ps-clone-grid .ps-pair{gap:3px}.ps-ui .ps-clone-grid .ps-pair>span:first-child{min-width:10px}
.ps-ui .ps-mask{background:#fff!important;color:#111}.ps-ui .ps-maskhead .ps-mask{background:radial-gradient(ellipse,#fff 0 47%,#111 50%)!important}
.ps-ui .ps-layer .ps-thumb,.ps-ui .ps-layer .ps-tile{height:22px;width:31px}
.ps-ui .ps-mini-line .ps-control{max-width:52px;min-width:36px;min-height:15px;font-size:9.8px}
.ps-ui .ps-hist{background:#bbb}
.ps-ui .ps-glyph-foot .ps-native,.ps-ui .ps-glyph-foot .ps-ic{width:12px}
.ps-ui .ps-pbtn{border-radius:2px;border-color:#676767;background:#464646}
.ps-ui .ps-brush-recent{display:flex;align-items:center;gap:3px;margin:0 7px 4px;min-height:18px}
.ps-ui .ps-brush-recent i{width:22px;height:19px;background:radial-gradient(circle,#f0f0f0 0 30%,transparent 33%)}
.ps-ui .ps-brush-recent i:nth-child(2n){background:radial-gradient(circle,#dadada 0 3%,#aaa 12%,#666 33%,transparent 55%)}
.ps-ui .ps-brushcard.chosen{border-color:#7daacf}
.ps-ui .ps-huebar:after{content:"";background:transparent;left:-6px;right:auto;top:52%;width:0;height:0;border:4px solid transparent;border-right:0;border-left:5px solid #eee;box-shadow:none}
.ps-ui .ps-sample-lines small{font-size:9px;color:#ddd}
.ps-ui .ps-clone-doc{text-align:center}

.ps-ui .ps-adjust-catalog{--ps-adjust-sprite:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAWAAAABYBAMAAAA5ETALAAAAMFBMVEXx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fGWwaePAAAAEHRSTlMAESIzRFVmd4iZqrvM3e7/dpUBFQAAD/xJREFUeNrtmn10lNWdxz933pJoZe4zIXh8ZRIQaqvuEKH4boJglSIECnSB7RpwK2q1DrbS3bYWWLBlXSvxHDkLdFdCrbsqguFYbYUEgtWCQHRkFatAHK0KGJK5o6uQTDJ3/3ieeZ55JpMZzp6es3AO95yc3Oc+d37P9/7u7/1eON1Ot4Fa2eJTDPB1fzkVUHqcrvScCoB9TlfrvzLpee7n1Nq/MuBkuvh0byTTE1qIGWHdeRcwsi5n2pk/B0p/bLgGj60FGFmvjARCopUBoMoWDfi1s+tNClpYA0dWIADvE7MB/HMaAV/j3xUAfOMoQAWFkjoZWigh7QU21uRMS50N+N6TrsG9NQAbakFZL7QAjo7ImuO/ZWPWUz+6vUPwAYGb6huBVCPArJsKcdg4qOCzmjag/CZ5IC4G5ZmkEQC98YiFygRoGiGx6wMhtQIRVGCQzN6dwJ/lZVm2Su6Om50ZmW219rl9nyMinYdyPj8s+2FmGPDdBnBVOgqe+wG2drla58JPTbNjPrZ3dXZ1dXV2mBQ21OGZOQ7wTg/DmFGBjizytxxtOZz1uLXe6rRbhDtMK9G3eAjw1fW7loKf1TmAt2Q/mEuUABXHGlzz4nbv0Apz2m4A3p0+WyRAWEgMgESGCNLSdFFVVVVVed9jN/uqq6qqqtzCZM1FZJTuqTvgW0/A8NprUu+53IeRIBiOI/IYkOh6t0pda5lxnZ5kTe8GSN2suOV5oK2gNpccBEhM7fmsDbRY0FDQDvdcRdkTO29VfK2h90qXDXnH/P/39f1+KK5vcj13ZmyMeDJuLS+9FvQOBTsSoAv70XTLwebmZhX20NzcHGtTRR3HC59MfFPCnCxEYRBJiXC2xMWSPtVP1wA4HkVYyvEoiCiQXgepeEHAPZPOmzBhwqalYy+YMWHCplcaiwEuvewaAO11tiLwPAgDtMoL2H80+0kRtORbT3RGj4COA7TCkX4ryzGYgRrJw5P+tEvhu/V7RR3HmLeU6Q2mRzNvystBa8oZtQ2FZYb06OHg+Ww8XJUYPB48FptLZ/b2zCx5AvhjzCHerWQfADEo4uZE/d7aVg49fN33YfCgL6UqAniJhVOUujy1EKwRT49QZjAXBVEl0AJDMDVWPsxx55ubodmHkimX01vxaKep5SLdWMSFTqpdtYj0wqFx+MZTX4+0FgYsLs3wxROxelIIQItReCPbw29CeV0U9ME4eK9/XYk7th/dAx7LF31z5hm/nedH6vku6msXmMJ0Pd2qMOBAx64KqdBxEHW/eW/J9YVl2J+yBywEJVG07cRvrpGWHIu2tra219MtbW1fiXW2tbVlbFXJqgWB5Uthn9t0dEMUYG7wPdf+99eJCVt6X7TiFN/sNzdcXkjpZtyA1wEcYfQNQMlcAGHyZYIE3Czy9uYQkhrovTYnpogzDwhEcJS50hgWLq+uDFVXDassrxpWbQrVzxuDTVPNCRX7VcchObBIlK3WP3wm4XzYv1k/EQWFEOJ+0xEpGHnOQbeR6JDdOWoD/CKX/OJWXd/IKnHQ4fwDDygJKKkkWkAvgPeSVnavvNc0ABt06qNwbGAOK7ehFcraMa39Sz0+EJURuGJujpKkc4TSH4JP+vmnPUr86umtNcHSLAuoJCgkEkTGxpXshw6/KXWTm9Db6gfm8LHbdUtpVrLRc8fQX5t6cN/KhGeVhDuHJ1VQuawuVblqXLqXvmv6WdpugskJStLiTJzXCohwqMrwVHoqq871AgzeA30vSgWIObfB469GB+Zwcwvpz+2BVjb/2lrLMgy+DVyEDDNUOkgk1LQiHSEHIPGkcsdIQF9TUiuZpFh+e2sTBLfXZDyS6KwobNZSFVmAbTYJK67S6Fkff/1RU/8UCO8EuWBhJD3Dre/dUZg4V6L3LXSWsaJOSGRHfr+sQpne5KWgnv3PRqCiGXTPx4UB67fCFsl0zBZlnbW1Qyqo+RAg5JEoUe29IEQoBHQ54ctsYPoNwFcXBu3RAyIhkXuLMFhU3g58UQ0wzD8D+LyIp1vUYHoobbv8c5aJL1YKRyiV8gBidxy8Uzae171lTEcMPFOtBA9ejQHzd4Le74gExxNhJfRzxXJ38WM77JVXXAEY4XhBwLuvspZqh+veejzTVHYM/Rmg2+Pg0+0P/2t7RVm7HUto6JkCkFoDEMgKdJrqIVG0RCMMW0GUIXQ/s98vWjv+ysumkkRPJNVOll23OIdk4o4B5i4yoKcYwbRSgHgfQCuNGSMWjIfnnP/YUNBPFuMEAMEHj+UEyfrjpgF+0Z0g+G4xwDomAd4A6JIAfYVjiTl1x+6ZvQneifp+V5iyaXPr78mycIDqvW7AyDwuaci3ci0RJK1VNwCotQDvSoDjAwXOHgDf0igvTGzZs/IaAlfWDRxkZ+T+R8earGwy03458OwGke7PfYlEobVW5pdeCwLntAKk1ikQj7jMeS7gK2Ur7Jxx4wPQK5aZlrn/1FaLxMjfD7ra8eMAfNEwMOAN6nAeC4xKGlKITA2jewHoO813/yThWENBszb3U1uNexruNrUwlHf6/H/DgD/cCAg9AjAt7hl78kh6Roi1++W/JzUCLYVOagP18YUAPHZBzX9ZMf7hiQ/2zDK3+Wd35we8dS+Ab1ITsHxmwcqPAelnYo449AHEI0ZOWJldXtq21FW+iNisCAGGNTd9vzNl5w2ZuaPcbNNdLmZc+sKFRQ3aNyK663XlZFwirQBfvxpYdmg00mUkCs/N4WbhuZM/OsUK2uhTDLA6JQ42vE7303P/wOl2up1up9vp9v9nh/M7lupzS04qj2IFP2K8RHRs6/f6ogiQajr5AF+wXYK+PDe19pvpR0fryQPYSvMflYBozAnnhImXCjuevPrRnN8fuxbnTNiOSrpXYJ5AC5CgUSKYlEdWAGfnlvl6VgBnR91yJywKQqIIJiGY1EJmzprBb9ZPus9x06rILMAWioTMzUo95D8TtkZ1UrpHH6/LmZs6uzAFkwUStMicNUOJORzIKbdEcvYBzFNi+b4Ew+xC1plwRpOnmNUZpaDKWphC1JBTHKCjFU8dgDyYw+GhAOKlmIGQGGBgIORZ4EOsj2TO1UQLvDPJ+a5NXGROPtgTB//kZ4DvlNwLFSsByKRjVvvBZHs08CcAueu5hHz5bYCgkk618dB8/CYXn/uRi8JTlwGkV8eSoVDYkFUhYRghqY+Ch7JxIUOSeOpvNwKGcWXeWDlMnkDfMGS+RJyyxcLm5UIkgi3PYRwweWjXO7va32+394jjTdnpw6dRAWBgVb0JSpnMbLYJ63f3svnDqAHCEYtw/sSkaHvB6ZZO1Qr92jZEbyzgnjXc/fhQtmyvKpRxCIDj9wIPKreQ/R8Bnx9xfvZbLWFzqxCJ5woXkziSJVXHGwoB1gAPIUZZlUCVVZ7JX2kYqI1o2f8Y+LY7v/pJGBV8aRtwNP9PztyzwyJtZHH1LopxON0gnm35I1vciajuantdgT7Y9ka+RSRyXHbJzlHls17hTscmz6lDptfEpKIvlps7mh8SVZW2IbPv/uxrKuo4UpxZy9fCf9Eii5WiLaFoH31hi4KujOsYPhiE53bQIb3KxXnxe0BcvPx2e+TceUqoLXEIpjdm7ZKEnnz3il5aYvHp7uJZcy/TQET7ktk8vCuuEME9bUIYhv6HDCzDMCSGYYSsrt3OiDiVFbNVKXTPGyhUCyBqtS20vc3Nzf2gpMxjOv12rLhr1tQBNahgIp754Blzn1SgQh4dTMDg+kYANSgOnnAbIjisLwaf1dqUbtMCOPyTKyLZUrVWENQHFDA6s7j9TbLHKiNxLBvLDtNETz6RWAIFKAbd5ojPb0Q4RjApERo8mJe15GutEPjBGtB3eWdC6dv2/KgAFZxNo63iUiY2Ky3E7jjgkxmZ2Lncen9T1O3d0reuk/CKOoFCiocYEGOZg7e0UkdsmRPl9rn9gCuXoOQrMbJi1MTqGIL9cWDwVJkoGld/oqBzyolUfgL8B+jFNCKqrRejNXUIZdjTak8g7EtNyTaLidVJBUdjwPBahVG0FJb4Lrx9QqUqn/yylX0KAi3N+01WLoAKKYWpZ7IS/EUCawXyl64K3Z+TWtK3DRhciVTVRjHAwVSss1iyYMlwY930qRtA7Lhw/UXrKwDPUCiRcSEBnRA14Mm51iI/d1ttCYcaXD4m9KGgqwUoHyXhRkum7msEAv2r8gkQM5ovHXJixcCrw+kNwPlf+ea/3PDfrYAPCUukNOOVCuny1AK0eVDlEEpD+ls5TlGTaDPxKkaOKyIREjlY9sWM6Alx2Lvjyrj3noZ1yxV64oeABwUXW18X05CKSAzU2LEAy8GAg+ikTahPqlfjAFlBjNBHFXjHgRxRF7RPec9syufqhfDUGiqYDEh1IuXWwOvN+yP+S7YjOf5R2MqmPc+bL4eEUaZHkZnA0nDHitAbT5n6XZft22PgnYZSQ6aibJDll19enS8KKpdKq2BobhEOW0ykSsb93aBgcf3iTGRb0yrB45BQvTHwXf8sMKFsHfqL++xXjZb+Zpk/vRU84xJGcMQ0oeWBoe7YSgvoXuRbYidb47QGEoGBjpktwH120hT3mmIWc65WD9UJV+1CvtgIZdf+I3CRmA+lDuDzzSDi4iy8bUCVhLHjtKbj1rf6Rz89awJLMtniGOulnPZIQcDd71faex0HDSoMWppXa7TKY9Dyqc8l3w7UA55N9nVqfTQO3lEwtkYL3Xvzl+aSR390rrWnu+NZrln8z99kyAYisUKAe50rV4MGtds6ZN4GHKoQ0koVYpnwUov+cXJgk5hU1wQ/ldr1rloLf60m2PcdZZGZOCvzIzMTzNyPGoelbcoYHyseS5g8MVUpEode88dVUtn4YgBJw8qxpetMRDxl4Hl87AczapXLAPjDiHka2bUw5oqo9fu2aFh6W15pH+AnvHUvOMIjEQIVytxecQFOmUyob4I+JQE9WIEyL5mnFaB0AspwX/YBJtUAzHef7Cg8deiREvQvWl36Rs/obNUDGJd9DWrMi87ilJDavIPVP1nrCYQB75RGYBMAX0gQEUtIAJkJgjPfsY731+Xfv2Hgr5fwYBN57wM6QuUzspf6+Vy7DmIiTdqT3Rb8kTHXwneXnwec8TJSieCTDWrwDwE43JBX3QTQUhkULob1VQBbL1RIJQgqQVCB54IKYGvEFgnTpA+qADZe5lSIlEwggxXA1rMSwsr1SUoQZ1W4RYKffrzyVzct+2eAY0IrtBq/OFO7aQCIh3PwpgE+GJXDsE6AWCRknidn/nrMUTOXs+GlAVTIOVU2MKADIJZVhwthUsjxkT+bJ9ln3pe7ZJ0G5Pf2msfW3YsASpZkjLapHsbhBsBXl1NoSrUy0EnxAKM5FAaemwNYzJr73vet7vqIEto4cl8dQPqhk6SsXaDg4Ht6KOgXly0F0s/EOOkB45lfe2BXE57psm/DSXVscLqdbqdy+19h9KI6rHmpkQAAAABJRU5ErkJggg==)}
`;
// Adobe Photoshop Help desktop control paths, with shared Adobe type controls.
// Source: https://helpx.adobe.com/etc/clientlibs/helpx-icons/icons/css/icons.css
const PsNativeIcons = {
  eye:'<path d="M14.2,3.84c-1.41-.69-2.82-1.04-4.2-1.04C4.5,2.79,0,8.27,0,10.05,0,11.95,4.74,16.84,9.96,16.84s10.04-4.89,10.04-6.8c0-1.5-2.68-4.66-5.8-6.21ZM10,15.67c-3.23,0-5.86-2.62-5.86-5.86s2.62-5.86,5.86-5.86,5.86,2.62,5.86,5.86-2.62,5.86-5.86,5.86Z" fill-rule="evenodd"/><path d="M11.69,9.87c-.93,0-1.69-.76-1.69-1.69,0-.62.35-1.15.86-1.44-.27-.08-.56-.13-.86-.13-1.78,0-3.21,1.44-3.21,3.21s1.44,3.21,3.21,3.21,3.21-1.44,3.21-3.21c0-.26-.05-.51-.11-.76-.3.48-.81.81-1.41.81Z" fill-rule="evenodd"/>',
  folder:'<path d="M0,5v11.43c0,.95.51,1.43,1.43,1.43h17.14c.92,0,1.43-.47,1.43-1.43V6.43c0-.95-.51-1.43-1.43-1.43H0Z" fill-rule="evenodd"/><path d="M10,3.57c0-.95-.51-1.43-1.43-1.43H1.43c-.92,0-1.43.47-1.43,1.43h10Z" fill-rule="evenodd"/>',
  plus:'<path d="M1.27,1.27h17.46v17.46H1.27V1.27ZM.77.02C.36.02.03.35.02.76v18.6c0,.34.28.62.62.62h18.59c.41,0,.74-.33.75-.73V.77c0-.41-.32-.74-.73-.75H.77Z" fill-rule="evenodd"/><path d="M9.06,5.01c-.17,0-.31.14-.31.31v3.43h-3.43c-.17,0-.31.14-.31.31v1.87c0,.17.14.31.31.31h3.43v3.43c0,.17.14.31.31.31h1.87c.17,0,.31-.14.31-.31v-3.43h3.43c.17,0,.31-.14.31-.31v-1.87c0-.17-.14-.31-.31-.31h-3.43v-3.43c0-.17-.14-.31-.31-.31h-1.87Z" fill-rule="evenodd"/>',
  add:'<path d="M19.17,8.33h-7.5V.83c0-.46-.37-.83-.83-.83h-1.67c-.46,0-.83.37-.83.83v7.5H.83C.37,8.33,0,8.71,0,9.17v1.67C0,11.29.37,11.67.83,11.67h7.5v7.5c0,.46.37.83.83.83h1.67c.46,0,.83-.37.83-.83v-7.5h7.5c.46,0,.83-.37.83-.83v-1.67c0-.46-.37-.83-.83-.83Z" fill-rule="evenodd"/>',
  trash:'<path d="M12.5,2.5v.83h-5v-.83c0-.46.37-.83.83-.83h3.33c.46,0,.83.37.83.83ZM2.5,5v13.33c0,.92.75,1.67,1.67,1.67h11.67c.92,0,1.67-.75,1.67-1.67V5h.83c.46,0,.83-.37.83-.83s-.37-.83-.83-.83h-4.17v-.48c0-.65-.37-1.55-.83-2.02s-1.37-.83-2.02-.83h-2.63c-.65,0-1.55.37-2.02.83s-.83,1.37-.83,2.02v.48H1.67c-.46,0-.83.37-.83.83s.37.83.83.83h.83ZM4.17,18.33V5h11.67v13.33H4.17Z" fill-rule="evenodd"/><path d="M5.83,7.5c0-.46.37-.83.83-.83s.83.37.83.83v8.32c0,.46-.37.83-.83.83s-.83-.37-.83-.83V7.5Z" fill-rule="evenodd"/><path d="M9.17,7.5c0-.46.37-.83.83-.83s.83.37.83.83v8.32c0,.46-.37.83-.83.83s-.83-.37-.83-.83V7.5Z" fill-rule="evenodd"/><path d="M12.5,7.5c0-.46.37-.83.83-.83s.83.37.83.83v8.32c0,.46-.37.83-.83.83s-.83-.37-.83-.83V7.5Z" fill-rule="evenodd"/>',
  play:'<path d="M0,.84C0,.21.46-.07,1.02.21l18.55,9.28c.57.28.57.74,0,1.02L1.02,19.79c-.57.28-1.02,0-1.02-.63V.84Z" fill-rule="evenodd"/>',
  record:'<path d="M0,10C0,15.52,4.48,20,10,20s10-4.48,10-10S15.52,0,10,0,0,4.48,0,10Z" fill-rule="evenodd"/>',
  stop:'<path d="M0,1.43C0,.64.64,0,1.43,0h17.14c.79,0,1.43.64,1.43,1.43v17.14c0,.79-.64,1.43-1.43,1.43H1.43c-.79,0-1.43-.64-1.43-1.43V1.43Z" fill-rule="evenodd"/>',
  first:'<path d="M20,3.97c0-.55-.42-.8-.94-.56l-12.74,6.13c-.52.24-.52.64,0,.89l12.75,6.08c.52.25.93,0,.93-.55V3.97Z" fill-rule="evenodd"/><path d="M0,4c0-.55.45-1,1-1h2c.55,0,1,.45,1,1v12c0,.55-.45,1-1,1H1c-.55,0-1-.45-1-1V4Z" fill-rule="evenodd"/>',
  prev:'<path d="M16.38,4.56c0-.5.41-.91.91-.91h1.81c.5,0,.91.41.91.91v10.87c0,.5-.41.91-.91.91h-1.81c-.5,0-.91-.41-.91-.91V4.56Z" fill-rule="evenodd"/><path d="M12.75,4.53c0-.5-.38-.73-.85-.51L.35,9.59c-.47.22-.47.58,0,.81l11.55,5.51c.47.23.85,0,.85-.5V4.53Z" fill-rule="evenodd"/>',
  next:'<path d="M3.62,4.56c0-.5-.41-.91-.91-.91H.91c-.5,0-.91.41-.91.91v10.87c0,.5.41.91.91.91h1.81c.5,0,.91-.41.91-.91V4.56Z" fill-rule="evenodd"/><path d="M7.25,4.53c0-.5.38-.73.85-.51l11.54,5.56c.47.22.47.58,0,.81l-11.55,5.51c-.47.23-.85,0-.85-.5V4.53Z" fill-rule="evenodd"/>',
  tween:'<path d="M13.11,14.15c0-1.9,1.54-3.44,3.44-3.44s3.44,1.54,3.44,3.44-1.54,3.44-3.44,3.44-3.44-1.54-3.44-3.44Z" fill-rule="evenodd"/><path d="M11.73,14.12c.3,0,.58-.04.85-.12.11-1.52,1.23-3,2.52-3.65.05-1.48-1.75-2.61-3.38-2.61-1.76,0-3.19,1.43-3.19,3.19s1.43,3.19,3.19,3.19Z" fill-rule="evenodd"/><path d="M4.21,7.72c0-1.49,1.21-2.7,2.7-2.7s2.7,1.21,2.7,2.7-1.21,2.7-2.7,2.7-2.7-1.21-2.7-2.7Z" opacity=".5" fill-rule="evenodd"/><path d="M0,4.5c0-1.15.94-2.09,2.09-2.09s2.09.94,2.09,2.09-.94,2.09-2.09,2.09-2.09-.94-2.09-2.09Z" fill-rule="evenodd" opacity=".18"/>',
  link:'<path d="M14.9,15c0-1.84-.99-3.45-2.48-4.32v1.8c.65.65,1.05,1.54,1.05,2.52,0,1.97-1.6,3.57-3.57,3.57s-3.57-1.6-3.57-3.57c0-1.01.42-1.92,1.09-2.57v-1.77c-1.51.86-2.52,2.48-2.52,4.34,0,2.76,2.24,5,5,5s5-2.24,5-5Z" fill-rule="evenodd"/><path d="M13.47,5c0,.99-.4,1.88-1.05,2.53v1.79c1.48-.87,2.48-2.48,2.48-4.32,0-2.76-2.24-5-5-5s-5,2.24-5,5c0,1.86,1.01,3.48,2.52,4.35v-1.78c-.67-.65-1.09-1.56-1.09-2.57,0-1.97,1.6-3.57,3.57-3.57s3.57,1.6,3.57,3.57Z" fill-rule="evenodd"/><path d="M8.47,6.43c0-.79.64-1.43,1.43-1.43s1.43.64,1.43,1.43v7.14c0,.79-.64,1.43-1.43,1.43s-1.43-.64-1.43-1.43v-7.14Z" fill-rule="evenodd"/>',
  linkH:'<path d="M15,13.57c-.99,0-1.88-.4-2.53-1.05h-1.79c.87,1.48,2.48,2.48,4.32,2.48,2.76,0,5-2.24,5-5s-2.24-5-5-5c-1.86,0-3.49,1.01-4.35,2.52h1.78c.65-.67,1.56-1.09,2.57-1.09,1.97,0,3.57,1.6,3.57,3.57s-1.6,3.57-3.57,3.57Z" fill-rule="evenodd"/><path d="M5,15c1.84,0,3.45-.99,4.32-2.48h-1.8c-.65.65-1.54,1.05-2.52,1.05-1.97,0-3.57-1.6-3.57-3.57s1.6-3.57,3.57-3.57c1.01,0,1.92.42,2.57,1.09h1.78c-.86-1.51-2.48-2.52-4.34-2.52C2.24,5,0,7.24,0,10s2.24,5,5,5Z" fill-rule="evenodd"/><path d="M5.38,10.02c0-.59.48-1.07,1.07-1.07h7.14c.59,0,1.07.48,1.07,1.07s-.48,1.07-1.07,1.07h-7.14c-.59,0-1.07-.48-1.07-1.07Z" fill-rule="evenodd"/>',
  lock:'<path d="M7.66,13.97c0-1.32,1.05-2.4,2.34-2.4s2.34,1.07,2.34,2.4-1.05,2.4-2.34,2.4-2.34-1.07-2.34-2.4ZM13.6,6.54h-7.19v-.45c.06-2.51,1.1-4.17,3.6-4.17s3.6,1.53,3.6,4.18v.44ZM1.02,8.31v9.93c0,.97.72,1.76,1.62,1.76h14.55c.9,0,1.8-.95,1.8-1.92v-9.7c0-.97-.89-1.84-1.79-1.84h-1.46s0-.43,0-.43c0-3.64-2.54-6.1-5.7-6.1s-5.74,2.46-5.74,6.1v.44h-1.63c-.9,0-1.63.79-1.63,1.76Z" fill-rule="evenodd"/>',
  unlock:'<path d="M16.6,6.81h-1.34s0,0,0,0" fill-rule="evenodd"/><path d="M3.41,8.46h13.19v9.89H3.41v-9.89ZM7.18,6.81c-.83-1.37-1.29-3.1.02-4.39,1.48-1.46,3.96-.69,5.25.58.18.16.33.34.46.54l1.21-1.19c-.15-.18-.32-.35-.49-.5C11.36-.37,7.97-.63,6.04,1.27c-.69.73-1.13,1.65-1.27,2.65-.14.99.03,2,.49,2.89h-1.99c-.41.02-.79.19-1.08.49-.28.3-.44.69-.43,1.1v9.95c.02.43.2.84.5,1.14.3.3.71.49,1.14.51h13.19c.43-.02.84-.2,1.14-.51.3-.3.49-.71.51-1.14v-9.89c-.02-.43-.2-.83-.5-1.14-.3-.3-.71-.49-1.14-.51H7.18Z"/><path d="M7.87,14.26c0-.42.13-.84.36-1.19.24-.35.57-.63.96-.79.39-.16.82-.2,1.24-.12.42.08.8.29,1.1.59s.5.68.59,1.1c.08.42.04.85-.12,1.24s-.44.73-.79.96c-.35.24-.77.36-1.19.36-.57,0-1.11-.23-1.52-.63-.4-.4-.63-.95-.63-1.52ZM3.41,8.46v9.89h13.19v-9.89H3.41Z" opacity=".18"/><path d="M7.87,14.26c0-.42.13-.84.36-1.19.24-.35.57-.63.96-.79.39-.16.82-.2,1.24-.12.42.08.8.29,1.1.59.3.3.5.68.59,1.1.08.42.04.85-.12,1.24-.16.39-.44.73-.79.96-.35.24-.77.36-1.19.36-.57,0-1.11-.23-1.52-.63-.4-.4-.63-.95-.63-1.52Z" fill-rule="evenodd"/>',
  move:'<path d="M10.69,3.86h2.38c.38,0,.49-.24.25-.53L10.45.22c-.18-.24-.53-.29-.77-.11-.04.03-2.97,3.22-2.97,3.22-.24.29-.14.53.25.53h2.37v5.49H3.81v-2.39c0-.38-.24-.49-.53-.25L.24,9.58c-.24.18-.29.53-.11.77.03.04,3.15,2.95,3.15,2.95.29.24.53.14.53-.25v-2.33h5.51v5.49h-2.36c-.38,0-.51.25-.27.55l2.87,2.99c.16.25.5.32.74.16.05-.03,2.83-3.19,2.83-3.19.26-.28.16-.51-.23-.51h-2.21v-5.49h5.49v2.33c0,.38.24.49.53.25l3.04-2.74c.24-.18.29-.53.11-.77-.03-.04-3.15-3.09-3.15-3.09-.29-.24-.53-.14-.53.25v2.4h-5.49V3.86Z" fill-rule="evenodd"/>',
  fx:'<path d="M19.17,6.66h-1.84c-.11,0-.14.04-.2.13l-3.72,3.69v-.02l-1.54-3.71c-.02-.07-.05-.09-.14-.09h-5.11l.35-1.5c.65-2.96,2.01-3.48,3.08-3.48.39,0,1.39.34,1.68.42.08.03.13-.03.16-.13l.34-1.48c.03-.08-.03-.15-.1-.2C11.87.18,10.7,0,10.07,0c-2.53,0-4.36,1.43-5.23,5.28l-.35,1.37H1.97c-.08,0-.13.03-.16.13l-.52,1.39v.05s.03,0,.1.1h2.49c-.24,1.15-2.59,9.88-3.14,11.44-.05.13,0,.2.1.2.21-.03,1.41.08,2.04,0,.13-.03.18-.05.21-.18.55-1.66,1.99-6.67,3.01-11.46h2.67c.06,0,1.14-.01,1.73-.07l1.57,3.14c-1.37,1.51-3.09,3.6-4.5,5.15-.07.07-.02.15.05.15h1.93c.11,0,2.73-3.1,3.54-4.13h.02s2.24,4.13,2.33,4.13h1.82c.09,0,.14-.07.09-.15-.49-1.05-2.15-3.75-2.78-5.07,1.26-1.35,3.57-3.48,4.65-4.68.07-.07.05-.15-.07-.15Z" fill-rule="evenodd"/>',
  mask:'<path d="M19.44,2.22H.56c-.31,0-.56.25-.56.56v14.44c0,.31.25.56.56.56h18.89c.31,0,.56-.25.56-.56V2.78c0-.31-.25-.56-.56-.56ZM9.98,14.66c-2.57,0-4.66-2.09-4.66-4.66s2.09-4.66,4.66-4.66,4.66,2.09,4.66,4.66-2.09,4.66-4.66,4.66Z" fill-rule="evenodd"/>',
  adj:'<path d="M10,0C4.48,0,0,4.48,0,10s4.48,10,10,10,10-4.48,10-10S15.52,0,10,0ZM1.51,10c0-4.69,3.8-8.49,8.49-8.49,2.25,0,4.41.89,6,2.49L4,16c-1.59-1.59-2.49-3.75-2.49-6Z" fill-rule="evenodd"/>',
  search:'<path d="M0,8.84c-.03-.71.03-1.41.2-2.1C1.16,2.17,5.64-.76,10.21.19c3.91.81,6.72,4.26,6.73,8.26.02,1.82-.59,3.58-1.72,5,1.72,1.7,4.13,4,4.34,4.2.54.54.59,1.41.1,2-.6.48-1.47.44-2.02-.1l-4.34-4.3c-1.47,1.05-3.24,1.61-5.04,1.6C3.83,16.8.2,13.28,0,8.84ZM6.97,2.14c-2.42.5-4.32,2.39-4.84,4.8-.81,3.45,1.33,6.89,4.78,7.7.78.18,1.59.22,2.38.1,2.91-.35,5.22-2.61,5.65-5.5.41-3.58-2.15-6.82-5.73-7.23-.75-.09-1.5-.04-2.23.13Z" fill-rule="evenodd"/>',
  brush:'<path d="M6.54,11.97c-.98-.15-1.92.11-2.59.74-.68.72-1.45,2.08-1.65,2.95-.29,1.2-.56,2.33-2.07,2.95-.17.07-.25.25-.21.44.04.19.2.36.4.41.36.09.77.18,1.22.25,1.61.25,4.62.46,6.67-1.02.76-.52,1.75-1.84,1.74-2.81-.02-1.85-1.59-3.61-3.5-3.91Z" fill-rule="evenodd"/><path d="M11.1,13.87C15.57,8.79,21.24,1.81,19.76.32c-1.49-1.49-7.64,5.44-12.06,10.29,1.62.62,2.65,1.73,3.41,3.25Z" fill-rule="evenodd"/>',
  cloneSlot:'<path d="M3.24,1.89c0-.3.24-.54.54-.54h3.24c.3,0,.54.24.54.54s-.24.54-.54.54h-3.24c-.3,0-.54-.24-.54-.54Z" fill-rule="evenodd"/><path d="M3.24,5.14c0-.3.24-.54.54-.54h3.24c.3,0,.54.24.54.54s-.24.54-.54.54h-3.24c-.3,0-.54-.24-.54-.54Z" fill-rule="evenodd"/><path d="M3.24,8.38c0-.3.24-.54.54-.54h3.24c.3,0,.54.24.54.54s-.24.54-.54.54h-3.24c-.3,0-.54-.24-.54-.54Z" fill-rule="evenodd"/><path d="M0,1.89c0-.3.24-.54.54-.54h1.08c.3,0,.54.24.54.54v1.08c0,.3-.24.54-.54.54H.54c-.3,0-.54-.24-.54-.54v-1.08Z" fill-rule="evenodd"/><path d="M0,5.14c0-.3.24-.54.54-.54h1.08c.3,0,.54.24.54.54v1.08c0,.3-.24.54-.54.54H.54c-.3,0-.54-.24-.54-.54v-1.08Z" fill-rule="evenodd"/><path d="M0,8.38c0-.3.24-.54.54-.54h1.08c.3,0,.54.24.54.54v1.08c0,.3-.24.54-.54.54H.54C.24,10,0,9.76,0,9.46v-1.08Z" fill-rule="evenodd"/><path d="M19.46,18.11c0,.3-.24.54-.54.54H7.03c-.3,0-.54-.24-.54-.54s.24-.54.54-.54h11.89c.3,0,.54.24.54.54Z" fill-rule="evenodd"/><path d="M12.97,2.37c-1.83,0-3.31,1.48-3.31,3.31,0,1.4.88,2.65,2.2,3.12-.05,1.26-.18,3.34-.51,3.37-.74,0-5.41.86-5.41,1.62v2.16c0,.3.24.54.54.54h12.97c.3,0,.54-.24.54-.54v-2.16c0-.76-4.67-1.62-5.41-1.62-.33-.03-.46-2.1-.51-3.37,1.72-.61,2.62-2.51,2.01-4.23-.47-1.32-1.72-2.2-3.12-2.2Z" fill-rule="evenodd"/>',
  histbrush:'<path d="M4.84,5.48c1.29-1.06,2.85-1.76,4.51-2.01,1.14.02,2.27.28,3.31.77.27.17-.05.72-.3.59-.98-.37-2.02-.58-3.07-.62-1.48.24-2.87.88-4.03,1.84l1.35,1.78c.2.26.09.48-.24.48H.34c-.33,0-.44-.21-.24-.48l2.89-3.76c.14-.2.41-.25.61-.12.05.03.09.07.12.12l1.12,1.41Z" fill-rule="evenodd"/><path d="M14.78,16.62c-.32-.05-.55-.35-.5-.67.05-.32.35-.55.67-.5.32.05.55.35.5.67-.04.26-.24.47-.5.5-.06,0-.11,0-.17,0ZM17.19,14.27c-.33,0-.59-.27-.59-.6,0-.33.27-.59.6-.59.33,0,.59.27.59.6,0,.32-.27.59-.59.59h0ZM18.39,11.92c-.33,0-.59-.27-.59-.6s.27-.59.6-.59c.33,0,.59.27.59.6,0,.32-.27.59-.59.59h0ZM18.39,9.56c-.33,0-.6-.26-.6-.59h0c.01-.33.3-.59.63-.58.31.01.56.26.58.58,0,.33-.27.59-.6.59h0Z" fill-rule="evenodd"/><path d="M10.16,16.51c1.09-1.63,1.25-3.13-.33-4.29-1.59-1.01-3.71-.55-4.72,1.05-.03.05-.06.09-.08.14-2.16,3.16-.03,3.92-2.87,5.57,4.12.41,6.92-.84,8.01-2.47Z" fill-rule="evenodd"/><path d="M9.93,9.86c-.16.29-.06.32.13.46,1,.31,1.82,1.04,2.26,1.99.04.2.28.28.38.17,2.72-3.27,8.34-10.68,7.14-11.48-1.27-.84-7.18,5.59-9.9,8.85Z" fill-rule="evenodd"/>',
  text:'<path d="M2.85,0c-.77.04-1.39.66-1.43,1.43v2.81c.02.73.62,1.31,1.35,1.29h0c.73.02,1.34-.55,1.36-1.28h0s.02-1.38.02-1.38h4.41v14.57s-2.16,0-2.16,0c-.71,0-1.29.58-1.29,1.29s.58,1.29,1.29,1.29h7.17c.71,0,1.29-.58,1.29-1.29s-.58-1.29-1.29-1.29h-2.18V2.86h4.43l.02,1.38c.03.75.67,1.33,1.42,1.3.7-.03,1.26-.59,1.3-1.3V1.43c-.05-.77-.66-1.39-1.44-1.43H2.85Z" fill-rule="evenodd"/>',
  smart:'<path d="M16.23,5h-2.91v-2.86l2.91,2.86ZM8.32,10h-1.66s-.01-8.33-.01-8.33h5v5h5v10h-5v-1.67h3.33v-6.67h-6.67v1.67ZM4.99,10.01h-2.5c-.46,0-.83.39-.83.87v8.25c-.01.48.36.87.82.87h8.33c.46,0,.83-.39.83-.87l.03-.79h5.83c.46,0,.83-.39.83-.87l-.03-11.39c0-.48-.26-1.14-.59-1.48l-3.82-3.99c-.33-.34-.96-.62-1.42-.62h-6.67c-.46,0-.83.39-.83.87v9.15ZM9.98,18.33H3.32v-6.67h6.67v6.67Z"/>',
  strokePath:'<path d="M2.11,10.04c0-4.37,3.55-7.92,7.92-7.92s7.92,3.55,7.92,7.92-3.59,8.05-7.97,8.05-7.87-3.67-7.87-8.05ZM-.02,9.99C-.02,15.62,4.47,20,10.1,20s9.92-4.28,9.92-9.9S15.7,0,10.08,0-.02,4.37-.02,9.99Z" fill-rule="evenodd"/>',
  angle:'<path d="M19.37,15.14h-4.03l.02-.1c.57-3.09-.62-6.24-3.09-8.18l-.05-.04,2.7-2.71c.24-.24.24-.64,0-.88l-.69-.69c-.24-.24-.64-.24-.88,0L.37,15.5c-.49.49-.49,1.28,0,1.77.23.23.55.37.88.37h18.13c.35,0,.63-.28.63-.63v-1.25c0-.35-.28-.63-.63-.63ZM14.38,13.57c0,.53-.07,1.06-.2,1.57H3.93l7.49-7.5c1.85,1.41,2.95,3.6,2.96,5.93Z" fill-rule="evenodd"/>',
  typeSize:'<path d="M.61,10.57c-.31,0-.59.3-.59.59l-.02,1.21c0,.29.28.49.59.49s.57-.23.57-.52l.02-.57h2.35v4.71h-1.43c-.31,0-.57.3-.57.59s.26.57.57.57h4.11c.31.01.56-.23.56-.52s-.28-.64-.59-.64h-1.47v-4.71h2.35v.61c0,.29.31.49.62.49s.56-.23.56-.52v-1.12c0-.29-.3-.64-.61-.64H.61Z" fill-rule="evenodd"/><path d="M7.06,2.35c-.65,0-1.18.53-1.18,1.18v2.65c0,.49.39.88.88.88s.88-.4.88-.88v-2.06h4.12v11.76h-2.06c-.49,0-.88.4-.88.88s.4.88.88.88h6.47c.49,0,.88-.4.88-.88s-.4-.88-.88-.88h-2.06V4.12h4.12v2.06c0,.49.39.88.88.88s.88-.4.88-.88v-2.65c0-.65-.53-1.18-1.18-1.18H7.06Z" fill-rule="evenodd"/>',
  antialias:'<path d="M12.27,12.95c1.61-.75,3.12-1.39,4.54-1.92l.03-.99c0-.79-.36-2.33-2.44-2.33-.4,0-1.89,0-2.18,1.22-.05.22.06.36.06.43,0,1.21-1.37,1.97-2.01.99-.64-.98.3-1.62,1.04-2.22.74-.6,2.11-1.39,3.41-1.39,1.5,0,2.55.83,3.08,1.81.29.54.31,1.3.31,2.33v4.75c0,.45.08.76.14.93.1.3.31.45.63.45.18,0,.33-.03.44-.08.12-.05.32-.19.6-.4l.07.54c-.25.3-.42.61-.71.8-.43.29-.89.45-1.34.45-.53,0-.75-.26-.98-.6-.24-.34-.37-.75-.39-1.22-.59.51-1.09.89-1.51,1.14-.71.42-2.71,1.26-3.99-.26-1.12-1.69-.72-3.17,1.2-4.42ZM16.87,11.76c-.89.29-1.6.59-2.18.94-1.12.69-1.95,1.56-1.99,2.43-.08,2.22,3,1.3,3.47,1.01.47-.29.7-.65.7-1.09v-3.29ZM4.77,11.23H1.59v1.59h3.18v-1.59ZM0,11.23h1.59v-3.18H0v3.18ZM1.59,6.46v1.59h3.18v-1.59H1.59ZM1.59,4.88v-1.59H0v1.59h1.59ZM1.59,1.7v1.59h4.77v-1.59H1.59ZM7.94,3.29h-1.59v1.59h-1.59v1.59h1.59v3.18h-1.59v1.59h1.59v1.59h3.18v-1.59h-1.59V3.29Z" fill-rule="evenodd"/>',
  list:'<path d="M4.38,0H.63C.28,0,0,.28,0,.62v3.75C0,4.72.28,5,.63,5h3.75c.35,0,.62-.28.62-.62V.62c0-.35-.28-.62-.62-.62Z"/><path d="M19.69,1.25H6.56c-.17,0-.31.14-.31.31v1.87c0,.17.14.31.31.31h13.13c.17,0,.31-.14.31-.31v-1.87c0-.17-.14-.31-.31-.31Z"/><path d="M19.69,8.75H6.56c-.17,0-.31.14-.31.31v1.87c0,.17.14.31.31.31h13.13c.17,0,.31-.14.31-.31v-1.87c0-.17-.14-.31-.31-.31Z"/><path d="M19.69,16.25H6.56c-.17,0-.31.14-.31.31v1.87c0,.17.14.31.31.31h13.13c.17,0,.31-.14.31-.31v-1.87c0-.17-.14-.31-.31-.31Z"/><path d="M4.38,7.5H.63C.28,7.5,0,7.78,0,8.12v3.75C0,12.22.28,12.5.63,12.5h3.75c.35,0,.62-.28.62-.62v-3.75c0-.35-.28-.62-.62-.62Z"/><path d="M4.38,15H.63C.28,15,0,15.28,0,15.62v3.75c0,.35.28.62.63.62h3.75c.35,0,.62-.28.62-.62v-3.75c0-.35-.28-.62-.62-.62Z"/>',
  ordinals:'<path d="M7.35,17.91c-.86.08-1.25.04-1.51.03-.68-.03-.65-.57-.65-1.6,0-1.24.03-13.52,0-14.55-.45-.45-1.15-.63-1.17-.62-.02,0-1.55.62-3.94,1.07-.11.02-.09.92,0,1.04.62,0,1.24-.03,1.59,0,.63.06.46,1.08.52,1.49.03.57.06,10.38,0,11.75-.04.78-.11,1.41-.52,1.41-.68-.03-.87-.14-1.59-.19-.12.12-.04,1.13.08,1.22h7.11c.12-.09.08-1.06.08-1.06ZM19.93,10.55c.33.47-.54.89-1.12,1.04-.69.17-1.8.01-2.27-1.12-.19-.45-.19-1.37-.19-2.52,0-1.02.04-3.21.04-3.93,0-.05-.93,0-.93,0-.02-.11-.07-1.4,0-1.49-.02,0,.93,0,.98,0,.02,0,0-1.49,0-1.49.7.05,1.95-.02,2.01,0-.04.31-.03,1.49,0,1.49.86,0,.71.04.98,0-.05.25.02,1.23,0,1.49-.45,0-.22-.02-.9-.02-.04,0-.07.07-.07.09-.02.84-.02,3.91,0,4.79,0,.71.03,1.06.11,1.29.39.58,1.12.02,1.38.39ZM13.27,5.3c-.1-.75-.27-1.16-1.17-1.34-1.14-.24-1.73.4-1.73,1.03.09.68.09,1.26,2.15,1.75,1.44.66,2.04,1.11,2.19,1.92.29,1.53-.25,3.23-3,3.23-.9,0-2.01-.34-2.44-.67-.12-.4-.26-1.96-.28-2.36.05-.07,1.38-.3,1.38-.21-.05,1.13,0,1.53.45,1.8.26.14.6.15.86.15.71,0,1.22-.59,1.22-1.18,0-.63-.65-.84-1.72-1.36-1.41-.7-2.3-.7-2.54-2.51,0-1.54.57-2.69,3.04-2.87,1.31-.09,2.07.54,2.17.64.82.86.91,1.26.86,1.98-.05.07-1.45,0-1.45,0Z" fill-rule="evenodd"/>',
  fractions:'<path d="M5.8,11.64c-.66.06-.95.03-1.15.02-.51-.02-.49-.44-.49-1.21,0-.94.02-8.61,0-9.38-.34-.34-.87-.48-.89-.47-.01,0-1.18.47-2.99.82-.08.02-.07.7,0,.79.47,0,.94-.02,1.21,0,.48.05.35.82.4,1.13.02.43.05,6.22,0,7.26-.03.6-.09,1.07-.4,1.07-.54.05-.66.02-1.21-.07-.09.09-.03.79.06.85h5.4c.16-.34.06-.81.06-.81Z" fill-rule="evenodd"/><path d="M4.6,20L16.68,0h-1.58L3.02,20h1.58Z" fill-rule="evenodd"/><path d="M11.9,19.94c-.04-.19,0-.75,0-.94,1.3-.96,1.8-1.34,2.74-2.57.72-.99,1.57-1.97,1.99-2.94.55-1.27.43-3.72-1.43-3.72s-2.16,1.23-2.57,2.28c-.11.04-.72.04-.72,0,.18-2.39,2.05-3.31,3.3-3.4,2.97-.23,4.16,1.3,4.16,3.4,0,1.7-1.37,2.85-2.73,4.37-.72.78-2.25,2.15-2.12,2.17.55.08,2.12.08,3.07,0,.49-.17.49-.61,1.03-1.81.09-.06,1.12.2,1.16.29-.15.66-1,2.58-1.31,2.86,0,0-6.25-.02-6.57,0Z" fill-rule="evenodd"/>',
  ligatures:'<path d="M9.78,8.07c1.56.13,3.13.01,4.65-.35.16-.12.35-.19.55-.2.23,0,.35.43.35,1.57,0,1.08,0,6.4.12,8.7.03.67.2.79,1.19,1.14.41.14.7.38.7.61s-.29.47-.64.47c-.61,0-2.01-.09-2.65-.09-1.48,0-2.04.09-2.44.09-.5,0-.84-.2-.84-.49s.52-.5.73-.52c1.22-.32,1.28-.64,1.4-1.71.06-.61.12-3.67.12-5.32,0-.58-.03-1.28-.06-1.89,0-.2-.44-.44-1.14-.44l-4.51.06c-.16.03-.29.14-.35.29,0,2.33.03,4.97.09,7.16.03,1.25.55,1.45,1.43,1.69.47.12.81.41.81.61,0,.29-.23.58-.9.58-.38,0-1.54-.09-2.59-.09-1.01,0-1.91.08-2.35.08-.35,0-.79-.12-.79-.44.04-.34.32-.61.67-.64.93-.29,1.13-.67,1.19-1.45.03-.47.12-2.21.12-7.13,0-.23-.23-.5-.38-.5l-.93-.14c-.28,0-.51-.22-.53-.5,0-.41.87-.7,1.54-1.08.17-.09.26-.18.29-.52.08-1.42.49-2.8,1.19-4.04.64-1.04,1.51-1.91,2.54-2.56C9.36.36,10.53.01,11.73,0c1.1-.07,2.17.32,2.97,1.08.22.28.32.64.29.99,0,.58-1.02,1.25-1.37,1.25-.27-.03-.52-.14-.73-.32-.66-.83-1.65-1.34-2.71-1.4-1.01.02-1.93.62-2.35,1.54-.59,1.45-.84,3.01-.75,4.57,0,.18.09.38.23.38l2.47-.03Z" fill-rule="evenodd"/>',
  alternate:'<path d="M.04,15.26c-.1,1.15-.1,1.57.81,2.25.91.68,3.12.49,3.84.15.72-.34,1.26-.71,1.26-.67,0,.02.22.98,1.15,1.13.62.1,1.29.1,2.03,0,.04-.04-.09-1.24-.3-1.2-.55.27-1.06.11-1.16-.5-.07-.61-.14-3.04-.14-4.3,0-1.38-.37-2.27-.89-2.62-.77-.47-1.89-.63-2.9-.25-.84.32-1.19.73-1.64,1.35-.21.28-.51.94-.51,1.2,0,.21,1.2.1,1.24.03.07-.14.01-.09.27-.72.26-.63.57-.72.86-.76.27-.03.89-.07,1.17.55.21.51.26,1.69.24,1.95,0,.02-4.98.39-5.32,2.41ZM4.8,13.74s.71-.15.71-.13c0,.35.03,2.57-.03,2.61-.35.35-.67.57-1.34.69-1.48.23-2.8-2.39.67-3.16ZM20,18.11s-.12-1.08-.14-1.2c0-.04-1.06.09-1.46-.25-.4-.34-.33-.74-.35-1.17-.03-1.06.64-5.03-.19-5.35-.75-.24-2.99.25-3.59.45-2.27.75-4.63,1.98-4.81,3.91-.15,1.62.54,3.01,2.23,3.38,1.24.27,3.57.27,5.12-1.22,0,.25.22,1.36,1.25,1.45,1.03.09,1.26.09,1.94,0ZM12.55,13.01c.95-.75,3.76-2.11,4.17-1.75.41.35-.04,1.71-.26,2.48-.44,1.51-1.23,2.77-2.86,2.79-1.62.03-1.94-1.17-2.06-1.67-.12-.5.06-1.1,1.01-1.85ZM.92,4.49c0,.33.27.6.6.6h15.02v1.73c0,.33.21.43.47.22l2.67-2.16c.26-.21.26-.55,0-.76l-2.68-2.2c-.26-.21-.46-.11-.46.22v1.75H1.52c-.33,0-.6.27-.6.6Z" fill-rule="evenodd"/>',
  contextual:'<path d="M9.37,7.86c-1.56.08-3.33-.12-4.28-1.79.74-.73,2.05-1.41,2.68-1.41,1.44.16,1.73.28,1.61,3.2ZM10.71,9.74c1.47-.18,2.64-.51,3.98-.99,3.24-1.88,3.91-2.95,5.28-5.42.15-.76-.16-1.04-.81-1.04-.45,0-.79.52-1.52,1.39-1.56,2.4-3.25,3.8-6.26,3.96,0-2.42-.38-5.21-2.13-5.21C3.94,2.31.48,7.94.05,11.76c-.21,3.17.04,5.23,3.16,5.95,3.09.07,6.46-3.64,7.11-6.46l.39-1.52ZM3.39,7.61c.93,1.22,3.01,2.48,5.36,2.4-.81,3.8-3.38,5.49-5.22,5.49-1.76-.34-1.92-3.12-1.38-5.13.35-1.42.59-1.84,1.25-2.76Z" fill-rule="evenodd"/>',
  titles:'<path d="M19.36.35H1.55c-.42.01-.78.32-.86.74L.01,4.81c-.04.19.01.38.13.52s.3.23.49.22h.74c.43-.01.78-.32.86-.74l.34-2.23h4.45l-2.28,14.84h-2.23c-.43.01-.78.32-.86.74l-.23.74c-.04.19.01.38.13.52.12.14.3.23.49.22h10.39c.43-.01.78-.32.86-.74l.23-.74c.04-.19-.01-.38-.13-.52-.12-.14-.3-.23-.49-.22h-2.23l2.28-14.84h4.45l-.34,2.23c-.04.19.01.38.13.52s.3.23.49.22h.74c.43-.01.78-.32.86-.74l.68-3.71c.04-.19-.01-.38-.14-.52-.12-.14-.3-.23-.49-.22ZM8.46,17.42h-1.43l2.28-14.84h1.43l-2.28,14.84Z" fill-rule="evenodd"/>',
  discLig:'<path d="M5.5,6.84c.15,0,.12-.18.09-.31-.19-.54-.29-1.11-.28-1.68-.05-1.33.47-2.61,1.42-3.53C7.7.41,9-.06,10.32.04c1.94-.26,3.8.89,4.42,2.75.36,1.32.51,2.69.43,4.06,0,.27.09.34.31.34.34,0,3.17-.12,3.88-.12.09,0,.12.15.15.34.05.38.07.77.06,1.16,0,.31-.24.4-.58.4-1.13,0-2.87.03-3.56.03-.12,0-.25.09-.25.34l-.09,5.8c-.1.8.08,1.61.52,2.29.38.36.88.56,1.4.55.54,0,1.08-.09,1.59-.28.17-.13.37-.2.58-.21.27,0,.37.21.37.46-.11.46-.4.85-.79,1.1-.9.65-2,1-3.11.98-1.01,0-1.95-.49-2.53-1.31-.38-.66-.56-1.41-.52-2.17,0-2.14.18-4.15.18-7.05-.03-.28-.09-.4-.95-.49-.41-.04-.75-.33-.86-.73,0-.15.18-.36.49-.52,1.19-.76,1.34-1.01,1.4-1.28.03-.36.09-.76.09-1.31,0-2.44-1.37-3.54-2.96-3.54-.94-.02-1.84.36-2.47,1.05-.63.69-.93,1.62-.83,2.55.01.49.09.97.25,1.43.07.28.3.49.58.55l.46.18c.15.06.37.21.4.34.16.6.26,1.21.31,1.83,0,.21-.09.82-.55.82-.18,0-.52-.36-.82-.88-.44-.89-1.33-1.47-2.32-1.53-.96.06-1.72.84-1.74,1.8,0,1.47,1.44,2.05,2.9,2.72,1.56.73,2.93,1.77,2.93,3.56-.08,1.51-1.01,2.84-2.41,3.42-.84.37-1.74.54-2.65.52-1.03.14-2.07-.13-2.9-.76-.39-.64-.62-1.36-.67-2.1,0-.82.21-1.1.46-1.1.18,0,.49.21.89.82.55,1.07,1.59,1.8,2.78,1.95.54.07,1.09-.1,1.5-.46.41-.36.64-.88.64-1.43-.03-.73-.45-1.38-1.1-1.71-.79-.49-1.5-.82-2.41-1.34-1.31-.6-2.16-1.89-2.2-3.32.05-1.19.69-2.28,1.71-2.9.73-.48,1.59-.75,2.47-.76h.34Z" fill-rule="evenodd"/>',
  toggleDialog:'<path d="M1.82,5.45h16.36v12.73H1.82V5.45ZM1.82,1.82h16.36v1.82H1.82v-1.82ZM.91,0C.41,0,0,.41,0,.91v18.18c0,.5.41.91.91.91h18.18c.5,0,.91-.41.91-.91V.91c0-.5-.41-.91-.91-.91H.91Z" fill-rule="evenodd"/>',
  check:'<path d="M17.82,1.8L7,15.33l-4.9-5.64c-.46-.54-1.26-.5-1.74,0-.59.61-.39,1.32.08,1.87l5.74,6.69c.46.54,1.21.57,1.67.05.11-.12.19-.27.32-.39L19.71,3.46c.44-.55.37-1.36-.15-1.82-.52-.46-1.3-.39-1.74.16Z" fill-rule="evenodd"/>',
  unifyEye:'<g opacity=".8"><path d="M4.5,6.46c0-.47.08-.94.25-1.37.17-.44.43-.83.76-1.17s.72-.6,1.15-.78c.43-.18.9-.28,1.37-.28s.93.09,1.37.28c.43.18.83.45,1.15.78.33.34.59.73.76,1.17.17.44.26.9.25,1.37,0,.47-.08.94-.25,1.37-.17.44-.43.83-.76,1.17-.33.34-.72.6-1.15.78-.43.18-.9.28-1.37.28s-.93-.09-1.37-.28c-.43-.18-.83-.45-1.15-.78-.33-.34-.59-.73-.76-1.17-.17-.44-.26-.9-.25-1.37ZM0,6.73s3.13,4.62,8.07,4.62,8-4.62,8-4.62c0,0-3.05-5.16-8-5.16S0,6.73,0,6.73Z"/><path d="M6.13,6.56c0,.26.05.52.14.77.1.24.24.47.43.65.18.19.4.34.64.44.24.1.5.16.76.16.26,0,.52-.06.76-.16.24-.1.46-.25.64-.44.18-.19.33-.41.43-.65.1-.24.15-.5.14-.77,0-.14-.01-.28-.04-.42-.16.09-.34.13-.52.13-.3,0-.59-.13-.8-.34-.21-.22-.33-.51-.33-.81,0-.19.04-.37.12-.54-.13-.03-.27-.04-.41-.04-.53,0-1.04.22-1.4.6-.37.38-.57.89-.57,1.42Z" fill-rule="evenodd"/><path d="M16.25,15.92c.16.01.33-.04.45-.15.12-.11.2-.26.22-.42,0-.17-.08-.34-.21-.46-.12-.12-.29-.2-.46-.21h-3.75c-.34,0-.51.34-.51.68s.17.57.51.57h3.75ZM15.07,17.19c.14.39.4.72.74.94.34.22.75.32,1.16.29.81-.01,1.58-.34,2.14-.92.57-.58.88-1.35.88-2.16s-.32-1.58-.88-2.16c-.57-.58-1.34-.9-2.14-.92-.64,0-1.14.18-1.9,1.23l1.9-.2c-.26,0,.38-.03,0,0,.26,0,.51.07.75.18.23.11.44.27.62.46.17.19.3.42.38.66s.11.5.09.76c.01.25-.02.51-.11.75-.08.24-.22.46-.39.65-.17.19-.38.34-.61.45-.23.11-.48.17-.73.18-1.81.15-1.9-.21-1.9-.21h0ZM11.93,13.3c.35,0,1.9.2,1.9.2-.81-1.05-1.39-1.23-1.9-1.23-.81.01-1.58.34-2.14.92-.57.58-.88,1.35-.88,2.16s.32,1.58.88,2.16c.57.58,1.34.9,2.14.92.41.03.82-.07,1.16-.29.34-.22.61-.55.74-.94,0,0-.32.35-1.93.31-.26-.01-.51-.08-.74-.19-.23-.11-.43-.27-.6-.47-.17-.19-.29-.42-.37-.66s-.1-.5-.08-.76c0-1.13.69-2.12,1.8-2.12Z"/></g>',
  unifyPos:'<g opacity=".8"><path d="M16.25,16.86c.34,0,.52-.25.52-.6s-.18-.65-.52-.65h-3.75c-.17,0-.32.07-.44.18-.12.12-.18.28-.18.44s.07.32.18.44c.12.12.28.18.44.18h3.75ZM15,18.11c.15.4.42.73.78.96.36.23.78.33,1.2.29.82-.02,1.59-.36,2.16-.95.57-.59.87-1.38.86-2.2.02-.82-.29-1.61-.86-2.2-.57-.59-1.34-.93-2.16-.95-.9,0-1.09-.1-1.98,1.29l1.98-.24c-.25,0,.38-.03,0,0,1.11,0,1.83.95,1.83,2.11.02.26-.02.51-.1.76-.08.24-.21.47-.38.66-.17.19-.38.35-.61.46-.23.11-.48.18-.74.2-1.81.15-1.98-.2-1.98-.2ZM11.79,14.15c.35,0,1.96.21,1.96.21-.79-1.4-1.06-1.26-1.96-1.26-.82.02-1.59.36-2.16.95-.57.59-.88,1.38-.86,2.2-.02.82.29,1.61.86,2.2.57.59,1.34.93,2.16.95.42.03.84-.08,1.19-.31s.62-.57.77-.97c0,0-.38.38-1.98.34-1.11-.03-1.78-.97-1.78-2.12s.69-2.17,1.8-2.17Z"/><path d="M9.53.88c-.08-.09-.19-.16-.3-.2-.11-.05-.23-.07-.35-.07s-.24.02-.35.07c-.11.05-.21.12-.3.2-.17.18-.27.42-.27.67s.1.49.27.67l.22.22-3.48,3.56c-.29-.19-2.36-1.16-3.04-.44-.5.62.52,2.3,2.17,4L.18,13.56c-.12.12-.18.28-.18.44s.06.33.18.44c.06.06.12.1.2.14.07.03.16.05.24.05s.16-.02.24-.05c.07-.03.14-.08.2-.14l3.91-4c1.66,1.69,3.31,2.74,3.91,2.22.7-.7-.25-2.81-.44-3.11l3.48-3.56.22.22c.08.09.19.16.3.2.11.05.23.07.35.07s.24-.02.35-.07c.11-.05.21-.12.3-.2.17-.18.27-.42.27-.67s-.1-.49-.27-.67L9.53.88Z" fill-rule="evenodd"/></g>',
  unifyFx:'<g opacity=".8"><path d="M.09,6.23s-.03,0-.04-.01c-.01,0-.02-.02-.03-.03,0-.01-.01-.03-.02-.04,0-.01,0-.03,0-.04l.29-1.23c.02-.07.05-.11.13-.11l2.25-.04.11-.45c.57-2.6,1.9-3.71,3.74-3.71.35-.01.69.04,1.02.16.03.01.06.04.07.07s.01.06,0,.1l-.31,1.42c-.02.07-.05.13-.12.11-.21-.06-.43-.09-.64-.09-.63,0-1.31.21-1.65,1.81l-.14.59h3.19c.05,0,.09.02.07.11l-.18,1.29s-.02.05-.04.07c-.02.02-.04.03-.07.04l-3.3.03c-.7,3.44-1.89,9.12-2.26,10.29-.04.11-.07.14-.18.14-.56.07-1.64.07-1.78.08-.07,0-.11-.05-.09-.14.41-1.33,1.97-9.06,2.24-10.37l-2.25-.03Z" fill-rule="evenodd"/><path d="M10.26,10.19l.49,1.27h2.1c-.39-.86-.81-1.8-1.08-2.43.9-1.04,2.62-3.16,3.35-4.09.01-.01.02-.02.03-.04,0-.02,0-.03,0-.05s-.02-.03-.03-.04c-.01,0-.03-.01-.05-.01h-1.93s-.07,0-.1.03c-.03.02-.06.05-.07.08,0,0-.02,0-2.25,3.02l-1.12-3.03c-.02-.07-.04-.09-.12-.09h-1.95c-.07,0-.12.05-.09.12l1.74,4.05c-.97,1.16-2.1,2.4-3.1,3.69-.05.07-.02.14.05.14h2.07c.12-.02.16-.05.18-.11.73-.97,1.15-1.53,1.89-2.51Z" fill-rule="evenodd"/><path d="M16.02,16.77c.17.01.35-.05.48-.16.13-.11.22-.28.23-.45-.01-.19-.09-.36-.22-.49-.13-.13-.31-.21-.49-.22h-3.98c-.36,0-.54.36-.54.72s.18.61.54.61h3.98ZM14.76,18.12c.14.41.42.76.79,1,.37.24.8.34,1.23.31.86-.01,1.67-.36,2.28-.97.6-.61.94-1.43.94-2.29s-.34-1.68-.94-2.29c-.6-.61-1.42-.96-2.28-.97-.68,0-1.21.19-2.02,1.31l2.02-.22c-.27,0,.4-.03,0,0,.27,0,.54.07.79.19.25.12.47.28.65.49.18.2.32.44.41.7.09.26.12.54.1.81.02.27-.02.54-.11.8-.09.25-.23.49-.41.69s-.4.36-.64.48-.51.18-.78.19c-1.92.16-2.02-.22-2.02-.22ZM11.43,13.99c.37,0,2.02.22,2.02.22-.86-1.11-1.47-1.31-2.02-1.31-.86.01-1.67.36-2.28.97-.6.61-.94,1.43-.94,2.29s.34,1.68.94,2.29c.6.61,1.42.96,2.28.97.43.03.87-.07,1.23-.31.37-.24.64-.59.79-.99,0,0-.34.37-2.05.32-.27-.01-.54-.08-.78-.2-.24-.12-.46-.29-.64-.49-.18-.21-.31-.45-.39-.71s-.11-.53-.08-.8c0-1.2.73-2.25,1.92-2.25Z"/></g>',
  alignLeft:'<path d="M.71,17.86c-.39,0-.71.32-.71.71s.32.71.71.71h14.29c.39,0,.71-.32.71-.71s-.32-.71-.71-.71H.71ZM.71,15c-.39,0-.71.32-.71.71s.32.71.71.71h18.57c.39,0,.71-.32.71-.71s-.32-.71-.71-.71H.71ZM.71,12.14c-.39,0-.71.32-.71.71s.32.71.71.71h12.86c.39,0,.71-.32.71-.71s-.32-.71-.71-.71H.71ZM.71,9.29c-.39,0-.71.32-.71.71s.32.71.71.71h18.57c.39,0,.71-.32.71-.71s-.32-.71-.71-.71H.71ZM.71,6.43c-.39,0-.71.32-.71.71s.32.71.71.71h17.14c.39,0,.71-.32.71-.71s-.32-.71-.71-.71H.71ZM.71,3.57c-.39,0-.71.32-.71.71s.32.71.71.71h12.86c.39,0,.71-.32.71-.71s-.32-.71-.71-.71H.71ZM.71.71c-.39,0-.71.32-.71.71s.32.71.71.71h17.14c.39,0,.71-.32.71-.71s-.32-.71-.71-.71H.71Z" fill-rule="evenodd"/>',
  alignCenter:'<path d="M3.57,17.86c-.39,0-.71.32-.71.71s.32.71.71.71h12.86c.39,0,.71-.32.71-.71s-.32-.71-.71-.71H3.57ZM.71,15c-.39,0-.71.32-.71.71s.32.71.71.71h18.57c.39,0,.71-.32.71-.71s-.32-.71-.71-.71H.71ZM5,12.14c-.39,0-.71.32-.71.71s.32.71.71.71h10c.39,0,.71-.32.71-.71s-.32-.71-.71-.71H5ZM.71,9.29c-.39,0-.71.32-.71.71s.32.71.71.71h18.57c.39,0,.71-.32.71-.71s-.32-.71-.71-.71H.71ZM.71,6.43c-.39,0-.71.32-.71.71s.32.71.71.71h18.57c.39,0,.71-.32.71-.71s-.32-.71-.71-.71H.71ZM3.57,3.57c-.39,0-.71.32-.71.71s.32.71.71.71h12.86c.39,0,.71-.32.71-.71s-.32-.71-.71-.71H3.57ZM2.14.71c-.39,0-.71.32-.71.71s.32.71.71.71h15.71c.39,0,.71-.32.71-.71s-.32-.71-.71-.71H2.14Z" fill-rule="evenodd"/>',
  alignRight:'<path d="M20,18.57c0-.39-.32-.71-.71-.71H5c-.39,0-.71.32-.71.71s.32.71.71.71h14.29c.39,0,.71-.32.71-.71ZM20,15.71c0-.39-.32-.71-.71-.71H.71c-.39,0-.71.32-.71.71s.32.71.71.71h18.57c.39,0,.71-.32.71-.71ZM20,12.86c0-.39-.32-.71-.71-.71H6.43c-.39,0-.71.32-.71.71s.32.71.71.71h12.86c.39,0,.71-.32.71-.71ZM20,10c0-.39-.32-.71-.71-.71H.71c-.39,0-.71.32-.71.71s.32.71.71.71h18.57c.39,0,.71-.32.71-.71ZM20,7.14c0-.39-.32-.71-.71-.71H2.14c-.39,0-.71.32-.71.71s.32.71.71.71h17.14c.39,0,.71-.32.71-.71ZM20,4.29c0-.39-.32-.71-.71-.71H6.43c-.39,0-.71.32-.71.71s.32.71.71.71h12.86c.39,0,.71-.32.71-.71ZM20,1.43c0-.39-.32-.71-.71-.71H2.14c-.39,0-.71.32-.71.71s.32.71.71.71h17.14c.39,0,.71-.32.71-.71Z" fill-rule="evenodd"/>',
  justifyLeft:'<path d="M.71,17.86c-.39,0-.71.32-.71.71s.32.71.71.71h12.86c.39,0,.71-.32.71-.71s-.32-.71-.71-.71H.71ZM.71,15c-.39,0-.71.32-.71.71s.32.71.71.71h18.57c.39,0,.71-.32.71-.71s-.32-.71-.71-.71H.71ZM.71,12.14c-.39,0-.71.32-.71.71s.32.71.71.71h18.57c.39,0,.71-.32.71-.71s-.32-.71-.71-.71H.71ZM.71,9.29c-.39,0-.71.32-.71.71s.32.71.71.71h18.57c.39,0,.71-.32.71-.71s-.32-.71-.71-.71H.71ZM.71,6.43c-.39,0-.71.32-.71.71s.32.71.71.71h18.57c.39,0,.71-.32.71-.71s-.32-.71-.71-.71H.71ZM.71,3.57c-.39,0-.71.32-.71.71s.32.71.71.71h18.57c.39,0,.71-.32.71-.71s-.32-.71-.71-.71H.71ZM.71.71c-.39,0-.71.32-.71.71s.32.71.71.71h18.57c.39,0,.71-.32.71-.71s-.32-.71-.71-.71H.71Z" fill-rule="evenodd"/>',
  justifyCenter:'<path d="M3.57,17.86c-.39,0-.71.32-.71.71s.32.71.71.71h12.86c.39,0,.71-.32.71-.71s-.32-.71-.71-.71H3.57ZM.71,15c-.39,0-.71.32-.71.71s.32.71.71.71h18.57c.39,0,.71-.32.71-.71s-.32-.71-.71-.71H.71ZM.71,12.14c-.39,0-.71.32-.71.71s.32.71.71.71h18.57c.39,0,.71-.32.71-.71s-.32-.71-.71-.71H.71ZM.71,9.29c-.39,0-.71.32-.71.71s.32.71.71.71h18.57c.39,0,.71-.32.71-.71s-.32-.71-.71-.71H.71ZM.71,6.43c-.39,0-.71.32-.71.71s.32.71.71.71h18.57c.39,0,.71-.32.71-.71s-.32-.71-.71-.71H.71ZM.71,3.57c-.39,0-.71.32-.71.71s.32.71.71.71h18.57c.39,0,.71-.32.71-.71s-.32-.71-.71-.71H.71ZM.71.71c-.39,0-.71.32-.71.71s.32.71.71.71h18.57c.39,0,.71-.32.71-.71s-.32-.71-.71-.71H.71Z" fill-rule="evenodd"/>',
  justifyRight:'<path d="M6.43,17.86c-.39,0-.71.32-.71.71s.32.71.71.71h12.86c.39,0,.71-.32.71-.71s-.32-.71-.71-.71H6.43ZM.71,15c-.39,0-.71.32-.71.71s.32.71.71.71h18.57c.39,0,.71-.32.71-.71s-.32-.71-.71-.71H.71ZM.71,12.14c-.39,0-.71.32-.71.71s.32.71.71.71h18.57c.39,0,.71-.32.71-.71s-.32-.71-.71-.71H.71ZM.71,9.29c-.39,0-.71.32-.71.71s.32.71.71.71h18.57c.39,0,.71-.32.71-.71s-.32-.71-.71-.71H.71ZM.71,6.43c-.39,0-.71.32-.71.71s.32.71.71.71h18.57c.39,0,.71-.32.71-.71s-.32-.71-.71-.71H.71ZM.71,3.57c-.39,0-.71.32-.71.71s.32.71.71.71h18.57c.39,0,.71-.32.71-.71s-.32-.71-.71-.71H.71ZM.71.71c-.39,0-.71.32-.71.71s.32.71.71.71h18.57c.39,0,.71-.32.71-.71s-.32-.71-.71-.71H.71Z" fill-rule="evenodd"/>',
  justifyAll:'<path d="M.71,17.86c-.39,0-.71.32-.71.71s.32.71.71.71h18.57c.39,0,.71-.32.71-.71s-.32-.71-.71-.71H.71ZM.71,15c-.39,0-.71.32-.71.71s.32.71.71.71h18.57c.39,0,.71-.32.71-.71s-.32-.71-.71-.71H.71ZM.71,12.14c-.39,0-.71.32-.71.71s.32.71.71.71h18.57c.39,0,.71-.32.71-.71s-.32-.71-.71-.71H.71ZM.71,9.29c-.39,0-.71.32-.71.71s.32.71.71.71h18.57c.39,0,.71-.32.71-.71s-.32-.71-.71-.71H.71ZM.71,6.43c-.39,0-.71.32-.71.71s.32.71.71.71h18.57c.39,0,.71-.32.71-.71s-.32-.71-.71-.71H.71ZM.71,3.57c-.39,0-.71.32-.71.71s.32.71.71.71h18.57c.39,0,.71-.32.71-.71s-.32-.71-.71-.71H.71ZM.71.71c-.39,0-.71.32-.71.71s.32.71.71.71h18.57c.39,0,.71-.32.71-.71s-.32-.71-.71-.71H.71Z" fill-rule="evenodd"/>',
  brushSettings:'<path d="M19,1.42c-.57-.48-1.29-.7-2.04-.64-.74.07-1.42.42-1.89.99-.04.05-5.45,6.52-7.25,8.68-.37.02-.75.07-1.13.18-2.14.59-2.91,2.42-3.59,4.03-.54,1.28-1.06,2.49-2.17,3.1-.31.17-.48.52-.41.86.06.35.34.61.69.66,1.01.13,2.14.23,3.27.23,2.34,0,4.71-.4,6.2-1.73,1-.89,1.5-2.1,1.48-3.58,0-.07-.02-.13-.03-.2l1.31-1.56c2.28-2.73,5.83-6.98,5.91-7.07.99-1.18.83-2.95-.35-3.93ZM9.6,16.56c-1.14,1.02-3.36,1.46-6.35,1.28.6-.78.99-1.7,1.34-2.55.62-1.46,1.15-2.71,2.53-3.1.95-.26,1.88-.12,2.55.38.54.41.86,1,.87,1.64.01,1-.29,1.77-.94,2.35ZM18.11,4.31c-.05.05-3.62,4.34-5.91,7.08l-.69.82c-.24-.35-.51-.67-.86-.93-.3-.22-.62-.39-.96-.52,2.18-2.61,6.56-7.85,6.63-7.93.2-.24.48-.39.79-.41.32-.02.61.07.85.27.49.41.56,1.15.15,1.64Z"/><path d="M1.46,12.92c.16,0,.32-.05.46-.14.37-.25.46-.76.21-1.13-.42-.61-.87-2.58,0-4.39.07-.14.15-.28.23-.42.13-.04.25-.1.35-.2.86,1.08,2.16,1.54,3.27,1.54.12,0,.23,0,.34-.01,1.07-.1,1.86-.63,2.12-1.42.29-.87.09-1.72-.55-2.36-.89-.88-2.55-1.22-3.86-.77-.34.11-.67.27-.98.47-.37-.8-.62-1.73-.45-2.63.09-.44-.2-.87-.64-.95-.43-.09-.87.2-.95.64-.23,1.2.02,2.53.71,3.9-.08.05-.15.1-.21.17-.34.41-.62.85-.85,1.32-1.14,2.37-.62,4.94.12,6.02.16.23.41.35.67.35ZM4.56,5.17c.73-.25,1.74-.07,2.2.39.2.2.25.41.15.69-.04.11-.29.27-.73.31-.74.08-1.73-.24-2.29-1.05.22-.14.45-.26.68-.33Z"/>',
  bulletList:'<path d="M6.63,2.33v.67c0,.18.15.33.33.33h12.67c.18,0,.33-.15.33-.33v-.67c0-.18-.15-.33-.33-.33H6.97c-.18,0-.33.15-.33.33Z" fill-rule="evenodd"/><path d="M6.63,6.33v.67c0,.18.15.33.33.33h11.33c.18,0,.33-.15.33-.33v-.67c0-.18-.15-.33-.33-.33H6.97c-.18,0-.33.15-.33.33Z" fill-rule="evenodd"/><path d="M6.63,13v.67c0,.18.15.33.33.33h12.67c.18,0,.33-.15.33-.33v-.67c0-.18-.15-.33-.33-.33H6.97c-.18,0-.33.15-.33.33Z" fill-rule="evenodd"/><path d="M6.63,17v.67c0,.18.15.33.33.33h11.33c.18,0,.33-.15.33-.33v-.67c0-.18-.15-.33-.33-.33H6.97c-.18,0-.33.15-.33.33Z" fill-rule="evenodd"/><path d="M2.63,17.93c1.44,0,2.6-1.16,2.6-2.6s-1.16-2.6-2.6-2.6S.03,13.9.03,15.33s1.16,2.6,2.6,2.6Z"/><path d="M2.63,7.27c1.44,0,2.6-1.16,2.6-2.6s-1.16-2.6-2.6-2.6S.03,3.23.03,4.67s1.16,2.6,2.6,2.6Z"/>',
  numberList:'<path d="M6.42,2.19v.68c0,.19.15.34.34.34h12.9c.19,0,.34-.15.34-.34v-.68c0-.19-.15-.34-.34-.34H6.76c-.19,0-.34.15-.34.34Z" fill-rule="evenodd"/><path d="M6.42,6.27v.68c0,.19.15.34.34.34h11.54c.19,0,.34-.15.34-.34v-.68c0-.19-.15-.34-.34-.34H6.76c-.19,0-.34.15-.34.34Z" fill-rule="evenodd"/><path d="M6.42,13.06v.68c0,.19.15.34.34.34h12.9c.19,0,.34-.15.34-.34v-.68c0-.19-.15-.34-.34-.34H6.76c-.19,0-.34.15-.34.34Z" fill-rule="evenodd"/><path d="M6.42,17.13v.68c0,.19.15.34.34.34h11.54c.19,0,.34-.15.34-.34v-.68c0-.19-.15-.34-.34-.34H6.76c-.19,0-.34.15-.34.34Z" fill-rule="evenodd"/><path d="M2.46,8.64c-.07,0-.1-.03-.1-.09V2.12c-.4.21-.82.36-1.26.45-.07.01-.1,0-.1-.08v-1.09c0-.06.01-.09.07-.1.6-.16,1.16-.42,1.68-.76.05-.04.12-.05.18-.05h.7s.06.03.06.09v7.97c0,.06-.02.09-.07.09h-1.16Z" fill-rule="evenodd"/><path d="M.08,19.5c-.08,0-.08-.04-.08-.1v-.85c0-.08,0-.11.05-.15.68-.54,1.32-1.12,1.94-1.72,1.18-1.17,1.95-2.16,1.95-2.8,0-.82-.46-1.35-1.52-1.32-.77.08-1.51.32-2.17.71-.06.04-.09.01-.09-.05v-1.06c0-.05.02-.11.06-.14.74-.4,1.57-.62,2.41-.66,1.31-.08,2.44.93,2.52,2.24,0,.11,0,.22,0,.33,0,.95-.65,1.89-1.65,2.93-.45.49-.93.95-1.45,1.37.44-.04.89-.04,1.72-.04h1.59c.08,0,.11.02.09.09l-.25,1.14c-.02.06-.05.09-.12.09H.08Z" fill-rule="evenodd"/>',
  eyedrop:'<g><g><path d="M16.56,1.12A2,2,0,0,1,18,1.7l.31.32a2,2,0,0,1,0,2.84h0L15.77,7.39l.79.79a.56.56,0,0,1,0,.79l-1.88,1.87a.56.56,0,0,1-.79,0l-.39-.39-7.07,7A2.3,2.3,0,0,1,4.87,18h-.3c-1,0-.73,1.12-1.81,1.12H.85V17.24c0-1.12,1.21-.78,1.12-1.93a2.31,2.31,0,0,1,.56-1.74l7-7.07-.39-.39a.56.56,0,0,1,0-.79L11,3.44a.56.56,0,0,1,.79,0l.79.79L15.14,1.7A2,2,0,0,1,16.56,1.12Zm0-1.12a3.1,3.1,0,0,0-2.21.92L12.61,2.65a1.68,1.68,0,0,0-2.37,0L8.37,4.53A1.69,1.69,0,0,0,8,6.44l-6.3,6.34a3.39,3.39,0,0,0-.89,2.56l0,0A1.94,1.94,0,0,0,0,17.19a7.45,7.45,0,0,0,.53,2.33,7.3,7.3,0,0,0,2.3.46,1.85,1.85,0,0,0,1.77-.78l0-.05h.21a3.35,3.35,0,0,0,2.35-.89L13.56,12a1.69,1.69,0,0,0,1.91-.33l1.88-1.88a1.67,1.67,0,0,0,0-2.36h0l1.73-1.74a3.13,3.13,0,0,0,0-4.42h0L18.77.92A3.12,3.12,0,0,0,16.56,0Z" opacity="0.649999976158142"/><path d="M18.29,2,18,1.7a2,2,0,0,0-2.84,0L12.61,4.23l-.79-.79a.56.56,0,0,0-.79,0L9.16,5.32a.56.56,0,0,0,0,.79l.39.39-7,7.07A2.31,2.31,0,0,0,2,15.31c.09,1.15-1.12.81-1.12,1.93v1.91H2.76c1.12,0,.78-1.21,1.93-1.12a2.31,2.31,0,0,0,1.74-.56l7.07-7,.39.39a.56.56,0,0,0,.79,0L16.56,9a.56.56,0,0,0,0-.79l-.79-.79,2.52-2.53a2,2,0,0,0,0-2.84Z"/><path d="M5.64,16.68a1.3,1.3,0,0,1-1.21.26,1.07,1.07,0,0,0-1.11.67c-.23.68-1.15,1.07-1.57.64s0-1.31.64-1.57a1.11,1.11,0,0,0,.67-1.11,1.31,1.31,0,0,1,.26-1.22l7-7.06,2.37,2.37Z" opacity="0.899999976158142"/></g></g>',
  baseline:'<path d="M11.67,14H.33c-.18,0-.33.15-.33.33v.67c0,.18.15.33.33.33h11.33c.18,0,.33-.15.33-.33v-.67c0-.18-.15-.33-.33-.33Z"/><path d="M19.67,8.67h-7.33c-.18,0-.33.15-.33.33v.67c0,.18.15.33.33.33h7.33c.18,0,.33-.15.33-.33v-.67c0-.18-.15-.33-.33-.33Z"/><path d="M13.7,15.33h2.3v3.67c0,.09.04.17.1.24s.15.1.24.1h.67c.09,0,.17-.04.24-.1s.1-.15.1-.24v-3.67h2.32c.06,0,.13-.02.18-.05.05-.03.1-.08.12-.14.03-.06.04-.12.03-.18,0-.06-.03-.12-.07-.17l-3.25-3.45-3.22,3.45s-.07.11-.07.17c0,.06,0,.13.03.18.03.06.07.11.12.14.05.03.12.05.18.05Z" fill-rule="evenodd"/><path d="M10.51,12.67h.99c.06,0,.11-.01.16-.04.05-.03.09-.06.12-.11.03-.05.05-.1.05-.15,0-.06,0-.11-.03-.16L7,.93c-.03-.08-.09-.14-.16-.19-.07-.05-.15-.07-.23-.07h-1.12c-.08,0-.17.02-.24.07-.07.05-.12.11-.16.19L.2,12.2c-.02.05-.03.11-.03.16,0,.06.02.11.05.15.03.05.07.08.12.11.05.03.1.04.16.04h.98c.07,0,.13-.02.19-.06.06-.04.1-.09.12-.15l1.53-3.79h5.33l1.53,3.8c.03.06.07.11.12.15.05.04.12.06.18.06ZM6,2l2.22,5.33H3.81l2.19-5.33Z" fill-rule="evenodd"/><path d="M15.93,7.33c.9,0,1.79-.17,2.62-.51.04-.01.07-.04.09-.07.02-.03.03-.07.03-.11-.03-.22-.04-.44-.04-.66v-2.69c0-1.58-.94-2.49-2.57-2.49-.65,0-1.3.11-1.91.34-.03.01-.06.04-.08.06-.02.03-.03.06-.03.09v.92c0,.13.13.18.26.09.44-.29.97-.43,1.49-.4,1.45,0,1.52.95,1.52,1.13v.31l-.16-.02c-.12-.01-.43-.02-.83-.02-1.83,0-2.93.73-2.93,1.97s.95,2.04,2.53,2.04ZM16.42,4.35c.26,0,.51.01.77.04l.16.03v1.7l-.13.05c-.33.12-.67.18-1.02.17-1.34,0-1.57-.52-1.57-1s.38-1,1.79-1h0Z" fill-rule="evenodd"/>',
  kerning:'<path d="M19.56,16.49h-5.59v-2.06c0-.06-.02-.12-.05-.16-.03-.05-.08-.09-.13-.11-.05-.02-.11-.03-.17-.02-.06.01-.11.04-.15.08l-3.03,2.85,3.03,2.83s.09.07.15.08c.06.01.12,0,.17-.02.05-.02.1-.06.13-.11.03-.05.05-.11.05-.16v-2.03h5.59c.08,0,.15-.03.21-.09.06-.06.09-.13.09-.21v-.58c0-.08-.03-.15-.09-.21s-.13-.09-.21-.09Z" fill-rule="evenodd"/><path d="M16.84,8.25l-1.97-4.23-1.86,4.23h3.84ZM12.66,9.25s-.52,1.81-.66,2.23c-.13.5-.06,1.02.2,1.46l-2.2.02S14.05,2.37,14.07,2.37h2.14l3.79,10.59-2.51-.04c.19-.23.31-.5.35-.79.04-.29,0-.59-.12-.86-.26-.69-.67-2.03-.67-2.03h-4.39ZM4.42,10.62s2.35-5.78,2.58-6.28c.24-.5-.06-1.94-.06-1.94l2.02.02s-2.65,6.38-3.31,7.85c-1.01,2.25-.86,2.69-.86,2.69l-1.06-.02L0,2.37h2.43c-.26.33-.41.72-.45,1.12.03.53,2.44,7.12,2.44,7.12Z" fill-rule="evenodd"/><path d="M12.06.02l-6.47,15.29h1.18L13.24.02h-1.18Z" fill-rule="evenodd"/>',
  tracking:'<path d="M15.03,7.23l-1.47-3.33-1.34,3.33h2.81ZM0,.84v11.67c0,.07.03.14.08.2.05.05.12.08.2.08h19.44c.07,0,.14-.03.2-.08s.08-.12.08-.2V.84c0-.07-.03-.14-.08-.2-.05-.05-.12-.08-.2-.08H.28c-.07,0-.14.03-.2.08-.05.05-.08.12-.08.2ZM11.88,8.34s-.32,1.36-.47,1.79c-.07.26-.08.53-.04.79.04.26.13.52.27.75h-2.62S12.72,1.67,12.74,1.67h2.32l3.83,10h-3.33c.2-.23.33-.52.37-.83.04-.31,0-.62-.13-.9-.28-.72-.52-1.61-.52-1.61h-3.4ZM6.48,9.01s1.99-4.75,2.24-5.28-.07-2.03-.07-2.03l2.46-.03-4.33,10h-1.41L1.11,1.67l3.34.03c-.28.33-.45.74-.48,1.17.04.56,2.52,6.14,2.52,6.14Z" fill-rule="evenodd"/><path d="M0,16.67l2.86,2.67s.09.07.14.08c.05.01.11,0,.16-.02s.09-.06.12-.1c.03-.05.05-.1.05-.15v-1.92h13.33v1.94c0,.05.02.1.04.15.03.04.07.08.12.1.05.02.1.03.15.02.05,0,.1-.03.14-.06l2.88-2.7-2.88-2.69s-.09-.06-.14-.06c-.05,0-.11,0-.15.02-.05.02-.09.06-.12.1-.03.04-.04.1-.04.15v1.92H3.33v-1.94c0-.06-.02-.11-.05-.15-.03-.05-.07-.08-.12-.1-.05-.02-.11-.03-.16-.02-.05.01-.1.04-.14.08l-2.86,2.69Z" fill-rule="evenodd"/>',
  leading:'<path d="M19.22,8.24h-2.06L13.73.18c-.02-.05-.06-.1-.11-.13C13.57.02,13.52,0,13.46,0h-.77c-.06,0-.11.02-.16.05-.05.03-.09.08-.11.13l-3.49,8.06h-2.06c-.08,0-.15.03-.21.09-.06.06-.09.13-.09.21v.59c0,.08.03.15.09.21.06.06.13.09.21.09h12.35c.08,0,.15-.03.21-.09.06-.06.09-.13.09-.21v-.59c0-.08-.03-.15-.09-.21-.06-.06-.13-.09-.21-.09ZM13.04.92l1.58,3.79h-3.14l1.56-3.79ZM10.1,8.24l.96-2.35h3.94l.98,2.35h-5.88Z" fill-rule="evenodd"/><path d="M19.22,18.82h-2.06l-3.43-8.06c-.02-.05-.06-.1-.11-.13-.05-.03-.1-.05-.16-.05h-.77c-.06,0-.11.02-.16.05-.05.03-.09.08-.11.13l-3.49,8.06h-2.06c-.08,0-.15.03-.21.09-.06.06-.09.13-.09.21v.59c0,.08.03.15.09.21.06.06.13.09.21.09h12.35c.08,0,.15-.03.21-.09s.09-.13.09-.21v-.59c0-.08-.03-.15-.09-.21s-.13-.09-.21-.09ZM13.04,11.51l1.58,3.79h-3.14l1.56-3.79ZM10.1,18.82l.96-2.35h3.94l.98,2.35h-5.88Z" fill-rule="evenodd"/><path d="M6.48,16.47h-2.26v-4.71h2.23c.06,0,.12-.02.16-.05.05-.03.09-.08.11-.13s.03-.11.02-.17c-.01-.06-.04-.11-.08-.15l-3.03-3.03-3.03,3.03s-.07.09-.08.15c-.01.06,0,.12.02.17.02.05.06.1.11.13.05.03.11.05.16.05h2.23v4.71H.78c-.06,0-.11.02-.16.05-.05.03-.08.07-.11.12-.02.05-.03.11-.03.16,0,.06.03.11.07.15l3.08,3.05,3.07-3.05s.06-.1.07-.15c0-.06,0-.11-.03-.16-.02-.05-.06-.09-.11-.12-.05-.03-.1-.05-.16-.05Z" fill-rule="evenodd"/>',
  vertScale:'<path d="M2.77,17.78l2.67-2.86s.07-.09.08-.14c.01-.05,0-.11-.02-.16-.02-.05-.06-.09-.1-.12-.05-.03-.1-.05-.15-.05h-1.92V5.55h1.94c.05,0,.1-.02.15-.04.04-.03.08-.07.1-.12.02-.05.03-.1.02-.15,0-.05-.03-.1-.06-.14l-2.71-2.88L.08,5.1s-.06.09-.06.14c0,.05,0,.11.02.15.02.05.06.09.1.12.04.03.1.04.15.04h1.92v8.89H.28c-.06,0-.11.02-.15.05-.05.03-.08.07-.1.12-.02.05-.03.11-.02.16.01.05.04.1.08.14l2.69,2.86Z" fill-rule="evenodd"/><path d="M7.22,2.22c-.15,0-.29.06-.39.16-.1.1-.16.25-.16.39v3.33c0,.15.06.29.16.39.1.1.25.16.39.16h1.11c.15,0,.29-.06.39-.16.1-.1.16-.25.16-.39v-1.67h3.33v11.12h-1.67c-.15,0-.29.06-.39.16-.1.1-.16.25-.16.39v1.11c0,.15.06.29.16.39.1.1.25.16.39.16h5.56c.15,0,.29-.06.39-.16.1-.1.16-.25.16-.39v-1.11c0-.15-.06-.29-.16-.39-.1-.1-.25-.16-.39-.16h-1.67V4.44h3.33v1.67c0,.15.06.29.16.39.1.1.25.16.39.16h1.11c.15,0,.29-.06.39-.16.1-.1.16-.25.16-.39v-3.33c0-.15-.06-.29-.16-.39-.1-.1-.25-.16-.39-.16H7.22Z" fill-rule="evenodd"/>',
  horScale:'<path d="M0,17.06l3.03,2.83s.09.07.15.08c.06.01.12,0,.17-.02s.1-.06.13-.11c.03-.05.05-.11.05-.16v-2.03h12.94v2.05c0,.06.02.11.05.16.03.05.07.08.12.11.05.02.11.03.16.03.06,0,.11-.03.15-.07l3.05-2.86-3.05-2.84s-.1-.06-.15-.07c-.06,0-.11,0-.16.03-.05.02-.09.06-.12.11-.03.05-.05.1-.05.16v2.03H3.53v-2.05c0-.06-.02-.12-.05-.16-.03-.05-.08-.09-.13-.11-.05-.02-.11-.03-.17-.02-.06.01-.11.04-.15.08l-3.03,2.85Z" fill-rule="evenodd"/><path d="M2.94,0c-.16,0-.31.06-.42.17-.11.11-.17.26-.17.42v3.53c0,.16.06.31.17.42.11.11.26.17.42.17h1.18c.16,0,.31-.06.42-.17.11-.11.17-.26.17-.42v-1.76h3.53v9.41h-1.76c-.16,0-.31.06-.42.17-.11.11-.17.26-.17.42v1.18c0,.16.06.31.17.42.11.11.26.17.42.17h7.06c.16,0,.31-.06.42-.17.11-.11.17-.26.17-.42v-1.18c0-.16-.06-.31-.17-.42-.11-.11-.26-.17-.42-.17h-1.76V2.36h3.53v1.76c0,.16.06.31.17.42.11.11.26.17.42.17h1.18c.16,0,.31-.06.42-.17.11-.11.17-.26.17-.42V.59c0-.16-.06-.31-.17-.42-.11-.11-.26-.17-.42-.17H2.94Z" fill-rule="evenodd"/>',
  sub:'<path d="M15,1.54c.1,0,.2.04.27.11.07.07.11.17.11.27v2.31c0,.1-.04.2-.11.27-.07.07-.17.11-.27.11h-.77c-.1,0-.2-.04-.27-.11-.07-.07-.11-.17-.11-.27v-1.15h-4.62v12.31h1.15c.1,0,.2.04.27.11.07.07.11.17.11.27v.77c0,.1-.04.2-.11.27-.07.07-.17.11-.27.11h-5.38c-.1,0-.2-.04-.27-.11-.07-.07-.11-.17-.11-.27v-.77c0-.1.04-.2.11-.27.07-.07.17-.11.27-.11h1.15V3.08H1.54v1.13c0,.1-.04.2-.11.27-.07.07-.17.11-.27.11H.38c-.1,0-.2-.04-.27-.11-.07-.07-.11-.17-.11-.27V1.92c0-.1.04-.2.11-.27.07-.07.17-.11.27-.11h14.62Z" fill-rule="evenodd"/><path d="M15.38,12.69v.62c0,.1.04.2.11.27.07.07.17.11.27.11h1.15v3.22h-1.15c-.1,0-.2.04-.27.11s-.11.17-.11.27v.77c0,.1.04.2.11.27s.17.11.27.11h3.85c.1,0,.2-.04.27-.11s.11-.17.11-.27v-.77c0-.1-.04-.2-.11-.27s-.17-.11-.27-.11h-1.15v-4.23c0-.1-.04-.2-.11-.27s-.17-.11-.27-.11h-2.31c-.1,0-.2.04-.27.11s-.11.17-.11.27Z" fill-rule="evenodd"/>',
  super:'<path d="M13.93,3.57c.09,0,.19.04.25.1.07.07.1.16.1.25v2.14c0,.09-.04.19-.1.25-.07.07-.16.1-.25.1h-.71c-.09,0-.19-.04-.25-.1-.07-.07-.1-.16-.1-.25v-1.07h-4.29v11.43h1.07c.09,0,.19.04.25.1.07.07.1.16.1.25v.71c0,.09-.04.19-.1.25-.07.07-.16.1-.25.1h-5c-.09,0-.19-.04-.25-.1-.07-.07-.1-.16-.1-.25v-.71c0-.09.04-.19.1-.25.07-.07.16-.1.25-.1h1.07V5H1.43v1.05c0,.09-.04.19-.1.25-.07.07-.16.1-.25.1H.36c-.09,0-.19-.04-.25-.1-.07-.07-.1-.16-.1-.25v-2.12c0-.09.04-.19.1-.25.07-.07.16-.1.25-.1h13.57Z" fill-rule="evenodd"/><path d="M15.71,2.5v.58c0,.09.04.19.1.25.07.07.16.1.25.1h1.07v2.99h-1.07c-.09,0-.19.04-.25.1-.07.07-.1.16-.1.25v.71c0,.09.04.19.1.25.07.07.16.1.25.1h3.57c.09,0,.19-.04.25-.1.07-.07.1-.16.1-.25v-.71c0-.09-.04-.19-.1-.25-.07-.07-.16-.1-.25-.1h-1.07v-3.93c0-.09-.04-.19-.1-.25-.07-.07-.16-.1-.25-.1h-2.14c-.09,0-.19.04-.25.1-.07.07-.1.16-.1.25Z" fill-rule="evenodd"/>',
  underline:'<path d="M17.92,0c.11,0,.22.04.29.12.08.08.12.18.12.29v2.5c0,.11-.04.22-.12.29-.08.08-.18.12-.29.12h-.83c-.11,0-.22-.04-.29-.12-.08-.08-.12-.18-.12-.29v-1.25h-5v13.33h1.25c.11,0,.22.04.29.12.08.08.12.18.12.29v.83c0,.11-.04.22-.12.29-.08.08-.18.12-.29.12h-5.83c-.11,0-.22-.04-.29-.12-.08-.08-.12-.18-.12-.29v-.83c0-.11.04-.22.12-.29.08-.08.18-.12.29-.12h1.25V1.67H3.33v1.23c0,.11-.04.22-.12.29-.08.08-.18.12-.29.12h-.83c-.11,0-.22-.04-.29-.12-.08-.08-.12-.18-.12-.29V.42c0-.11.04-.22.12-.29.08-.08.18-.12.29-.12h15.83Z" fill-rule="evenodd"/><path d="M17.92,18.33H2.08c-.23,0-.42.19-.42.42v.83c0,.23.19.42.42.42h15.83c.23,0,.42-.19.42-.42v-.83c0-.23-.19-.42-.42-.42Z"/>',
  strike:'<path d="M18.5,4h1c.13,0,.26-.05.35-.15.09-.09.15-.22.15-.35V.5c0-.13-.05-.26-.15-.35-.09-.09-.22-.15-.35-.15H.5C.37,0,.24.05.15.15c-.09.09-.15.22-.15.35v2.97c0,.13.05.26.15.35.09.09.22.15.35.15h1c.13,0,.26-.05.35-.15.09-.09.15-.22.15-.35v-1.47h6v8H.5c-.13,0-.26.05-.35.15-.09.09-.15.22-.15.35v1c0,.13.05.26.15.35.09.09.22.15.35.15h7.5v6h-1.5c-.13,0-.26.05-.35.15-.09.09-.15.22-.15.35v1c0,.13.05.26.15.35.09.09.22.15.35.15h7c.13,0,.26-.05.35-.15.09-.09.15-.22.15-.35v-1c0-.13-.05-.26-.15-.35-.09-.09-.22-.15-.35-.15h-1.5v-6h7.5c.13,0,.26-.05.35-.15.09-.09.15-.22.15-.35v-1c0-.13-.05-.26-.15-.35-.09-.09-.22-.15-.35-.15h-7.5V2h6v1.5c0,.13.05.26.15.35.09.09.22.15.35.15Z" fill-rule="evenodd"/>',
  swash:'<path d="M2.84,8.33l-2.25,2.17C.21,9.55.01,8.55,0,7.53c-.01-1.14.26-2.26.8-3.26.54-1,1.32-1.85,2.28-2.47C4.8.58,7.73,0,11.89,0c.71,0,1.4.03,1.94.06,1.48.1,2.17.09,2.21.09h1c-.74,1.17-1.25,3.52-1.25,7.07v.75s.07,1.65.07,1.65c.06,2.06.35,4.1.87,6.09.09.55.28,1.07.56,1.55.12.13.27.22.43.28.16.06.34.08.51.06.58-.03,1.15-.19,1.66-.47.06.13.09.26.1.41-.02.15-.09.28-.19.39-.1.11-.23.19-.37.22l-.67.33-3.53,1.53c-.93-1.36-1.13-4.97-1.35-7.63l-1.16.77h-4.81c-.66,1.94-1.93,3.62-3.62,4.79l2.96.14-1.54,1.65L.03,19.52l1.9-1.73,1.43.08c.7-.54,1.26-1.22,1.66-2.01.78-1.63,1.46-3.31,2.05-5.02l.43-1.19c.61-1.84,1.45-3.6,2.51-5.23.85-1.14,1.96-2.07,3.24-2.7-1.56-.3-3.15-.44-4.74-.44-4.25,0-6.38,1.43-6.38,4.29,0,.96.24,1.91.72,2.74ZM13.82,11.6c-.14-1.66-.12-3.02-.12-4.05,0-.53.01-.95.03-1.29l.02-1.68c.04-.86.14-1.71.31-2.55-1.87,1.14-3.41,3.48-4.61,7.01-.34,1.02-.54,1.61-.6,1.76l-.33.81h5.31Z" fill-rule="evenodd"/>',
  beforeSpace:'<path d="M17.19,10h-8.13c-.17,0-.31.14-.31.31v.62c0,.17.14.31.31.31h8.13c.17,0,.31-.14.31-.31v-.62c0-.17-.14-.31-.31-.31Z"/><path d="M19.69,13.75h-10.63c-.17,0-.31.14-.31.31v.62c0,.17.14.31.31.31h10.63c.17,0,.31-.14.31-.31v-.62c0-.17-.14-.31-.31-.31Z"/><path d="M17.19,17.5h-8.13c-.17,0-.31.14-.31.31v.62c0,.17.14.31.31.31h8.13c.17,0,.31-.14.31-.31v-.62c0-.17-.14-.31-.31-.31Z"/><path d="M4.26,1.35s-.1-.06-.16-.07c-.06,0-.12,0-.17.03-.05.03-.1.07-.13.12-.03.05-.05.11-.05.17v2.16H.31c-.08,0-.16.03-.22.09-.06.06-.09.14-.09.22v.62c0,.08.03.16.09.22.06.06.14.09.22.09h3.44v2.18c0,.06.02.12.05.17.03.05.08.09.13.12.05.03.11.03.17.03.06,0,.11-.03.16-.07l3.24-3.04-3.24-3.02Z" fill-rule="evenodd"/><path d="M8.75,1.56v5.62c0,.08.03.16.09.22.06.06.14.09.22.09h10.63c.08,0,.16-.03.22-.09.06-.06.09-.14.09-.22V1.56c0-.08-.03-.16-.09-.22-.06-.06-.14-.09-.22-.09h-10.63c-.08,0-.16.03-.22.09-.06.06-.09.14-.09.22ZM18.75,6.25h-8.75v-3.75h8.75v3.75Z" fill-rule="evenodd"/>',
  afterSpace:'<path d="M17.19,1.25h-8.12c-.17,0-.31.14-.31.31v.62c0,.17.14.31.31.31h8.12c.17,0,.31-.14.31-.31v-.62c0-.17-.14-.31-.31-.31Z"/><path d="M19.69,5h-10.62c-.17,0-.31.14-.31.31v.62c0,.17.14.31.31.31h10.62c.17,0,.31-.14.31-.31v-.62c0-.17-.14-.31-.31-.31Z"/><path d="M17.19,8.75h-8.12c-.17,0-.31.14-.31.31v.62c0,.17.14.31.31.31h8.12c.17,0,.31-.14.31-.31v-.62c0-.17-.14-.31-.31-.31Z"/><path d="M4.26,12.6s-.1-.06-.16-.07-.12,0-.17.03c-.05.03-.1.07-.13.12-.03.05-.05.11-.05.17v2.16H.31c-.08,0-.16.03-.22.09-.06.06-.09.14-.09.22v.62c0,.08.03.16.09.22.06.06.14.09.22.09h3.44v2.18c0,.06.02.12.05.17.03.05.08.09.13.12.05.03.11.03.17.03.06,0,.11-.03.16-.07l3.24-3.04-3.24-3.02Z" fill-rule="evenodd"/><path d="M8.75,12.81v5.62c0,.08.03.16.09.22.06.06.14.09.22.09h10.62c.08,0,.16-.03.22-.09s.09-.14.09-.22v-5.62c0-.08-.03-.16-.09-.22s-.14-.09-.22-.09h-10.62c-.08,0-.16.03-.22.09-.06.06-.09.14-.09.22ZM18.75,17.5h-8.75v-3.75h8.75v3.75Z" fill-rule="evenodd"/>'
};
// Controls not exposed as standalone Photoshop Help icons use their desktop silhouettes.
const PsDrawnIcons = {
  file:'<path d="M3 2h6l4 4v8H3zM9 2v4h4"/>',
  doc:'<path d="M3 2h8l2 2v10H3zM5 6h6M5 8.5h6M5 11h4"/>',
  newFromState:'<path d="M5.5 2h5l2.5 2.8V14H5.5V10m4.8-8v3.1h2.5M1.5 7H8M4.7 3.8v6.4"/>',
  camera:'<path fill="currentColor" fill-rule="evenodd" stroke="none" d="M1.5 5h2.8l1.2-2h4.7l1.4 2h2.9v8.6h-13zM8 6.1a2.9 2.9 0 1 0 0 5.8 2.9 2.9 0 0 0 0-5.8z"/>',
  snap:'<path d="M1 3h14v11H1zM3.5 5.4h3v2.4h-3zm0 4.8h8.5m-3.4-4.7h3.4"/>',
  checkers:'<path d="M2 2h12v12H2z M2 2h4v4H2zm8 0h4v4h-4zM6 6h4v4H6zm-4 4h4v4H2zm8 0h4v4h-4z" fill="currentColor" fill-rule="evenodd" stroke-width=".75"/>',
  noNest:'<path d="M3.4 4.3h8.9v7.8H3.4zM1.5 8h5M5 6.5 6.6 8 5 9.5m9.5-1.5H9.7m1.5-1.5L9.6 8l1.6 1.5" stroke-width="1.25"/>',
  selection:'<circle cx="8" cy="8" r="5.8" stroke-dasharray="1.25 2.2"/>',
  saveSelection:'<path d="M1.8 2.7h12.4v10.6H1.8z"/><circle cx="8" cy="8" r="3.3" stroke-dasharray="1.3 1.5"/>',
  pathsel:'<path d="M2.8 10.7c2-5.6 7.9-5.6 10.4 0"/><path d="M1.1 9h3.5v3.5H1.1zm10.2 0h3.5v3.5h-3.5zm-5-4.8h3.2v3.2H6.3z" fill="currentColor" stroke-width=".5"/>',
  landscape:'<path fill="currentColor" fill-rule="evenodd" stroke="none" d="M.8 2.5h14.4v11H.8zM2.5 4v6.9l3.3-3.4 2.2 2 2.7-3.1 2.8 3.6V4zM4.5 5a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2z"/>',
  shape:'<path d="M3 3h10v10H3z"/><path d="M1.5 1.5h3v3h-3zm10 0h3v3h-3zm-10 10h3v3h-3zm10 0h3v3h-3z" fill="currentColor" stroke="none"/>',
  mountains:'<path fill="currentColor" stroke="none" d="m.3 12.7 4.9-5.8 2.2 2.5 3.4-5.1 5 8.4z"/>',
  smallMountain:'<path d="m3 11.3 3.2-3.7 1.1 1.2 2.7-3.2 3.1 5.7z" fill="currentColor" stroke="none"/>',
  refresh:'<path d="M12.9 6a5.4 5.4 0 1 0 .1 4m-.1-7.7v4.4H8.6"/>',
  dimBox:'<path d="M2 3h12v10H2zM2 1v14M14 1v14" stroke-dasharray="1.2 1.2"/>',
  applyMask:'<path d="M3 2h9v9H3zM5 12h8V5m-8 2 2.1 2.2L11 5"/>',
  folderOpen:'<path fill="currentColor" stroke="none" d="M.8 3.3h5.4l1.3 1.5h6.9v2h-12zM.8 7.7h14.5l-2.4 5.7H2.7z"/>',
  timeline:'<path d="M1.5 3.5h13v9h-13zM3.5 6h7m-5 2.4h7m-9 2.3h6"/>',
  swatchStyle:'<path fill="currentColor" stroke="none" d="M2.5 2.1h11.1v11.8H2.5z"/>',
  flipX:'<path d="M8 1v14" stroke-dasharray="1.2 1.1"/><path d="M1.2 12.5 6.3 4v8.5zm13.5 0L9.6 4v8.5z" fill="currentColor" stroke="none"/>',
  flipY:'<path d="M1 8h14" stroke-dasharray="1.2 1.1"/><path d="M3.5 1.3 12 6.3H3.5zm0 13.4L12 9.7H3.5z" fill="currentColor" stroke="none"/>',
  brushReset:'<path d="M4.7 10.8A4.6 4.6 0 1 1 12 8.7l-1.9 2.6m3.7-.2h-4V7.2M1 14h14"/>',
  applyComp:'<path d="M8 2h4.5l2 2v9H8zM1 8h7m-3-3 3 3-3 3"/>',
  sizeSmall:'<path d="M4.5 10V7.5h7V10M8 7.5v6m-2 0h4"/>',
  sizeLarge:'<path d="M2 5V2h12v3M8 2v12m-3 0h6"/>',
  fauxBold:'<path fill="currentColor" stroke="none" d="M1.8 2.5H14v4h-.9c-.4-2.2-.9-2.8-3.3-2.8V13l1.6.3v.8H4.6v-.8l1.6-.3V3.7c-2.3 0-3 .6-3.4 2.8h-1z"/>',
  fauxItalic:'<path fill="currentColor" stroke="none" d="M4.1 2.5h10.4l-.6 3.3h-.8c.1-1.8-.5-2.3-2.8-2.3L8 12c-.3 1 .1 1.1 1.9 1.2l-.2.8H3.3l.2-.8c1.4 0 1.7-.1 2-1.3l2.2-8.4c-2.6 0-3 .7-3.7 2.3h-.8z"/>',
  allCaps:'<path d="M.8 4V2.7h6.5V4M4 2.8v10m-1.7 0h3.5M8.5 4V2.7H15V4m-3.2-1.2v10m-1.7 0h3.4"/>',
  smallCaps:'<path d="M.8 4.2V2.7h8V4M4.8 2.8v10m-1.9 0h3.7m2.7-5V6.5h5.6v1.4m-2.8-1.3v6.2m-1.5 0h3"/>',
  indentLeft:'<path d="M1 2.6h13.7M6 6.1h8.7M6 9.4h8.7M1 13h13.7M.8 8h3.7m-1.8-2 1.8 2-1.8 2"/>',
  indentRight:'<path d="M1 2.6h13.7M1 6.1h8.7M1 9.4h8.7M1 13h13.7m.5-5h-3.7m1.8-2-1.8 2 1.8 2"/>',
  indentFirst:'<path d="M6.3 3.2h8.4M1 6.7h13.7M1 10h13.7M1 13.4h13.7M.5 3.1h4M2.8 1.5l1.7 1.6-1.7 1.8"/>',
  spaceBefore:'<path d="M1 3h14M1 7.8h14M1 11.1h14M1 14.2h14m-12-9.1h4"/>',
  spaceAfter:'<path d="M1 1.7h14M1 5h14M1 8.3h14M1 13.4h14m-12-2.7h4"/>',
  bullet:'<path d="M5.7 3.2h8M5.7 8h8m-8 4.8h8"/><path d="M2 2.5h1.4v1.4H2zm0 4.8h1.4v1.4H2zm0 4.8h1.4v1.4H2z" fill="currentColor"/>',
  canvasProperties:'<path d="M2 3h12v10H2zM4 10l2-2 2 1 2-3 2 4"/>'
};
function PsI(name){
  if(PsNativeIcons[name])return '<svg class="ps-ic ps-native" aria-hidden="true" viewBox="0 0 20 20">'+PsNativeIcons[name]+'</svg>';
  return '<svg class="ps-ic" aria-hidden="true" viewBox="0 0 16 16">'+PsDrawnIcons[name]+'</svg>';
}
function PsWrap(x){return '<div class="ps-ui" aria-hidden="true">'+x+'</div>';}
function PsPad(x){return '<div class="ps-pad">'+x+'</div>';}
function PsRow(x,extra=''){return '<div class="ps-row '+extra+'">'+x+'</div>';}
function PsFld(x,drop=false,extra=''){return '<span class="ps-control '+extra+'">'+x+(drop?'<i class="ps-caret"></i>':'')+'</span>';}
function PsSt(label,value,drop=true){return '<span class="ps-pair"><span>'+label+'</span>'+PsFld(value,drop)+'</span>';}
function PsLine(x,extra=''){return '<div class="ps-listline '+extra+'">'+x+'</div>';}
function PsFolder(x,open=false){return PsLine(PsTwist(open)+PsI(open?'folderOpen':'folder')+'<span>'+x+'</span>','ps-folder-line');}
function PsFoot(icons,extra=''){return '<div class="ps-foot '+extra+'">'+icons.map(PsI).join('')+'</div>';}
function PsCheck(label,on=false){return '<span class="ps-check"><i class="ps-box'+(on?' on':'')+'">'+(on?PsI('check'):'')+'</i>'+label+'</span>';}
function PsSlider(pos=60){return '<span class="ps-scale" style="--pos:'+pos+'%"></span>';}
function PsSearch(name){return '<div class="ps-search">'+PsI('search')+'<span>Search '+name+'</span></div>';}
function PsGrid(items){return '<div class="ps-two">'+items.join('')+'</div>';}
function PsPhoto(mode='full'){
  const palette={
    full:['#f2e7cc','#e7a05f','#84967d','#386e69','#214b4d','#9db4ae','#5e8284'],
    red:['#dfdfdf','#e8e8e8','#878787','#3c3c3c','#292929','#9c9c9c','#575757'],
    green:['#ededed','#a4a4a4','#989898','#717171','#494949','#afafaf','#808080'],
    blue:['#c7c7c7','#5d5d5d','#787878','#656565','#4e4e4e','#a9a9a9','#868686']
  }[mode]||['#ddd','#999','#888','#777','#555','#aaa','#999'];
  const [paper,sun,hills,reed,dark,feather,shadow]=palette;
  return '<svg class="ps-picture" viewBox="0 0 100 72" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="100" height="72" fill="'+paper+'"/><circle cx="66" cy="26" r="16" fill="'+sun+'"/><path d="M0 47q17-10 34-4t35-2 31 1v29H0z" fill="'+hills+'"/><path d="M0 54q14-3 25 0t32 0 43-3v21H0z" fill="'+reed+'"/><path d="M0 62q31-4 55-2t45-1v13H0z" fill="'+dark+'"/><g stroke="'+dark+'" stroke-width="1.4" fill="none"><path d="m14 69-4-29m7 28 5-35m-8 35 1-31m2 32 9-24m69 22-6-28m4 27 4-30m-5 30-5-19"/><path d="m10 47-1-7m13 1 .9-7m66 10-1.4-6" stroke-width="2.4"/></g><g stroke="'+dark+'" stroke-width="1.2" fill="none"><path d="m51 40-2 14 6 9 6 1m-6-23 2 9-2 10 6 1"/></g><path d="M31 44c6-8 14-12 24-12 2-2 1-5-1-7-4-4-3-10 1-13 4-3 10-3 13-2l10 3-12 1c-4-1-8-1-9 2-1 3 4 5 5 10 2 6 0 12-6 15-8 4-18 4-25 3z" fill="'+feather+'"/><path d="M30 45q11-15 25-12c-2 6-11 10-25 12z" fill="'+shadow+'"/><path d="m64 10 14 3-13 .2z" fill="'+dark+'"/><path d="m56 12 9-3-14 1z" fill="'+dark+'"/><circle cx="63" cy="11.7" r="1" fill="'+dark+'"/></svg>';
}
function PsThumb(mode='full'){return '<span class="ps-thumb">'+PsPhoto(mode)+'</span>';}
function PsObjectThumb(type){
  const paths={
    bird:'<path fill="#668784" d="M3 27q8-12 18-13 2-2 0-5-3-5 3-7 2-1 5 0l5 2-6 1q-6-1-5 3c4 5 4 10-1 13-5 4-12 5-19 6z"/><path d="m17 22 1 6 6 2m-3-8 2 5 4 2" fill="none" stroke="#455450"/>',
    sun:'<circle cx="19" cy="15" r="11" fill="#e58a4c"/>',
    grid:'<path d="M3 7h31M3 15h31M3 23h31M10 2v26M20 2v26M30 2v26" fill="none" stroke="#b55d58" stroke-width="1.1" stroke-dasharray="3 2"/>',
    wing:'<path d="M3 21Q14 7 23 9T34 12" fill="none" stroke="#222" stroke-width="1.5"/>',
    outline:'<path d="M4 24q7-9 17-11c0-2-4-6 0-9 3-3 9-2 13 0l-7 2c-6-2-6 2-4 5 4 7-1 11-9 12z" fill="none" stroke="#252525" stroke-width="1.5"/>'
  };
  if(type==='alpha'){return '<span class="ps-thumb" style="background:#151515"><svg viewBox="0 0 37 30" class="ps-picture">'+paths.bird.replace('#668784','#fff').replace('#455450','#fff')+'</svg></span>';}
  const bg=['wing','outline'].includes(type)?'#c8c8c8':'repeating-conic-gradient(#eee 0 25%,#b8b8b8 0 50%) 0/6px 6px';
  return '<span class="ps-thumb" style="background:'+bg+'"><svg class="ps-picture" viewBox="0 0 37 30" aria-hidden="true">'+paths[type]+'</svg></span>';
}
function PsMotionThumb(i){
  const bird='<path transform="translate('+(16+i*10)+' '+(17-i*3)+')" d="M0 0q4-3 8 2 5-5 10-4-6 3-9 7z" fill="#2d4948"/>';
  return '<span class="ps-thumb">'+PsPhoto().replace('</svg>',bird+'</svg>')+'</span>';
}
function PsBrushStroke(soft=false,pressure=true){if(!pressure)return '<svg class="ps-stroke" aria-hidden="true" viewBox="0 0 125 23" preserveAspectRatio="none"><path d="M6 14C21 14 32 5 48 5S72 19 86 17s20-8 32-9" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="5.8" style="'+(soft?'filter:blur(1.55px)':'')+'"/></svg>';return '<svg class="ps-stroke" aria-hidden="true" viewBox="0 0 125 23" preserveAspectRatio="none"><path style="'+(soft?'filter:blur(1.55px)':'')+'" fill="currentColor" d="M5 16C23 14 29 3 46 3c14 0 17 14 34 14 15 0 23-12 39-11-12 2-22 16-41 16-18 0-22-13-33-14-14-1-25 11-40 8z"/></svg>';}
function PsSwatchStrip(colors){return '<div class="ps-prsw">'+colors.map(c=>'<i style="background:'+c+'"></i>').join('')+'</div>';}
function PsTiles(tiles){return '<div class="ps-presets">'+tiles.map(x=>'<i style="background:'+x+'"></i>').join('')+'</div>';}
function PsTask(prompt,effect,before,target){
  return before && target ? {prompt,effect,before,target} : {prompt,effect};
}
function PsEntry(name,use,cue,tasks,body,sources,shortcut){
  const panel={name,use,cue,tasks,body:PsWrap(body),sources:sources.map(s=>s.startsWith('https://')?s:'https://helpx.adobe.com/photoshop/'+s)};
  if(shortcut)panel.shortcut=shortcut;
  return panel;
}
const PsAdjustNames = ['Brightness/Contrast','Levels','Curves','Exposure','Vibrance','Hue/Saturation','Color Balance','Black &amp; White','Photo Filter','Channel Mixer','Color Lookup','Invert','Posterize','Threshold','Selective Color','Gradient Map'];
const PsTypeStyles = ['fauxBold','fauxItalic','allCaps','smallCaps','super','sub','underline','strike'];
const PsOpenType = ['ligatures','contextual','discLig','swash','alternate','titles','ordinals','fractions'];
const PsAlignments = ['alignLeft','alignCenter','alignRight','justifyLeft','justifyCenter','justifyRight','justifyAll'];
const PsPresetColors = ['#ec3c1a','#f4c442','#92ae62','#327f76','#2b4951','#e1d5ad','#f7f1d5'];
function PsTwist(open=false){return '<span class="ps-twisty'+(open?' open':'')+'"><svg viewBox="0 0 7 10"><path d="m1.5 1.5 3.7 3.5-3.7 3.5"/></svg></span>';}
function PsActLine(label,open,level=0,group=false,selected=false){
  return PsLine('<span class="ps-act-check">'+PsI('check')+'</span><span class="ps-act-cell">'+(level===2?'':PsI('toggleDialog'))+'</span><span class="ps-act-label" style="--nest:'+(4+level*12)+'px">'+PsTwist(open)+(group?PsI('folder'):'')+label+'</span>','ps-actrow'+(selected?' ps-lit':''));
}
function PsChannelRow(name,thumb,shortcut,composite=true){
  return PsLine((composite?PsI('eye'):'<span class="ps-eye-space"></span>')+thumb+'<span class="ps-grow">'+name+'</span><span class="ps-key">'+shortcut+'</span>','ps-channel'+(composite?' ps-lit':''));
}
function PsLayerRow(label,thumb,extra='',end=''){
  return PsLine(PsI('eye')+thumb+'<span class="ps-grow">'+label+'</span>'+end,'ps-layer '+extra);
}
function PsStrokeTile(name,soft=false,chosen=false){
  return '<div class="ps-brushcard'+(chosen?' chosen':'')+'">'+PsBrushStroke(soft,/Pressure/.test(name))+'<span>'+name+'</span></div>';
}
function PsGraph(){
  const outline=Array.from({length:192},(_,i)=>{
    const peak=(at,w,a)=>a*Math.exp(-Math.pow((i-at)/w,2));
    const texture=.79+.21*Math.sin(i*1.72)*Math.cos(i*.37);
    const h=Math.max(1,Math.min(58,(peak(23,11,30)+peak(49,15,19)+peak(105,30,32)+peak(148,13,23)+peak(174,8,50))*texture));
    return (1.25*i).toFixed(2)+','+(61-h).toFixed(1);
  }).join(' ');
  return '<svg class="ps-hist" viewBox="0 0 240 64" preserveAspectRatio="none" aria-hidden="true"><polygon fill="#292929" points="0,62 '+outline+' 240,62"/></svg>';
}
function PsInfoReadout(icon,lines,depth){return '<div class="ps-sample-col"><span class="ps-info-icon">'+PsI(icon)+'<i class="ps-caret"></i></span><span class="ps-sample-lines">'+lines.map(([k,v])=>'<b>'+k+':</b> '+v).join('<br>')+(depth?'<br><small>'+depth+'</small>':'')+'</span></div>';}
function PsCompRow(label,selected=false,initial=false){
  const flags=initial?'':'<span class="ps-comp-props">'+['eye','move','fx','file'].map(PsI).join('')+'</span>';
  return PsLine('<span class="ps-comp">'+(selected?PsI('snap'):'')+'</span><span class="ps-grow">'+label+'</span>'+flags,selected?'ps-lit':'');
}
function PsBrushTipGrid(){
  const tips=[2,3,5,9,16,19,25,30,36,45,60,75,85,100,120];
  return '<div class="ps-tipgrid">'+tips.map((n,i)=>'<b'+(n===36?' class="chosen"':'')+' style="--size:'+Math.min(15,3+i)+'px;--blur:'+(i%5===0?1.8:0)+'px">'+n+'</b>').join('')+'</div>';
}
function PsTypeGrid(items){return '<div class="ps-two ps-type-fields">'+items.join('')+'</div>';}
function PsRecentTiles(colors){return '<div class="ps-recent">'+colors.map(c=>'<i style="background:'+c+'"></i>').join('')+'</div>';}
function PsStyleTiles(){
  const styles=['#bababa;box-shadow:inset 1px 1px 2px #fff,inset -2px -2px 3px #555','linear-gradient(145deg,#e9f3fd,#7f98af 47%,#506a7f);box-shadow:1px 2px 2px #333','linear-gradient(140deg,#f4d482,#92601d);box-shadow:inset 1px 1px 2px #fff0c9,inset -2px -2px 3px #593920','linear-gradient(140deg,#9ea9a3,#456254);box-shadow:2px 2px 1px #c77b52'];
  return '<div class="ps-presets">'+styles.map(s=>'<i style="display:grid;place-items:center;background:#6b6b6b"><i style="display:block;width:64%;height:61%;border-radius:3px;background:'+s+'"></i></i>').join('')+'</div>';
}
const PsFootPreset = ['folder','plus','trash'];
const PsBodies = {
  actions: PsActLine('Default Actions',false,0,true)+PsActLine('Print preparation',true,0,true)+PsActLine('Ink proof',true,1)+PsActLine('Make adjustment layer',false,2)+PsActLine('Set current adjustment layer',false,2,false,true)+'<div class="ps-fill-space"></div>'+PsFoot(['stop','record','play','folder','plus','trash'],'ps-action-foot'),
  adjustments: '<div class="ps-adjustbar">'+['add','folder','trash'].map(PsI).join('')+'<span class="ps-grow"></span>'+PsI('list')+'</div><div class="ps-tabs"><span>Presets</span><span class="chosen">Single adjustments</span></div><div class="ps-adjust-catalog">'+PsAdjustNames.map((s,i)=>'<div><i class="ps-adjust-icon" style="--sx:'+(-21*(i%8))+'px;--sy:'+(-21*Math.floor(i/8))+'px"></i><span>'+s+'</span></div>').join('')+'</div>',
  brushSettings: '<div class="ps-brush-settings"><div><div class="ps-reference-button">Brushes</div><div class="ps-criterion ps-lit">Brush Tip Shape</div>'+
    ['Shape Dynamics','Scattering','Texture','Dual Brush','Color Dynamics','Transfer','Brush Pose','Noise','Wet Edges','Build-up','Smoothing','Protect Texture'].map((s,i)=>'<div class="ps-criterion">'+PsCheck(s,i===0||i===10)+PsI('unlock')+'</div>').join('')+
    '</div><div>'+PsBrushTipGrid()+'<div class="ps-mini-line">Size <span class="ps-grow"></span>'+PsI('brushReset')+PsFld('36 px')+'</div>'+PsSlider(35)+
    '<div class="ps-rotation-grid"><div><div class="ps-mini-line">'+PsCheck('Flip X')+PsCheck('Flip Y')+'</div><div class="ps-mini-line">Angle: '+PsFld('0°')+'</div><div class="ps-mini-line">Roundness: '+PsFld('100%')+'</div></div><i class="ps-rotate"><svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="17" fill="none" stroke="#999"/><path d="M7 24h36M24 7v34" fill="none" stroke="#929292"/><circle cx="24" cy="7" r="2" fill="#ddd"/><circle cx="24" cy="41" r="2" fill="#ddd"/><path d="m41 21 5 3-5 3z" fill="#ddd"/></svg></i></div>'+
    '<div class="ps-mini-line">Hardness: '+PsFld('80%')+'</div>'+PsSlider(80)+'<div class="ps-mini-line">'+PsCheck('Spacing',true)+PsFld('25%')+'</div>'+PsSlider(25)+'</div></div><div class="ps-brush-preview">'+PsBrushStroke()+'</div>'+PsFoot(['plus']),
  brushes: '<div class="ps-size-control">'+PsRow('Size: <span class="ps-grow"></span>'+PsI('brushReset')+PsFld('36 px')+PsI('brushSettings'))+PsSlider(36)+'</div>'+PsSearch('Brushes')+'<div class="ps-brush-recent"><i></i><i></i><i></i><i></i></div>'+
    PsFolder('General Brushes',true)+'<div class="ps-brushes-grid">'+PsStrokeTile('Soft Round',true)+PsStrokeTile('Hard Round')+PsStrokeTile('Soft Round Pressure Size',true)+PsStrokeTile('Hard Round Pressure Size',false,true)+'</div>'+PsFolder('Dry Media Brushes')+PsFolder('Wet Media Brushes')+PsFolder('Special Effects Brushes')+'<div class="ps-foot">'+PsSlider(35)+PsFootPreset.map(PsI).join('')+'</div>',
  channels:'<div class="ps-channels">'+[['RGB','full'],['Red','red'],['Green','green'],['Blue','blue']].map(([n,m],i)=>PsChannelRow(n,PsThumb(m),'Ctrl+'+(i+2))).join('')+PsChannelRow('Heron selection',PsObjectThumb('alpha'),'Ctrl+6',false)+'</div>'+PsFoot(['selection','saveSelection','plus','trash']),
  character:PsPad(PsRow(PsFld('Myriad Pro',true,'ps-grow')+PsFld('Regular',true,'ps-grow'))+
    '<div class="ps-divider"></div>'+PsTypeGrid([PsSt(PsI('typeSize'),'36 pt'),PsSt(PsI('leading'),'42 pt'),PsSt(PsI('kerning'),'Metrics'),PsSt(PsI('tracking'),'40'),PsSt(PsI('vertScale'),'100%',false),PsSt(PsI('horScale'),'100%',false),PsSt(PsI('baseline'),'0 pt',false),'<span class="ps-pair"><span>Color:</span><span class="ps-control ps-grow"><i class="ps-color-chip"></i></span></span>'])+
    '<div class="ps-divider"></div><div class="ps-toolstrip">'+PsTypeStyles.map(PsI).join('')+'</div><div class="ps-toolstrip ps-open-type">'+PsOpenType.map(PsI).join('')+'</div><div class="ps-divider"></div>'+PsRow(PsFld('English: USA',true,'ps-grow')+PsI('antialias')+PsFld('Sharp',true,'ps-grow'))),
  cloneSource:PsPad('<div class="ps-clone-top">'+Array.from({length:5},(_,i)=>'<span class="ps-stamp'+(i===0?' chosen':'')+'">'+PsI('cloneSlot')+'</span>').join('')+'</div><div class="ps-clone-doc">Marsh Studies.psd: Reeds</div>'+
    '<div class="ps-clone-grid"><span>Offset:</span><span></span>'+PsI('flipX')+PsSt('W:','100.0%',false)+'<span></span><span>X:</span>'+PsFld('12 px')+PsI('flipY')+PsSt('H:','100.0%',false)+PsI('link')+'<span>Y:</span>'+PsFld('−8 px')+PsI('angle')+PsFld('0.0°')+PsI('brushReset')+'</div>'+
    '<div class="ps-divider"></div>'+PsRow('Frame Offset: '+PsFld('0',false,'ps-grow')+PsCheck('Lock Frame'))+'<div class="ps-divider"></div><div class="ps-clone-overlay">'+PsCheck('Show Overlay',true)+PsCheck('Clipped',true)+'<span class="ps-row">Opacity: '+PsFld('50%')+'</span>'+PsCheck('Auto Hide')+PsFld('Normal',true)+PsCheck('Invert')+'</div>'),
  color:PsPad('<div class="ps-well"><i class="ps-fgbg"></i><div class="ps-huecube"></div><div class="ps-huebar"></div></div>'),
  glyphs:'<div class="ps-recent-glyphs">'+['°','©','—','Æ','','','',''].map(c=>'<span>'+c+'</span>').join('')+'</div>'+PsPad(PsRow(PsFld('Minion Pro',true,'ps-grow')+PsFld('Regular',true,'ps-grow'))+PsRow(PsFld('Entire Font',true,'ps-grow')))+
    '<div class="ps-fontgrid">'+['©','®','°','—','&amp;','Æ','Œ','…','À','Á','Â','Ã','Ä','Å','Ç','È','É','Ê','Ë','Ì','Í','Î','Ï','Ñ','Ò','Ó','Ô','Õ','Ö','Ø','Ù','Ú'].map((s,i)=>'<span'+(i===2?' class="chosen"':'')+'>'+s+'</span>').join('')+'</div><div class="ps-foot ps-glyph-foot">'+PsI('smallMountain')+PsSlider(40)+PsI('mountains')+PsI('sizeSmall')+PsI('sizeLarge')+'</div>',
  gradients:PsSearch('Gradients')+PsRecentTiles(['linear-gradient(90deg,#f4cb74,#ce6852)','linear-gradient(90deg,#f6ffef,#4a8b88)','linear-gradient(90deg,#000,#fff)'])+PsFolder('Basics',true)+PsTiles(['linear-gradient(90deg,#24756b,#f6ecd2)','linear-gradient(90deg,#24756b,transparent),repeating-conic-gradient(#ddd 0 25%,#aaa 0 50%) 0/7px 7px','linear-gradient(90deg,#000,#fff)'])+PsFolder('Blues')+PsFolder('Purples')+PsFolder('Marsh light',true)+PsTiles(['linear-gradient(90deg,#f6c066,#e87060)','linear-gradient(90deg,#e8b85c,#ec8659)'])+PsFoot(PsFootPreset),
  histogram:PsPad(PsRow('Channel: '+PsFld('RGB',true,'ps-grow')+PsI('refresh'))+PsGraph()+PsRow('Source: '+PsFld('Entire Image',true,'ps-grow'))+'<div class="ps-numbers ps-hist-rows"><span>Mean: 127.38</span><span>Level: 128</span><span>Std Dev: 54.22</span><span>Count: 653</span><span>Median: 128</span><span>Percentile: 49.81</span><span>Pixels: 960000</span><span>Cache Level: 1</span></div>'),
  history:PsLine('<span class="ps-gutter-source">'+PsI('histbrush')+'</span>'+PsThumb()+'Marsh Studies.psd','ps-snapshot')+
    ['Open','New Layer','Brush Tool','Free Transform','Deselect'].map((s,i)=>PsLine('<span class="ps-gutter-source"></span>'+PsI(['doc','plus','brush','move','selection'][i])+s,'ps-hist-row'+(i===4?' ps-lit':''))).join('')+'<div class="ps-fill-space"></div>'+PsFoot(['newFromState','camera','trash']),
  info:'<div class="ps-info-grid">'+PsInfoReadout('eyedrop',[['R','42'],['G','106'],['B','99']],'8-bit')+PsInfoReadout('eyedrop',[['C','80%'],['M','39%'],['Y','58%'],['K','18%']],'8-bit')+PsInfoReadout('move',[['X','314'],['Y','207']])+PsInfoReadout('dimBox',[['W','128'],['H','96']])+'</div>'+PsPad('<span class="ps-dim">Doc: 2.75M/8.24M</span>'),
  comps:PsCompRow('Last Document State',false,true)+PsCompRow('Grid proof',true)+PsCompRow('Clean print')+PsCompRow('Sun behind heron')+'<div class="ps-fill-space"></div>'+PsFoot(['play','unifyEye','unifyPos','unifyFx','applyComp','refresh','plus','trash']),
  layers:'<div class="ps-filterbar">'+PsRow(PsFld(PsI('search')+'Kind',true)+'<span class="ps-filtericons">'+['landscape','adj','text','shape','smart'].map(PsI).join('')+'<i class="ps-filter-toggle"></i></span>')+
    PsRow(PsFld('Normal',true,'ps-grow')+'Opacity: '+PsFld('100%',true))+PsRow('Lock: <span class="ps-filtericons">'+['checkers','brush','move','noNest','lock'].map(PsI).join('')+'</span><span class="ps-grow"></span>Fill: '+PsFld('100%',true))+'</div>'+
    PsLayerRow('Proof grid',PsObjectThumb('grid'))+PsLayerRow('Heron','<span class="ps-stack"><i class="ps-selected-thumb">'+PsObjectThumb('bird')+'</i>'+PsI('link')+'<i class="ps-tile ps-mask ps-tilesmall"></i></span>','ps-lit')+PsLayerRow('Sun',PsObjectThumb('sun'))+PsLayerRow('Background','<i class="ps-tile" style="background:#f2e7cc"></i>','',PsI('lock'))+'<div class="ps-fill-space"></div>'+PsFoot(['linkH','fx','mask','adj','folder','plus','trash']),
  navigator:'<div class="ps-nav"><div class="ps-map">'+PsPhoto()+'</div></div><div class="ps-slider-ends">'+PsFld('150%')+PsI('smallMountain')+PsSlider(61)+PsI('mountains')+'</div>',
  paragraph:PsPad('<div class="ps-seg">'+PsAlignments.map((k,i)=>'<i'+(i===0?' class="chosen"':'')+'>'+PsI(k)+'</i>').join('')+'</div><div class="ps-divider"></div>'+PsTypeGrid([PsSt(PsI('indentLeft'),'0 pt',false),PsSt(PsI('indentRight'),'0 pt',false),PsSt(PsI('indentFirst'),'12 pt',false),'<span></span>'])+'<div class="ps-divider"></div>'+PsTypeGrid([PsSt(PsI('beforeSpace'),'0 pt',false),PsSt(PsI('afterSpace'),'6 pt',false)])+PsRow(PsCheck('Hyphenate',true))+'<div class="ps-section-title"><b>Bullets and Numbering</b></div>'+PsRow(PsI('bulletList')+PsI('numberList'))),
  paths:PsLine(PsObjectThumb('outline')+'<span>Heron outline</span>','ps-path-row')+PsLine(PsObjectThumb('wing')+'<span>Wing contour</span>','ps-path-row ps-lit')+PsLine(PsObjectThumb('wing')+'<em>Work Path</em>','ps-path-row')+'<div class="ps-fill-space"></div>'+PsFoot(['record','strokePath','selection','pathsel','plus','trash']),
  patterns:PsSearch('Patterns')+PsRecentTiles(['radial-gradient(#405149 0 1px,#cbbf9b 1.5px) 0/4px 4px','repeating-linear-gradient(45deg,#bcac87 0 2px,#4f7266 2px 3px)'])+PsFolder('Trees')+PsFolder('Grass')+PsFolder('Water')+PsFolder('Print textures',true)+PsTiles(['radial-gradient(#58665a 0 1px,transparent 1.2px) 0/5px 5px,#d6c9a7','repeating-linear-gradient(45deg,#ccc6ac 0 2px,#647468 2px 3px)','repeating-conic-gradient(#335b57 0 25%,#e1c393 0 50%) 0/8px 8px','repeating-linear-gradient(0deg,#6c6351 0 1px,transparent 1px 5px),repeating-linear-gradient(90deg,#d3c5a3 0 4px,#ad9c78 4px 5px)'])+PsFoot(PsFootPreset),
  properties:PsPad('<div class="ps-mask-id">'+PsI('canvasProperties')+PsI('mask')+' Masks</div><div class="ps-maskhead"><i class="ps-tile ps-mask"></i> Layer Mask<span class="ps-grow"></span>'+PsI('mask')+PsI('shape')+'</div>'+PsRow('Density: <span class="ps-grow"></span>'+PsFld('100%'))+PsSlider(98)+PsRow('Feather: <span class="ps-grow"></span>'+PsFld('0.0 px'))+PsSlider(2)+'<div class="ps-divider"></div>'+PsRow('Refine: <span class="ps-grow"></span><span class="ps-pbtn">Select and Mask…</span>')+PsRow('<span class="ps-grow"></span><span class="ps-pbtn">Color Range…</span>')+PsRow('<span class="ps-grow"></span><span class="ps-pbtn">Invert</span>'))+PsFoot(['selection','applyMask','eye','trash']),
  styles:PsSearch('Styles')+PsRecentTiles(['linear-gradient(140deg,#e1cf95,#8b7149)','linear-gradient(140deg,#bcc4c6,#586a77)'])+PsFolder('Basics',true)+PsStyleTiles()+PsFolder('Natural')+PsFolder('Fur')+PsFolder('Fabric')+PsFoot(PsFootPreset),
  swatches:PsSearch('Swatches')+PsSwatchStrip(PsPresetColors)+PsFolder('RGB')+PsFolder('CMYK')+PsFolder('Grayscale')+PsFolder('Pastel')+PsFolder('Marsh palette',true)+'<div class="ps-swatch-grid">'+['#23483f','#367267','#79a58c','#d0c89d','#e8b26d','#ef8250','#b65a4a','#5b7083'].map(c=>'<i style="background:'+c+'"></i>').join('')+'</div>'+PsFoot(PsFootPreset),
  timeline:'<div class="ps-frames">'+[0,1,2].map(i=>'<div class="ps-frame'+(i===0?' chosen':'')+'"><sup>'+(i+1)+'</sup>'+PsMotionThumb(i)+'<span>0.'+(i===2?'5':'2')+' sec.<i class="ps-caret"></i></span></div>').join('')+'</div><div class="ps-foot ps-timelinefoot">'+PsI('timeline')+PsFld('Forever',true)+['first','prev','play','next','tween','plus','trash'].map(PsI).join('')+'</div>'
};
const PS_PANELS = [
  PsEntry('Actions',
    'Record and replay a sequence of editing commands.',
    'Expand a set to see its recorded steps. Stop, Record, and Play sit together along the bottom.',
    [PsTask('Record the steps that give this print its high-contrast finish so the class can replay them on another image.','contrast'),
     PsTask('Open the saved Print preparation set and press Play on its Ink proof sequence to make a monochrome proof.','grayscale')],
    PsBodies.actions,['desktop/automate-tasks/automation-settings-and-presets/manage-actions-and-action-sets.html','desktop/automate-tasks/automation-settings-and-presets/play-actions-in-the-actions-panel.html'],'Alt+F9'),
  PsEntry('Adjustments',
    'Add nondestructive tonal and color corrections, individually or from preset combinations.',
    'Presets and Single adjustments sit below the utility icons. The single-adjustment grid includes the histogram-shaped Levels icon.',
    [PsTask('Browse the Black & White preset group and hover over its thumbnails to audition a monochrome look for the print.','grayscale'),
     PsTask('Open the catalog of individual color and tone corrections and choose the Levels icon to add an editable contrast correction.','contrast')],
    PsBodies.adjustments,['desktop/create-manage-layers/color-adjustment-fill-layers/adjustment-presets-overview.html','https://community.adobe.com/questions-700/updated-adjustment-preset-layout-669794']),
  PsEntry('Brush Settings',
    'Customize the behavior of the active brush tip as it makes a stroke.',
    'Brush Tip Shape, Shape Dynamics, and Scattering run down the left. The tip diagram and Spacing slider sit above the stroke preview.',
    [PsTask('Paint a broken line along the lower-left bank. Increase Spacing for the active tip until its dabs are separated.','dash'),
     PsTask('Set the active tip’s Shape Dynamics control to Pen Pressure so the broad painted highlights on the water taper at their ends.','brush')],
    PsBodies.brushSettings,['desktop/apply-painting-techniques/brushes-presets/display-brush-panel-brush-options.html'],'F5'),
  PsEntry('Brushes',
    'Browse, organize, and select saved brush presets.',
    'Expandable folders such as General Brushes contain named presets with stroke thumbnails.',
    [PsTask('Open the General Brushes folder and choose a saved pressure-size round preset to paint broad, tapered highlights across the water.','brush'),
     PsTask('Import the teacher’s .abr collection into the brush preset browser, then choose its stipple tip to paint a dot texture over the marsh.','texture')],
    PsBodies.brushes,['desktop/apply-painting-techniques/brushes-presets/select-a-preset-brush.html','desktop/apply-painting-techniques/brushes-presets/create-preset-brush-groups.html']),
  PsEntry('Channels',
    'Inspect the individual color components of the document and store selections as alpha channels.',
    'The RGB composite sits above Red, Green, and Blue. Saved alpha channels appear below the color channels.',
    [PsTask('Check whether this RGB document has separate Red, Green, and Blue components. Leave the composite visible while you inspect the list.','inspect','Marsh Studies in composite RGB','Verify the three color components'),
     PsTask('Load the saved alpha entry beneath Red, Green, and Blue to restore the selection outline around the heron.','selection')],
    PsBodies.channels,['desktop/adjust-color/hdr-and-channel-manipulation/manage-channels-in-the-channels-panel.html']),
  PsEntry('Character',
    'Control individual type attributes including tracking, kerning, leading, and baseline shift.',
    'Font and style menus sit above paired type fields. The VA field with a double arrow controls tracking.',
    [PsTask('The title letters are too far apart. Reduce tracking for the full headline in the dedicated type controls beside the kerning field.','tracking'),
     PsTask('Select the two title lines and decrease leading in the field beside the font size so the lines sit closer together.','leading')],
    PsBodies.character,['desktop/text-typography/characters-glyphs/adjust-line-and-character-spacing.html']),
  PsEntry('Clone Source',
    'Store and transform sampled areas for the Clone Stamp and Healing Brush.',
    'Five sample-source icons sit above the offset, flip, scale, rotation, and Show Overlay controls.',
    [PsTask('Use the Clone Stamp to repair a foreground reed cluster. Rotate the sampled patch until its stalks stand upright before painting.','rotate'),
     PsTask('Keep two sampled patches ready for retouching. Switch stored stamp slots and use Show Overlay to line up the second patch before painting.','inspect','Print before retouching','Check the second sample’s alignment')],
    PsBodies.cloneSource,['desktop/repair-retouch/heal-clone/scale-or-rotate-the-sample-source.html','desktop/repair-retouch/heal-clone/adjust-the-sample-source-overlay-options.html']),
  PsEntry('Color',
    'Mix the foreground and background colors interactively.',
    'Two overlapping color chips sit beside the Hue Cube’s broad color field and narrow rainbow strip.',
    [PsTask('Mix a tangerine foreground with the Hue Cube and its vertical rainbow strip, then use it for the sun and its matching chip.','color'),
     PsTask('The sun and matching chip need a precise tangerine. Enter the foreground mix in the RGB Sliders display, then fill both shapes.','color')],
    PsBodies.color,['desktop/adjust-color/choose-colors/choose-colors-in-the-color-panel.html'],'F6'),
  PsEntry('Glyphs',
    'Browse a font’s available symbols, alternates, and special characters and insert them in editable text.',
    'A font selector sits above a grid of individual characters. Double-clicking a cell inserts it.',
    [PsTask('Before typesetting the field coordinates, check whether the caption font offers a degree symbol by browsing its character grid.','inspect','Caption in its original typeface','Check the font for a degree symbol'),
     PsTask('Check which decorative alternates are available for the selected title letter. Browse the font’s individual character forms before editing.','inspect','Title in its current form','Review alternates available for the selected letter')],
    PsBodies.glyphs,['desktop/text-typography/characters-glyphs/add-glyphs.html']),
  PsEntry('Gradients',
    'Browse and organize preset color transitions and apply them to artwork.',
    'Folders such as Basics and Blues open into small tiles that blend continuously between colors.',
    [PsTask('Browse the saved color-transition tiles and choose a gold-to-coral ramp to shade the sun.','gradient'),
     PsTask('The designer supplied a .grd file with the sun’s golden-to-coral transition. Import the collection and use that saved ramp on the sun.','gradient')],
    PsBodies.gradients,['desktop/apply-painting-techniques/brushes-presets/transfer-presets-between-devices.html','desktop/adjust-color/color-effects-techniques/apply-gradient-fill.html']),
  PsEntry('Histogram',
    'Read how the pixels in an image are distributed from shadow to highlight.',
    'The horizontal tonal graph runs from shadows on the left to highlights on the right. Expanded View adds statistics.',
    [PsTask('Inspect the distribution graph for the entire image to see whether many pixels are piled up at the darkest end.','inspect','Marsh image before tonal inspection','Check the shadow end of the tonal graph'),
     PsTask('Read the Median and Std Dev values in Expanded View to compare this print’s tonal distribution with its proof.','inspect','Artwork for the print proof','Read the tonal statistics')],
    PsBodies.histogram,['desktop/adjust-color/color-corrections/use-the-histogram-panel.html']),
  PsEntry('History',
    'Revisit states and keep snapshots of the document during the current editing session.',
    'The document snapshot sits above a chronological list of edits. The camera icon creates a snapshot.',
    [PsTask('The last edit replaced the coastal palette with mauve and slate. Click the earlier state in the list of recent edits to restore the original colors.','reset'),
     PsTask('Make a temporary snapshot with the camera icon before trying a different treatment, so you can return to the current edit state.','inspect','Print before the next edit','Store the current edit as a snapshot')],
    PsBodies.history,['desktop/get-started/set-up-toolbars-panels/manage-image-states.html','desktop/get-started/set-up-toolbars-panels/create-work-snapshots.html']),
  PsEntry('Info',
    'Read numeric color samples, pointer coordinates, and dimensions while working.',
    'Side-by-side eyedropper readouts sit above the X, Y, W, and H measurements.',
    [PsTask('Hover over the printed sun and read the same point as both RGB and CMYK using the two live eyedropper readouts.','inspect','Sun before sampling','Read the two numerical color samples'),
     PsTask('Move the pointer to the heron’s beak and report its exact X and Y pixel coordinates from the live position readouts.','inspect','Full print with the heron visible','Read the pointer position at the beak')],
    PsBodies.info,['desktop/get-started/settings-and-preferences/info-panel-display-values-by-tool-and-context.html'],'F8'),
  PsEntry('Layer Comps',
    'Save and switch between named arrangements of layer visibility, position, and appearance.',
    'Last Document State sits above the saved comps. A page indicator marks the applied comp, with visibility, position, and appearance indicators on its row.',
    [PsTask('Keep named Grid proof and Clean print versions of this PSD. Apply the saved clean version to hide the red proofing grid.','hide'),
     PsTask('Switch between two named versions that stored layer positions. Apply the version where the sun sits behind the heron’s head.','move')],
    PsBodies.comps,['desktop/create-manage-layers/create-layer-compositions/create-and-manage-layer-comps.html']),
  PsEntry('Layers',
    'Manage the stacking order, visibility, masks, opacity, and blend mode of document layers.',
    'A Kind filter, blend mode, Opacity, and Fill appear above a stack of named thumbnails with eye icons.',
    [PsTask('The sun covers the heron’s head and neck. Drag the Heron row above the Sun row in the document stack.','stack'),
     PsTask('Hide the red proofing grid by clicking the eye beside its named row while leaving all the art visible.','hide')],
    PsBodies.layers,['desktop/create-manage-layers/get-started-layers/work-with-the-layers-panel.html'],'F7'),
  PsEntry('Navigator',
    'Change the document zoom and pan using a miniature overview of the full image.',
    'A colored view box on the overview marks the visible area. A zoom percentage and slider sit below it.',
    [PsTask('Zoom in, then drag the red view box across the miniature of the whole poster to bring the heron’s beak into view.','zoom'),
     PsTask('Zoom in on the reeds using the slider beneath a miniature overview while keeping the full composition visible in that thumbnail.','zoom')],
    PsBodies.navigator,['desktop/get-started/learn-the-basics/navigate-and-pan-images.html']),
  PsEntry('Paragraph',
    'Format whole paragraphs, including justification, indents, and space before or after.',
    'The alignment and justification icons span the top. Indent and spacing fields sit above Hyphenate.',
    [PsTask('Change the two title lines from right-aligned to left-aligned using the alignment buttons above the indent and spacing fields.','paragraph'),
     PsTask('Inspect the credit paragraph’s first-line indent, space after, and Hyphenate setting before sending the unchanged proof to print.','inspect','Approved print with the credit line','Read the paragraph spacing and hyphenation settings')],
    PsBodies.paragraph,['desktop/text-typography/characters-glyphs/format-paragraphs.html']),
  PsEntry('Paths',
    'Store Pen outlines and turn them into selections, fills, or strokes.',
    'Work Path and saved outlines appear as thumbnails. The dotted-circle footer icon loads an outline as a selection.',
    [PsTask('The wing was traced with the Pen tool. Activate its saved Wing contour row to see that curve and its anchor points.','path'),
     PsTask('Find the named heron outline and use the dotted-circle icon beneath the saved outlines to load it as a selection.','selection')],
    PsBodies.paths,['desktop/draw-shapes-paths/create-shapes/manage-paths-in-the-paths-panel.html']),
  PsEntry('Patterns',
    'Organize reusable pattern tiles and apply repeating fills.',
    'Folder rows open into tiles with repeating motifs. Stock groups include Trees, Grass, and Water.',
    [PsTask('Open the Print textures folder of repeating tiles and apply the ink-dot tile over the landscape to get a printed texture.','texture'),
     PsTask('Your teacher supplied a .pat file containing the small wave motif. Import the repeat and use it to fill the strip beneath the title.','repeat')],
    PsBodies.patterns,['desktop/apply-painting-techniques/create-fill-with-patterns/manage-patterns-in-the-patterns-panel.html']),
  PsEntry('Properties',
    'Edit settings specific to the currently selected layer, adjustment, or mask.',
    'Selecting a layer mask changes this panel to Masks, with Density, Feather, and refinement controls.',
    [PsTask('The marsh image has an oval layer mask with Density set to 0%. On the selected mask, raise Density to 100% to show the oval opening.','mask'),
     PsTask('The orange sun has a black layer mask at 0% Density. Raise its mask Density to 65% so the paper beneath shows through.','fade')],
    PsBodies.properties,['desktop/create-masks/layer-masks/edit-and-refine-layer-masks.html','desktop/create-masks/layer-masks/mask-layers-with-vector-masks.html']),
  PsEntry('Styles',
    'Apply and organize saved combinations of layer effects.',
    'Grouped thumbnails preview complete layer-effect treatments, including bevels, shadows, and overlays.',
    [PsTask('Choose a saved layer-effect thumbnail that applies the dark-and-coral treatment to the plain title in one click.','style'),
     PsTask('The designer sent an .asl collection. Import the layer-effect treatments and apply the saved coral drop shadow to the headline.','shadow')],
    PsBodies.styles,['desktop/create-manage-layers/apply-layer-effects/add-layer-styles.html']),
  PsEntry('Swatches',
    'Save and reuse named colors, individually or in palette groups.',
    'Rows of flat, single-color chips and named color folders distinguish the saved palette.',
    [PsTask('Replace the mauve and slate with the saved tangerine and teal chips from the project’s named palette.','palette'),
     PsTask('Store the sampled orange as a named chip in the Marsh palette group for another student to reuse.','inspect','Orange already appears in the print','Save the orange chip in the project palette')],
    PsBodies.swatches,['desktop/adjust-color/choose-colors/work-with-the-swatches-panel.html']),
  PsEntry('Timeline',
    'Arrange and play animation frames or video tracks.',
    'Frame animation mode displays numbered thumbnails, a delay under each one, a loop menu, and playback controls.',
    [PsTask('Change the delay below the final animation thumbnail to half a second. The artwork in that frame stays the same.','inspect','Final frame artwork','Hold this frame for half a second'),
     PsTask('Build a three-frame flight from the first bird pose. Duplicate the frame, change the position for each pose, and preview the sequence on a loop.','frames')],
    PsBodies.timeline,['desktop/add-video-and-animation/create-animation-frames/create-frame-based-animations.html','desktop/add-video-and-animation/create-animation-frames/timeline-panel-controls-and-features.html'])
];
