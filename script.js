// ==UserScript==
// @name         Twitter/X Media Downloader
// @name:ja      Twitter/X メディアダウンローダー
// @name:zh-CN   Twitter/X 媒体下载器
// @name:zh-TW   Twitter/X 媒體下載器
// @description        One-click download of Twitter/X images, videos and GIFs with custom filenames and history. Convert videos to compact GIFs locally (trim editor, up to 15 s) and pick a smaller size when an MP4/GIF exceeds 10 MB.
// @description:ja     Twitter/X の画像・動画・GIF をワンクリックで保存。カスタムファイル名と履歴に対応。動画はトリミング（最大 15 秒）してローカルで軽量な GIF に変換でき、10 MB を超える MP4/GIF はサイズを選べます。
// @description:zh-CN  一键下载 Twitter/X 图片、视频和 GIF，支持自定义文件名与下载记录；视频可裁剪（最长 15 秒）并在本地转换为体积更小的 GIF，超过 10 MB 的 MP4/GIF 可选择大小档位。
// @description:zh-TW  一鍵下載 Twitter/X 圖片、影片和 GIF，支援自訂檔名與下載紀錄；影片可裁剪（最長 15 秒）並在本機轉換為體積更小的 GIF，超過 10 MB 的 MP4/GIF 可選擇大小檔位。
// @author      ShanksSU
// @namespace    https://github.com/ShanksSU/twitter-media-downloader
// @version     0.3.14
// @match       https://twitter.com/*
// @match       https://x.com/*
// @icon        https://www.google.com/s2/favicons?sz=64&domain=x.com
// @grant       GM_setValue
// @grant       GM_getValue
// @grant       GM_download
// @grant       GM_addStyle
// @grant       GM_xmlhttpRequest
// @connect     pbs.twimg.com
// @connect     video.twimg.com
// @license     MIT
// @downloadURL https://update.greasyfork.org/scripts/571423/TwitterX%20Media%20Downloader.user.js
// @updateURL https://update.greasyfork.org/scripts/571423/TwitterX%20Media%20Downloader.meta.js
// ==/UserScript==

class Config {
    static version = '0.3.14';
    static AUTH_TOKEN = 'Bearer AAAAAAAAAAAAAAAAAAAAANRILgAAAAAAnNwIzUejRCOuH5E6I8xnZz4puTs%3D1Zv7ttfk8LF81IUq16cHjhLTvJu4FA33AGWWjCpTnA';
    static defaultFilename = '{user-name}(@{user-id})_{index}';
    static language = {
        en: { download: 'Download', completed: 'Download Completed', settings: 'Settings', history: 'Download Log', empty: 'No history yet.', unknown_date: 'Unknown Date', saved: 'Saved', dialog: { title: 'Download Settings', save: 'Save', save_history: 'Remember download history', auto_bookmark: 'Auto Bookmark on Download', enable_shortcut: 'Enable Keyboard Shortcut', gif_dither: 'GIF dithering (smoother gradients, slightly larger file)', gif_tolerance: 'GIF tolerant diff (much smaller for noisy videos, near-lossless)', clear_history: 'Clear All History', clear_confirm: 'Clear all download history?', pattern: 'File Name Pattern', preview: 'Preview:', empty_pattern: 'Pattern cannot be empty.', reset: '(Reset)', custom_mode: '(Custom Mode)', tag_mode: '(Tag Mode)', shortcut: 'Keyboard Shortcut:', tags: { '{user-name}': 'User Name', '{user-id}': 'User ID', '{status-id}': 'Tweet ID', '{date-time}': 'Time (UTC)', '{date-time-local}': 'Time (Local)', '{full-text}': 'Full Text', '{fav-count}': 'Likes', '{file-type}': 'Media Type', '{file-name}': 'Original Filename', '{media-count}': 'Media Count', '{index}': 'Index', '{rt-user-name}': 'RT User Name', '{rt-user-id}': 'RT User ID' } }, table: { thumb: 'Thumb', user: 'User', type: 'Type', size: 'Size', postTime: 'Post Time', downTime: 'Download Time', action: 'Action', go: 'Go', del: 'Delete' }, gif: {"button": "GIF", "button_title": "Convert video to GIF (up to {n}s; trim longer videos; no audio)", "cancelled": "Download cancelled", "close": "Close", "cancel": "Cancel", "size_title": "Choose {kind} file size", "size_lead_single": "The file exceeds 10 MB. Confirm the download or cancel.", "size_lead": "Choose a smaller size if needed. The largest option is selected by default.", "size_note_gif_single": "This original GIF exceeds 10 MB. Confirm to keep the original file, or cancel.", "size_note_gif": "≈ means estimated size; the result depends on the images. Smaller options reduce resolution or frame rate, keeping the same duration.", "size_note_mp4_single": "Only one MP4 version is available for this video.", "size_note_mp4": "Smaller options may reduce resolution. ≈ is a bitrate estimate; actual size may differ.", "size_download_original": "Download original", "size_convert": "Convert & download", "size_download": "Download selection", "tier_large": "Large · Default", "tier_medium": "Medium", "tier_small": "Small", "size_unknown": "Unknown size", "original_gif": "Original GIF", "trim_label": "Trim video to GIF", "trim_title": "Trim to GIF", "source": "Source", "max": "Max", "preview": "Video preview", "go_in": "Go to In", "prev_frame": "Previous frame", "play": "Play / pause selection", "next_frame": "Next frame", "go_out": "Go to Out", "loop": "Loop", "mark_in_title": "Mark In at playhead", "mark_in": "In", "mark_out_title": "Mark Out at playhead", "mark_out": "Out", "in_short": "In", "out_short": "Out", "in_seconds": "In (s)", "out_seconds": "Out (s)", "timeline": "Trim timeline", "move_selection": "Move selection", "in_point": "In point", "out_point": "Out point", "playhead": "Playhead", "keys": "Space play · I / O mark in/out · ← → frame (Shift ±1s) · L loop", "convert": "Convert to GIF", "output": "Output {w} × {h} · {fps} fps · {frames} frames · no audio", "limit": "{n}s limit reached — drag the middle of the selection to move it.", "preview_failed": "Preview could not play. Please retry.", "options": "GIF options", "dither": "Dither", "dither_title": "Ordered dithering: smoother gradients, slightly larger file", "tolerance": "Tolerant diff", "tolerance_title": "Treat nearly identical colours as unchanged: much smaller files for noisy videos, near-lossless", "errors": {"GIF_CANCELLED": "Cancelled", "SIZE_PICKER_UNAVAILABLE": "Size selection unavailable. Refresh X and retry.", "INVALID_SIZE_OPTION": "Invalid size option.", "DECODE_FAILED": "Video decoding failed.", "DECODE_TIMEOUT": "Video decoding timed out.", "INVALID_DURATION": "Could not read the video duration.", "TOO_LONG": "Only videos up to {n}s can be converted.", "INVALID_RANGE": "Invalid trim range.", "SOURCE_TOO_LARGE": "Source file exceeds 100 MB.", "NEED_VIDEO": "A video source is required.", "INVALID_METADATA": "Invalid video information.", "INVALID_PROFILE": "Invalid GIF size option.", "OUTPUT_TOO_LARGE": "GIF exceeds 100 MB.", "NO_MP4": "No MP4 source available.", "NO_VIDEO": "This post has no video to convert.", "PREVIEW_FAILED": "Preview video decoding failed.", "HTTP": "Download failed (HTTP {status}).", "CANVAS_UNAVAILABLE": "Canvas is unavailable in this browser.", "CONVERT_FAILED": "GIF conversion failed."}} },
        ja: { download: 'ダウンロード', completed: 'ダウンロード完了', settings: '設定', history: 'ダウンロード履歴', empty: '履歴はありません。', unknown_date: '日付不明', saved: '保存しました', dialog: { title: 'ダウンロード設定', save: '保存', save_history: 'ダウンロード履歴を保存する', auto_bookmark: 'ダウンロード時に自動ブックマーク', enable_shortcut: 'キーボードショートカットを有効にする', gif_dither: 'GIF ディザリング（グラデーションが滑らか、容量やや増）', gif_tolerance: 'GIF 許容差分（ノイズの多い動画で大幅に軽量、ほぼ劣化なし）', clear_history: '履歴をクリア', clear_confirm: 'ダウンロード履歴を削除する？', pattern: 'ファイル名パターン', preview: 'プレビュー:', empty_pattern: 'パターンは空にできません。', reset: '(リセット)', custom_mode: '(カスタム)', tag_mode: '(タグモード)', shortcut: 'ショートカットキー:', tags: { '{user-name}': 'ユーザー名', '{user-id}': 'ユーザーID', '{status-id}': 'ツイートID', '{date-time}': '時間 (UTC)', '{date-time-local}': '時間 (ローカル)', '{full-text}': 'ツイート本文', '{fav-count}': 'いいね数', '{file-type}': 'メディア種類', '{file-name}': '元のファイル名', '{media-count}': 'メディア数', '{index}': 'インデックス', '{rt-user-name}': 'RT ユーザー名', '{rt-user-id}': 'RT ユーザーID' } }, table: { thumb: 'サムネ', user: 'ユーザー', type: '種類', size: 'サイズ', postTime: '投稿時間', downTime: '保存時間', action: 'アクション', go: '開く', del: '削除' }, gif: {"button": "GIF", "button_title": "動画を GIF に変換（最大 {n} 秒、長い動画はトリミング可、音声なし）", "cancelled": "ダウンロードをキャンセルしました", "close": "閉じる", "cancel": "キャンセル", "size_title": "{kind} のファイルサイズを選択", "size_lead_single": "ファイルが 10 MB を超えています。ダウンロードするかキャンセルしてください。", "size_lead": "必要に応じて小さいサイズを選べます。既定では最大サイズが選択されています。", "size_note_gif_single": "この元の GIF は 10 MB を超えています。元のファイルのまま保存するか、キャンセルしてください。", "size_note_gif": "≈ は推定サイズで、実際の結果は映像の内容によって変わります。小さいサイズは解像度またはフレームレートを下げますが、長さは変わりません。", "size_note_mp4_single": "この動画には MP4 が 1 種類しかなく、小さいサイズはありません。", "size_note_mp4": "小さいサイズは画質が下がる場合があります。≈ はビットレートからの推定で、実際のサイズとは異なる場合があります。", "size_download_original": "元のファイルを保存", "size_convert": "変換して保存", "size_download": "選択したサイズで保存", "tier_large": "大 · 既定", "tier_medium": "中", "tier_small": "小", "size_unknown": "サイズ不明", "original_gif": "元の GIF", "trim_label": "動画をトリミングして GIF に変換", "trim_title": "GIF にトリミング", "source": "元動画", "max": "上限", "preview": "動画プレビュー", "go_in": "イン点へ移動", "prev_frame": "前のフレーム", "play": "選択範囲を再生 / 一時停止", "next_frame": "次のフレーム", "go_out": "アウト点へ移動", "loop": "ループ再生", "mark_in_title": "再生ヘッドの位置をイン点に設定", "mark_in": "イン点", "mark_out_title": "再生ヘッドの位置をアウト点に設定", "mark_out": "アウト点", "in_short": "イン", "out_short": "アウト", "in_seconds": "イン点（秒）", "out_seconds": "アウト点（秒）", "timeline": "トリミング用タイムライン", "move_selection": "選択範囲を移動", "in_point": "イン点", "out_point": "アウト点", "playhead": "再生ヘッド", "keys": "Space 再生 · I / O イン・アウト点 · ← → コマ送り（Shift で ±1 秒）· L ループ", "convert": "GIF に変換", "output": "出力 {w} × {h} · {fps} fps · {frames} フレーム · 音声なし", "limit": "上限の {n} 秒に達しました。選択範囲の中央をドラッグすると全体を移動できます。", "preview_failed": "プレビューを再生できませんでした。もう一度お試しください。", "options": "GIF オプション", "dither": "ディザ", "dither_title": "順序ディザ：グラデーションが滑らかになり、容量はやや増えます", "tolerance": "許容差分", "tolerance_title": "ほぼ同じ色を変化なしとして扱います：ノイズの多い動画で大幅に軽量化（ほぼ劣化なし）", "errors": {"GIF_CANCELLED": "キャンセルしました", "SIZE_PICKER_UNAVAILABLE": "サイズ選択を準備できません。X を再読み込みしてやり直してください。", "INVALID_SIZE_OPTION": "無効なサイズオプションです。", "DECODE_FAILED": "動画のデコードに失敗しました。", "DECODE_TIMEOUT": "動画のデコードがタイムアウトしました。", "INVALID_DURATION": "動画の長さを取得できません。", "TOO_LONG": "変換できるのは {n} 秒以内の動画のみです。", "INVALID_RANGE": "トリミング範囲が無効です。", "SOURCE_TOO_LARGE": "元ファイルが 100 MB を超えています。", "NEED_VIDEO": "動画ファイルが必要です。", "INVALID_METADATA": "動画情報が無効です。", "INVALID_PROFILE": "無効な GIF サイズです。", "OUTPUT_TOO_LARGE": "GIF が 100 MB を超えました。", "NO_MP4": "MP4 動画が見つかりません。", "NO_VIDEO": "この投稿には変換できる動画がありません。", "PREVIEW_FAILED": "プレビュー動画のデコードに失敗しました。", "HTTP": "ダウンロードに失敗しました（HTTP {status}）。", "CANVAS_UNAVAILABLE": "このブラウザでは Canvas を使用できません。", "CONVERT_FAILED": "GIF 変換に失敗しました。"}} },
        zh: { download: '下载', completed: '下载完成', settings: '设置', history: '下载记录', empty: '暂无记录。', unknown_date: '未知时间', saved: '已保存', dialog: { title: '下载设置', save: '保存', save_history: '保存下载记录', auto_bookmark: '下载时自动加入书签', enable_shortcut: '启用快捷键', gif_dither: 'GIF 抖动（渐变更平滑，文件略大）', gif_tolerance: 'GIF 容差差分（噪点多的视频体积大幅减小，近乎无损）', clear_history: '(清除)', clear_confirm: '确认要清除下载记录？', pattern: '文件名格式', preview: '预览:', empty_pattern: '文件名格式不能为空。', reset: '(重置)', custom_mode: '(自订模式)', tag_mode: '(标签模式)', shortcut: '快捷键设定:', tags: { '{user-name}': '用户名称', '{user-id}': '用户账号', '{status-id}': '推文 ID', '{date-time}': '时间 (UTC)', '{date-time-local}': '时间 (本地)', '{full-text}': '推文內文', '{fav-count}': '点赞数', '{file-type}': '媒体类型', '{file-name}': '原始文件名', '{media-count}': '媒体总数', '{index}': '序号', '{rt-user-name}': '转帖者名称', '{rt-user-id}': '转帖者账号' } }, table: { thumb: '缩图', user: '用户', type: '类型', size: '大小', postTime: '贴文时间', downTime: '下载时间', action: '动作', go: '前往', del: '删除' }, gif: {"button": "转 GIF", "button_title": "视频转 GIF（最多 {n} 秒，长视频可裁剪，无声音）", "cancelled": "已取消下载", "close": "关闭", "cancel": "取消", "size_title": "选择 {kind} 文件大小", "size_lead_single": "已确认文件超过 10 MB，请选择下载或取消。", "size_lead": "较大文件可选择更小档位，默认保留最大档。", "size_note_gif_single": "此原始 GIF 超过 10 MB。确认后按原文件保存，或取消下载。", "size_note_gif": "≈ 为预估大小，实际结果随画面变化。小档会降低分辨率或帧率，时长不变。", "size_note_mp4_single": "此视频仅提供一个 MP4 版本，暂无更小档位。", "size_note_mp4": "较小档位可能降低清晰度。≈ 为按码率估算，实际大小可能不同。", "size_download_original": "下载原文件", "size_convert": "转换并下载", "size_download": "下载所选档位", "tier_large": "大 · 默认", "tier_medium": "中", "tier_small": "小", "size_unknown": "无法预估", "original_gif": "原始 GIF", "trim_label": "裁剪视频并转为 GIF", "trim_title": "裁剪为 GIF", "source": "源", "max": "上限", "preview": "视频预览", "go_in": "跳到入点", "prev_frame": "上一帧", "play": "播放 / 暂停选区", "next_frame": "下一帧", "go_out": "跳到出点", "loop": "循环播放", "mark_in_title": "在播放头处设为入点", "mark_in": "入点", "mark_out_title": "在播放头处设为出点", "mark_out": "出点", "in_short": "入", "out_short": "出", "in_seconds": "入点（秒）", "out_seconds": "出点（秒）", "timeline": "剪辑时间轴", "move_selection": "移动选区", "in_point": "入点", "out_point": "出点", "playhead": "播放头", "keys": "空格 播放 · I / O 入出点 · ← → 逐帧（Shift ±1 秒）· L 循环", "convert": "转换为 GIF", "output": "输出 {w} × {h} · {fps} fps · {frames} 帧 · 无声音", "limit": "已达 {n} 秒上限：选区不能再扩大，可拖动选区中部整体移动。", "preview_failed": "无法播放预览，请重试。", "options": "GIF 选项", "dither": "抖动", "dither_title": "有序抖动：渐变更平滑，文件略大", "tolerance": "容差差分", "tolerance_title": "把几乎相同的颜色视为未变化：噪点多的视频体积大幅减小，近乎无损", "errors": {"GIF_CANCELLED": "已取消", "SIZE_PICKER_UNAVAILABLE": "大小选择未就绪，请刷新 X 后重试。", "INVALID_SIZE_OPTION": "无效的大小选项。", "DECODE_FAILED": "视频解码失败。", "DECODE_TIMEOUT": "视频解码超时。", "INVALID_DURATION": "无法读取视频时长。", "TOO_LONG": "仅支持 {n} 秒以内的视频。", "INVALID_RANGE": "裁剪起止时间无效。", "SOURCE_TOO_LARGE": "源文件超过 100 MB。", "NEED_VIDEO": "需要视频源文件。", "INVALID_METADATA": "无效的视频信息。", "INVALID_PROFILE": "无效的 GIF 档位。", "OUTPUT_TOO_LARGE": "GIF 文件超过 100 MB。", "NO_MP4": "未找到 MP4 视频源。", "NO_VIDEO": "这条帖子没有可转换的视频。", "PREVIEW_FAILED": "预览视频解码失败。", "HTTP": "下载失败（HTTP {status}）。", "CANVAS_UNAVAILABLE": "当前浏览器无法使用 Canvas。", "CONVERT_FAILED": "GIF 转换失败。"}} },
        'zh-Hant': { download: '下載', completed: '下載完成', settings: '設置', history: '下載紀錄', empty: '暫無紀錄。', unknown_date: '未知時間', saved: '已保存', dialog: { title: '下載設置', save: '保存', save_history: '保存下載記錄', auto_bookmark: '下載時自動加入書籤', enable_shortcut: '啟用快捷鍵', gif_dither: 'GIF 抖動（漸層更平滑，檔案略大）', gif_tolerance: 'GIF 容差差分（雜訊多的影片體積大幅減小，近乎無損）', clear_history: '(清除)', clear_confirm: '確認要清除下載記錄？', pattern: '文件名規則', preview: '預覽:', empty_pattern: '文件名規則不能為空。', reset: '(重置)', custom_mode: '(自訂模式)', tag_mode: '(標籤模式)', shortcut: '快捷鍵設定:', tags: { '{user-name}': '使用者名稱', '{user-id}': '使用者帳號', '{status-id}': '推文 ID', '{date-time}': '時間 (UTC)', '{date-time-local}': '時間 (本地)', '{full-text}': '推文內文', '{fav-count}': '喜歡數量', '{file-type}': '媒體類型', '{file-name}': '原始檔名', '{media-count}': '媒體總數', '{index}': '排序序號', '{rt-user-name}': 'RT User Name', '{rt-user-id}': 'RT User ID' } }, table: { thumb: '縮圖', user: '用戶', type: '類型', size: '大小', postTime: '貼文時間', downTime: '下載時間', action: '動作', go: '前往', del: '刪除' }, gif: {"button": "轉 GIF", "button_title": "影片轉 GIF（最多 {n} 秒，長影片可裁剪，無聲音）", "cancelled": "已取消下載", "close": "關閉", "cancel": "取消", "size_title": "選擇 {kind} 檔案大小", "size_lead_single": "檔案已超過 10 MB，請選擇下載或取消。", "size_lead": "較大檔案可選擇更小檔位，預設保留最大檔。", "size_note_gif_single": "此原始 GIF 超過 10 MB。確認後按原檔儲存，或取消下載。", "size_note_gif": "≈ 為預估大小，實際結果隨畫面變化。小檔會降低解析度或影格率，時長不變。", "size_note_mp4_single": "此影片僅提供一個 MP4 版本，暫無更小檔位。", "size_note_mp4": "較小檔位可能降低清晰度。≈ 為依位元率估算，實際大小可能不同。", "size_download_original": "下載原檔", "size_convert": "轉換並下載", "size_download": "下載所選檔位", "tier_large": "大 · 預設", "tier_medium": "中", "tier_small": "小", "size_unknown": "無法預估", "original_gif": "原始 GIF", "trim_label": "裁剪影片並轉為 GIF", "trim_title": "裁剪為 GIF", "source": "來源", "max": "上限", "preview": "影片預覽", "go_in": "跳到入點", "prev_frame": "上一格", "play": "播放 / 暫停選取範圍", "next_frame": "下一格", "go_out": "跳到出點", "loop": "循環播放", "mark_in_title": "在播放頭處設為入點", "mark_in": "入點", "mark_out_title": "在播放頭處設為出點", "mark_out": "出點", "in_short": "入", "out_short": "出", "in_seconds": "入點（秒）", "out_seconds": "出點（秒）", "timeline": "剪輯時間軸", "move_selection": "移動選取範圍", "in_point": "入點", "out_point": "出點", "playhead": "播放頭", "keys": "空白鍵 播放 · I / O 入出點 · ← → 逐格（Shift ±1 秒）· L 循環", "convert": "轉換為 GIF", "output": "輸出 {w} × {h} · {fps} fps · {frames} 格 · 無聲音", "limit": "已達 {n} 秒上限：選取範圍無法再擴大，可拖曳中間整體移動。", "preview_failed": "無法播放預覽，請重試。", "options": "GIF 選項", "dither": "抖動", "dither_title": "有序抖動：漸層更平滑，檔案略大", "tolerance": "容差差分", "tolerance_title": "將幾乎相同的顏色視為未變化：雜訊多的影片體積大幅減小，近乎無損", "errors": {"GIF_CANCELLED": "已取消", "SIZE_PICKER_UNAVAILABLE": "大小選擇尚未就緒，請重新整理 X 後重試。", "INVALID_SIZE_OPTION": "無效的大小選項。", "DECODE_FAILED": "影片解碼失敗。", "DECODE_TIMEOUT": "影片解碼逾時。", "INVALID_DURATION": "無法讀取影片時長。", "TOO_LONG": "僅支援 {n} 秒以內的影片。", "INVALID_RANGE": "裁剪起訖時間無效。", "SOURCE_TOO_LARGE": "來源檔案超過 100 MB。", "NEED_VIDEO": "需要影片來源檔案。", "INVALID_METADATA": "無效的影片資訊。", "INVALID_PROFILE": "無效的 GIF 檔位。", "OUTPUT_TOO_LARGE": "GIF 檔案超過 100 MB。", "NO_MP4": "找不到 MP4 影片來源。", "NO_VIDEO": "這則貼文沒有可轉換的影片。", "PREVIEW_FAILED": "預覽影片解碼失敗。", "HTTP": "下載失敗（HTTP {status}）。", "CANVAS_UNAVAILABLE": "目前瀏覽器無法使用 Canvas。", "CONVERT_FAILED": "GIF 轉換失敗。"}} }
    };

    static logIconUri = `data:image/svg+xml;charset=utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23999' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z'%3E%3C/path%3E%3Cpolyline points='14 2 14 8 20 8'%3E%3C/polyline%3E%3Cline x1='16' y1='13' x2='8' y2='13'%3E%3C/line%3E%3Cline x1='16' y1='17' x2='8' y2='17'%3E%3C/line%3E%3Cpolyline points='10 9 9 9 8 9'%3E%3C/polyline%3E%3C/svg%3E`;

    static media_btn_css = `
        .tmd-down {margin-left: 12px; order: 99; position: relative;}
        button.tmd-gif {align-self: center; border: 1px solid #536471; border-radius: 12px; padding: 3px 7px; background: transparent; color: #536471; font: bold 11px sans-serif; cursor: pointer;}
        button.tmd-gif.tmd-media {right: 38px; top: 2px; background: #15202b; color: #fff;}
        button.tmd-gif.completed {color: #00ba7c; border-color: #00ba7c;}
        button.tmd-gif.failed {color: #f4212e; border-color: #f4212e;}
        .tmd-notice {position: fixed; bottom: 24px; left: 50%; transform: translateX(-50%); z-index: 10001; max-width: 85vw; padding: 12px 18px; border-radius: 8px; background: #15202b; color: #fff; font: 14px sans-serif; box-shadow: 0 2px 12px #0005;}
        .tmd-down:hover > div > div > div > div {color: #FFD700;}
        .tmd-down:hover > div > div > div > div > div {background-color: rgba(255, 215, 0, 0.1);}
        .tmd-down:active > div > div > div > div > div {background-color: rgba(255, 215, 0, 0.2);}
        .tmd-down:hover svg {color: #FFD700;}
        .tmd-down:hover div:first-child:not(:last-child) {background-color: rgba(255, 215, 0, 0.1);}
        .tmd-down:active div:first-child:not(:last-child) {background-color: rgba(255, 215, 0, 0.2);}
        .tmd-down.tmd-media {position: absolute; right: 0;}
        .tmd-down.tmd-media > div {display: flex; border-radius: 99px; margin: 2px;}
        .tmd-down.tmd-media > div > div {display: flex; margin: 6px; color: #fff;}
        .tmd-down.tmd-media:hover > div {background-color: rgba(255,255,255, 0.6);}
        .tmd-down.tmd-media:hover > div > div {color: #FFD700;}
        .tmd-down.tmd-media:not(:hover) > div > div {filter: drop-shadow(0 0 1px #000);}
        .tmd-down g {display: none;}
        .tmd-down.download g.download, .tmd-down.completed g.completed, .tmd-down.exist g.completed, .tmd-down.loading g.loading,.tmd-down.failed g.failed {display: unset;}
        .tmd-down.exist svg {color: #FFD700;}
        .tmd-down.loading[data-tmd-progress]::before {content: attr(data-tmd-progress); position: absolute; bottom: 100%; right: 0; padding: 3px 5px; border-radius: 4px; background: #15202b; color: #fff; font: 11px sans-serif; white-space: nowrap; pointer-events: none;}
        .tmd-down.loading svg {animation: spin 1s linear infinite; color: #FFD700;}
        @keyframes spin {0% {transform: rotate(0deg);} 100% {transform: rotate(360deg);}}
        @keyframes tmd-pop-anim {
            0% { transform: scale(0); opacity: 0; }
            50% { transform: scale(1.3); opacity: 1; }
            100% { transform: scale(1); }
        }
        @keyframes tmd-burst-anim {
            0% {
                box-shadow:
                    0 -10px 0 0 #00ba7c, 7px -7px 0 0 #FFD700,
                    10px 0 0 0 #00ba7c,  7px 7px 0 0 #FFD700,
                    0 10px 0 0 #00ba7c,  -7px 7px 0 0 #FFD700,
                    -10px 0 0 0 #00ba7c, -7px -7px 0 0 #FFD700;
                opacity: 1;
                transform: translate(-50%, -50%) scale(0.5);
            }
            100% {
                box-shadow:
                    0 -25px 0 0 #00ba7c, 18px -18px 0 0 #FFD700,
                    25px 0 0 0 #00ba7c,  18px 18px 0 0 #FFD700,
                    0 25px 0 0 #00ba7c,  -18px 18px 0 0 #FFD700,
                    -25px 0 0 0 #00ba7c, -18px -18px 0 0 #FFD700;
                opacity: 0;
                transform: translate(-50%, -50%) scale(1.2);
            }
        }
        .tmd-down.completed svg {
            color: #00ba7c;
            animation: tmd-pop-anim 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
        }
        .tmd-down.completed:hover div:first-child:not(:last-child) {
            background-color: rgba(0, 186, 124, 0.2);
        }
        .tmd-down.completed::after {
            content: '';
            position: absolute;
            top: 50%;
            left: 50%;
            width: 4px;
            height: 4px;
            border-radius: 50%;
            transform: translate(-50%, -50%);
            animation: tmd-burst-anim 0.6s ease-out forwards;
            pointer-events: none;
        }
        .tmd-down.tmd-img {position: absolute; right: 0; bottom: 0; display: none !important;}
        .tmd-down.tmd-img > div {display: flex; border-radius: 99px; margin: 2px; background-color: rgba(255,255,255, 0.6);}
        .tmd-down.tmd-img > div > div {display: flex; margin: 6px; color: #fff !important;}
        .tmd-down.tmd-img:not(:hover) > div > div {filter: drop-shadow(0 0 1px #000);}
        .tmd-down.tmd-img:hover > div > div {color: #FFD700;}
        :hover > .tmd-down.tmd-img, .tmd-img.loading, .tmd-img.completed, .tmd-img.exist, .tmd-img.failed {display: block !important;}
        .tweet-detail-action-item {width: 20% !important;}
    `;

    static modal_structure_css = `
        .tmd-modal-wrapper {position: fixed; left: 0; top: 0; width: 100%; height: 100%; background-color: rgba(0,0,0,0.5); z-index: 10000; display: flex; justify-content: center; align-items: center;}
        .tmd-modal-dialog {background-color: #fff; border-radius: 10px; width: 850px; max-width: 95vw; display: flex; flex-direction: column; color: #0f1419; font-family: sans-serif; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.15); transition: background-color 0.2s, color 0.2s;}
        .tmd-modal-header {padding: 15px 20px; border-bottom: 1px solid #eff3f4; display: flex; justify-content: space-between; align-items: center; background: #f7f9f9; transition: background-color 0.2s;}
        .tmd-modal-header-left {display: flex; align-items: center; gap: 10px;}
        .tmd-modal-title {margin: 0; font-size: 18px; font-weight: bold;}
        .tmd-modal-actions {display: flex; align-items: center; gap: 15px;}
        .tmd-icon-btn {cursor: pointer; display: flex; align-items: center; color: #536471; background: none; border: none; padding: 0; transition: color 0.2s;}
        .tmd-icon-btn:hover {color: #0f1419;}
        .tmd-icon-btn.danger {color: #f4212e;}
        .tmd-icon-btn.danger:hover {color: #c50f1a;}
        .tmd-modal-content {overflow-y: auto; max-height: 60vh; padding: 0;}
        .tmd-modal-settings {padding: 20px; overflow-y: auto; max-height: 60vh;}
        .tmd-empty-text {text-align: center; color: #536471; margin: 20px 0; padding: 20px;}
        .tmd-modal-content::-webkit-scrollbar, .tmd-table-wrapper::-webkit-scrollbar {width: 8px; height: 8px;}
        .tmd-modal-content::-webkit-scrollbar-track, .tmd-table-wrapper::-webkit-scrollbar-track {background: #ffffff; border-radius: 4px;}
        .tmd-modal-content::-webkit-scrollbar-thumb, .tmd-table-wrapper::-webkit-scrollbar-thumb {background: #cccccc; border-radius: 4px;}
        .tmd-modal-content::-webkit-scrollbar-thumb:hover, .tmd-table-wrapper::-webkit-scrollbar-thumb:hover {background: #b3b3b3;}
        select.tmd-lang-select { background: #fff; color: #0f1419; border: 1px solid #cfd9de; border-radius: 4px; padding: 4px; font-size: 13px; outline: none; cursor: pointer; font-weight: bold; transition: 0.2s; }
        .tmd-dark-theme { background-color: #15202b; color: #fff; border: 1px solid #38444d; box-shadow: 0 4px 12px rgba(255,255,255,0.05); }
        .tmd-dark-theme .tmd-modal-header { background: #1e2732; border-bottom: 1px solid #38444d; }
        .tmd-dark-theme .tmd-icon-btn { color: #8899a6; }
        .tmd-dark-theme .tmd-icon-btn:hover { color: #fff; }
        .tmd-dark-theme .tmd-empty-text { color: #8899a6; }
        .tmd-dark-theme .tmd-table th { background: #1e2732; color: #8899a6; border-bottom: 1px solid #38444d; box-shadow: 0 1px 0 #38444d; }
        .tmd-dark-theme .tmd-table td, .tmd-dark-theme .tmd-log-item { border-bottom: 1px solid #38444d; }
        .tmd-dark-theme .tmd-table tbody tr:hover { background: #1e2732; }
        .tmd-dark-theme .tmd-action-btn { background: #1e2732; border-color: #38444d; color: #fff; }
        .tmd-dark-theme .tmd-action-btn:hover { background: #2c3640; }
        .tmd-dark-theme .tmd-action-btn.del { background: transparent; border-color: #5c1822; color: #f4212e; }
        .tmd-dark-theme .tmd-action-btn.del:hover { background: #311319; }
        .tmd-dark-theme .tmd-textarea { background: #000; border-color: #38444d; color: #fff; }
        .tmd-dark-theme .tmd-tag-btn { background: #1e2732; border-color: #38444d; color: #8899a6; }
        .tmd-dark-theme .tmd-tag-btn:hover { background: #2c3640; color: #1d9bf0; border-color: #1d9bf0; }
        .tmd-dark-theme .tmd-preview-box { background: #1e2732; border-color: #38444d; color: #fff; }
        .tmd-dark-theme select.tmd-lang-select { background: #1e2732; color: #fff; border-color: #38444d; }
        .tmd-dark-theme .tmd-modal-content::-webkit-scrollbar-track, .tmd-dark-theme .tmd-table-wrapper::-webkit-scrollbar-track {background: #15202b;}
        .tmd-dark-theme .tmd-modal-content::-webkit-scrollbar-thumb, .tmd-dark-theme .tmd-table-wrapper::-webkit-scrollbar-thumb {background: #38444d;}
        .tmd-dark-theme .tmd-modal-content::-webkit-scrollbar-thumb:hover, .tmd-dark-theme .tmd-table-wrapper::-webkit-scrollbar-thumb:hover {background: #8899a6;}
    `;

    static history_log_css = `
        .tmd-history-btn {position: fixed; left: 16px; bottom: 16px; color: #000; background: #fff; border: 1px solid #ccc; border-radius: 8px; padding: 4px; display: flex; align-items: center; cursor: pointer; z-index: 9999; box-shadow: 0 2px 5px rgba(0,0,0,0.2); transition: 0.2s;}
        .tmd-history-btn:hover {background: #f0f0f0;}
        .tmd-history-btn.tmd-dark-theme {background: #15202b; color: #fff; border-color: #38444d;}
        .tmd-history-btn.tmd-dark-theme:hover {background: #1e2732;}
        .tmd-history-btn label {display: inline-flex; align-items: center; margin: 0 8px; cursor: pointer; font-family: monospace; font-size: 14px;}

        .tmd-table-wrapper { width: 100%; overflow-x: auto; }
        .tmd-table { width: max-content; min-width: 100%; border-collapse: collapse; text-align: left; font-size: 13px; font-family: sans-serif; white-space: nowrap; }
        .tmd-table th, .tmd-table td { border-bottom: 1px solid #eff3f4; vertical-align: middle; }

        .tmd-table td {
            padding: 10px 15px;
            max-width: 10px;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
        }

        .tmd-table td:last-child { max-width: none; overflow: visible; }
        .tmd-table th { background: #f7f9f9; color: #536471; position: sticky; top: 0; z-index: 10; font-weight: bold; box-shadow: 0 1px 0 #eff3f4; padding: 0; }
        .tmd-table th:nth-child(1) .tmd-th-inner { width: 65px; }
        .tmd-table th:nth-child(2) .tmd-th-inner { width: 140px; }
        .tmd-table th:nth-child(3) .tmd-th-inner { width: 70px; }
        .tmd-table th:nth-child(4) .tmd-th-inner { width: 90px; }
        .tmd-table th:nth-child(5) .tmd-th-inner { width: 130px; }
        .tmd-table th:nth-child(6) .tmd-th-inner { width: 130px; }
        .tmd-table th:nth-child(7) .tmd-th-inner { width: 120px; resize: none; }

        .tmd-th-inner { resize: horizontal; overflow: hidden; padding: 10px 15px; min-width: 40px; display: block; box-sizing: border-box; }
        .tmd-table tbody tr:hover { background: #f7f9f9; }
        .tmd-thumb { width: 44px; height: 44px; object-fit: cover; border-radius: 6px; background: #eee; display: block; }
        .tmd-action-btn { background: #eff3f4; border: 1px solid #cfd9de; padding: 6px 12px; border-radius: 99px; cursor: pointer; color: #0f1419; font-size: 12px; margin-right: 6px; font-weight: bold; transition: 0.2s; }
        .tmd-action-btn:hover { background: #e1e8ed; }
        .tmd-action-btn.del { color: #f4212e; border-color: #fcaeb4; background: #fff; }
        .tmd-action-btn.del:hover { background: #fce8e8; }
    `;

    static settings_form_css = `
        .tmd-checkbox-label {display: flex; align-items: center; margin-bottom: 20px; cursor: pointer; font-size: 15px;}
        .tmd-checkbox-label input {margin-right: 10px; cursor: pointer; width: 16px; height: 16px;}
        .tmd-pattern-header {display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 8px;}
        .tmd-pattern-label {font-weight: bold; font-size: 15px;}
        .tmd-modal-actions {display: flex; gap: 10px;}
        .tmd-btn-reset {cursor: pointer; color: #1d9bf0; font-size: 13px; border: none; background: none; padding: 0;}
        .tmd-btn-reset:hover {text-decoration: underline;}
        .tmd-textarea {width: 100%; height: 80px; box-sizing: border-box; padding: 10px; border: 1px solid #cfd9de; border-radius: 4px; font-family: monospace; resize: vertical; font-size: 14px; color: #fff; background-color: #15202b;}
        .tmd-textarea:focus {outline: none; border-color: #1d9bf0;}
        .tmd-preview-box {margin-top: 10px; padding: 12px; background: #f7f9f9; border: 1px solid #eff3f4; border-radius: 4px; font-family: monospace; font-size: 13px; color: #0f1419; word-break: break-all;}
        .tmd-preview-error {color: #f4212e; font-size: 13px; margin-top: 8px; display: none;}
        .tmd-btn-save {margin-top: 20px; padding: 8px 24px; background: #1d9bf0; color: #fff; border: none; border-radius: 9999px; cursor: pointer; font-weight: bold; font-size: 15px; display: block; margin-left: auto; text-align: center; transition: background 0.2s;}
        .tmd-btn-save:hover:not(:disabled) {background: #1a8cd8;}
        .tmd-btn-save:disabled {background: #8ecdf8; cursor: not-allowed;}
        .tmd-btn-save.saved {background: #00ba7c; cursor: default;}
        .tmd-active-tags-box { display: flex; flex-wrap: wrap; gap: 8px; padding: 12px; background: #f7f9f9; border: 1px solid #eff3f4; border-radius: 6px; min-height: 52px; margin-bottom: 12px; transition: 0.2s; }
        .tmd-active-tag { display: flex; align-items: center; background: #fff; border: 1px solid #cfd9de; border-radius: 99px; padding: 4px 10px; font-size: 13px; font-weight: bold; cursor: grab; box-shadow: 0 1px 3px rgba(0,0,0,0.05); user-select: none; transition: 0.2s; }
        .tmd-active-tag.dragging { opacity: 0.3; cursor: grabbing; border-color: #1d9bf0; }
        .tmd-drag-handle { margin-right: 6px; color: #8899a6; display: flex; align-items: center; }
        .tmd-tag-close { margin-left: 6px; cursor: pointer; color: #8899a6; display: flex; align-items: center; border-radius: 50%; padding: 2px; }
        .tmd-tag-close:hover { background: #eff3f4; color: #f4212e; }
        .tmd-available-tags-box { display: flex; flex-wrap: wrap; gap: 8px; }
        .tmd-available-tag { background: #50e3c2; color: #000; padding: 6px 12px; border-radius: 99px; font-size: 13px; font-weight: bold; cursor: pointer; transition: 0.2s; user-select: none; }
        .tmd-available-tag:hover { filter: brightness(0.9); }
        .tmd-tag-container { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }
        .tmd-tag-btn { background: #eff3f4; border: 1px solid #cfd9de; border-radius: 4px; padding: 4px 8px; font-family: monospace; font-size: 12px; color: #536471; cursor: pointer; transition: 0.2s; }
        .tmd-tag-btn:hover { background: #e1e8ed; color: #1d9bf0; border-color: #1d9bf0; }
        .tmd-dark-theme .tmd-active-tags-box { background: #15202b; border-color: #38444d; }
        .tmd-dark-theme .tmd-active-tag { background: #1e2732; border-color: #38444d; color: #fff; }
        .tmd-dark-theme .tmd-tag-close:hover { background: #2c3640; }
        .tmd-dark-theme .tmd-available-tag { background: #2c9a82; color: #fff; }
        .tmd-dark-theme .tmd-preview-box { background: #1e2732; border-color: #38444d; color: #fff; }
        .tmd-dark-theme .tmd-textarea { background: #000; border-color: #38444d; color: #fff; }
        .tmd-dark-theme .tmd-tag-btn { background: #1e2732; border-color: #38444d; color: #8899a6; }
        .tmd-dark-theme .tmd-tag-btn:hover { background: #2c3640; color: #1d9bf0; border-color: #1d9bf0; }
    `;

    // Shared theme for the size picker and the trim editor (dark, NLE-style).
    static dialog_css = `
        .tmd-dlg{--bg:oklch(19% .02 260);--panel:oklch(23.5% .022 260);--line:oklch(35% .02 260);--text:#f1f5f9;--muted:oklch(72% .02 260);--accent:oklch(84% .15 85);--accent-ink:#1d1500;--head:oklch(66% .22 25);box-sizing:border-box;padding:0;border:1px solid var(--line);border-radius:14px;background:var(--bg);color:var(--text);font:14px/1.5 system-ui,-apple-system,"Segoe UI",sans-serif;color-scheme:dark;box-shadow:0 24px 64px #000a;overflow:hidden}
        .tmd-dlg *{box-sizing:border-box}
        .tmd-dlg::backdrop{background:#000c;backdrop-filter:blur(2px)}
        .tmd-dlg-head{display:flex;align-items:center;gap:8px;padding:12px 14px 12px 18px;border-bottom:1px solid var(--line)}
        .tmd-dlg-head h2{margin:0 auto 0 0;font-size:16px;font-weight:650;color:inherit}
        .tmd-chip{padding:2px 9px;border:1px solid var(--line);border-radius:99px;background:var(--panel);color:var(--muted);font:12px ui-monospace,SFMono-Regular,Menlo,monospace;white-space:nowrap}
        .tmd-dlg button{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:34px;padding:6px 14px;border:1px solid var(--line);border-radius:8px;background:var(--panel);color:var(--text);font:inherit;cursor:pointer;transition:background .15s,border-color .15s,color .15s}
        .tmd-dlg button:hover:not(:disabled){border-color:var(--accent)}
        .tmd-dlg button:disabled{opacity:.4;cursor:not-allowed}
        .tmd-dlg button.tmd-primary{background:var(--accent);border-color:var(--accent);color:var(--accent-ink);font-weight:650}
        .tmd-dlg button.tmd-primary:hover:not(:disabled){filter:brightness(1.08)}
        .tmd-dlg button.tmd-x{width:32px;min-height:32px;padding:0;border-color:transparent;background:transparent;color:var(--muted)}
        .tmd-dlg button.tmd-x:hover{color:var(--text);background:var(--panel)}
        .tmd-dlg :focus-visible{outline:2px solid var(--accent);outline-offset:2px}
        .tmd-dlg kbd{padding:0 5px;border:1px solid var(--line);border-bottom-width:2px;border-radius:4px;background:var(--bg);color:var(--muted);font:11px ui-monospace,monospace}
        .tmd-dlg-foot{display:flex;align-items:center;justify-content:flex-end;gap:10px;padding:12px 18px;border-top:1px solid var(--line);background:var(--panel)}
        .tmd-size{width:min(500px,94vw);max-height:90vh;overflow:auto}
        .tmd-size-body{padding:16px 18px}
        .tmd-size-body p{margin:0 0 8px;color:var(--muted)}
        .tmd-size-name{font:12px ui-monospace,monospace;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
        .tmd-size-choices{display:grid;gap:8px;margin:14px 0}
        .tmd-size-option{display:grid;grid-template-columns:18px 1fr auto;align-items:center;gap:2px 10px;padding:12px 14px;border:1px solid var(--line);border-radius:10px;background:var(--panel);cursor:pointer;transition:border-color .15s,background .15s}
        .tmd-size-option:hover{border-color:var(--accent)}
        .tmd-size-option:has(input:checked){border-color:var(--accent);background:color-mix(in oklch,var(--accent) 14%,var(--panel))}
        .tmd-size-option input{margin:0;accent-color:var(--accent)}
        .tmd-size-value{font-weight:650;font-variant-numeric:tabular-nums;white-space:nowrap}
        .tmd-size-detail{grid-column:2/4;font-size:12px;color:var(--muted)}
        .tmd-size-body .tmd-size-note{margin:0;font-size:12px}
        .tmd-trim{width:min(880px,96vw);max-height:94vh;overflow:auto}
        .tmd-trim-viewer{position:relative;display:flex;justify-content:center;background:#000}
        .tmd-trim-viewer video{display:block;width:100%;height:min(42vh,420px);object-fit:contain;cursor:pointer}
        .tmd-trim-tc{position:absolute;left:12px;bottom:10px;padding:2px 8px;border-radius:6px;background:#000b;font:600 13px ui-monospace,SFMono-Regular,Menlo,monospace;pointer-events:none}
        .tmd-trim-transport{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding:10px 18px}
        .tmd-trim-buttons,.tmd-trim-points{display:flex;align-items:center;gap:6px}
        .tmd-dlg .tmd-trim-buttons button{width:36px;padding:0}
        .tmd-dlg .tmd-trim-buttons .tmd-trim-play{width:46px;border-radius:99px;background:var(--text);border-color:var(--text);color:var(--bg)}
        .tmd-dlg .tmd-trim-buttons .tmd-on{color:var(--accent);border-color:var(--accent)}
        .tmd-trim-points label{display:flex;align-items:center;gap:4px;color:var(--muted);font-size:12px}
        .tmd-trim-points input{width:78px;height:34px;padding:0 8px;border:1px solid var(--line);border-radius:8px;background:var(--bg);color:var(--text);font:13px ui-monospace,monospace;text-align:right}
        .tmd-trim-timeline{padding:2px 30px 4px}
        .tmd-trim-area{position:relative;touch-action:none;user-select:none;cursor:pointer}
        .tmd-trim-ruler{position:relative;height:22px;color:var(--muted);font:11px ui-monospace,monospace}
        .tmd-trim-ruler span{position:absolute;top:0;transform:translateX(-50%);white-space:nowrap}
        .tmd-trim-ruler span::after{content:'';position:absolute;left:50%;top:16px;width:1px;height:6px;background:var(--line)}
        .tmd-trim-track{position:relative;height:60px;border-radius:6px;background:var(--panel)}
        .tmd-trim-strip{position:absolute;inset:0;width:100%;height:100%;border-radius:6px}
        .tmd-trim-shade{position:absolute;top:0;bottom:0;background:repeating-linear-gradient(135deg,#000a 0 6px,#000d 6px 12px)}
        .tmd-trim-shade[data-side=left]{left:0;border-radius:6px 0 0 6px}
        .tmd-trim-shade[data-side=right]{right:0;border-radius:0 6px 6px 0}
        .tmd-trim-sel{position:absolute;top:0;bottom:0;display:grid;place-items:center;border-block:3px solid var(--accent);cursor:grab}
        .tmd-trim-sel:active{cursor:grabbing}
        .tmd-trim-len{padding:1px 6px;border-radius:4px;background:#000b;color:var(--accent);font:600 11px ui-monospace,monospace;pointer-events:none}
        .tmd-trim-grip{position:absolute;top:0;bottom:0;z-index:2;width:16px;background:var(--accent);cursor:ew-resize}
        .tmd-trim-grip[data-drag=start]{transform:translateX(-100%);border-radius:6px 0 0 6px}
        .tmd-trim-grip[data-drag=end]{border-radius:0 6px 6px 0}
        .tmd-trim-grip::after{content:'';position:absolute;left:50%;top:50%;width:3px;height:22px;transform:translate(-50%,-50%);border-radius:2px;background:var(--accent-ink);opacity:.55}
        .tmd-trim-head{position:absolute;top:0;bottom:0;z-index:3;width:18px;transform:translateX(-50%);cursor:ew-resize}
        .tmd-trim-head::before{content:'';position:absolute;left:50%;top:3px;width:12px;height:13px;transform:translateX(-50%);border-radius:3px 3px 50% 50%;background:var(--head)}
        .tmd-trim-head::after{content:'';position:absolute;left:50%;top:14px;bottom:-3px;width:2px;transform:translateX(-50%);background:var(--head);box-shadow:0 0 0 1px #0006}
        .tmd-trim-options{display:flex;flex-wrap:wrap;align-items:center;gap:6px;padding:10px 18px 0;color:var(--muted);font-size:12px}
        .tmd-trim-options>span{margin-right:4px}
        .tmd-dlg .tmd-toggle{min-height:30px;padding:4px 12px 4px 10px;border-radius:99px;font-size:13px}
        .tmd-dlg .tmd-toggle::before{content:'';width:10px;height:10px;box-sizing:border-box;border:1.5px solid currentColor;border-radius:50%}
        .tmd-dlg .tmd-toggle.tmd-on{color:var(--accent);border-color:var(--accent);background:color-mix(in oklch,var(--accent) 12%,var(--panel))}
        .tmd-dlg .tmd-toggle.tmd-on::before{background:currentColor}
        .tmd-trim-status{display:flex;flex-wrap:wrap;justify-content:space-between;gap:4px 12px;min-height:30px;padding:6px 18px 10px;font-size:12px;color:var(--muted)}
        .tmd-trim-warning{color:var(--accent)}
        .tmd-trim.tmd-trim-limit{--accent:oklch(72% .19 40)}
        .tmd-trim-keys{margin-right:auto;font-size:12px;color:var(--muted)}
        @media(max-width:640px){.tmd-trim-keys{display:none}.tmd-trim-timeline{padding:2px 22px 4px}.tmd-trim-viewer video{height:30vh}.tmd-trim-transport{justify-content:center}.tmd-dlg-foot button{flex:1}}
    `;

    static svg = `
        <g class="download">
            <path d="M7 11l5 5 5-5M12 4v12" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>
        </g>
        <g class="completed">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>
            <polyline points="8 11 11 14 17 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        </g>
        <g class="loading">
            <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2" opacity="0.3"/>
            <path d="M12 2a10 10 0 0 1 10 10" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
        </g>
        <g class="failed">
            <circle cx="12" cy="12" r="11" fill="#f33" stroke="currentColor" stroke-width="2" opacity="0.8"/>
            <path d="M14.5 7.5l-5 9M9.5 7.5l5 9" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
        </g>
    `;

    static icon_svg = {
        back: `<svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>`,
        settings: `<svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>`,
        clear: `<svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>`,
        close: `<svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`,
        sun: `<svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>`,
        moon: `<svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`
    };
}


class Utils {
    static fill(template, params = {}) {
        return String(template).replace(/\{(\w+)\}/g, (match, key) => params[key] ?? match);
    }

    // Errors carry a code; the UI shows them in the user's language (Config.language[*].gif.errors).
    static fail(code, params = {}) {
        const text = Config.language.en.gif.errors[code] || code;
        return Object.assign(new Error(Utils.fill(text, params)), { code, params });
    }

    static getCookie(name) {
        let cookies = {};
        document.cookie.split(';').filter(n => n.includes('=')).forEach(n => {
            n.replace(/^([^=]+)=(.+)$/, (_, key, value) => { cookies[key.trim()] = value.trim(); });
        });
        return name ? cookies[name] : cookies;
    }

    static formatDate(i, o, tz) {
        let d = new Date(i);
        if (tz) d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
        let m = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
        let v = {
            YYYY: d.getUTCFullYear().toString(), YY: d.getUTCFullYear().toString(),
            MM: d.getUTCMonth() + 1, MMM: m[d.getUTCMonth()], DD: d.getUTCDate(),
            hh: d.getUTCHours(), mm: d.getUTCMinutes(), ss: d.getUTCSeconds(),
            h2: d.getUTCHours() % 12, ap: d.getUTCHours() < 12 ? 'AM' : 'PM'
        };
        return o.replace(/(YY(YY)?|MMM?|DD|hh|mm|ss|h2|ap)/g, n => ('0' + v[n]).slice(-n.length));
    }

    static getInvalidChars() {
        return {
            "\n": "　", "\t": "　", "\\": "⧹", "/": "⧸", "|": "｜", ":": "꞉", "*": "＊", "?": "？", '"': '″', "<": "＜", ">": "＞", '\u200b': '', '\u200c': '', '\u200d': '', '\u2060': '', '\ufeff': '', '🔞': ''
        };
    }
}


class StorageManager {
    constructor() {
        this.history = [];
        this.saveHistoryFlag = true;
        this.autoBookmarkFlag = false;
        this.shortcutEnabledFlag = false;
        this.gifDitherFlag = false;
        this.gifToleranceFlag = false;
        this.filenamePattern = Config.defaultFilename;
        this.shortcutKey = 'D';
        this.theme = 'light';
        this.lang = 'auto';
    }

    async init() {
        let rawHistory = await GM_getValue('download_history', []);
        this.history = rawHistory.map(item => typeof item === 'string' ? { id: item, time: null } : item);
        this.saveHistoryFlag = await GM_getValue('save_history', true);
        this.autoBookmarkFlag = await GM_getValue('auto_bookmark', false);
        this.shortcutEnabledFlag = await GM_getValue('shortcut_enabled', false);
        this.gifDitherFlag = await GM_getValue('gif_dither', false);
        this.gifToleranceFlag = await GM_getValue('gif_tolerance', false);
        this.filenamePattern = await GM_getValue('filename', Config.defaultFilename);
        this.shortcutKey = await GM_getValue('shortcut_key', 'D');
        this.theme = await GM_getValue('tmd_theme', 'light');
        this.lang = await GM_getValue('tmd_lang', 'auto');
    }

    async setSetting(key, value) {
        await GM_setValue(key, value);
        if (key === 'save_history') this.saveHistoryFlag = value;
        if (key === 'auto_bookmark') this.autoBookmarkFlag = value;
        if (key === 'shortcut_enabled') this.shortcutEnabledFlag = value;
        if (key === 'gif_dither') this.gifDitherFlag = value;
        if (key === 'gif_tolerance') this.gifToleranceFlag = value;
        if (key === 'filename') this.filenamePattern = value;
        if (key === 'shortcut_key') this.shortcutKey = value;
        if (key === 'tmd_theme') this.theme = value;
        if (key === 'tmd_lang') this.lang = value;
    }

    async addHistory(infoObj) {
        if (infoObj.id && !this.isDownloaded(infoObj.id)) {
            this.history.push({ ...infoObj, time: Date.now() });
            await GM_setValue('download_history', this.history);
        }
    }

    isDownloaded(statusId) {
        return this.history.some(item => item.id === statusId);
    }

    async clearHistory() {
        this.history = [];
        await GM_setValue('download_history', []);
    }

    async removeHistory(id) {
        this.history = this.history.filter(item => item.id !== id);
        await GM_setValue('download_history', this.history);
    }
}


class TwitterAPI {
    static async fetchTweetJson(status_id) {
        const cookies = Utils.getCookie();
        let url = encodeURI(`https://${location.hostname}/i/api/graphql/2ICDjqPd81tulZcYrtpTuQ/TweetResultByRestId?variables=${JSON.stringify({
            tweetId: status_id,
            with_rux_injections: false,
            includePromotedContent: true,
            withCommunity: true,
            withQuickPromoteEligibilityTweetFields: true,
            withBirdwatchNotes: true,
            withVoice: true,
            withV2Timeline: true
        })}&features=${JSON.stringify({
            "articles_preview_enabled": true,
            "c9s_tweet_anatomy_moderator_badge_enabled": true,
            "communities_web_enable_tweet_community_results_fetch": false,
            "creator_subscriptions_quote_tweet_preview_enabled": false,
            "creator_subscriptions_tweet_preview_api_enabled": false,
            "freedom_of_speech_not_reach_fetch_enabled": true,
            "graphql_is_translatable_rweb_tweet_is_translatable_enabled": true,
            "longform_notetweets_consumption_enabled": false,
            "longform_notetweets_inline_media_enabled": true,
            "longform_notetweets_rich_text_read_enabled": false,
            "premium_content_api_read_enabled": false,
            "profile_label_improvements_pcf_label_in_post_enabled": true,
            "responsive_web_edit_tweet_api_enabled": false,
            "responsive_web_enhance_cards_enabled": false,
            "responsive_web_graphql_exclude_directive_enabled": false,
            "responsive_web_graphql_skip_user_profile_image_extensions_enabled": false,
            "responsive_web_graphql_timeline_navigation_enabled": false,
            "responsive_web_grok_analysis_button_from_backend": false,
            "responsive_web_grok_analyze_button_fetch_trends_enabled": false,
            "responsive_web_grok_analyze_post_followups_enabled": false,
            "responsive_web_grok_image_annotation_enabled": false,
            "responsive_web_grok_share_attachment_enabled": false,
            "responsive_web_grok_show_grok_translated_post": false,
            "responsive_web_jetfuel_frame": false,
            "responsive_web_media_download_video_enabled": false,
            "responsive_web_twitter_article_tweet_consumption_enabled": true,
            "rweb_tipjar_consumption_enabled": true,
            "rweb_video_screen_enabled": false,
            "standardized_nudges_misinfo": true,
            "tweet_awards_web_tipping_enabled": false,
            "tweet_with_visibility_results_prefer_gql_limited_actions_policy_enabled": true,
            "tweetypie_unmention_optimization_enabled": false,
            "verified_phone_label_enabled": false,
            "view_counts_everywhere_api_enabled": true
        })}`);

        let headers = {
            'authorization': Config.AUTH_TOKEN,
            'x-twitter-active-user': 'yes',
            'x-twitter-client-language': cookies.lang || 'en'
        };

        if (cookies.ct0) headers['x-csrf-token'] = cookies.ct0;
        if (cookies.gt) headers['x-guest-token'] = cookies.gt;

        let res = await fetch(url, { headers });
        if (!res.ok) throw new Error("API Fetch Failed");

        let tweet_detail = await res.json();
        return tweet_detail.data?.tweetResult?.result?.tweet || tweet_detail.data?.tweetResult?.result;
    }
}


/* Bundled gifenc 1.0.3 — https://github.com/mattdesl/gifenc
The MIT License (MIT)
Copyright (c) 2017 Matt DesLauriers

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM,
DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR
OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE
OR OTHER DEALINGS IN THE SOFTWARE.


*/
const createGifenc = () => {
const module = { exports: {} };
const exports = module.exports;
var __defProp = Object.defineProperty;
var __markAsModule = (target) => __defProp(target, "__esModule", {value: true});
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, {get: all[name], enumerable: true});
};

// src/index.js
__markAsModule(exports);
__export(exports, {
  GIFEncoder: () => GIFEncoder,
  lzwEncode: () => lzwEncode_default,
  applyPalette: () => applyPalette,
  default: () => src_default,
  nearestColor: () => nearestColor,
  nearestColorIndex: () => nearestColorIndex,
  nearestColorIndexWithDistance: () => nearestColorIndexWithDistance,
  prequantize: () => prequantize,
  quantize: () => quantize,
  snapColorsToPalette: () => snapColorsToPalette
});

// src/constants.js
var constants_default = {
  signature: "GIF",
  version: "89a",
  trailer: 59,
  extensionIntroducer: 33,
  applicationExtensionLabel: 255,
  graphicControlExtensionLabel: 249,
  imageSeparator: 44,
  signatureSize: 3,
  versionSize: 3,
  globalColorTableFlagMask: 128,
  colorResolutionMask: 112,
  sortFlagMask: 8,
  globalColorTableSizeMask: 7,
  applicationIdentifierSize: 8,
  applicationAuthCodeSize: 3,
  disposalMethodMask: 28,
  userInputFlagMask: 2,
  transparentColorFlagMask: 1,
  localColorTableFlagMask: 128,
  interlaceFlagMask: 64,
  idSortFlagMask: 32,
  localColorTableSizeMask: 7
};

// src/stream.js
function createStream(initialCapacity = 256) {
  let cursor = 0;
  let contents = new Uint8Array(initialCapacity);
  return {
    get buffer() {
      return contents.buffer;
    },
    reset() {
      cursor = 0;
    },
    bytesView() {
      return contents.subarray(0, cursor);
    },
    bytes() {
      return contents.slice(0, cursor);
    },
    writeByte(byte) {
      expand(cursor + 1);
      contents[cursor] = byte;
      cursor++;
    },
    writeBytes(data, offset = 0, byteLength = data.length) {
      expand(cursor + byteLength);
      for (let i = 0; i < byteLength; i++) {
        contents[cursor++] = data[i + offset];
      }
    },
    writeBytesView(data, offset = 0, byteLength = data.byteLength) {
      expand(cursor + byteLength);
      contents.set(data.subarray(offset, offset + byteLength), cursor);
      cursor += byteLength;
    }
  };
  function expand(newCapacity) {
    var prevCapacity = contents.length;
    if (prevCapacity >= newCapacity)
      return;
    var CAPACITY_DOUBLING_MAX = 1024 * 1024;
    newCapacity = Math.max(newCapacity, prevCapacity * (prevCapacity < CAPACITY_DOUBLING_MAX ? 2 : 1.125) >>> 0);
    if (prevCapacity != 0)
      newCapacity = Math.max(newCapacity, 256);
    const oldContents = contents;
    contents = new Uint8Array(newCapacity);
    if (cursor > 0)
      contents.set(oldContents.subarray(0, cursor), 0);
  }
}

// src/lzwEncode.js
var BITS = 12;
var DEFAULT_HSIZE = 5003;
var MASKS = [
  0,
  1,
  3,
  7,
  15,
  31,
  63,
  127,
  255,
  511,
  1023,
  2047,
  4095,
  8191,
  16383,
  32767,
  65535
];
function lzwEncode(width, height, pixels, colorDepth, outStream = createStream(512), accum = new Uint8Array(256), htab = new Int32Array(DEFAULT_HSIZE), codetab = new Int32Array(DEFAULT_HSIZE)) {
  const hsize = htab.length;
  const initCodeSize = Math.max(2, colorDepth);
  accum.fill(0);
  codetab.fill(0);
  htab.fill(-1);
  let cur_accum = 0;
  let cur_bits = 0;
  const init_bits = initCodeSize + 1;
  const g_init_bits = init_bits;
  let clear_flg = false;
  let n_bits = g_init_bits;
  let maxcode = (1 << n_bits) - 1;
  const ClearCode = 1 << init_bits - 1;
  const EOFCode = ClearCode + 1;
  let free_ent = ClearCode + 2;
  let a_count = 0;
  let ent = pixels[0];
  let hshift = 0;
  for (let fcode = hsize; fcode < 65536; fcode *= 2) {
    ++hshift;
  }
  hshift = 8 - hshift;
  outStream.writeByte(initCodeSize);
  output(ClearCode);
  const length = pixels.length;
  for (let idx = 1; idx < length; idx++) {
    next_block: {
      const c = pixels[idx];
      const fcode = (c << BITS) + ent;
      let i = c << hshift ^ ent;
      if (htab[i] === fcode) {
        ent = codetab[i];
        break next_block;
      }
      const disp = i === 0 ? 1 : hsize - i;
      while (htab[i] >= 0) {
        i -= disp;
        if (i < 0)
          i += hsize;
        if (htab[i] === fcode) {
          ent = codetab[i];
          break next_block;
        }
      }
      output(ent);
      ent = c;
      if (free_ent < 1 << BITS) {
        codetab[i] = free_ent++;
        htab[i] = fcode;
      } else {
        htab.fill(-1);
        free_ent = ClearCode + 2;
        clear_flg = true;
        output(ClearCode);
      }
    }
  }
  output(ent);
  output(EOFCode);
  outStream.writeByte(0);
  return outStream.bytesView();
  function output(code) {
    cur_accum &= MASKS[cur_bits];
    if (cur_bits > 0)
      cur_accum |= code << cur_bits;
    else
      cur_accum = code;
    cur_bits += n_bits;
    while (cur_bits >= 8) {
      accum[a_count++] = cur_accum & 255;
      if (a_count >= 254) {
        outStream.writeByte(a_count);
        outStream.writeBytesView(accum, 0, a_count);
        a_count = 0;
      }
      cur_accum >>= 8;
      cur_bits -= 8;
    }
    if (free_ent > maxcode || clear_flg) {
      if (clear_flg) {
        n_bits = g_init_bits;
        maxcode = (1 << n_bits) - 1;
        clear_flg = false;
      } else {
        ++n_bits;
        maxcode = n_bits === BITS ? 1 << n_bits : (1 << n_bits) - 1;
      }
    }
    if (code == EOFCode) {
      while (cur_bits > 0) {
        accum[a_count++] = cur_accum & 255;
        if (a_count >= 254) {
          outStream.writeByte(a_count);
          outStream.writeBytesView(accum, 0, a_count);
          a_count = 0;
        }
        cur_accum >>= 8;
        cur_bits -= 8;
      }
      if (a_count > 0) {
        outStream.writeByte(a_count);
        outStream.writeBytesView(accum, 0, a_count);
        a_count = 0;
      }
    }
  }
}
var lzwEncode_default = lzwEncode;

// src/rgb-packing.js
function rgb888_to_rgb565(r, g, b) {
  return r << 8 & 63488 | g << 2 & 992 | b >> 3;
}
function rgba8888_to_rgba4444(r, g, b, a) {
  return r >> 4 | g & 240 | (b & 240) << 4 | (a & 240) << 8;
}
function rgb888_to_rgb444(r, g, b) {
  return r >> 4 << 8 | g & 240 | b >> 4;
}

// src/pnnquant2.js
function clamp(value, min, max) {
  return value < min ? min : value > max ? max : value;
}
function sqr(value) {
  return value * value;
}
function find_nn(bins, idx, hasAlpha) {
  var nn = 0;
  var err = 1e100;
  const bin1 = bins[idx];
  const n1 = bin1.cnt;
  const wa = bin1.ac;
  const wr = bin1.rc;
  const wg = bin1.gc;
  const wb = bin1.bc;
  for (var i = bin1.fw; i != 0; i = bins[i].fw) {
    const bin = bins[i];
    const n2 = bin.cnt;
    const nerr2 = n1 * n2 / (n1 + n2);
    if (nerr2 >= err)
      continue;
    var nerr = 0;
    if (hasAlpha) {
      nerr += nerr2 * sqr(bin.ac - wa);
      if (nerr >= err)
        continue;
    }
    nerr += nerr2 * sqr(bin.rc - wr);
    if (nerr >= err)
      continue;
    nerr += nerr2 * sqr(bin.gc - wg);
    if (nerr >= err)
      continue;
    nerr += nerr2 * sqr(bin.bc - wb);
    if (nerr >= err)
      continue;
    err = nerr;
    nn = i;
  }
  bin1.err = err;
  bin1.nn = nn;
}
function create_bin() {
  return {
    ac: 0,
    rc: 0,
    gc: 0,
    bc: 0,
    cnt: 0,
    nn: 0,
    fw: 0,
    bk: 0,
    tm: 0,
    mtm: 0,
    err: 0
  };
}
function create_bin_list(data, format) {
  const bincount = format === "rgb444" ? 4096 : 65536;
  const bins = new Array(bincount);
  const size = data.length;
  if (format === "rgba4444") {
    for (let i = 0; i < size; ++i) {
      const color = data[i];
      const a = color >> 24 & 255;
      const b = color >> 16 & 255;
      const g = color >> 8 & 255;
      const r = color & 255;
      const index = rgba8888_to_rgba4444(r, g, b, a);
      let bin = index in bins ? bins[index] : bins[index] = create_bin();
      bin.rc += r;
      bin.gc += g;
      bin.bc += b;
      bin.ac += a;
      bin.cnt++;
    }
  } else if (format === "rgb444") {
    for (let i = 0; i < size; ++i) {
      const color = data[i];
      const b = color >> 16 & 255;
      const g = color >> 8 & 255;
      const r = color & 255;
      const index = rgb888_to_rgb444(r, g, b);
      let bin = index in bins ? bins[index] : bins[index] = create_bin();
      bin.rc += r;
      bin.gc += g;
      bin.bc += b;
      bin.cnt++;
    }
  } else {
    for (let i = 0; i < size; ++i) {
      const color = data[i];
      const b = color >> 16 & 255;
      const g = color >> 8 & 255;
      const r = color & 255;
      const index = rgb888_to_rgb565(r, g, b);
      let bin = index in bins ? bins[index] : bins[index] = create_bin();
      bin.rc += r;
      bin.gc += g;
      bin.bc += b;
      bin.cnt++;
    }
  }
  return bins;
}
function quantize(rgba, maxColors, opts = {}) {
  const {
    format = "rgb565",
    clearAlpha = true,
    clearAlphaColor = 0,
    clearAlphaThreshold = 0,
    oneBitAlpha = false
  } = opts;
  if (!rgba || !rgba.buffer) {
    throw new Error("quantize() expected RGBA Uint8Array data");
  }
  if (!(rgba instanceof Uint8Array) && !(rgba instanceof Uint8ClampedArray)) {
    throw new Error("quantize() expected RGBA Uint8Array data");
  }
  const data = new Uint32Array(rgba.buffer);
  let useSqrt = opts.useSqrt !== false;
  const hasAlpha = format === "rgba4444";
  const bins = create_bin_list(data, format);
  const bincount = bins.length;
  const bincountMinusOne = bincount - 1;
  const heap = new Uint32Array(bincount + 1);
  var maxbins = 0;
  for (var i = 0; i < bincount; ++i) {
    const bin = bins[i];
    if (bin != null) {
      var d = 1 / bin.cnt;
      if (hasAlpha)
        bin.ac *= d;
      bin.rc *= d;
      bin.gc *= d;
      bin.bc *= d;
      bins[maxbins++] = bin;
    }
  }
  if (sqr(maxColors) / maxbins < 0.022) {
    useSqrt = false;
  }
  var i = 0;
  for (; i < maxbins - 1; ++i) {
    bins[i].fw = i + 1;
    bins[i + 1].bk = i;
    if (useSqrt)
      bins[i].cnt = Math.sqrt(bins[i].cnt);
  }
  if (useSqrt)
    bins[i].cnt = Math.sqrt(bins[i].cnt);
  var h, l, l2;
  for (i = 0; i < maxbins; ++i) {
    find_nn(bins, i, false);
    var err = bins[i].err;
    for (l = ++heap[0]; l > 1; l = l2) {
      l2 = l >> 1;
      if (bins[h = heap[l2]].err <= err)
        break;
      heap[l] = h;
    }
    heap[l] = i;
  }
  var extbins = maxbins - maxColors;
  for (i = 0; i < extbins; ) {
    var tb;
    for (; ; ) {
      var b1 = heap[1];
      tb = bins[b1];
      if (tb.tm >= tb.mtm && bins[tb.nn].mtm <= tb.tm)
        break;
      if (tb.mtm == bincountMinusOne)
        b1 = heap[1] = heap[heap[0]--];
      else {
        find_nn(bins, b1, false);
        tb.tm = i;
      }
      var err = bins[b1].err;
      for (l = 1; (l2 = l + l) <= heap[0]; l = l2) {
        if (l2 < heap[0] && bins[heap[l2]].err > bins[heap[l2 + 1]].err)
          l2++;
        if (err <= bins[h = heap[l2]].err)
          break;
        heap[l] = h;
      }
      heap[l] = b1;
    }
    var nb = bins[tb.nn];
    var n1 = tb.cnt;
    var n2 = nb.cnt;
    var d = 1 / (n1 + n2);
    if (hasAlpha)
      tb.ac = d * (n1 * tb.ac + n2 * nb.ac);
    tb.rc = d * (n1 * tb.rc + n2 * nb.rc);
    tb.gc = d * (n1 * tb.gc + n2 * nb.gc);
    tb.bc = d * (n1 * tb.bc + n2 * nb.bc);
    tb.cnt += nb.cnt;
    tb.mtm = ++i;
    bins[nb.bk].fw = nb.fw;
    bins[nb.fw].bk = nb.bk;
    nb.mtm = bincountMinusOne;
  }
  let palette = [];
  var k = 0;
  for (i = 0; ; ++k) {
    let r = clamp(Math.round(bins[i].rc), 0, 255);
    let g = clamp(Math.round(bins[i].gc), 0, 255);
    let b = clamp(Math.round(bins[i].bc), 0, 255);
    let a = 255;
    if (hasAlpha) {
      a = clamp(Math.round(bins[i].ac), 0, 255);
      if (oneBitAlpha) {
        const threshold = typeof oneBitAlpha === "number" ? oneBitAlpha : 127;
        a = a <= threshold ? 0 : 255;
      }
      if (clearAlpha && a <= clearAlphaThreshold) {
        r = g = b = clearAlphaColor;
        a = 0;
      }
    }
    const color = hasAlpha ? [r, g, b, a] : [r, g, b];
    const exists = existsInPalette(palette, color);
    if (!exists)
      palette.push(color);
    if ((i = bins[i].fw) == 0)
      break;
  }
  return palette;
}
function existsInPalette(palette, color) {
  for (let i = 0; i < palette.length; i++) {
    const p = palette[i];
    let matchesRGB = p[0] === color[0] && p[1] === color[1] && p[2] === color[2];
    let matchesAlpha = p.length >= 4 && color.length >= 4 ? p[3] === color[3] : true;
    if (matchesRGB && matchesAlpha)
      return true;
  }
  return false;
}

// src/color.js
function euclideanDistanceSquared(a, b) {
  var sum = 0;
  var n;
  for (n = 0; n < a.length; n++) {
    const dx = a[n] - b[n];
    sum += dx * dx;
  }
  return sum;
}

// src/palettize.js
function roundStep(byte, step) {
  return step > 1 ? Math.round(byte / step) * step : byte;
}
function prequantize(rgba, {roundRGB = 5, roundAlpha = 10, oneBitAlpha = null} = {}) {
  const data = new Uint32Array(rgba.buffer);
  for (let i = 0; i < data.length; i++) {
    const color = data[i];
    let a = color >> 24 & 255;
    let b = color >> 16 & 255;
    let g = color >> 8 & 255;
    let r = color & 255;
    a = roundStep(a, roundAlpha);
    if (oneBitAlpha) {
      const threshold = typeof oneBitAlpha === "number" ? oneBitAlpha : 127;
      a = a <= threshold ? 0 : 255;
    }
    r = roundStep(r, roundRGB);
    g = roundStep(g, roundRGB);
    b = roundStep(b, roundRGB);
    data[i] = a << 24 | b << 16 | g << 8 | r << 0;
  }
}
function applyPalette(rgba, palette, format = "rgb565") {
  if (!rgba || !rgba.buffer) {
    throw new Error("quantize() expected RGBA Uint8Array data");
  }
  if (!(rgba instanceof Uint8Array) && !(rgba instanceof Uint8ClampedArray)) {
    throw new Error("quantize() expected RGBA Uint8Array data");
  }
  if (palette.length > 256) {
    throw new Error("applyPalette() only works with 256 colors or less");
  }
  const data = new Uint32Array(rgba.buffer);
  const length = data.length;
  const bincount = format === "rgb444" ? 4096 : 65536;
  const index = new Uint8Array(length);
  const cache = new Array(bincount);
  const hasAlpha = format === "rgba4444";
  if (format === "rgba4444") {
    for (let i = 0; i < length; i++) {
      const color = data[i];
      const a = color >> 24 & 255;
      const b = color >> 16 & 255;
      const g = color >> 8 & 255;
      const r = color & 255;
      const key = rgba8888_to_rgba4444(r, g, b, a);
      const idx = key in cache ? cache[key] : cache[key] = nearestColorIndexRGBA(r, g, b, a, palette);
      index[i] = idx;
    }
  } else {
    const rgb888_to_key = format === "rgb444" ? rgb888_to_rgb444 : rgb888_to_rgb565;
    for (let i = 0; i < length; i++) {
      const color = data[i];
      const b = color >> 16 & 255;
      const g = color >> 8 & 255;
      const r = color & 255;
      const key = rgb888_to_key(r, g, b);
      const idx = key in cache ? cache[key] : cache[key] = nearestColorIndexRGB(r, g, b, palette);
      index[i] = idx;
    }
  }
  return index;
}
function nearestColorIndexRGBA(r, g, b, a, palette) {
  let k = 0;
  let mindist = 1e100;
  for (let i = 0; i < palette.length; i++) {
    const px2 = palette[i];
    const a2 = px2[3];
    let curdist = sqr2(a2 - a);
    if (curdist > mindist)
      continue;
    const r2 = px2[0];
    curdist += sqr2(r2 - r);
    if (curdist > mindist)
      continue;
    const g2 = px2[1];
    curdist += sqr2(g2 - g);
    if (curdist > mindist)
      continue;
    const b2 = px2[2];
    curdist += sqr2(b2 - b);
    if (curdist > mindist)
      continue;
    mindist = curdist;
    k = i;
  }
  return k;
}
function nearestColorIndexRGB(r, g, b, palette) {
  let k = 0;
  let mindist = 1e100;
  for (let i = 0; i < palette.length; i++) {
    const px2 = palette[i];
    const r2 = px2[0];
    let curdist = sqr2(r2 - r);
    if (curdist > mindist)
      continue;
    const g2 = px2[1];
    curdist += sqr2(g2 - g);
    if (curdist > mindist)
      continue;
    const b2 = px2[2];
    curdist += sqr2(b2 - b);
    if (curdist > mindist)
      continue;
    mindist = curdist;
    k = i;
  }
  return k;
}
function snapColorsToPalette(palette, knownColors, threshold = 5) {
  if (!palette.length || !knownColors.length)
    return;
  const paletteRGB = palette.map((p) => p.slice(0, 3));
  const thresholdSq = threshold * threshold;
  const dim = palette[0].length;
  for (let i = 0; i < knownColors.length; i++) {
    let color = knownColors[i];
    if (color.length < dim) {
      color = [color[0], color[1], color[2], 255];
    } else if (color.length > dim) {
      color = color.slice(0, 3);
    } else {
      color = color.slice();
    }
    const r = nearestColorIndexWithDistance(paletteRGB, color.slice(0, 3), euclideanDistanceSquared);
    const idx = r[0];
    const distanceSq = r[1];
    if (distanceSq > 0 && distanceSq <= thresholdSq) {
      palette[idx] = color;
    }
  }
}
function sqr2(a) {
  return a * a;
}
function nearestColorIndex(colors, pixel, distanceFn = euclideanDistanceSquared) {
  let minDist = Infinity;
  let minDistIndex = -1;
  for (let j = 0; j < colors.length; j++) {
    const paletteColor = colors[j];
    const dist = distanceFn(pixel, paletteColor);
    if (dist < minDist) {
      minDist = dist;
      minDistIndex = j;
    }
  }
  return minDistIndex;
}
function nearestColorIndexWithDistance(colors, pixel, distanceFn = euclideanDistanceSquared) {
  let minDist = Infinity;
  let minDistIndex = -1;
  for (let j = 0; j < colors.length; j++) {
    const paletteColor = colors[j];
    const dist = distanceFn(pixel, paletteColor);
    if (dist < minDist) {
      minDist = dist;
      minDistIndex = j;
    }
  }
  return [minDistIndex, minDist];
}
function nearestColor(colors, pixel, distanceFn = euclideanDistanceSquared) {
  return colors[nearestColorIndex(colors, pixel, distanceFn)];
}

// src/index.js
function GIFEncoder(opt = {}) {
  const {initialCapacity = 4096, auto = true} = opt;
  const stream = createStream(initialCapacity);
  const HSIZE = 5003;
  const accum = new Uint8Array(256);
  const htab = new Int32Array(HSIZE);
  const codetab = new Int32Array(HSIZE);
  let hasInit = false;
  return {
    reset() {
      stream.reset();
      hasInit = false;
    },
    finish() {
      stream.writeByte(constants_default.trailer);
    },
    bytes() {
      return stream.bytes();
    },
    bytesView() {
      return stream.bytesView();
    },
    get buffer() {
      return stream.buffer;
    },
    get stream() {
      return stream;
    },
    writeHeader,
    writeFrame(index, width, height, opts = {}) {
      const {
        transparent = false,
        transparentIndex = 0,
        delay = 0,
        palette = null,
        repeat = 0,
        colorDepth = 8,
        dispose = -1
      } = opts;
      let first = false;
      if (auto) {
        if (!hasInit) {
          first = true;
          writeHeader();
          hasInit = true;
        }
      } else {
        first = Boolean(opts.first);
      }
      width = Math.max(0, Math.floor(width));
      height = Math.max(0, Math.floor(height));
      if (first) {
        if (!palette) {
          throw new Error("First frame must include a { palette } option");
        }
        encodeLogicalScreenDescriptor(stream, width, height, palette, colorDepth);
        encodeColorTable(stream, palette);
        if (repeat >= 0) {
          encodeNetscapeExt(stream, repeat);
        }
      }
      const delayTime = Math.round(delay / 10);
      encodeGraphicControlExt(stream, dispose, delayTime, transparent, transparentIndex);
      const useLocalColorTable = Boolean(palette) && !first;
      encodeImageDescriptor(stream, width, height, useLocalColorTable ? palette : null);
      if (useLocalColorTable)
        encodeColorTable(stream, palette);
      encodePixels(stream, index, width, height, colorDepth, accum, htab, codetab);
    }
  };
  function writeHeader() {
    writeUTFBytes(stream, "GIF89a");
  }
}
function encodeGraphicControlExt(stream, dispose, delay, transparent, transparentIndex) {
  stream.writeByte(33);
  stream.writeByte(249);
  stream.writeByte(4);
  if (transparentIndex < 0) {
    transparentIndex = 0;
    transparent = false;
  }
  var transp, disp;
  if (!transparent) {
    transp = 0;
    disp = 0;
  } else {
    transp = 1;
    disp = 2;
  }
  if (dispose >= 0) {
    disp = dispose & 7;
  }
  disp <<= 2;
  const userInput = 0;
  stream.writeByte(0 | disp | userInput | transp);
  writeUInt16(stream, delay);
  stream.writeByte(transparentIndex || 0);
  stream.writeByte(0);
}
function encodeLogicalScreenDescriptor(stream, width, height, palette, colorDepth = 8) {
  const globalColorTableFlag = 1;
  const sortFlag = 0;
  const globalColorTableSize = colorTableSize(palette.length) - 1;
  const fields = globalColorTableFlag << 7 | colorDepth - 1 << 4 | sortFlag << 3 | globalColorTableSize;
  const backgroundColorIndex = 0;
  const pixelAspectRatio = 0;
  writeUInt16(stream, width);
  writeUInt16(stream, height);
  stream.writeBytes([fields, backgroundColorIndex, pixelAspectRatio]);
}
function encodeNetscapeExt(stream, repeat) {
  stream.writeByte(33);
  stream.writeByte(255);
  stream.writeByte(11);
  writeUTFBytes(stream, "NETSCAPE2.0");
  stream.writeByte(3);
  stream.writeByte(1);
  writeUInt16(stream, repeat);
  stream.writeByte(0);
}
function encodeColorTable(stream, palette) {
  const colorTableLength = 1 << colorTableSize(palette.length);
  for (let i = 0; i < colorTableLength; i++) {
    let color = [0, 0, 0];
    if (i < palette.length) {
      color = palette[i];
    }
    stream.writeByte(color[0]);
    stream.writeByte(color[1]);
    stream.writeByte(color[2]);
  }
}
function encodeImageDescriptor(stream, width, height, localPalette) {
  stream.writeByte(44);
  writeUInt16(stream, 0);
  writeUInt16(stream, 0);
  writeUInt16(stream, width);
  writeUInt16(stream, height);
  if (localPalette) {
    const interlace = 0;
    const sorted = 0;
    const palSize = colorTableSize(localPalette.length) - 1;
    stream.writeByte(128 | interlace | sorted | 0 | palSize);
  } else {
    stream.writeByte(0);
  }
}
function encodePixels(stream, index, width, height, colorDepth = 8, accum, htab, codetab) {
  lzwEncode_default(width, height, index, colorDepth, stream, accum, htab, codetab);
}
function writeUInt16(stream, short) {
  stream.writeByte(short & 255);
  stream.writeByte(short >> 8 & 255);
}
function writeUTFBytes(stream, text) {
  for (var i = 0; i < text.length; i++) {
    stream.writeByte(text.charCodeAt(i));
  }
}
function colorTableSize(length) {
  return Math.max(Math.ceil(Math.log2(length)), 1);
}
var src_default = GIFEncoder;


return module.exports;
};
const TmdGifenc = createGifenc();

// Frame-coding core shared by the workers and the in-page fallback (serialized into the worker, so it
// stays self-contained). It maps frames to palette indices and LZW-compresses them; both steps are
// independent per frame and run in parallel. The diff between frames is sequential and lives in FrameDiff.
function createGifCore(codec) {
    // 8×8 Bayer matrix, centred on zero. Ordered dithering is position-stable across frames,
    // so static areas stay identical and still become transparent in the frame diff.
    const BAYER = [0, 32, 8, 40, 2, 34, 10, 42, 48, 16, 56, 24, 50, 18, 58, 26, 12, 44, 4, 36, 14, 46, 6, 38, 60, 28, 52, 20, 62, 30, 54, 22,
        3, 35, 11, 43, 1, 33, 9, 41, 51, 19, 59, 27, 49, 17, 57, 25, 15, 47, 7, 39, 13, 45, 5, 37, 63, 31, 55, 23, 61, 29, 53, 21]
        .map(v => (v + 0.5) / 64 - 0.5);
    const lzw = { accum: new Uint8Array(256), htab: new Int32Array(5003), codetab: new Int32Array(5003) };
    let config = null;

    const pack = palette => Int32Array.from(palette, c => c[0] << 16 | c[1] << 8 | c[2]);

    // Nearest colour per RGB565 cell, resolved from the cell centre (not from whichever pixel came
    // first) so results never depend on processing order. The last palette entry is reserved for
    // transparency and is never chosen.
    function mapper(palette) {
        const count = palette.length - 1;
        const R = Int32Array.from(palette, c => c[0]), G = Int32Array.from(palette, c => c[1]), B = Int32Array.from(palette, c => c[2]);
        const cache = new Int16Array(65536).fill(-1);
        const error = new Uint32Array(65536);
        const lookup = key => {
            const r = (key >> 11) << 3 | 4, g = (key >> 5 & 63) << 2 | 2, b = (key & 31) << 3 | 4;
            let best = 0, bestDistance = Infinity;
            for (let i = 0; i < count; i++) {
                const dr = R[i] - r, dg = G[i] - g, db = B[i] - b;
                const distance = 2 * dr * dr + 4 * dg * dg + 3 * db * db;
                if (distance < bestDistance) { bestDistance = distance; best = i; }
            }
            cache[key] = best;
            error[key] = bestDistance;
            return best;
        };
        // Returns the mean mapping error, used to detect scene cuts.
        return (rgba, width, height, out, spread) => {
            let total = 0;
            for (let y = 0, p = 0; y < height; y++) {
                const row = (y & 7) << 3;
                for (let x = 0; x < width; x++, p++) {
                    const i = p << 2;
                    let r = rgba[i], g = rgba[i + 1], b = rgba[i + 2];
                    if (spread) {
                        const d = BAYER[row | x & 7] * spread;
                        r = Math.min(255, Math.max(0, Math.round(r + d)));
                        g = Math.min(255, Math.max(0, Math.round(g + d)));
                        b = Math.min(255, Math.max(0, Math.round(b + d)));
                    }
                    const key = (r >> 3) << 11 | (g >> 2) << 5 | b >> 3;
                    const index = cache[key];
                    out[p] = index < 0 ? lookup(key) : index;
                    total += error[key];
                }
            }
            return total / (width * height);
        };
    }

    function analyse(buffer, width, height) {
        const rgba = new Uint8Array(buffer);
        const indices = new Uint8Array(width * height);
        if (config.map(rgba, width, height, indices, config.spread) <= config.cut) {
            return { indices, packed: config.packed, local: null, transparentIndex: config.palette.length - 1 };
        }
        // Scene cut: the shared palette fits poorly, so this frame carries its own colour table.
        const local = codec.quantize(rgba, 255);
        local.push([0, 0, 0]);
        mapper(local)(rgba, width, height, indices, config.spread);
        return { indices, packed: pack(local), local, transparentIndex: local.length - 1 };
    }

    return {
        // One palette for the whole clip, from evenly spread sample frames. `baseline` is their mean
        // mapping error; a frame far above it is treated as a scene cut.
        buildPalette({ frames, width, height, spread }) {
            const size = width * height * 4;
            const all = new Uint8Array(size * frames.length);
            frames.forEach((buffer, i) => all.set(new Uint8Array(buffer), i * size));
            const palette = codec.quantize(all, 255);
            palette.push([0, 0, 0]);
            const map = mapper(palette), indices = new Uint8Array(width * height);
            let baseline = 0;
            for (let i = 0; i < frames.length; i++) baseline += map(all.subarray(i * size, (i + 1) * size), width, height, indices, spread);
            return { palette, baseline: baseline / frames.length };
        },
        configure({ palette, baseline, spread }) {
            config = { palette, packed: pack(palette), map: mapper(palette), cut: baseline * 2.5 + 200, spread };
            return true;
        },
        mapFrame({ width, height, rgba }) {
            const { indices, local } = analyse(rgba, width, height);
            return { indices, local };
        },
        lzw({ width, height, pixels }) {
            return { data: codec.lzwEncode(width, height, new Uint8Array(pixels), 8, undefined, lzw.accum, lzw.htab, lzw.codetab).slice() };
        }
    };
}

// Runs the core in workers (one FIFO per worker, so configuration reaches each worker before its
// frames) or, when blob workers are blocked, in the page with identical output.
class GifRunner {
    static error(message) { return Object.assign(new Error(message), { code: 'GIF_WORKER_ERROR' }); }

    static local() {
        const core = createGifCore(TmdGifenc);
        const run = (op, args) => new Promise(resolve => setTimeout(resolve, 0)).then(() => core[op](args));
        return { local: true, capacity: 2, run, broadcast: run, close() {} };
    }

    static async open() {
        if (typeof Worker === 'undefined') return this.local();
        const source = `const core = (${createGifCore})((${createGifenc})());
            self.onmessage = ({ data }) => {
                try {
                    const result = core[data.op](data.args);
                    self.postMessage({ result }, result ? [result.data, result.indices].filter(Boolean).map(view => view.buffer) : []);
                } catch (error) { self.postMessage({ error: String(error && error.message || error) }); }
            };
            self.postMessage({ ready: true });`;
        const runner = new GifRunner(URL.createObjectURL(new Blob([source], { type: 'text/javascript' })));
        try {
            const count = Math.min(4, Math.max(1, (globalThis.navigator?.hardwareConcurrency || 2) - 1));
            await Promise.all(Array.from({ length: count }, () => runner.spawn()));
            return runner;
        } catch {
            runner.close();
            return this.local();
        }
    }

    constructor(url) { this.url = url; this.slots = []; this.closed = false; }

    get capacity() { return this.slots.length * 2; }

    spawn() {
        return new Promise((resolve, reject) => {
            const slot = { worker: new Worker(this.url), queue: [], busy: null, failed: false };
            this.slots.push(slot);
            const timer = setTimeout(() => reject(GifRunner.error('GIF worker startup timed out')), 2000);
            slot.worker.onmessage = ({ data }) => {
                if (data.ready) { clearTimeout(timer); resolve(); return; }
                const job = slot.busy;
                if (!job) return;
                slot.busy = null;
                clearTimeout(job.timer);
                if (data.error) job.reject(GifRunner.error(data.error)); else job.resolve(data.result);
                this.pump(slot);
            };
            slot.worker.onerror = event => {
                event.preventDefault?.();
                clearTimeout(timer);
                const error = GifRunner.error(event.message || 'GIF worker failed');
                reject(error);
                this.fail(slot, error);
            };
        });
    }

    fail(slot, error) {
        slot.failed = true;
        slot.worker.terminate();
        for (const job of [slot.busy, ...slot.queue]) if (job) { clearTimeout(job.timer); job.reject(error); }
        slot.busy = null;
        slot.queue = [];
    }

    pump(slot) {
        if (slot.busy || slot.failed || !slot.queue.length) return;
        const job = slot.busy = slot.queue.shift();
        job.timer = setTimeout(() => this.fail(slot, GifRunner.error('GIF worker timed out')), 60000);
        try { slot.worker.postMessage({ op: job.op, args: job.args }, job.transfer); }
        catch (error) { this.fail(slot, GifRunner.error(error.message)); }
    }

    enqueue(slot, op, args, transfer = []) {
        if (this.closed || slot.failed) return Promise.reject(GifRunner.error('GIF worker unavailable'));
        const job = new Promise((resolve, reject) => slot.queue.push({ op, args, transfer, resolve, reject }));
        job.catch(() => {}); // A later job may fail before the caller awaits it.
        this.pump(slot);
        return job;
    }

    run(op, args, transfer) {
        const live = this.slots.filter(slot => !slot.failed);
        if (!live.length) return Promise.reject(GifRunner.error('GIF worker unavailable'));
        const load = slot => slot.queue.length + (slot.busy ? 1 : 0);
        return this.enqueue(live.reduce((a, b) => load(b) < load(a) ? b : a), op, args, transfer);
    }

    broadcast(op, args) { return Promise.all(this.slots.map(slot => this.enqueue(slot, op, args))); }

    close() {
        this.closed = true;
        for (const slot of this.slots) if (!slot.failed) this.fail(slot, GifRunner.error('GIF worker closed'));
        if (this.url) { URL.revokeObjectURL(this.url); this.url = null; }
    }
}

// Captures RGBA frames at given timestamps. Playing the video and grabbing frames in
// requestVideoFrameCallback decodes sequentially, which is several times faster than one seek per
// frame (each seek decodes again from the previous keyframe). Seeking remains the exact fallback
// for browsers without the API, hidden tabs, or when too many frames are dropped.
class FrameGrabber {
    constructor(video, canvas) {
        this.video = video;
        this.canvas = canvas;
        this.fast = typeof video.requestVideoFrameCallback === 'function';
    }

    resize(width, height) {
        this.canvas.width = width;
        this.canvas.height = height;
        this.context = this.canvas.getContext('2d', { willReadFrequently: true });
        if (!this.context) throw Utils.fail('CANVAS_UNAVAILABLE');
        this.context.imageSmoothingQuality = 'high'; // Reset by every resize.
    }

    draw() {
        const { canvas, context } = this;
        context.drawImage(this.video, 0, 0, canvas.width, canvas.height);
        const data = context.getImageData(0, 0, canvas.width, canvas.height).data;
        // Use this userscript realm's typed-array constructor (Tampermonkey sandbox).
        return new Uint8Array(data.buffer, data.byteOffset, data.byteLength);
    }

    async seek(time) {
        const video = this.video;
        video.pause();
        if (Math.abs(video.currentTime - time) > 1e-6) {
            await GifConverter.waitFor(video, 'seeked', () => { video.currentTime = time; });
        }
        return this.draw();
    }

    // Yields { index, rgba } in order; continues by seeking from wherever fast playback gave up.
    async *frames(times) {
        let next = 0;
        if (this.fast && times.length > 2) {
            try {
                for await (const item of this.play(times)) { next = item.index + 1; yield item; }
                return;
            } catch (error) {
                if (error.code !== 'GIF_FAST_DECODE') throw error;
                this.fast = false;
            }
        }
        for (; next < times.length; next++) yield { index: next, rgba: await this.seek(times[next]) };
    }

    async *play(times) {
        const video = this.video;
        const fail = () => Object.assign(new Error('GIF: fast decoding unavailable'), { code: 'GIF_FAST_DECODE' });
        const limit = 6;
        const queue = [];
        let next = 0, frameStep = 0, lastMedia = -1, late = 0, beats = 0; // frameStep: smallest observed source frame interval
        let finished = false, failure = null, wake = null, handle = 0;
        const notify = () => { const resolve = wake; wake = null; resolve?.(); };
        // Assign the presented frame to every pending timestamp it is nearest to.
        const take = media => {
            let rgba = null;
            const step = frameStep || 1 / 30;
            while (next < times.length && times[next] <= media + step / 2) {
                if (media !== Infinity && media - times[next] > step * 1.5) late++;
                queue.push({ index: next++, rgba: rgba ? rgba.slice() : (rgba = this.draw()) });
            }
            if (next >= times.length) finished = true;
        };
        const resume = () => video.play().catch(() => { failure ??= fail(); notify(); });
        const onFrame = (now, meta) => {
            if (finished || failure) return;
            beats++;
            const media = meta.mediaTime;
            if (lastMedia >= 0 && media > lastMedia) frameStep = frameStep ? Math.min(frameStep, media - lastMedia) : media - lastMedia;
            lastMedia = media;
            take(media);
            // Dropped frames: slow down first; if that is not enough, fall back to seeking.
            if (late > Math.max(3, times.length * 0.05)) {
                if (video.playbackRate > 1) { video.playbackRate = 1; late = 0; } else failure = fail();
            }
            if (finished || failure) video.pause();
            else {
                if (queue.length >= limit) video.pause(); // Back-pressure: bounded memory.
                handle = video.requestVideoFrameCallback(onFrame);
            }
            notify();
        };
        const onEnded = () => { if (!finished) take(Infinity); notify(); };
        video.addEventListener('ended', onEnded);
        try {
            video.pause();
            if (Math.abs(video.currentTime - times[0]) > 1e-6) {
                await GifConverter.waitFor(video, 'seeked', () => { video.currentTime = times[0]; });
            }
            take(video.currentTime);
            video.playbackRate = 2;
            handle = video.requestVideoFrameCallback(onFrame);
            await video.play().catch(() => { throw fail(); });
            while (true) {
                if (queue.length) {
                    const item = queue.shift();
                    if (video.paused && !finished && !failure && queue.length < limit / 2) resume();
                    yield item;
                    continue;
                }
                if (failure) throw failure;
                if (finished) return;
                if (video.paused) resume();
                const seen = beats;
                await new Promise(resolve => { wake = resolve; setTimeout(resolve, 1500); });
                // No frames presented (hidden tab, throttled or culled video): give up on fast mode.
                if (!queue.length && !finished && !failure && beats === seen) throw fail();
            }
        } finally {
            finished = true;
            video.removeEventListener('ended', onEnded);
            video.cancelVideoFrameCallback?.(handle);
            video.pause();
            video.playbackRate = 1;
        }
    }
}

// Decides, in frame order, which pixels must be redrawn. It tracks what the viewer actually sees, so
// in tolerant mode a kept pixel always stays within the tolerance of the current frame and errors
// cannot accumulate. With tolerance 0 the output is lossless. Unchanged pixels become transparent,
// the frame is cropped to the changed area, and a frame with no changes is reported as empty.
class FrameDiff {
    constructor(width, height, tolerance = 0) {
        this.width = width;
        this.height = height;
        this.shown = null;
        this.limit = 9 * tolerance * tolerance; // Weighted RGB distance 2·ΔR² + 4·ΔG² + 3·ΔB².
    }

    apply(indices, colors, transparentIndex) {
        const { width, height, limit } = this;
        if (!this.shown) {
            this.shown = Int32Array.from(indices, index => colors[index]);
            return { empty: false, x: 0, y: 0, width, height, pixels: indices, transparent: false };
        }
        const shown = this.shown;
        let left = width, top = height, right = -1, bottom = -1;
        for (let y = 0, p = 0; y < height; y++) {
            for (let x = 0; x < width; x++, p++) {
                const color = colors[indices[p]], seen = shown[p];
                if (color === seen) { indices[p] = transparentIndex; continue; }
                if (limit) {
                    const dr = (color >> 16 & 255) - (seen >> 16 & 255);
                    const dg = (color >> 8 & 255) - (seen >> 8 & 255);
                    const db = (color & 255) - (seen & 255);
                    if (2 * dr * dr + 4 * dg * dg + 3 * db * db <= limit) { indices[p] = transparentIndex; continue; }
                }
                shown[p] = color;
                if (x < left) left = x;
                if (x > right) right = x;
                if (y < top) top = y;
                bottom = y;
            }
        }
        if (right < 0) return { empty: true };
        const w = right - left + 1, h = bottom - top + 1;
        let pixels = indices;
        if (w !== width || h !== height) {
            pixels = new Uint8Array(w * h);
            for (let y = 0; y < h; y++) {
                const from = (top + y) * width + left;
                pixels.set(indices.subarray(from, from + w), y * w);
            }
        }
        return { empty: false, x: left, y: top, width: w, height: h, pixels, transparent: true };
    }
}

// Assembles the file from independently encoded frames. A frame with nothing changed only
// extends the delay of the frame before it (duplicate-frame merging).
class GifWriter {
    static u16(value) { return [value & 255, value >> 8 & 255]; }
    static bits(colors) { return Math.max(1, Math.ceil(Math.log2(colors))); }
    static pack(palette) { return Int32Array.from(palette, c => c[0] << 16 | c[1] << 8 | c[2]); }
    static table(palette, bits) {
        const out = new Uint8Array(3 << bits);
        palette.forEach((c, i) => out.set([c[0], c[1], c[2]], i * 3));
        return out;
    }
    static frameBytes(frame) {
        return frame.empty ? 0 : frame.data.length + 19 + (frame.local ? 3 << GifWriter.bits(frame.local.length) : 0);
    }

    constructor(width, height, palette) {
        this.parts = [];
        this.size = 0;
        this.held = null;
        const bits = GifWriter.bits(palette.length);
        this.push(new Uint8Array([71, 73, 70, 56, 57, 97, ...GifWriter.u16(width), ...GifWriter.u16(height), 0xF0 | (bits - 1), 0, 0]));
        this.push(GifWriter.table(palette, bits));
        this.push(new Uint8Array([0x21, 0xFF, 11, ...Array.from('NETSCAPE2.0', c => c.charCodeAt(0)), 3, 1, 0, 0, 0]));
    }

    push(bytes) { this.parts.push(bytes); this.size += bytes.length; }

    get bytes() { return this.size + (this.held ? GifWriter.frameBytes(this.held.frame) : 0); }

    add(frame, delay) {
        if (frame.empty) {
            if (this.held) this.held.delay = Math.min(65535, this.held.delay + delay);
            return;
        }
        this.flush();
        this.held = { frame, delay };
    }

    flush() {
        if (!this.held) return;
        const { frame: f, delay } = this.held;
        this.held = null;
        const bits = f.local ? GifWriter.bits(f.local.length) : 0;
        // Disposal 1 (keep): transparent pixels show the previous frame.
        this.push(new Uint8Array([0x21, 0xF9, 4, 4 | (f.transparent ? 1 : 0), ...GifWriter.u16(delay), f.transparentIndex, 0,
            0x2C, ...GifWriter.u16(f.x), ...GifWriter.u16(f.y), ...GifWriter.u16(f.width), ...GifWriter.u16(f.height),
            f.local ? 0x80 | (bits - 1) : 0]));
        if (f.local) this.push(GifWriter.table(f.local, bits));
        this.push(f.data);
    }

    finish() {
        this.flush();
        this.push(new Uint8Array([0x3B]));
        return new Blob(this.parts, { type: 'image/gif' });
    }
}

class MediaSize {
    static threshold = 10 * 1024 * 1024;
    static approvedGifs = new WeakSet();

    static gifVariant(variants, maxSide) {
        const ranked = [...variants].sort((a, b) => (b.bitrate || 0) - (a.bitrate || 0));
        const sized = ranked.map(variant => {
            const dimensions = variant.url?.match(/\/(\d{2,5})x(\d{2,5})\//);
            return { variant, side: dimensions ? Math.max(Number(dimensions[1]), Number(dimensions[2])) : 0 };
        }).filter(item => item.side >= maxSide).sort((a, b) => a.side - b.side);
        return sized[0]?.variant || ranked[0];
    }

    static format(bytes, estimated = true) {
        if (!Number.isFinite(bytes) || bytes <= 0) return '—';
        return `${estimated ? '≈ ' : ''}${(bytes / (1024 * 1024)).toFixed(2)} MB`;
    }

    static cancelled() {
        return Utils.fail('GIF_CANCELLED');
    }

    static async choose(choices, chooseSize, kind) {
        if (!chooseSize) throw Utils.fail('SIZE_PICKER_UNAVAILABLE');
        const id = await chooseSize({ kind, choices });
        if (id == null) throw this.cancelled();
        const chosen = choices.find(choice => choice.id === id);
        if (!chosen) throw Utils.fail('INVALID_SIZE_OPTION');
        return chosen;
    }

    static async videoChoices(variants, duration) {
        const unique = [...new Map(variants.filter(v => v.content_type === 'video/mp4' && v.url)
            .map(v => [v.url, v])).values()].sort((a, b) => (b.bitrate || 0) - (a.bitrate || 0));
        // X normally supplies two or three MP4 renditions. Keep high/middle/low if more exist.
        const candidates = unique.length <= 3 ? unique : [unique[0], unique[Math.floor(unique.length / 2)], unique.at(-1)];
        const choices = await Promise.all(candidates.map(async variant => {
            let bytes = null;
            try {
                const response = await fetch(variant.url, { method: 'HEAD', credentials: 'omit', signal: AbortSignal.timeout(8000) });
                const length = Number(response.headers.get('content-length'));
                if (response.ok && Number.isFinite(length) && length > 0) bytes = length;
            } catch { /* Some media servers omit or block HEAD; use bitrate and duration. */ }
            const estimated = bytes == null;
            if (estimated && Number.isFinite(duration) && duration > 0 && variant.bitrate > 0) {
                bytes = Math.ceil(variant.bitrate * duration / 8 * 1.05);
            }
            const resolution = variant.url.match(/\/(\d{2,5})x(\d{2,5})\//);
            const detail = [resolution ? `${resolution[1]} × ${resolution[2]}` : '',
                variant.bitrate > 0 ? `${(variant.bitrate / 1000000).toFixed(2)} Mbps` : 'MP4'].filter(Boolean).join(' · ');
            return { id: variant.url, url: variant.url, bytes, estimated, detail };
        }));
        // Known sizes determine the default largest option; retain bitrate order if unknown.
        if (choices.every(choice => choice.bytes != null)) choices.sort((a, b) => b.bytes - a.bytes);
        return choices;
    }
}

// GIF encoding runs locally; media is never sent to a conversion service.
// Pipeline: one shared palette (local tables only at scene cuts) → frames decoded by playback →
// per-frame diff, crop and LZW in parallel workers → duplicate frames merged by the writer.
class GifConverter {
    static outputs = new WeakMap();
    static fps = 15;
    static maxSide = 640;
    static maxSeconds = 120;
    static maxBytes = 100 * 1024 * 1024;
    static ditherSpread = 20;
    static diffTolerance = 12; // Per-channel equivalent; used only when tolerant diff is on.
    static tail = Promise.resolve();

    static convert(url, progress, options = {}) {
        const job = this.tail.then(() => this.encode(url, progress, options));
        this.tail = job.catch(() => {});
        return job;
    }

    static waitFor(video, event, action) {
        return new Promise((resolve, reject) => {
            const cleanup = () => {
                clearTimeout(timer);
                video.removeEventListener(event, done);
                video.removeEventListener('error', failed);
            };
            const done = () => { cleanup(); resolve(); };
            const failed = () => { cleanup(); reject(Utils.fail('DECODE_FAILED')); };
            const timer = setTimeout(() => {
                cleanup();
                reject(Utils.fail('DECODE_TIMEOUT'));
            }, 30000);
            video.addEventListener(event, done, { once: true });
            video.addEventListener('error', failed, { once: true });
            try { action(); } catch (error) { cleanup(); reject(error); }
        });
    }

    static validateDuration(duration, maxSeconds = this.maxSeconds) {
        if (!Number.isFinite(duration) || duration <= 0) {
            throw Utils.fail('INVALID_DURATION');
        }
        if (duration > maxSeconds) {
            throw Utils.fail('TOO_LONG', { n: maxSeconds });
        }
    }

    static validateRange(range, duration, maxSeconds) {
        if (!range || !Number.isFinite(range.start) || !Number.isFinite(range.end) ||
            range.start < 0 || range.end > duration || range.end <= range.start) {
            throw Utils.fail('INVALID_RANGE');
        }
        if (range.end - range.start > maxSeconds + 1e-8) {
            this.validateDuration(range.end - range.start, maxSeconds);
        }
    }

    static profiles(video) {
        return [
            { id: 'large', maxSide: this.maxSide, fps: this.fps },
            { id: 'medium', maxSide: Math.min(480, this.maxSide), fps: Math.min(12, this.fps) },
            { id: 'small', maxSide: Math.min(320, this.maxSide), fps: Math.min(10, this.fps) }
        ].map(profile => {
            const scale = Math.min(1, profile.maxSide / Math.max(video.videoWidth, video.videoHeight));
            return { ...profile, width: Math.max(1, Math.round(video.videoWidth * scale)),
                height: Math.max(1, Math.round(video.videoHeight * scale)) };
        }).filter((profile, i, all) => all.findIndex(p => p.width === profile.width && p.height === profile.height && p.fps === profile.fps) === i);
    }

    static sizeChoices(profiles, largestBytes, duration, largestExact = false) {
        const largest = profiles[0];
        const largeFrames = Math.ceil(duration * largest.fps);
        return profiles.map((profile, i) => ({ ...profile,
            bytes: Math.ceil(largestBytes * profile.width * profile.height / (largest.width * largest.height)
                * Math.ceil(duration * profile.fps) / largeFrames),
            estimated: i !== 0 || !largestExact,
            detail: `${profile.width} × ${profile.height} · ${profile.fps} fps`
        }));
    }

    static async fetchSource(url) {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 90000);
        let source;
        try {
            const response = await fetch(url, { signal: controller.signal, credentials: 'omit' });
            if (!response.ok) throw Utils.fail('HTTP', { status: response.status });
            if (Number(response.headers.get('content-length')) > this.maxBytes) {
                throw Utils.fail('SOURCE_TOO_LARGE');
            }
            source = await response.blob();
        } catch (error) {
            // CORS or network-layer failure: retry through the userscript manager.
            if (error?.name !== 'TypeError') throw error;
            source = await DownloadQueue.fetchBlob(url);
        } finally { clearTimeout(timer); }
        if (source.size > this.maxBytes) throw Utils.fail('SOURCE_TOO_LARGE');
        return source;
    }

    // Timestamps sample the clip evenly; delays are rounded cumulatively to GIF's 10 ms units so
    // the total length stays exact.
    static plan(range, clipDuration, fps) {
        const count = Math.max(1, Math.ceil(clipDuration * fps));
        const times = [], delays = [];
        for (let k = 0; k < count; k++) {
            times.push(range.start + k * clipDuration / count);
            delays.push(Math.max(2, Math.round((k + 1) * clipDuration * 100 / count) - Math.round(k * clipDuration * 100 / count)));
        }
        return { times, delays };
    }

    static async encode(url, progress = () => {}, options = {}) {
        progress('GIF ↓');
        const source = await this.fetchSource(url);

        const signature = await source.slice(0, 6).text();
        if (signature === 'GIF87a' || signature === 'GIF89a') {
            if (options.requireVideo) throw Utils.fail('NEED_VIDEO');
            progress('GIF 100%');
            const original = new Blob([source], { type: 'image/gif' });
            this.outputs.set(original, { native: true });
            return original;
        }

        const sourceUrl = URL.createObjectURL(source);
        const video = document.createElement('video');
        const canvas = document.createElement('canvas');
        let runner = null;
        video.muted = true;
        video.playsInline = true;
        video.preload = 'auto';
        // Kept inside the viewport (not off-screen) so the browser keeps presenting frames.
        video.style.cssText = 'position:fixed;left:0;top:0;width:2px;height:2px;opacity:.01;pointer-events:none;z-index:-1';
        document.body.appendChild(video);
        try {
            await this.waitFor(video, 'loadeddata', () => { video.src = sourceUrl; video.load(); });
            const duration = video.duration;
            if (!Number.isFinite(duration) || duration <= 0 || !video.videoWidth || !video.videoHeight) {
                throw Utils.fail('INVALID_METADATA');
            }
            const maxSeconds = options.maxSeconds ?? this.maxSeconds;
            let range = options.range || { start: 0, end: duration };
            if (!options.range && duration > maxSeconds && options.editRange) {
                progress('GIF ✂');
                range = await options.editRange({ url: sourceUrl, duration, maxSeconds,
                    settings: { dither: Boolean(options.dither), tolerance: Boolean(options.tolerance) } });
                if (!range) {
                    throw Utils.fail('GIF_CANCELLED');
                }
            }
            this.validateRange(range, duration, maxSeconds);
            const clipDuration = Math.min(range.end - range.start, maxSeconds);
            const profiles = this.profiles(video);
            let profile = options.profileId ? profiles.find(item => item.id === options.profileId) : profiles[0];
            if (!profile) throw Utils.fail('INVALID_PROFILE');
            // Options chosen in the trim editor travel with the range, so re-conversions keep them.
            const settings = { dither: Boolean(options.dither), tolerance: Boolean(options.tolerance), ...range.settings };
            const spread = settings.dither ? this.ditherSpread : 0;
            const tolerance = settings.tolerance ? this.diffTolerance : 0;
            const grabber = new FrameGrabber(video, canvas);
            const prepared = new Map();
            runner = await GifRunner.open();

            // Map (parallel) → diff against what is on screen (sequential, cheap) → LZW (parallel).
            const encoder = (palette, width, height) => {
                const diff = new FrameDiff(width, height, tolerance);
                const shared = GifWriter.pack(palette);
                return mapped => {
                    const table = mapped.local || palette;
                    const transparentIndex = table.length - 1;
                    const frame = diff.apply(new Uint8Array(mapped.indices), mapped.local ? GifWriter.pack(mapped.local) : shared, transparentIndex);
                    if (frame.empty) return Promise.resolve(frame);
                    const { pixels, ...rest } = frame;
                    return runner.run('lzw', { width: frame.width, height: frame.height, pixels: pixels.buffer }, [pixels.buffer])
                        .then(({ data }) => ({ ...rest, local: mapped.local, transparentIndex, data }));
                };
            };
            const mapFrame = (rgba, width, height) => runner.run('mapFrame', { width, height, rgba: rgba.buffer }, [rgba.buffer]);

            // Shared palette plus a size estimate from evenly spread pairs of consecutive frames
            // (a full first frame and a diffed second frame, which is what most frames cost).
            const prepare = async current => {
                if (prepared.has(current.id)) return prepared.get(current.id);
                const { width, height } = current;
                const { times } = this.plan(range, clipDuration, current.fps);
                grabber.resize(width, height);
                const samples = Math.min(8, times.length);
                const picks = [...new Set(Array.from({ length: samples }, (_, i) =>
                    samples === 1 ? 0 : Math.round(i * (times.length - 1) / (samples - 1))))];
                const pairs = [];
                for (const k of picks) {
                    const first = await grabber.seek(times[k]);
                    pairs.push([first, k + 1 < times.length ? await grabber.seek(times[k + 1]) : null]);
                }
                const firsts = pairs.map(([first]) => first.slice().buffer);
                const { palette, baseline } = await runner.run('buildPalette', { frames: firsts, width, height, spread }, firsts);
                await runner.broadcast('configure', { palette, baseline, spread });
                const costs = await Promise.all(pairs.map(async ([first, second]) => {
                    const a = mapFrame(first, width, height), b = second && mapFrame(second, width, height);
                    const encode = encoder(palette, width, height);
                    const full = GifWriter.frameBytes(await encode(await a));
                    return [full, b ? GifWriter.frameBytes(await encode(await b)) : null];
                }));
                const full = costs.reduce((sum, [a]) => sum + a, 0) / costs.length;
                const diffed = costs.filter(([, b]) => b != null);
                const diff = diffed.length ? diffed.reduce((sum, [, b]) => sum + b, 0) / diffed.length : full;
                const result = { palette, baseline, estimate: Math.ceil(800 + 3 * 256 + full + diff * (times.length - 1)) };
                prepared.set(current.id, result);
                return result;
            };

            const render = async current => {
                const { palette, baseline } = await prepare(current);
                await runner.broadcast('configure', { palette, baseline, spread });
                const { width, height } = current;
                const { times, delays } = this.plan(range, clipDuration, current.fps);
                grabber.resize(width, height);
                const writer = new GifWriter(width, height, palette);
                const encode = encoder(palette, width, height);
                const mapping = [], encoding = [];
                let done = 0;
                const write = async () => {
                    const { index, job } = encoding.shift();
                    writer.add(await job, delays[index]);
                    if (writer.bytes > this.maxBytes) throw Utils.fail('OUTPUT_TOO_LARGE');
                    progress(`GIF ${Math.round(++done / times.length * 100)}%`);
                };
                const diff = async () => {
                    const { index, job } = mapping.shift();
                    encoding.push({ index, job: encode(await job) });
                    if (encoding.length >= runner.capacity) await write();
                };
                try {
                    for await (const { index, rgba } of grabber.frames(times)) {
                        mapping.push({ index, job: mapFrame(rgba, width, height) });
                        if (mapping.length >= runner.capacity) await diff();
                    }
                    while (mapping.length) await diff();
                    while (encoding.length) await write();
                } finally {
                    for (const item of [...mapping, ...encoding]) item.job.catch(() => {});
                }
                return writer.finish();
            };

            // A failing worker (CSP, crash, timeout) falls back to the in-page coder; output is identical.
            const run = async task => {
                try { return await task(); }
                catch (error) {
                    if (error?.code !== 'GIF_WORKER_ERROR' || runner.local) throw error;
                    runner.close();
                    runner = GifRunner.local();
                    return task();
                }
            };
            const estimate = async current => (await run(() => prepare(current))).estimate;
            const measuredChoices = async (largestBytes, largestExact = false) => {
                const choices = this.sizeChoices(profiles, largestBytes, clipDuration, largestExact);
                for (let i = 1; i < choices.length; i++) {
                    progress(`GIF ≈ ${i + 1}/${choices.length}`);
                    choices[i].bytes = await estimate(profiles[i]);
                }
                return choices;
            };

            let sizeChosen = false;
            if (options.chooseSize && !options.profileId) {
                progress('GIF ≈');
                const bytes = await estimate(profile);
                progress(`GIF ${MediaSize.format(bytes)}`);
                if (bytes > MediaSize.threshold) {
                    profile = await MediaSize.choose(await measuredChoices(bytes), options.chooseSize, 'GIF');
                    sizeChosen = true;
                }
            }
            let result = await run(() => render(profile));
            // A sample can underestimate a changing scene. Offer sizes before download in that case too.
            if (!sizeChosen && options.chooseSize && !options.profileId && result.size > MediaSize.threshold) {
                profile = await MediaSize.choose(await measuredChoices(result.size, true), options.chooseSize, 'GIF');
                sizeChosen = true;
                if (profile.id !== profiles[0].id) result = await run(() => render(profile));
            }
            if (sizeChosen || options.sizeApproved) MediaSize.approvedGifs.add(result);
            this.outputs.set(result, { range: { ...range }, profiles });
            return result;
        } finally {
            runner?.close();
            video.pause();
            video.removeAttribute('src');
            video.load();
            video.remove();
            URL.revokeObjectURL(sourceUrl);
            canvas.width = canvas.height = 0;
        }
    }
}

class DownloadQueue {
    constructor(chooseSize) {
        this.chooseSize = chooseSize;
        this.tasks = [];
        this.thread = 0;
        this.max_thread = 2;
    }

    add(task) {
        this.tasks.push(task);
        if (this.thread < this.max_thread) {
            this.thread++;
            this.next();
        }
    }

    async next() {
        try {
            while (this.tasks.length) await this.start(this.tasks.shift());
        } finally { this.thread--; }
    }

    async start(task) {
        let objectUrl;
        let downloadStarted = false;
        let bytes;
        let estimatedBytes = false;
        let failure;
        try {
            let url = task.url;
            let name = task.name;
            if (task.videoOptions) {
                task.onprogress?.('MP4 ≈');
                const choices = await MediaSize.videoChoices(task.videoOptions.variants, task.videoOptions.duration);
                if (!choices.length) throw Utils.fail('NO_MP4');
                let selected = choices[0];
                if (choices.some(choice => choice.bytes > MediaSize.threshold) || (choices.length > 1 && choices.some(choice => choice.bytes == null))) {
                    selected = await MediaSize.choose(choices, task.videoOptions.chooseSize, 'MP4');
                }
                url = selected.url;
                name = task.videoOptions.nameForUrl?.(url) || name;
                bytes = selected.bytes;
                estimatedBytes = selected.estimated;
                task.onprogress?.(`MP4 ${MediaSize.format(bytes, estimatedBytes)}`);
            }
            if (task.gif) {
                let blob = await GifConverter.convert(url, task.onprogress, task.gifOptions);
                // Independent final gate: no large GIF can be saved without a size decision.
                // This also covers native GIFs and callers that omitted the converter's picker callback.
                if (blob.size > MediaSize.threshold && !MediaSize.approvedGifs.has(blob)) {
                    const metadata = GifConverter.outputs.get(blob);
                    const choices = metadata?.profiles
                        ? GifConverter.sizeChoices(metadata.profiles, blob.size, metadata.range.end - metadata.range.start, true)
                        : [{ id: 'original', bytes: blob.size, estimated: false, detail: '', original: true }];
                    const picker = task.gifOptions?.chooseSize || this.chooseSize;
                    const selected = await MediaSize.choose(choices, picker && (details => picker({ ...details, name })), 'GIF');
                    if (metadata?.profiles && selected.id !== metadata.profiles[0].id) {
                        blob = await GifConverter.convert(url, task.onprogress, {
                            ...task.gifOptions, range: metadata.range, profileId: selected.id, sizeApproved: true
                        });
                    }
                    MediaSize.approvedGifs.add(blob);
                }
                bytes = blob.size;
                objectUrl = URL.createObjectURL(blob);
                url = objectUrl;
            }
            // Reuse prepared bytes on retries; report only the final failure.
            for (let attempt = 0; attempt < 3; attempt++) {
                try {
                    if (!objectUrl) {
                        const blob = await DownloadQueue.fetchBlob(url);
                        bytes = blob.size;
                        estimatedBytes = false;
                        objectUrl = URL.createObjectURL(blob);
                    }
                    this.saveBlob(objectUrl, name);
                    downloadStarted = true;
                    failure = null;
                    break;
                } catch (error) { failure = error || new Error('Download failed'); }
            }
        } catch (error) { failure = error; }
        finally {
            if (objectUrl) {
                // The browser needs time to consume a clicked Blob URL.
                if (downloadStarted) setTimeout(() => URL.revokeObjectURL(objectUrl), 60000);
                else URL.revokeObjectURL(objectUrl);
            }
        }

        try {
            if (failure?.code === 'GIF_CANCELLED' && task.oncancel) await task.oncancel();
            else if (failure) await task.onerror(failure);
            else await task.onload(bytes, estimatedBytes);
        } catch (error) { console.error('[TMD] Download callback failed', error); }
    }

    static fetchBlob(url) {
        return new Promise((resolve, reject) => {
            GM_xmlhttpRequest({
                method: 'GET', url, responseType: 'blob', timeout: 120000,
                onload: response => {
                    if (response.status < 200 || response.status >= 300 || !(response.response instanceof Blob)) {
                        reject(Utils.fail('HTTP', { status: response.status }));
                    } else resolve(response.response);
                },
                onerror: reject, ontimeout: reject, onabort: reject
            });
        });
    }

    saveBlob(url, name) {
        const link = document.createElement('a');
        link.href = url;
        link.download = name;
        link.style.display = 'none';
        try {
            document.documentElement.appendChild(link);
            link.click();
        } finally { link.remove(); }
    }
}


// One range model for pointer, keyboard, numeric and I/O edits.
class GifTrimRange {
    static adjust(range, part, value, duration, maxSeconds) {
        const clamp = (n, low, high) => Math.max(low, Math.min(high, n));
        const min = Math.min(0.01, duration);
        const over = (s, e) => e - s > maxSeconds + 1e-8;
        let { start, end } = range;
        if (!Number.isFinite(value)) return { start, end, limited: false };
        const length = end - start;
        let limited = false;
        switch (part) {
            case 'start': // Drag the In grip: never pushes Out.
                limited = over(value, end);
                start = clamp(value, Math.max(0, end - maxSeconds), end - min);
                break;
            case 'end':
                limited = over(start, value);
                end = clamp(value, start + min, Math.min(duration, start + maxSeconds));
                break;
            case 'move':
                start = clamp(value, 0, duration - length);
                end = start + length;
                break;
            case 'in': // Mark In (I / numeric): Out follows when it would become invalid.
                start = clamp(value, 0, duration - min);
                if (end <= start + min) end = Math.min(duration, start + length);
                limited = over(start, end);
                end = clamp(end, start + min, Math.min(duration, start + maxSeconds));
                break;
            case 'out':
                end = clamp(value, min, duration);
                if (start >= end - min) start = Math.max(0, end - length);
                limited = over(start, end);
                start = clamp(start, Math.max(0, end - maxSeconds), end - min);
                break;
        }
        return { start, end, limited };
    }
}

class UIManager {
    static dialogTail = Promise.resolve();

    // GIF and size-picker strings, following the language setting like the rest of the UI.
    t(key, params = {}) {
        const pick = language => key.split('.').reduce((node, part) => node?.[part], language?.gif);
        return Utils.fill(pick(this.getLang()) ?? pick(Config.language.en) ?? key, params);
    }

    errorText(error) {
        if (error?.code && (Config.language.en.gif.errors[error.code])) return this.t(`errors.${error.code}`, error.params);
        return error?.message || error?.error || this.t('errors.CONVERT_FAILED');
    }

    constructor(app) {
        this.app = app;
        this.lang = Config.language[document.documentElement.lang] || Config.language.en;
    }

    injectCSS() {
        document.head.insertAdjacentHTML('beforeend', `<style>${Config.media_btn_css}${Config.modal_structure_css}${Config.history_log_css}${Config.settings_form_css}${Config.dialog_css}</style>`);
    }

    setButtonStatus(btn, css, title) {
        btn.dataset.tmdVersion = Config.version;
        if (css !== 'loading') delete btn.dataset.tmdProgress;
        if (css) {
            btn.classList.remove('download', 'completed', 'exist', 'loading', 'failed');
            btn.classList.add(css);
        }
        if (title) btn.title = `${title} · v${Config.version}`;
    }

    addGifButton(downloadButton, run) {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = this.t('button');
        button.className = 'tmd-down tmd-gif download';
        if (downloadButton.classList.contains('tmd-media')) button.classList.add('tmd-media');
        button.title = `${this.t('button_title', { n: 15 })} · v${Config.version}`;
        button.dataset.tmdVersion = Config.version;
        button.setAttribute('aria-label', button.title);
        button.onclick = event => {
            event.preventDefault();
            event.stopPropagation();
            if (!button.classList.contains('loading')) run(button);
        };
        downloadButton.insertAdjacentElement('afterend', button);
    }

    showNotice(message) {
        this.notice?.remove();
        const notice = document.createElement('div');
        notice.className = 'tmd-notice';
        notice.setAttribute('role', 'status');
        notice.textContent = message;
        document.body.appendChild(notice);
        this.notice = notice;
        setTimeout(() => notice.remove(), 6000);
    }

    withDialog(open) {
        const job = UIManager.dialogTail.then(open);
        UIManager.dialogTail = job.catch(() => {});
        return job;
    }

    chooseMediaSize(details) {
        return this.withDialog(() => this.renderMediaSize(details));
    }

    static closeIcon = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';

    renderMediaSize({ kind, choices, name = '' }) {
        const t = (key, params) => this.t(key, params);
        const single = choices.length === 1;
        const title = t('size_title', { kind });
        const lead = single ? t('size_lead_single')
            : t('size_lead');
        const note = kind === 'GIF' && single
            ? t('size_note_gif_single')
            : kind === 'GIF'
                ? t('size_note_gif')
                : single ? t('size_note_mp4_single')
                    : t('size_note_mp4');
        const action = single ? t('size_download_original')
            : kind === 'GIF' ? t('size_convert') : t('size_download');
        return new Promise((resolve, reject) => {
            const previousFocus = document.activeElement;
            const dialog = document.createElement('dialog');
            dialog.className = 'tmd-dlg tmd-size';
            dialog.setAttribute('aria-label', title);
            dialog.innerHTML = `
                <header class="tmd-dlg-head"><h2>${title}</h2><button type="button" class="tmd-x" data-action="cancel" aria-label="${t('close')}">${UIManager.closeIcon}</button></header>
                <div class="tmd-size-body"><p>${lead}</p><p class="tmd-size-name"></p><div class="tmd-size-choices" role="radiogroup"></div><p class="tmd-size-note">${note}</p></div>
                <footer class="tmd-dlg-foot"><button type="button" data-action="cancel">${t('cancel')}</button><button type="button" data-action="confirm" class="tmd-primary" autofocus>${action}</button></footer>`;
            const filename = dialog.querySelector('.tmd-size-name');
            filename.textContent = filename.title = name;
            let chosen = choices[0]?.id;
            choices.forEach((choice, i) => {
                const option = document.createElement('label');
                option.className = 'tmd-size-option';
                option.innerHTML = '<input type="radio" name="tmd-file-size"><strong></strong><span class="tmd-size-value"></span><span class="tmd-size-detail"></span>';
                const radio = option.querySelector('input');
                radio.value = choice.id;
                radio.checked = i === 0;
                radio.onchange = () => { if (radio.checked) chosen = choice.id; };
                option.querySelector('strong').textContent = i === 0 ? t('tier_large')
                    : i === choices.length - 1 ? t('tier_small') : t('tier_medium');
                option.querySelector('.tmd-size-value').textContent = choice.bytes == null ? t('size_unknown') : MediaSize.format(choice.bytes, choice.estimated);
                option.querySelector('.tmd-size-detail').textContent = choice.original ? t('original_gif') : choice.detail;
                dialog.querySelector('.tmd-size-choices').appendChild(option);
            });
            let settled = false;
            const finish = (value, error) => {
                if (settled) return;
                settled = true;
                dialog.close();
                dialog.remove();
                if (previousFocus?.isConnected) previousFocus.focus({ preventScroll: true });
                if (error) reject(error); else resolve(value);
            };
            dialog.querySelector('[data-action=confirm]').onclick = () => finish(chosen);
            dialog.querySelectorAll('[data-action=cancel]').forEach(button => { button.onclick = () => finish(null); });
            dialog.oncancel = event => { event.preventDefault(); finish(null); };
            dialog.onclose = () => finish(null);
            document.body.appendChild(dialog);
            try { dialog.showModal(); } catch (error) { finish(null, error); }
        });
    }

    editGifRange(source) {
        return this.withDialog(() => this.renderGifRange(source));
    }

    renderGifRange({ url, duration, maxSeconds, settings = {} }) {
        const t = (key, params) => this.t(key, params);
        const clamp = (n, low, high) => Math.max(low, Math.min(high, n));
        const fmt = t => {
            t = Math.max(0, t);
            const m = Math.floor(t / 60);
            return `${String(m).padStart(2, '0')}:${(t - m * 60).toFixed(2).padStart(5, '0')}`;
        };
        const pct = t => `${t / duration * 100}%`;
        // Ruler: roughly eight labelled ticks, whatever the source length.
        const tickStep = [0.1, 0.25, 0.5, 1, 2, 5, 10, 15, 30, 60].find(s => duration / s <= 8) ?? 120;
        const tickLabel = t => duration >= 60 ? fmt(t).slice(0, 5) : `${tickStep < 1 ? t.toFixed(tickStep < 0.5 ? 2 : 1) : Math.round(t)}s`;
        const ticks = Array.from({ length: Math.floor(duration / tickStep + 1e-6) + 1 }, (_, i) => i * tickStep);
        const svg = d => `<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">${d}</svg>`;
        const stroke = 'fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"';
        const ICON = {
            play: svg('<path d="M8 5v14l11-7z" fill="currentColor"/>'),
            pause: svg('<path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor"/>'),
            toIn: svg('<path d="M6 5h2v14H6zM19 5v14L9 12z" fill="currentColor"/>'),
            toOut: svg('<path d="M16 5h2v14h-2zM5 5v14l10-7z" fill="currentColor"/>'),
            back: svg(`<path d="M15 6l-6 6 6 6" ${stroke}/>`),
            fwd: svg(`<path d="M9 6l6 6-6 6" ${stroke}/>`),
            loop: svg(`<path d="M17 2l3 3-3 3M4 11V9a4 4 0 0 1 4-4h12M7 22l-3-3 3-3M20 13v2a4 4 0 0 1-4 4H4" ${stroke}/>`)
        };
        const tool = (cmd, icon, tip, extra = '') => `<button type="button" data-cmd="${cmd}" title="${tip}" aria-label="${tip}" ${extra}>${icon}</button>`;

        return new Promise((resolve, reject) => {
            const previousFocus = document.activeElement;
            const dialog = document.createElement('dialog');
            dialog.className = 'tmd-dlg tmd-trim';
            dialog.setAttribute('aria-label', t('trim_label'));
            dialog.innerHTML = `
                <header class="tmd-dlg-head">
                    <h2>${t('trim_title')}</h2>
                    <span class="tmd-chip">${t('source')} ${fmt(duration)}</span>
                    <span class="tmd-chip">${t('max')} ${maxSeconds}s</span>
                    <button type="button" class="tmd-x" data-action="cancel" aria-label="${t('close')}">${UIManager.closeIcon}</button>
                </header>
                <div class="tmd-trim-viewer"><video playsinline muted preload="auto" aria-label="${t('preview')}"></video><span class="tmd-trim-tc">00:00.00</span></div>
                <div class="tmd-trim-transport">
                    <div class="tmd-trim-buttons">
                        ${tool('toIn', ICON.toIn, `${t('go_in')} (Home)`)}
                        ${tool('back', ICON.back, `${t('prev_frame')} (←)`)}
                        ${tool('play', ICON.play, `${t('play')} (Space)`, 'class="tmd-trim-play" autofocus')}
                        ${tool('fwd', ICON.fwd, `${t('next_frame')} (→)`)}
                        ${tool('toOut', ICON.toOut, `${t('go_out')} (End)`)}
                        ${tool('loop', ICON.loop, `${t('loop')} (L)`, 'class="tmd-on" aria-pressed="true"')}
                    </div>
                    <div class="tmd-trim-points">
                        <button type="button" data-cmd="setIn" title="${t('mark_in_title')}">${t('mark_in')} <kbd>I</kbd></button>
                        <label>${t('in_short')}<input data-field="in" type="number" min="0" max="${duration}" step="0.01" aria-label="${t('in_seconds')}"></label>
                        <label>${t('out_short')}<input data-field="out" type="number" min="0" max="${duration}" step="0.01" aria-label="${t('out_seconds')}"></label>
                        <button type="button" data-cmd="setOut" title="${t('mark_out_title')}">${t('mark_out')} <kbd>O</kbd></button>
                    </div>
                </div>
                <div class="tmd-trim-timeline">
                    <div class="tmd-trim-area" aria-label="${t('timeline')}">
                        <div class="tmd-trim-ruler" aria-hidden="true">${ticks.map(t => `<span style="left:${pct(t)}">${tickLabel(t)}</span>`).join('')}</div>
                        <div class="tmd-trim-track">
                            <canvas class="tmd-trim-strip" aria-hidden="true"></canvas>
                            <div class="tmd-trim-shade" data-side="left"></div>
                            <div class="tmd-trim-shade" data-side="right"></div>
                            <div class="tmd-trim-sel" data-drag="move" role="slider" tabindex="0" aria-label="${t('move_selection')}"><span class="tmd-trim-len"></span></div>
                            <div class="tmd-trim-grip" data-drag="start" role="slider" tabindex="0" aria-label="${t('in_point')}"></div>
                            <div class="tmd-trim-grip" data-drag="end" role="slider" tabindex="0" aria-label="${t('out_point')}"></div>
                        </div>
                        <div class="tmd-trim-head" data-drag="seek" role="slider" tabindex="0" aria-label="${t('playhead')}" aria-valuemin="0" aria-valuemax="${duration.toFixed(2)}"></div>
                    </div>
                </div>
                <div class="tmd-trim-options" role="group" aria-label="${t('options')}">
                    <span>${t('options')}</span>
                    <button type="button" data-cmd="dither" class="tmd-toggle" title="${t('dither_title')}" aria-pressed="false">${t('dither')}</button>
                    <button type="button" data-cmd="tolerance" class="tmd-toggle" title="${t('tolerance_title')}" aria-pressed="false">${t('tolerance')}</button>
                </div>
                <div class="tmd-trim-status"><span data-info></span><span class="tmd-trim-warning" role="status" aria-live="polite"></span></div>
                <footer class="tmd-dlg-foot">
                    <span class="tmd-trim-keys">${t('keys')}</span>
                    <button type="button" data-action="cancel">${t('cancel')}</button>
                    <button type="button" data-action="confirm" class="tmd-primary">${t('convert')}</button>
                </footer>`;

            const $ = selector => dialog.querySelector(selector);
            const video = $('video'), area = $('.tmd-trim-area'), head = $('.tmd-trim-head'), sel = $('.tmd-trim-sel');
            const grips = { start: $('[data-drag="start"]'), end: $('[data-drag="end"]'), move: sel };
            const [shadeLeft, shadeRight] = dialog.querySelectorAll('.tmd-trim-shade');
            const fields = { in: $('[data-field="in"]'), out: $('[data-field="out"]') };
            const playBtn = $('[data-cmd="play"]'), loopBtn = $('[data-cmd="loop"]'), confirm = $('[data-action="confirm"]');
            const timecode = $('.tmd-trim-tc'), lengthTag = $('.tmd-trim-len'), info = $('[data-info]'), warning = $('.tmd-trim-warning');
            let selected = { start: 0, end: Math.min(duration, maxSeconds) };
            let settled = false, loop = true, playingSelection = false, drag = null, profile = null, strip = null;
            // Step by one output GIF frame, the unit that matters for the result.
            const nudge = event => event?.shiftKey ? 1 : 1 / (profile?.fps || GifConverter.fps);
            const gifSettings = { dither: Boolean(settings.dither), tolerance: Boolean(settings.tolerance) };
            const syncToggles = () => {
                for (const key of Object.keys(gifSettings)) {
                    const button = $(`[data-cmd="${key}"]`);
                    button.classList.toggle('tmd-on', gifSettings[key]);
                    button.setAttribute('aria-pressed', String(gifSettings[key]));
                }
            };

            const render = (message = '') => {
                const { start, end } = selected, length = end - start;
                sel.style.left = shadeLeft.style.width = grips.start.style.left = pct(start);
                sel.style.width = pct(length);
                grips.end.style.left = shadeRight.style.left = pct(end);
                for (const [key, value] of [['in', start], ['out', end]]) {
                    if (document.activeElement !== fields[key]) fields[key].value = value.toFixed(2);
                }
                lengthTag.textContent = `${length.toFixed(2)}s`;
                info.textContent = profile
                    ? t('output', { w: profile.width, h: profile.height, fps: profile.fps, frames: Math.max(1, Math.ceil(length * profile.fps)) })
                    : '';
                warning.textContent = message;
                dialog.classList.toggle('tmd-trim-limit', Boolean(message));
                confirm.disabled = !(length > 0);
                const bounds = {
                    start: [Math.max(0, end - maxSeconds), end - 0.01, start],
                    end: [start + 0.01, Math.min(duration, start + maxSeconds), end],
                    move: [0, duration - length, start]
                };
                for (const [key, [min, max, now]] of Object.entries(bounds)) {
                    grips[key].setAttribute('aria-valuemin', min.toFixed(2));
                    grips[key].setAttribute('aria-valuemax', max.toFixed(2));
                    grips[key].setAttribute('aria-valuenow', now.toFixed(2));
                    grips[key].setAttribute('aria-valuetext', key === 'move' ? `${fmt(start)} – ${fmt(end)}` : fmt(now));
                }
            };
            const syncHead = () => {
                const time = video.currentTime || 0;
                head.style.left = pct(time);
                timecode.textContent = fmt(time);
                head.setAttribute('aria-valuenow', time.toFixed(2));
                head.setAttribute('aria-valuetext', fmt(time));
            };
            const stop = () => { playingSelection = false; video.pause(); };
            const seek = time => { stop(); video.currentTime = clamp(time, 0, duration); syncHead(); };
            const apply = (part, value, base = selected, follow = true) => {
                const next = GifTrimRange.adjust(base, part, value, duration, maxSeconds);
                selected = { start: next.start, end: next.end };
                render(next.limited ? t('limit', { n: maxSeconds }) : '');
                // Dragging a grip previews that edge, as editing software does.
                if (follow) seek(part === 'end' || part === 'out' ? selected.end : selected.start);
            };
            const play = async () => {
                if (!video.paused) return stop();
                if (video.currentTime < selected.start || video.currentTime >= selected.end - 0.02) video.currentTime = selected.start;
                playingSelection = true;
                try { await video.play(); }
                catch { playingSelection = false; if (!settled) render(t('preview_failed')); }
            };
            // rAF keeps the playhead smooth and the loop point accurate (timeupdate fires only ~4×/s).
            const tick = () => {
                if (settled || video.paused) return;
                if (playingSelection && video.currentTime >= selected.end) {
                    if (loop) video.currentTime = selected.start;
                    else { stop(); video.currentTime = selected.end; }
                }
                syncHead();
                requestAnimationFrame(tick);
            };
            const commands = {
                play,
                dither: () => { gifSettings.dither = !gifSettings.dither; syncToggles(); },
                tolerance: () => { gifSettings.tolerance = !gifSettings.tolerance; syncToggles(); },
                toIn: () => seek(selected.start),
                toOut: () => seek(selected.end),
                back: event => seek(video.currentTime - nudge(event)),
                fwd: event => seek(video.currentTime + nudge(event)),
                loop: () => { loop = !loop; loopBtn.classList.toggle('tmd-on', loop); loopBtn.setAttribute('aria-pressed', String(loop)); },
                setIn: () => apply('in', video.currentTime, selected, false),
                setOut: () => apply('out', video.currentTime, selected, false)
            };
            const drawStrip = async () => {
                const canvas = $('.tmd-trim-strip');
                const { width, height } = canvas.getBoundingClientRect();
                if (!width || !height || !video.videoWidth || strip) return;
                const ratio = Math.min(2, window.devicePixelRatio || 1);
                canvas.width = Math.round(width * ratio);
                canvas.height = Math.round(height * ratio);
                const context = canvas.getContext('2d');
                const thumbWidth = canvas.height * video.videoWidth / video.videoHeight;
                const count = Math.max(1, Math.ceil(canvas.width / thumbWidth));
                strip = document.createElement('video');
                strip.muted = true;
                strip.preload = 'auto';
                try {
                    await GifConverter.waitFor(strip, 'loadeddata', () => { strip.src = url; });
                    for (let i = 0; i < count && !settled; i++) {
                        const time = Math.min(duration - 0.001, (i + 0.5) * duration / count);
                        await GifConverter.waitFor(strip, 'seeked', () => { strip.currentTime = time; });
                        if (!settled) context.drawImage(strip, i * thumbWidth, 0, thumbWidth, canvas.height);
                    }
                } catch { /* The filmstrip is decorative; trimming works without it. */ }
                finally { strip.removeAttribute('src'); strip.load(); }
            };
            const finish = (value, error) => {
                if (settled) return;
                settled = true;
                drag = null;
                stop();
                video.removeAttribute('src');
                video.load();
                if (strip) { strip.removeAttribute('src'); strip.load(); }
                dialog.close();
                dialog.remove();
                if (previousFocus?.isConnected) previousFocus.focus({ preventScroll: true });
                if (error) reject(error); else resolve(value);
            };

            dialog.querySelectorAll('[data-cmd]').forEach(button => { button.onclick = event => commands[button.dataset.cmd](event); });
            for (const [key, field] of Object.entries(fields)) {
                // Commit on change (blur/Enter) so clamping never fights the user while typing.
                field.onchange = () => apply(key, field.valueAsNumber);
                field.onblur = () => render(warning.textContent);
                field.onkeydown = event => { if (event.key === 'Enter') { event.preventDefault(); field.blur(); } };
            }
            dialog.onkeydown = event => {
                if (event.target.matches('input') || event.ctrlKey || event.metaKey || event.altKey) return;
                if (event.target.closest('button') && [' ', 'Enter'].includes(event.key)) return;
                const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
                const part = event.target.closest('[data-drag]')?.dataset.drag;
                if (part && part !== 'seek' && ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(key)) {
                    event.preventDefault();
                    const direction = ['ArrowRight', 'ArrowUp'].includes(key) ? 1 : -1;
                    const current = part === 'end' ? selected.end : selected.start;
                    apply(part, Math.round((current + direction * nudge(event)) * 1000) / 1000);
                    return;
                }
                const command = { ' ': 'play', i: 'setIn', o: 'setOut', l: 'loop', Home: 'toIn', End: 'toOut', ArrowLeft: 'back', ArrowRight: 'fwd' }[key];
                if (!command) return;
                event.preventDefault();
                commands[command](event);
            };
            const timeAt = (x, rect) => clamp((x - rect.left) / rect.width * duration, 0, duration);
            area.onpointerdown = event => {
                if (event.button !== 0 || drag) return;
                event.preventDefault();
                const target = event.target.closest('[data-drag]');
                const rect = area.getBoundingClientRect();
                const part = target?.dataset.drag || 'seek';
                stop();
                if (part === 'seek') seek(timeAt(event.clientX, rect));
                (target || head).focus({ preventScroll: true });
                drag = { id: event.pointerId, part, x: event.clientX, rect, base: { ...selected }, moved: false };
                area.setPointerCapture(event.pointerId);
            };
            area.onpointermove = event => {
                if (!drag || event.pointerId !== drag.id) return;
                if (drag.part === 'seek') { seek(timeAt(event.clientX, drag.rect)); return; }
                const pixels = event.clientX - drag.x;
                if (!drag.moved && Math.abs(pixels) < 3) return;
                drag.moved = true;
                const origin = drag.part === 'end' ? drag.base.end : drag.base.start;
                apply(drag.part, Math.round((origin + pixels / drag.rect.width * duration) * 100) / 100, drag.base);
            };
            area.onpointerup = event => {
                if (!drag || event.pointerId !== drag.id) return;
                // A click (not a drag) inside the selection moves the playhead there.
                if (drag.part === 'move' && !drag.moved) seek(timeAt(event.clientX, drag.rect));
                drag = null;
            };
            area.onpointercancel = area.onlostpointercapture = () => { drag = null; };
            video.onclick = play;
            video.onplay = () => { playBtn.innerHTML = ICON.pause; requestAnimationFrame(tick); };
            video.onpause = () => { playBtn.innerHTML = ICON.play; syncHead(); };
            video.onended = () => {
                if (playingSelection && loop) { video.currentTime = selected.start; video.play().catch(() => {}); }
                else playingSelection = false;
            };
            video.onseeked = syncHead;
            video.onloadedmetadata = () => { profile = GifConverter.profiles(video)[0]; render(); drawStrip(); };
            video.onerror = () => finish(null, Utils.fail('PREVIEW_FAILED'));
            confirm.onclick = () => { if (selected.end > selected.start) finish({ ...selected, settings: { ...gifSettings } }); };
            dialog.querySelectorAll('[data-action="cancel"]').forEach(button => { button.onclick = () => finish(null); });
            dialog.oncancel = event => { event.preventDefault(); finish(null); };
            dialog.onclose = () => finish(null);
            document.body.appendChild(dialog);
            try {
                render();
                syncHead();
                syncToggles();
                dialog.showModal();
                video.src = url;
            } catch (error) { finish(null, error); }
        });
    }

    renderHistoryUI() {
        this.historyPositionCleanup?.();
        this.historyBtn?.remove();

        let style = document.getElementById('tmd-history-icon-style');

        if (!style) {
            style = document.createElement('style');
            style.id = 'tmd-history-icon-style';
            document.head.appendChild(style);
        }

        style.textContent = `
        .tmd-history-btn label:before {
            content: " ";
            width: 32px;
            height: 16px;
            background-position: center;
            background-repeat: no-repeat;
            background-image: url("${Config.logIconUri}");
        }

        .tmd-history-btn.tmd-compact {
            left: 4px;
            width: 44px;
            height: 44px;
            padding: 0;
            box-sizing: border-box;
            justify-content: center;
            border-radius: 8px;
        }

        .tmd-history-btn.tmd-compact label {
            display: flex;
            justify-content: center;
            align-items: center;
            width: 100%;
            height: 100%;
            margin: 0;
            font-size: 0;
            line-height: 0;
        }

        .tmd-history-btn.tmd-compact label:before {
            content: "";
            display: block;
            flex-shrink: 0;
            width: 20px;
            height: 20px;
            background-size: contain;
        }
    `;

        this.historyBtn = document.createElement('div');
        this.historyBtn.title = this.lang.history;
        this.historyBtn.classList.add('tmd-history-btn');

        if (this.app.storage.theme === 'dark') {
            this.historyBtn.classList.add('tmd-dark-theme');
        }

        this.historyBtn.innerHTML =
            `<label>${this.app.storage.history.length}</label>`;
        this.historyBtn.onclick = () => this.showModal();

        document.body.appendChild(this.historyBtn);

        let lastBottom = '';

        const isVisible = (element) => {
            if (!element.getClientRects().length) return false;

            for (
                let node = element;
                node instanceof Element;
                node = node.parentElement
            ) {
                const computed = getComputedStyle(node);

                if (
                    computed.display === 'none' ||
                    computed.visibility === 'hidden' ||
                    computed.visibility === 'collapse' ||
                    Number(computed.opacity) === 0
                ) {
                    return false;
                }
            }

            return true;
        };

        const updatePosition = () => {
            const viewportHeight = document.documentElement.clientHeight;
            const viewportWidth = document.documentElement.clientWidth;

            let hasBottomBar = false;
            let bottomOffset = 0;

            document.querySelectorAll('[data-testid="BottomBar"]')
                .forEach(bar => {
                    if (!isVisible(bar)) return;

                    const rect = bar.getBoundingClientRect();

                    if (
                        rect.width <= 0 ||
                        rect.height <= 0 ||
                        rect.bottom <= 0 ||
                        rect.top >= viewportHeight ||
                        rect.right <= 0 ||
                        rect.left >= viewportWidth
                    ) {
                        return;
                    }

                    hasBottomBar = true;

                    bottomOffset = Math.max(
                        bottomOffset,
                        Math.ceil(viewportHeight - Math.max(0, rect.top))
                    );
                });

            if (this.historyBtn.classList.contains('tmd-compact') !== hasBottomBar) {
                this.historyBtn.classList.toggle(
                    'tmd-compact',
                    hasBottomBar
                );
            }

            const bottom =
                `calc(16px + max(${bottomOffset}px, env(safe-area-inset-bottom, 0px)))`;

            if (bottom !== lastBottom) {
                this.historyBtn.style.bottom = bottom;
                lastBottom = bottom;
            }
        };

        window.addEventListener('resize', updatePosition);
        window.visualViewport?.addEventListener('resize', updatePosition);

        const positionTimer = window.setInterval(updatePosition, 250);

        this.historyPositionCleanup = () => {
            window.clearInterval(positionTimer);
            window.removeEventListener('resize', updatePosition);
            window.visualViewport?.removeEventListener(
                'resize',
                updatePosition
            );
        };

        updatePosition();
    }

    updateHistoryCount() {
        if (this.historyBtn) {
            this.historyBtn.querySelector('label').innerText = this.app.storage.history.length;
        }
    }

    getLang() {
        let pref = this.app.storage.lang;
        if (pref !== 'auto' && Config.language[pref]) {
            return Config.language[pref];
        }
        return Config.language[document.documentElement.lang] || Config.language.en;
    }

    showModal(startView = 'history') {
        let currentView = startView;
        this.lang = this.getLang();

        const $element = (parent, tag, className, content) => {
            let el = document.createElement(tag);
            if (className) el.className = className;
            if (content) el.innerHTML = content;
            parent.appendChild(el);
            return el;
        };

        const formatDt = (ts) => {
            if (!ts) return this.lang.unknown_date || 'Unknown Date';
            let d = new Date(ts);
            let pad = n => n.toString().padStart(2, '0');
            return `${d.getFullYear()}/${pad(d.getMonth() + 1)}/${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
        };

        let wapper = $element(document.body, 'div', 'tmd-modal-wrapper');
        wapper.onclick = (e) => { if (e.target === wapper) wapper.remove(); };

        let dialog = $element(wapper, 'div', 'tmd-modal-dialog');
        if (this.app.storage.theme === 'dark') dialog.classList.add('tmd-dark-theme');

        let header = $element(dialog, 'div', 'tmd-modal-header');
        let headerLeft = $element(header, 'div', 'tmd-modal-header-left');
        let backIcon = (Config.icon_svg && Config.icon_svg.back) ? Config.icon_svg.back : '←';
        let backBtn = $element(headerLeft, 'button', 'tmd-icon-btn', backIcon);
        let titleEl = $element(headerLeft, 'h3', 'tmd-modal-title', '');
        let headerActions = $element(header, 'div', 'tmd-modal-actions');

        let langSelect = $element(headerActions, 'select', 'tmd-lang-select');
        let langOptions = [
            { val: 'auto', txt: 'Auto' },
            { val: 'en', txt: 'English' },
            { val: 'ja', txt: '日本語' },
            { val: 'zh', txt: '简体中文' },
            { val: 'zh-Hant', txt: '繁體中文' }
        ];
        langOptions.forEach(l => {
            let opt = $element(langSelect, 'option', '', l.txt);
            opt.value = l.val;
            if (this.app.storage.lang === l.val) opt.selected = true;
        });

        langSelect.onchange = async () => {
            await this.app.storage.setSetting('tmd_lang', langSelect.value);
            wapper.remove();
            this.showModal(currentView);
        };

        let themeBtn = $element(headerActions, 'button', 'tmd-icon-btn');
        let sunIcon = (Config.icon_svg && Config.icon_svg.sun) ? Config.icon_svg.sun : 'S';
        let moonIcon = (Config.icon_svg && Config.icon_svg.moon) ? Config.icon_svg.moon : 'M';
        themeBtn.innerHTML = this.app.storage.theme === 'dark' ? sunIcon : moonIcon;
        themeBtn.title = 'Toggle Theme';
        themeBtn.onclick = async () => {
            let newTheme = this.app.storage.theme === 'dark' ? 'light' : 'dark';
            await this.app.storage.setSetting('tmd_theme', newTheme);
            themeBtn.innerHTML = newTheme === 'dark' ? sunIcon : moonIcon;
            dialog.classList.toggle('tmd-dark-theme', newTheme === 'dark');
            if (this.historyBtn) {
                this.historyBtn.classList.toggle('tmd-dark-theme', newTheme === 'dark');
            }
        };

        let setIcon = (Config.icon_svg && Config.icon_svg.settings) ? Config.icon_svg.settings : '⚙';
        let settingsBtn = $element(headerActions, 'button', 'tmd-icon-btn', setIcon);
        settingsBtn.title = this.lang.settings || 'Settings';

        let clearIcon = (Config.icon_svg && Config.icon_svg.clear) ? Config.icon_svg.clear : '🗑';
        let clearBtn = $element(headerActions, 'button', 'tmd-icon-btn danger', clearIcon);
        const dialogLang = this.lang.dialog || {};
        clearBtn.title = dialogLang.clear_history || 'Clear History';

        let closeIcon = (Config.icon_svg && Config.icon_svg.close) ? Config.icon_svg.close : 'X';
        let closeBtn = $element(headerActions, 'button', 'tmd-icon-btn', closeIcon);
        closeBtn.onclick = () => wapper.remove();

        let historyContainer = $element(dialog, 'div', 'tmd-modal-content');
        let settingsContainer = $element(dialog, 'div', 'tmd-modal-settings');
        let top_settings_row = $element(settingsContainer, 'div', 'tmd-pattern-header');
        top_settings_row.style.alignItems = 'center';

        let left_checkbox_group = $element(top_settings_row, 'div');
        left_checkbox_group.style.display = 'flex';
        left_checkbox_group.style.flexDirection = 'column';
        left_checkbox_group.style.gap = '10px';

        let save_history_label = $element(left_checkbox_group, 'label', 'tmd-checkbox-label');
        save_history_label.style.marginBottom = '0';
        let save_history_input = $element(save_history_label, 'input');
        save_history_input.type = 'checkbox';
        save_history_input.checked = this.app.storage.saveHistoryFlag;
        $element(save_history_label, 'span', '', dialogLang.save_history || 'Remember download history');

        let auto_bookmark_label = $element(left_checkbox_group, 'label', 'tmd-checkbox-label');
        auto_bookmark_label.style.marginBottom = '0';
        let auto_bookmark_input = $element(auto_bookmark_label, 'input');
        auto_bookmark_input.type = 'checkbox';
        auto_bookmark_input.checked = this.app.storage.autoBookmarkFlag;
        $element(auto_bookmark_label, 'span', '', dialogLang.auto_bookmark || 'Auto Bookmark');

        let shortcut_enabled_label = $element(left_checkbox_group, 'label', 'tmd-checkbox-label');
        shortcut_enabled_label.style.marginBottom = '0';
        let shortcut_enabled_input = $element(shortcut_enabled_label, 'input');
        shortcut_enabled_input.type = 'checkbox';
        shortcut_enabled_input.checked = this.app.storage.shortcutEnabledFlag;
        $element(shortcut_enabled_label, 'span', '', dialogLang.enable_shortcut || 'Enable Keyboard Shortcut');

        let gif_dither_label = $element(left_checkbox_group, 'label', 'tmd-checkbox-label');
        gif_dither_label.style.marginBottom = '0';
        let gif_dither_input = $element(gif_dither_label, 'input');
        gif_dither_input.type = 'checkbox';
        gif_dither_input.checked = this.app.storage.gifDitherFlag;
        $element(gif_dither_label, 'span', '', dialogLang.gif_dither || 'GIF dithering');

        let gif_tolerance_label = $element(left_checkbox_group, 'label', 'tmd-checkbox-label');
        gif_tolerance_label.style.marginBottom = '0';
        let gif_tolerance_input = $element(gif_tolerance_label, 'input');
        gif_tolerance_input.type = 'checkbox';
        gif_tolerance_input.checked = this.app.storage.gifToleranceFlag;
        $element(gif_tolerance_label, 'span', '', dialogLang.gif_tolerance || 'GIF tolerant diff');

        let shortcut_label = $element(top_settings_row, 'div', 'tmd-pattern-label');
        shortcut_label.style.marginBottom = '0';
        shortcut_label.innerHTML = `${dialogLang.shortcut || 'Shortcut:'}`;
        let shortcut_input = $element(shortcut_label, 'input', 'tmd-textarea');
        shortcut_input.style.cssText = 'width: 50px; height: 32px; padding: 4px; text-align: center; margin-left: 10px; font-weight: bold; text-transform: uppercase; display: inline-block;';
        shortcut_input.maxLength = 1;
        shortcut_input.value = this.app.storage.shortcutKey || 'D';
        shortcut_input.oninput = () => { shortcut_input.value = shortcut_input.value.toUpperCase(); };

        const updateShortcutState = () => {
            shortcut_input.disabled = !shortcut_enabled_input.checked;
            shortcut_label.style.opacity = shortcut_enabled_input.checked ? '1' : '0.45';
        };
        shortcut_enabled_input.addEventListener('change', updateShortcutState);
        updateShortcutState();

        let pattern_header = $element(settingsContainer, 'div', 'tmd-pattern-header');
        pattern_header.style.marginTop = '20px';
        $element(pattern_header, 'label', 'tmd-pattern-label', dialogLang.pattern || 'File Pattern');

        let pattern_actions = $element(pattern_header, 'div', 'tmd-modal-actions');
        let modeBtn = $element(pattern_actions, 'button', 'tmd-btn-reset');
        let resetBtn = $element(pattern_actions, 'button', 'tmd-btn-reset', dialogLang.reset || '(Reset)');

        let tag_mode_ui = $element(settingsContainer, 'div');
        let active_container = $element(tag_mode_ui, 'div', 'tmd-active-tags-box');
        let available_container = $element(tag_mode_ui, 'div', 'tmd-available-tags-box');

        let custom_mode_ui = $element(settingsContainer, 'div');
        let pattern_input = $element(custom_mode_ui, 'textarea', 'tmd-textarea');
        let custom_tag_container = $element(custom_mode_ui, 'div', 'tmd-tag-container');

        const tagsDict = dialogLang.tags || {};

        const excludedTags = ['{media-count}', '{date-time}'];  // '{full-text}',
        let validTagsKeys = Object.keys(tagsDict).filter(tag => !excludedTags.includes(tag));

        validTagsKeys.forEach(tagText => {
            let btnText = `${tagsDict[tagText]}`;
            let tagBtn = $element(custom_tag_container, 'div', 'tmd-available-tag', btnText);
            tagBtn.onclick = () => {
                let start = pattern_input.selectionStart || 0;
                let end = pattern_input.selectionEnd || 0;
                let val = pattern_input.value || '';
                pattern_input.value = val.substring(0, start) + tagText + val.substring(end);
                pattern_input.selectionStart = pattern_input.selectionEnd = start + tagText.length;
                pattern_input.focus();
                updatePreview();
            };
        });

        let currentPattern = this.app.storage.filenamePattern || Config.defaultFilename || '{user-name}-{status-id}';
        let extracted = (currentPattern.match(/\{[^}]+\}/g) || []).filter(t => validTagsKeys.includes(t));
        let uniqueTags = [...new Set(extracted)];

        let isCustomMode = currentPattern !== uniqueTags.join('_');
        let activeTags = uniqueTags;

        const updateTagModeUI = () => {
            active_container.innerHTML = '';
            available_container.innerHTML = '';
            let draggedItem = null;

            activeTags.forEach((tag, idx) => {
                let el = $element(active_container, 'div', 'tmd-active-tag');
                el.draggable = true;
                el.dataset.idx = idx;

                el.innerHTML = `
                    <span class="tmd-drag-handle"><svg viewBox="0 0 10 10" width="12" height="12" fill="currentColor"><path d="M3 2a1 1 0 110-2 1 1 0 010 2zm0 4a1 1 0 110-2 1 1 0 010 2zm0 4a1 1 0 110-2 1 1 0 010 2zm4-8a1 1 0 110-2 1 1 0 010 2zm0 4a1 1 0 110-2 1 1 0 010 2zm0 4a1 1 0 110-2 1 1 0 010 2z"/></svg></span>
                    ${tagsDict[tag]}
                    <span class="tmd-tag-close"><svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" stroke-width="2" fill="none"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg></span>
                `;

                el.ondragstart = function (e) { draggedItem = this; e.dataTransfer.effectAllowed = 'move'; setTimeout(() => this.classList.add('dragging'), 0); };
                el.ondragend = function () { this.classList.remove('dragging'); draggedItem = null; };
                el.ondragover = function (e) { e.preventDefault(); e.dataTransfer.dropEffect = 'move'; return false; };

                el.ondrop = function (e) {
                    e.stopPropagation();
                    if (draggedItem && draggedItem !== this) {
                        let fromIdx = parseInt(draggedItem.dataset.idx);
                        let toIdx = parseInt(this.dataset.idx);
                        let [moved] = activeTags.splice(fromIdx, 1);
                        activeTags.splice(toIdx, 0, moved);

                        if (!isCustomMode) pattern_input.value = activeTags.join('_');
                        updateTagModeUI();
                        updatePreview();
                    }
                    return false;
                };

                el.querySelector('.tmd-tag-close').onclick = () => {
                    activeTags.splice(idx, 1);
                    if (!isCustomMode) pattern_input.value = activeTags.join('_');
                    updateTagModeUI();
                    updatePreview();
                };
            });

            validTagsKeys.forEach(tag => {
                if (!activeTags.includes(tag)) {
                    let el = $element(available_container, 'div', 'tmd-available-tag', tagsDict[tag]);
                    el.onclick = () => {
                        activeTags.push(tag);
                        if (!isCustomMode) pattern_input.value = activeTags.join('_');
                        updateTagModeUI();
                        updatePreview();
                    };
                }
            });
        };

        const toggleMode = () => {
            modeBtn.innerText = isCustomMode ? (dialogLang.tag_mode || 'Tag Mode') : (dialogLang.custom_mode || 'Custom Mode');
            tag_mode_ui.style.display = isCustomMode ? 'none' : 'block';
            custom_mode_ui.style.display = isCustomMode ? 'block' : 'none';

            if (!isCustomMode) {
                let currentText = pattern_input.value || '';
                let textExtracted = (currentText.match(/\{[^}]+\}/g) || []).filter(t => validTagsKeys.includes(t));
                activeTags = [...new Set(textExtracted)];
                pattern_input.value = activeTags.join('_');
                updateTagModeUI();
            }
            updatePreview();
        };

        modeBtn.onclick = () => { isCustomMode = !isCustomMode; toggleMode(); };

        resetBtn.onclick = () => {
            if (isCustomMode) {
                pattern_input.value = Config.defaultFilename || '{user-name}_{status-id}';
            } else {
                activeTags = ['{user-name}', '{status-id}', '{index}'];
                pattern_input.value = activeTags.join('_');
                updateTagModeUI();
            }
            updatePreview();
        };

        let preview_title = $element(settingsContainer, 'div', 'tmd-pattern-label', dialogLang.preview || 'Preview:');
        preview_title.style.marginTop = '15px';
        let preview_box = $element(settingsContainer, 'div', 'tmd-preview-box');
        let preview_error = $element(settingsContainer, 'div', 'tmd-preview-error', dialogLang.empty_pattern || 'Empty');
        let saveSettingsBtn = $element(settingsContainer, 'button', 'tmd-btn-save', dialogLang.save || 'Save');

        const updatePreview = () => {
            let val = pattern_input.value.trim();
            if (!val) {
                preview_error.style.display = 'block'; preview_box.style.display = 'none'; saveSettingsBtn.disabled = true; return;
            }
            preview_error.style.display = 'none'; preview_box.style.display = 'block'; saveSettingsBtn.disabled = false;

            let mockInfo = {
                'status-id': '20231011', 'user-name': 'Jingliu', 'user-id': 'Jingliu_love',
                'rt-user-name': 'Zpang', 'rt-user-id': 'chirong726',  // <--- 新增這兩項
                'fav-count': '999', 'file-type': 'photo', 'file-name': 'original_pic', 'media-count': '2', 'index': '1'
            };

            let out = val.split('\n').join('');
            let invalid = Utils.getInvalidChars ? Utils.getInvalidChars() : {};
            let datetime = out.match(/{date-time(-local)?:[^{}]+}/) ? out.match(/{date-time(?:-local)?:([^{}]+)}/)[1].replace(/[\\/|<>*?:"]/g, v => invalid[v] || '') : 'YYYYMMDD-hhmmss';

            if (Utils.formatDate) {
                mockInfo['date-time'] = Utils.formatDate(Date.now(), datetime);
                mockInfo['date-time-local'] = Utils.formatDate(Date.now(), datetime, true);
            }

            let textLength = out.match(/{full-text:(\d+)}/) ? parseInt(out.match(/{full-text:(\d+)}/)[1], 10) : 999;
            mockInfo['full-text'] = 'This is a sample tweet text preview.'.substring(0, textLength);

            let parsed = (out.replace(/\.?{file-ext}/, '') + (!out.includes('{index}') && !out.includes('{file-name}') ? '-1' : '') + '.jpg').replace(/{([^{}:]+)(:[^{}]+)?}/g, (_, name) => mockInfo[name] != null ? mockInfo[name] : '');
            preview_box.innerText = parsed;
        };
        pattern_input.addEventListener('input', updatePreview);

        pattern_input.value = currentPattern;
        updateTagModeUI();
        toggleMode();

        const updateView = () => {
            if (currentView === 'history') {
                let histLen = this.app.storage.history ? this.app.storage.history.length : 0;
                titleEl.innerText = `${this.lang.history || 'History'} (${histLen})`;
                backBtn.style.display = 'none'; settingsBtn.style.display = 'flex'; clearBtn.style.display = 'flex';
                historyContainer.style.display = 'block'; settingsContainer.style.display = 'none';

                historyContainer.innerHTML = '';
                if (histLen === 0) {
                    $element(historyContainer, 'p', 'tmd-empty-text', this.lang.empty || 'Empty');
                } else {
                    let tableWrap = $element(historyContainer, 'div', 'tmd-table-wrapper');
                    let table = $element(tableWrap, 'table', 'tmd-table');
                    let thead = $element(table, 'thead');
                    let trHead = $element(thead, 'tr');

                    const tableLang = this.lang.table || {};
                    ['thumb', 'user', 'type', 'size', 'postTime', 'downTime', 'action'].forEach(k => {
                        let th = $element(trHead, 'th');
                        $element(th, 'div', 'tmd-th-inner', tableLang[k] || k);
                    });

                    let tbody = $element(table, 'tbody');
                    let historyCopy = [...this.app.storage.history].reverse();

                    historyCopy.forEach(item => {
                        let tr = $element(tbody, 'tr');

                        let tdThumb = $element(tr, 'td');
                        if (item.thumb) {
                            let img = $element(tdThumb, 'img', 'tmd-thumb');
                            img.src = item.thumb;
                        } else { tdThumb.innerText = '-'; }

                        [item.user || '-', item.type || '-', item.size || 'Unknown', formatDt(item.postTime), formatDt(item.time)]
                            .forEach(text => { $element(tr, 'td').textContent = text; });

                        let tdAction = $element(tr, 'td');
                        let goBtn = $element(tdAction, 'button', 'tmd-action-btn', tableLang.go || 'Go');
                        goBtn.onclick = () => window.open(`https://x.com/i/status/${item.id}`, '_blank');

                        let delBtn = $element(tdAction, 'button', 'tmd-action-btn del', tableLang.del || 'Delete');
                        delBtn.onclick = async () => {
                            await this.app.storage.removeHistory(item.id);
                            if (this.updateHistoryCount) this.updateHistoryCount();
                            updateView();
                        };
                    });
                }
            } else {
                titleEl.innerText = dialogLang.title || 'Settings';
                backBtn.style.display = 'flex'; settingsBtn.style.display = 'none'; clearBtn.style.display = 'none';
                historyContainer.style.display = 'none'; settingsContainer.style.display = 'block';
            }
        };

        settingsBtn.onclick = () => { currentView = 'settings'; updateView(); };
        backBtn.onclick = () => { currentView = 'history'; updateView(); };

        clearBtn.onclick = async () => {
            if (confirm(dialogLang.clear_confirm || 'Clear all?')) {
                await this.app.storage.clearHistory();
                if (this.updateHistoryCount) this.updateHistoryCount();
                updateView();
            }
        };

        saveSettingsBtn.onclick = async () => {
            await this.app.storage.setSetting('save_history', save_history_input.checked);
            await this.app.storage.setSetting('auto_bookmark', auto_bookmark_input.checked);
            await this.app.storage.setSetting('shortcut_enabled', shortcut_enabled_input.checked);
            await this.app.storage.setSetting('gif_dither', gif_dither_input.checked);
            await this.app.storage.setSetting('gif_tolerance', gif_tolerance_input.checked);
            await this.app.storage.setSetting('filename', pattern_input.value);
            await this.app.storage.setSetting('shortcut_key', shortcut_input.value);

            saveSettingsBtn.innerText = this.lang.saved || 'Saved';
            saveSettingsBtn.classList.add('saved'); saveSettingsBtn.disabled = true;
            setTimeout(() => wapper.remove(), 200);
        };

        updateView();
    }

    addButtonsToArticle(article) {
        if (article.dataset.detected) return;
        const statusLink = article.querySelector('a[href*="/status/"]');
        if (!statusLink) return;
        article.dataset.detected = 'true';
        const status_id = statusLink.href.split('/status/').pop().split(/[/?#]/).shift();
        let btn_share = null;

        let retweeter_name = '';
        let retweeter_id = '';

        let media = article.querySelector(['video', '[data-testid="videoPlayer"]', 'a[href*="/photo/1"]', 'div[role="progressbar"]', 'button[data-testid="playButton"]', 'a[href="/settings/content_you_see"]', 'div.media-image-container', 'div.media-preview-container', 'div[aria-labelledby]>div:first-child>div[role="button"][tabindex="0"]'].join(','));
        if (media) {

            let socialContext = article.querySelector('[data-testid="socialContext"]');
            if (socialContext) {
                let rawText = socialContext.textContent.trim();
                let lastSpaceIndex = rawText.lastIndexOf(' ');
                retweeter_name = lastSpaceIndex !== -1 ? rawText.substring(0, lastSpaceIndex).trim() : rawText;
                let href = socialContext.closest('a')?.getAttribute('href');
                retweeter_id = href ? href.replace('/', '') : '';
            }

            const actionBar = article.querySelector('div[role="group"]:last-of-type, ul.tweet-actions, ul.tweet-detail-actions');
            btn_share = actionBar ? Array.from(actionBar.querySelectorAll(':scope>div>div, li.tweet-action-item>a, li.tweet-detail-action-item>a')).pop()?.parentNode : null;
        }
        if (media && btn_share) {
            let btn_down = btn_share.cloneNode(true);

            btn_down.querySelector('button')?.removeAttribute('disabled');
            if (this.app.isTweetDeck) {
                btn_down.firstElementChild.innerHTML = `<svg viewBox="0 0 24 24" style="width: 18px; height: 18px;">${Config.svg}</svg>`;
                btn_down.firstElementChild.removeAttribute('rel');
                btn_down.classList.replace("pull-left", "pull-right");
            } else {
                btn_down.querySelector('svg').innerHTML = Config.svg;
            }

            let is_exist = this.app.storage.isDownloaded(status_id);
            this.setButtonStatus(btn_down, 'tmd-down');
            this.setButtonStatus(btn_down, is_exist ? 'exist' : 'download', is_exist ? this.lang.completed : this.lang.download);

            btn_share.parentNode.insertBefore(btn_down, btn_share.nextSibling);
            this.addGifButton(btn_down, gifButton => this.app.handleDownloadClick(
                gifButton, status_id, is_exist, null, retweeter_name, retweeter_id, { videoGif: true }
            ));
            btn_down.onclick = () => {
                this.app.handleDownloadClick(btn_down, status_id, is_exist, null, retweeter_name, retweeter_id);

                if (this.app.storage.autoBookmarkFlag) {
                    // let bookmarkBtn = article.querySelector('[data-testid="bookmark"]');
                    let bookmarkBtn = btn_share.parentNode.querySelector('button[data-testid="bookmark"]');
                    if (bookmarkBtn) {
                        bookmarkBtn.click();
                    }
                }
            };
        }

        let imgs = article.querySelectorAll('a[href*="/photo/"]');
        if (imgs.length > 1) {
            imgs.forEach(img => {
                let index = img.href.split('/status/').pop().split('/').pop();
                let is_exist = this.app.storage.isDownloaded(status_id);
                let btn_down = document.createElement('div');

                btn_down.innerHTML = `<div><div><svg viewBox="0 0 24 24" style="width: 18px; height: 18px;">${Config.svg}</svg></div></div>`;
                btn_down.classList.add('tmd-down', 'tmd-img');
                this.setButtonStatus(btn_down, 'download');
                img.parentNode.appendChild(btn_down);

                btn_down.onclick = e => {
                    e.preventDefault();
                    this.app.handleDownloadClick(btn_down, status_id, is_exist, index, retweeter_name, retweeter_id);

                    if (this.app.storage.autoBookmarkFlag && btn_share) {
                        // let bookmarkBtn = article.querySelector('[data-testid="bookmark"]');
                        let bookmarkBtn = btn_share.parentNode.querySelector('button[data-testid="bookmark"]');
                        if (bookmarkBtn) {
                            bookmarkBtn.click();
                        }
                    }
                };
            });
        }
    }

    addButtonsToMediaList(listitems) {
        listitems.forEach(li => {
            if (li.dataset.tmdDetected === 'true') return;
            let statusLink = li.querySelector('a[href*="/status/"]');
            if (!statusLink || !statusLink.href) return;
            li.dataset.tmdDetected = 'true';

            let status_id = statusLink.href.split('/status/').pop().split(/[\/\?#]/).shift();
            let is_exist = this.app.storage.isDownloaded(status_id);

            let btn_down = document.createElement('div');
            btn_down.innerHTML = `<div><div><svg viewBox="0 0 24 24" style="width: 18px; height: 18px;">${Config.svg}</svg></div></div>`;
            btn_down.classList.add('tmd-down', 'tmd-media');
            this.setButtonStatus(btn_down, is_exist ? 'exist' : 'download', is_exist ? this.lang.completed : this.lang.download);

            li.appendChild(btn_down);
            this.addGifButton(btn_down, gifButton => this.app.handleDownloadClick(
                gifButton, status_id, is_exist, null, 'unknown', 'unknown', { videoGif: true }
            ));
            btn_down.onclick = (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.app.handleDownloadClick(btn_down, status_id, is_exist);
            };
        });
    }
}


class TwitterMediaDownloaderApp {
    constructor() {
        this.storage = new StorageManager();
        this.ui = new UIManager(this);
        this.queue = new DownloadQueue(details => this.ui.chooseMediaSize(details));
        this.isTweetDeck = location.hostname.includes('tweetdeck');
    }

    async init() {
        await this.storage.init();
        this.ui.lang = this.ui.getLang();
        this.ui.injectCSS();
        this.ui.renderHistoryUI();

        document.addEventListener('mouseover', e => {
            let container = e.target.closest('article') || e.target.closest('[role="dialog"]') || e.target.closest('div[aria-labelledby]');
            if (container) window.tmdHoveredContainer = container;
        });

        document.addEventListener('keydown', e => {
            if (['INPUT', 'TEXTAREA'].includes(e.target.tagName) || e.target.isContentEditable || e.target.closest?.('dialog')) return;

            if (this.storage.shortcutEnabledFlag && this.storage.shortcutKey && e.key.toUpperCase() === this.storage.shortcutKey.toUpperCase()) {
                let container = window.tmdHoveredContainer;

                if (!container || !document.body.contains(container)) {
                    container = document.querySelector('[role="dialog"]') || document.querySelector('article');
                }

                if (container) {
                    let btn = container.querySelector('.tmd-img:hover') || container.querySelector('.tmd-media:hover') || container.querySelector('.tmd-down');

                    if (btn && !btn.classList.contains('loading')) {
                        e.preventDefault();
                        e.stopPropagation();
                        if (typeof btn.onclick === 'function') {
                            btn.onclick(e);
                        } else {
                            btn.click();
                        }
                    }
                }
            }
        });

        new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(node => {
            if (node.nodeType !== 1) return;
            const articles = node.tagName === 'ARTICLE' ? [node] : [...node.querySelectorAll('article'), node.closest('article')].filter(Boolean);
            articles.forEach(article => this.ui.addButtonsToArticle(article));
            let listitems = node.tagName === 'LI' && node.getAttribute('role') === 'listitem' && [node] || node.tagName === 'DIV' && node.querySelectorAll('li[role="listitem"]');
            if (listitems) this.ui.addButtonsToMediaList(listitems);
        }))).observe(document.body, { childList: true, subtree: true });
    }

    async handleDownloadClick(btn, status_id, is_exist, index, retweeter_name = 'unknown', retweeter_id = 'unknown', options = {}) {
        if (btn.classList.contains('loading')) return;
        this.ui.setButtonStatus(btn, 'loading');

        let out = this.storage.filenamePattern.split('\n').join('');

        let tweet;
        try {
            tweet = await TwitterAPI.fetchTweetJson(status_id);
        } catch (e) {
            this.ui.setButtonStatus(btn, 'failed', 'API_ERROR');
            return;
        }

        if (!tweet || !tweet.legacy) {
            this.ui.setButtonStatus(btn, 'failed', 'API_ERROR');
            return;
        }

        let user = tweet.core?.user_results?.result?.legacy || { screen_name: 'unknown', name: 'unknown' };
        let invalid = Utils.getInvalidChars();
        let datetime = out.match(/{date-time(-local)?:[^{}]+}/) ? out.match(/{date-time(?:-local)?:([^{}]+)}/)[1].replace(/[\\/|<>*?:"]/g, v => invalid[v] || '') : 'YYYYMMDD-hhmmss';
        let textLength = out.match(/{full-text:(\d+)}/) ? parseInt(out.match(/{full-text:(\d+)}/)[1], 10) : 999;

        let info = {
            'status-id': status_id,
            'user-id': user.screen_name,
            'fav-count': tweet.legacy.favorite_count || 0,
            'user-name': user.name.replace(/[\n\t\\/|<>*?:"]|[\u200b-\u200d\u2060\ufeff]|🔞/g, v => invalid[v] !== undefined ? invalid[v] : ''),
            'date-time': Utils.formatDate(tweet.legacy.created_at, datetime),
            'date-time-local': Utils.formatDate(tweet.legacy.created_at, datetime, true),
            'full-text': (tweet.legacy.full_text || '').replace(/\s*https:\/\/t\.co\/\w+/g, '').replaceAll(/\n+/g, '\n').replace(/[\n\t\\/|<>*?:"]|[\u200b-\u200d\u2060\ufeff]/g, v => invalid[v] !== undefined ? invalid[v] : '').substring(0, textLength),
            'rt-user-name': retweeter_name.replace(/[\n\t\\/|<>*?:"]|[\u200b-\u200d\u2060\ufeff]|🔞/g, v => invalid[v] !== undefined ? invalid[v] : ''),
            'rt-user-id': retweeter_id ? retweeter_id : 'unknown'
        };

        let medias = tweet.legacy.extended_entities?.media || [];
        const allMedias = medias;
        info['media-count'] = medias.length;

        if (index) {
            let idx = parseInt(index, 10) - 1;
            medias = medias[idx] ? [medias[idx]] : [];
        }

        // This explicit action converts videos only; the original button still downloads MP4.
        if (options.videoGif) {
            medias = medias.filter(media => media.type === 'video');
            if (!medias.length) {
                const message = this.ui.errorText(Utils.fail('NO_VIDEO'));
                this.ui.setButtonStatus(btn, 'failed', message);
                this.ui.showNotice(message);
                return;
            }
        }

        if (medias.length > 0) {
            let tasksLeft = medias.length;
            let hasFailed = false;
            let hasCancelled = false;
            let totalBytes = 0;
            let totalEstimated = false;
            let fetchSizePromises = [];

            const baseInfo = { ...info };
            medias.forEach((media, i) => {
                const info = { ...baseInfo };
                const isVideoGif = options.videoGif && media.type === 'video';
                const isGif = media.type === 'animated_gif' || Boolean(isVideoGif);
                let mp4Variants = media.video_info?.variants?.filter(n => n.content_type === 'video/mp4') || [];
                const gifVariant = media.type === 'animated_gif' && media.video_info?.variants?.find(n => n.content_type === 'image/gif');
                info.url = media.type === 'photo'
                    ? media.media_url_https + ':orig'
                    : (gifVariant?.url || (mp4Variants.length > 0 ? (isGif ? MediaSize.gifVariant(mp4Variants, GifConverter.maxSide) : mp4Variants.reduce((a, b) => (a.bitrate || 0) >= (b.bitrate || 0) ? a : b)).url : (isGif ? null : media.video_info?.variants?.[0]?.url)));

                if (!info.url) {
                    hasFailed = true;
                    tasksLeft--;
                    this.ui.setButtonStatus(btn, 'failed', 'NO_URL');
                    if (options.videoGif) this.ui.showNotice(this.ui.errorText(Utils.fail('NO_MP4')));
                    return;
                }

                const hasVideoSizes = !isGif && media.type === 'video' && mp4Variants.length > 0;
                let sizePromise = isGif || hasVideoSizes ? Promise.resolve() : fetch(info.url, { method: 'HEAD', signal: AbortSignal.timeout(15000) }).then(res => {
                    let cl = res.headers.get('content-length');
                    if (cl) totalBytes += parseInt(cl, 10);
                }).catch(() => { });
                fetchSizePromises.push(sizePromise);

                info.file = info.url.split('/').pop().split(/[:?]/)[0];
                info['file-name'] = info.file.split('.')[0];
                info['file-ext'] = isGif ? 'gif' : info.file.split('.').pop();
                info['file-type'] = isGif ? 'gif' : media.type;
                info.index = index ? index : allMedias.indexOf(media) + 1;

                const makeFilename = fileInfo => (out.replace(/\.?{file-ext}/, '') + ((medias.length > 1 || index) && !out.includes('{index}') && !out.includes('{file-name}') ? '-' + fileInfo.index : '') + '.{file-ext}')
                    .replace(/{([^{}:]+)(:[^{}]+)?}/g, (_, name) => fileInfo[name] != null ? fileInfo[name] : '');
                info.out = makeFilename(info);
                const chooseSize = details => this.ui.chooseMediaSize({ ...details, name: info.out });

                this.queue.add({
                    url: info.url, name: info.out, gif: isGif,
                    gifOptions: isGif ? {
                        chooseSize,
                        dither: this.storage.gifDitherFlag,
                        tolerance: this.storage.gifToleranceFlag,
                        ...(isVideoGif ? { maxSeconds: 15, requireVideo: true,
                            editRange: async source => {
                                const range = await this.ui.editGifRange(source);
                                // Toggles changed in the editor become the new defaults, as in Settings.
                                if (range?.settings) {
                                    await this.storage.setSetting('gif_dither', range.settings.dither);
                                    await this.storage.setSetting('gif_tolerance', range.settings.tolerance);
                                }
                                return range;
                            } } : {})
                    } : undefined,
                    videoOptions: hasVideoSizes ? {
                        variants: mp4Variants, duration: Number(media.video_info?.duration_millis) / 1000, chooseSize,
                        nameForUrl: url => {
                            const file = url.split('/').pop().split(/[:?]/)[0];
                            return makeFilename({ ...info, url, file, 'file-name': file.split('.')[0] });
                        }
                    } : undefined,
                    onprogress: text => {
                        if (!hasFailed) {
                            btn.dataset.tmdProgress = text;
                            btn.title = text;
                        }
                    },
                    onload: async (bytes, estimated = false) => {
                        if (isGif || hasVideoSizes) totalBytes += bytes || 0;
                        totalEstimated ||= estimated;
                        if (--tasksLeft === 0 && !hasFailed) {
                            if (hasCancelled) {
                                this.ui.setButtonStatus(btn, 'download', this.ui.t('cancelled'));
                                return;
                            }
                            this.ui.setButtonStatus(btn, 'completed', this.ui.lang.completed);
                            if (this.storage.saveHistoryFlag && !is_exist) {
                                await Promise.all(fetchSizePromises);
                                let sizeStr = totalBytes > 0 ? (totalEstimated ? '≈ ' : '') + (totalBytes / (1024 * 1024)).toFixed(2) + ' MB' : 'Unknown';

                                await this.storage.addHistory({
                                    id: status_id,
                                    user: info['user-name'],
                                    type: medias.length > 1 ? 'Gallery' : info['file-type'],
                                    postTime: new Date(tweet.legacy.created_at).getTime(),
                                    thumb: medias[0]?.media_url_https ? medias[0].media_url_https + ':small' : '',
                                    size: sizeStr
                                });
                                this.ui.updateHistoryCount();
                            }
                        }
                    },
                    oncancel: () => {
                        hasCancelled = true;
                        if (--tasksLeft === 0 && !hasFailed) this.ui.setButtonStatus(btn, 'download', this.ui.t('cancelled'));
                    },
                    onerror: error => {
                        hasFailed = true;
                        tasksLeft--;
                        console.error('[TMD] Download failed', error);
                        const message = this.ui.errorText(error);
                        this.ui.setButtonStatus(btn, 'failed', message);
                        if (options.videoGif) this.ui.showNotice(message);
                    }
                });
            });
        } else {
            this.ui.setButtonStatus(btn, 'failed', 'MEDIA_NOT_FOUND');
        }
    }
}

new TwitterMediaDownloaderApp().init();
