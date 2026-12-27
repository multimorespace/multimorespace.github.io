import {products} from './products.mjs';
// Only public product information. The private project inventory is not published.
export const groups={
  utility:['Everyday tools','日常工具'], photo:['Photo & documents','照片与文档'],
  space:['Multiple accounts','多账号'], lifestyle:['Lifestyle & learning','生活与学习']
};
export const featured = {'multi-space':'com.multispace.appcloner',inkpdf:'com.xhstudio.pdftool',glasshome:'com.beasonapps.glasshome'};
const web='https://';
export const apps=[
 ['Etui: Everyday Tools','Etui 日常工具','ET','utility','#5237a8','com.multitoolbox.tools','etui.beasonapps.com/index.html','etui.beasonapps.com/en/privacy.html','A collection of practical tools for everyday tasks.','把常用的日常小工具放在一个应用里。'],
 ['QR Scanner','二维码扫描','QR','utility','#176052','com.beason.barscanner','qrscanner.beasonapps.com/','qrscanner.beasonapps.com/privacy/','Scan QR codes and barcodes.','快速扫描二维码和条形码。'],
 ['Calculator: History & Notes','计算器：历史与笔记','＋','utility','#1a5680','com.fideitrading.calculator',null,'calculator.beasonapps.com/privacy/','A calculator with an easy-to-revisit history and notes.','查看计算历史，为常用算式添加笔记。'],
 ['Quick Share','Quick Share 文件快传','QS','utility','#244b9f','com.quickshare.cloudlink.filetransfer','quickshare.beasonapps.com/','quickshare.beasonapps.com/privacy','Send files to nearby devices.','在附近设备之间传输文件。'],
 ['Auto Clicker: Auto Tapper','自动点击器','AC','utility','#613e95','com.beasonsapp.autoclicker',null,'clicker.beasonapps.com/private','Configure repeated taps and swipes.','按自己的设置重复执行点击和滑动。'],
 ['SiBrowser: Browser & Web Tools','SiBrowser 浏览器','Si','utility','#254d70','com.ipankstudio.lk25','browser.beasonapps.com/','browser.beasonapps.com/privacy.html','A browser with web tools.','带有网页工具的 Android 浏览器。'],
 ['InkPDF: PDF & Office Reader','InkPDF 文档阅读器','PDF','photo','#a33335','com.xhstudio.pdftool','pdf.beasonapps.com/','pdf.beasonapps.com/privacy.html','Read PDFs and Office documents on Android.','在 Android 上阅读 PDF 和 Office 文档。'],
 ['ID Photo Studio','ID Photo Studio 证件照','ID','photo','#1b527a','com.codex.idphoto','idphoto.beasonapps.com/','idphoto.beasonapps.com/privacy/','Create and prepare ID photos.','制作证件照并准备打印。'],
 ['Status Keeper','Status Keeper','SK','photo','#285c4d','com.beasonsapp.status','status.beasonapps.com/','status.beasonapps.com/privacy/','Keep copies of status photos and videos.','保存状态中的照片和视频。'],
 ['VidGrab','VidGrab','VG','photo','#724335','com.beasonsapp.vidgrab',null,'vidgrab.beasonapps.com/privacy','A utility for saving supported videos.','保存支持的视频内容。'],
 ['Multi Space','Multi Space 多开','MS','space','#5237a8','com.multispace.appcloner','multispace.beasonapps.com/','multispace.beasonapps.com/privacy-policy.html','Organize separate Android app instances into workspaces.','将独立的 Android 应用分身整理到不同工作区。'],
 ['Multi Space: Dual Apps','Multi Space 双开（Phantom）','PH','space','#1b527a','com.multiapp.morespace.app','phantom.beasonapps.com/','phantom.beasonapps.com/privacy.html','The Phantom app for running separate Android app instances.','Phantom 安卓应用分身，适合分开使用多个账号。'],
 ['WA-Dual Space','WA-Dual Space','WA','space','#176052','com.beasonsapp.wadualspace','wadualspace.beasonapps.com/','wadualspace.beasonapps.com/privacy/','Use a separate space for another account.','在独立空间中使用另一个账号。'],
 ['MoonWave','MoonWave 睡眠音景','MW','lifestyle','#244b9f','com.beasonapps.moonwave','moonwave.beasonapps.com/','moonwave.beasonapps.com/privacy','Mix ambient sounds for rest and focus.','组合环境音，用于休息与专注。'],
 ['Chinese Dictionary','汉语字典','汉','lifestyle','#8b3833','com.chinese.dictionary.hanzi','hanzi.beasonapps.com/','hanzi.beasonapps.com/privacy','Look up Chinese characters, words and idioms offline.','离线查汉字、词语和成语。'],
 ['Soft Days ASMR','Soft Days ASMR','SD','lifestyle','#884669','com.squishystudio.softdays.prototype',null,'softdays.beasonapps.com/privacy-en.html','Relax with soft sounds and gentle interactions.','体验轻柔声音和舒缓互动。'],
 ['Glass Home','Glass Home 桌面','GH','utility','#305a87','com.beasonapps.glasshome','glasshome.beasonapps.com/','glasshome.beasonapps.com/privacy','An Android launcher with a frosted look, widgets and app search.','带有毛玻璃风格、小组件和应用搜索的 Android 桌面。'],
 ['WorkoutLog','训练札记','WL','lifestyle','#385b3c','dev.beason.workoutlog','workout.beasonapps.com/','workout.beasonapps.com/privacy/','Plan sessions and keep a workout journal.','安排训练计划，记录每次训练。']
].map(([en,zh,icon,group,color,id,site,policy,desc,descZh])=>({en,zh,icon,group,color,id,site:site?web+site:null,product:Object.keys(featured).find(k=>featured[k]===id)||Object.keys(products).find(k=>products[k].id===id),policy:policy?web+policy:null,desc,descZh}));
