// Localize facts together so changes in one language can be checked against the other.
export const profiles = {
  'multi-space': {
    name: 'Multi Space', category: ['Multiple accounts','多账号管理'], os:'Android 7.0+',
    intro: ['Run separate instances of the same app and group accounts into workspaces.','为同一个应用创建独立分身，并按用途整理到不同工作区。'],
    detail: ['A second sign-in is easy to confuse with the first when both use the same icon. Multi Space gives each supported app instance its own local data and label. Group instances by project or by the part of your day you use them for. Open the numbered icon inside Multi Space to reach the account you chose.','两个账号使用同一图标时很容易开错。Multi Space 为受支持的应用分身分别保存本地数据和名称。你可以按项目或使用场景整理分身，直接在 Multi Space 中打开带编号的图标进入对应账号。'],
    features: [
      ['Give each instance a recognizable name and icon.','给每个分身设置容易识别的名称和图标。'],
      ['Move an existing instance between workspaces without signing in again.','在工作区之间移动已有分身，保留登录状态。'],
      ['Put a shortcut to a frequently used instance on a supported launcher.','在支持的桌面上为常用分身添加快捷方式。']
    ],
    shots: [
      ['multi-instances','Three numbered instances of the Demo Note test app.','测试应用 Demo Note 的三个带编号分身。'],
      ['multi-menu','Hold and release an icon to rename it or move it to a workspace.','长按图标后松手，可以改名或移至其他工作区。'],
      ['multi-color','An earlier workspace editor with a name field and color choices.','早期版本的工作区编辑页，可输入名称并选择颜色。']
    ],
    how: ['Create a second sign-in','创建独立登录的分身'],
    steps: [
      ['Install the original app and check that its service allows multiple accounts. In Multi Space, open Instances and tap +.','先安装原应用并确认服务允许多账号使用。在 Multi Space 的分身页点按 +。'],
      ['In Add apps, select one installed app and choose Continue.','在添加应用页选中一个已安装的应用，点按继续。'],
      ['Use a short label like Work, select a workspace and leave Number of instances at one. Tap Create 1 instance.','设置简短名称，例如“工作”，选择工作区，保留数量为 1，点按创建。'],
      ['After creation, return to Instances and open the numbered icon. Sign in with the other account and check its profile before sending anything.','创建完成后返回分身页，打开带编号的图标。用另一个账号登录，发送消息前先核对个人资料。']
    ],
    limits: ['The Android build targets ARM phones with Android 7.0 or newer. Google Play checks the specific device. Some services restrict additional sessions or require system components that behave differently inside a clone. Sign-in, location and notifications can vary. Check creation limits in the app before adding several copies.','此版本面向搭载 Android 7.0 或更高版本的 ARM 手机，具体设备请查看 Google Play。部分服务限制多账号，或依赖在分身中表现不同的系统组件。登录、定位和通知可能受影响。创建多个分身前请查看应用内的数量限制。'],
    faq: [
      ['Is a workspace a separate Android user?','工作区是独立的安卓用户吗？','A workspace groups icons. The instance holds the app data. Moving the icon does not create a fresh sign-in or a new Android profile.','工作区用于整理图标，应用数据保存在分身中。移动图标不会创建新的登录会话或安卓用户。'],
      ['Should I uninstall a copy to fix a shortcut?','快捷方式失效要卸载分身吗？','Open it from Instances first. If that works, recreate the shortcut. Uninstalling the instance removes its local data, including unsynced work.','先从分身页打开。如果能用，重新创建快捷方式。卸载分身会删除其本地数据，包括尚未同步的内容。'],
      ['Is this the Phantom app?','这是 Phantom 吗？','These are separate listings. Check for com.multispace.appcloner in the Play link. Phantom uses com.multiapp.morespace.app.','两者分别上架。此应用的 Google Play 链接包含 com.multispace.appcloner，Phantom 使用 com.multiapp.morespace.app。']
    ],
    changes: [
      ['2026-12-19','1.0.51','Fixed an Android 9 startup and import failure affecting some apps delivered in multiple parts.','修复 Android 9 启动及导入部分分包应用时的故障。'],
      ['2026-12-16','1.0.45','Added a choice of how many instances to create in one operation.','支持在创建时选择一次添加的分身数量。']
    ]
  },
  inkpdf: {
    name:'InkPDF', category:['PDF & documents','PDF 与文档'], os:'Android 7.0+',
    intro:['Read Office files, mark up PDFs, and add a handwritten signature on your phone.','阅读 Office 文件，在手机上批注 PDF 并添加手写签名。'],
    detail:['When a review arrives as a PDF and the original brief is a Word file, InkPDF keeps both within reach. Find a recent document, open a page from its thumbnail and mark the part that needs a change. For a form, use the signing pad to place a handwritten mark on the page.','收到 PDF 审阅稿和 Word 原稿时，可以在 InkPDF 中找到这两份文件。从缩略图打开需要修改的页面，在对应位置添加批注。填写表单时，也可以用签名板把手写签名放到页面上。'],
    features:[
      ['Read PDFs, Word documents and PowerPoint slides, including supported local files offline.','阅读 PDF、Word 文档和 PowerPoint 幻灯片，支持离线查看兼容的本地文件。'],
      ['Highlight selectable text, mark a region on a scan or leave a note at a point.','高亮可选择的文字，标记扫描件上的一块区域，或在指定位置添加笔记。'],
      ['Use Favorites for reference documents and Recent for files you just opened.','用收藏夹整理常用资料，用最近记录找回刚刚打开的文件。']
    ],
    shots:[
      ['ink-library','Recent test files and file-type filters in InkPDF 1.0.5.','InkPDF 1.0.5 最近文件与类型筛选，使用测试数据。'],
      ['ink-reader','Quarterly Notes.pdf in the 1.0.5 reader with two page thumbnails.','在 1.0.5 阅读器中查看两页的 Quarterly Notes.pdf。'],
      ['ink-sign','The signing pad in an Android 16 emulator before drawing.','Android 16 模拟器中的空白签名板。']
    ],
    how:['Review a PDF without losing the original','保留原稿并批注文档'],
    steps:[
      ['Keep the original in a safe folder. Tap Add, choose Import files and select the PDF so you can work on a copy.','原稿单独保存在安全位置。点按添加，选择导入文件，选中 PDF 后使用副本编辑。'],
      ['Open the copy and choose the page thumbnail. Open More, then Annotate.','打开副本，选择页面缩略图。打开更多菜单，选择批注。'],
      ['Choose Highlight for selectable words or Area for a scan. Drag across just the passage your reader should check.','可选择的文字用高亮，扫描件用区域标记。拖动选中需要对方检查的段落。'],
      ['Finish with Done or Save, depending on the version. If prompted, save a copy. Reopen that exact file to check the mark before you share it.','根据版本点按完成或保存。如有提示，请保存副本。分享前重新打开这份文件确认标记。']
    ],
    limits:['Android 7.0 or newer. A provider may allow reading but block writing. Some annotations from other editors can be visible without being editable. Opening a writable file directly can change it immediately. A drawn signature is an image, so check the recipient’s requirements before using it.','需要 Android 7.0 或更高版本。文件提供方可能只允许读取。其他编辑器生成的批注有时只能查看。直接打开可写文件时，更改可能立即写入。手写签名是图像，请先确认接收方的要求。'],
    faq:[
      ['Can I recover the file from Favorites?','可以用收藏夹恢复文件吗？','A favorite points to a file. If it moves or disappears, locate another copy in storage or ask the sender for the original.','收藏夹保存文件引用。如果文件已移动或丢失，请在存储中查找副本，或请发送人重发原稿。'],
      ['Why check the signature after saving?','为什么保存后还要检查签名？','In one Android 16 emulator test the saved mark landed lower and farther right than the preview. Open the saved copy and zoom in on the line. Start from a clean copy if it covers text.','一次 Android 16 模拟器测试中，保存后的签名位置比预览偏右下。请重新打开副本，放大检查签名行。若遮挡文字，请用干净副本重新操作。']
    ],
    changes:[
      ['2026-11-26','1.0.7','Added Settings and fixed a startup problem found while checking the release build.','新增设置页并修复测试发布版本时发现的启动问题。'],
      ['2026-10-25','1.0.5','Fixed a jump back to the first page when switching to single-page view.','修复切换为单页视图时跳回首页的问题。']
    ]
  },
  glasshome: {
    name:'Glass Home',category:['Home screen','桌面个性化'],os:'Android 11+',
    intro:['Personalize your home screen with a frosted dock, widgets, and quick app search.','使用磨砂质感的程序坞、小组件和快捷搜索个性化你的桌面。'],
    detail:['Glass Home replaces the Android home screen. Put the few apps you use constantly in the dock and leave the rest in the App Library. A pull down opens search, while a swipe from the first page gives widgets their own space. You can try this layout and return to the previous launcher through Android settings.','Glass Home 可以替换 Android 系统桌面。把常用应用放在程序坞，其余应用保留在应用资源库。下拉即可搜索，从第一页向右滑动可以单独查看小组件。体验完也可以在系统设置中切换回原来的桌面。'],
    features:[
      ['Arrange shortcuts, folders and a dock over your wallpaper.','在壁纸上摆放快捷方式、文件夹和程序坞。'],
      ['Swipe left from the last page to browse the App Library by category.','从最后一页向左滑动，在应用资源库中按分类浏览。'],
      ['Choose a clock or calendar widget and adjust the layout around it.','选择时钟或日历小组件，按其大小调整桌面布局。']
    ],
    shots:[
      ['glass-home','Home screen and dock on an emulator running preview.47.','preview.47 模拟器上的桌面与程序坞。'],
      ['glass-search','A search for the letter C in preview.47.','在 preview.47 中搜索字母 C。'],
      ['glass-widget','Clock and battery choices in the preview.47 widget picker.','preview.47 小组件选择器中的时钟和电量选项。']
    ],
    how:['Set up a home screen you can switch back from','设置桌面并保留切换方式'],
    steps:[
      ['Open Android’s default app settings and note your current Home app. Keep it installed.','打开系统默认应用设置，记下当前桌面应用并保留安装。'],
      ['Open Glass Home, choose Set as default launcher and select Glass Home in the Android chooser. Press Home to check the selection.','打开 Glass Home，点按设为默认桌面，在系统选择器中选中 Glass Home。按主屏幕键检查设置。'],
      ['Pull down to search for a favorite app. From the App Library, drag a shortcut to a free position on your home screen.','下拉搜索常用应用。从应用资源库拖动快捷方式到桌面空位。'],
      ['Touch and hold empty space, open Widgets, then tap Add or drag the preview. Leave room for the size shown in the picker.','长按空白处打开小组件，点按添加或拖动预览。按选择器中的尺寸预留空间。']
    ],
    limits:['Android 11 or newer. Home app settings, widget providers and rendering effects vary by device. Calendar and notification access are optional. The optional double-tap lock action uses an accessibility service. You can leave it off while arranging the desktop.','需要 Android 11 或更高版本。桌面设置、小组件来源和渲染效果因设备而异。日历和通知访问均可选，双击锁屏功能使用无障碍服务，整理桌面时可以不开启。'],
    faq:[
      ['Where did my previous home screen go?','如何切回原来的桌面？','Search Settings for Home app or Default apps. Select the launcher you noted earlier and press Home. Each launcher maintains its own layout.','在设置中搜索主屏幕应用或默认应用。选回之前记录的桌面，再按主屏幕键。不同桌面分别保存布局。'],
      ['What if a widget does not fit?','小组件放不下怎么办？','Try a blank page and compare the grid size to the preview. A 4 × 2 widget needs four adjacent columns across two rows. Some providers also ask you to finish setup first.','尝试空白页并核对预览尺寸。4 × 2 小组件需要连续四列两行的空间。部分小组件还要先完成提供方的设置。']
    ],
    changes:[
      ['2026-12-18','v94','Added calendar and clock customization and refined swiping between side panels.','增加日历和时钟自定义选项，改善侧屏滑动。'],
      ['2026-12-16','v92','Expanded layout choices and updated wallpaper and search controls.','增加布局选项并更新壁纸与搜索控件。']
    ]
  }
};
