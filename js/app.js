/**
 * AI 智能助手 - 聊天机器人应用
 * 功能：聊天管理、消息渲染、Markdown/代码高亮/数学公式、流式输出、文件上传、暗黑模式等
 */

(function () {
    'use strict';

    // ============================================
    // 配置和状态管理
    // ============================================
    const STORAGE_KEY = 'ai-chatbot-data';
    const SETTINGS_KEY = 'ai-chatbot-settings';

    const AppState = {
        chats: [],           // 所有对话列表
        currentChatId: null, // 当前对话ID
        isStreaming: false,  // 是否正在流式输出
        abortController: null, // 用于中止流式输出
        currentTab: 'history', // 当前侧边栏标签
        uploadedFiles: [],   // 已上传的文件
        renameChatId: null,  // 正在重命名的对话ID
        settings: {
            theme: 'light',
            defaultModel: 'GPT-4',
            temperature: 0.7,
            streaming: true,
        },
    };

    // 模拟AI回复内容库
    const AI_RESPONSES = {
        greeting: `您好！😊

我是您的 **AI 智能助手**，请问有什么可以帮助您？

我可以帮您：
- ✍️ 写文章、文案、报告
- 💻 编写和调试代码
- 🌐 翻译多种语言
- 📊 数据分析和总结
- 💡 回答各种问题

请随时告诉我您的需求！`,

        code: `当然可以！下面给您一个 **Python 爬虫** 示例，使用 \`requests\` 和 \`BeautifulSoup\` 抓取网页内容：

\`\`\`python
import requests
from bs4 import BeautifulSoup
import time
import csv

class WebScraper:
    """简单的网页爬虫类"""

    def __init__(self, base_url, headers=None):
        self.base_url = base_url
        self.headers = headers or {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'
        }
        self.session = requests.Session()
        self.session.headers.update(self.headers)

    def fetch_page(self, url):
        """获取页面内容"""
        try:
            response = self.session.get(url, timeout=10)
            response.raise_for_status()
            response.encoding = response.apparent_encoding
            return response.text
        except requests.RequestException as e:
            print(f"请求失败: {e}")
            return None

    def parse_html(self, html):
        """解析HTML，提取标题和链接"""
        soup = BeautifulSoup(html, 'html.parser')
        results = []

        for item in soup.find_all('div', class_='article-item'):
            title = item.find('h2')
            link = item.find('a')
            if title and link:
                results.append({
                    'title': title.get_text(strip=True),
                    'url': link.get('href', '')
                })

        return results

    def save_to_csv(self, data, filename='output.csv'):
        """保存数据到CSV文件"""
        with open(filename, 'w', newline='', encoding='utf-8') as f:
            writer = csv.DictWriter(f, fieldnames=['title', 'url'])
            writer.writeheader()
            writer.writerows(data)
        print(f"已保存 {len(data)} 条数据到 {filename}")

    def run(self, pages=5):
        """运行爬虫"""
        all_data = []
        for page in range(1, pages + 1):
            url = f"{self.base_url}?page={page}"
            print(f"正在爬取第 {page} 页: {url}")

            html = self.fetch_page(url)
            if html:
                data = self.parse_html(html)
                all_data.extend(data)

            time.sleep(2)  # 礼貌性延迟

        self.save_to_csv(all_data)
        return all_data


# 使用示例
if __name__ == '__main__':
    scraper = WebScraper('https://example.com/articles')
    scraper.run(pages=3)
\`\`\`

### 代码说明

| 功能 | 说明 |
|------|------|
| \`fetch_page\` | 发送HTTP请求获取页面内容 |
| \`parse_html\` | 使用BeautifulSoup解析HTML |
| \`save_to_csv\` | 将抓取数据保存为CSV |
| \`run\` | 主运行方法，支持分页爬取 |

> ⚠️ **注意**：爬虫请遵守网站的 \`robots.txt\` 规则，添加适当延迟，不要对服务器造成过大压力。

### 数学公式示例

爬虫效率计算公式：$E = \\frac{N}{T \\times P}$

其中：
- $E$ 为效率（条/秒）
- $N$ 为总数据量
- $T$ 为单页耗时
- $P$ 为并发数

希望这个示例对您有帮助！如有其他问题，请随时提问。`,

        article: `好的，以下是一篇关于**人工智能发展趋势**的文章：

---

# 2024年人工智能发展趋势展望

## 引言

人工智能（AI）作为当今最具变革性的技术之一，正在深刻地改变着我们的生活和工作方式。从自然语言处理到计算机视觉，从自动驾驶到智能医疗，AI技术的应用场景不断拓展。

## 一、大语言模型的演进

大语言模型（LLM）在近年来取得了突破性进展：

1. **参数规模持续增长**：从最初的数亿参数到现在的万亿级参数
2. **多模态能力增强**：不仅能处理文本，还能理解图像、视频和音频
3. **推理能力提升**：在复杂逻辑推理和数学计算方面表现优异

## 二、AI 应用落地加速

> "AI不再是实验室里的玩具，而是真正走进千家万户的实用工具。"

### 重点应用领域

- 🏥 **医疗健康**：辅助诊断、药物研发
- 🎓 **教育**：个性化学习、智能辅导
- 🏭 **制造业**：智能质检、预测性维护
- 💰 **金融**：风险控制、智能投顾

## 三、挑战与展望

尽管AI发展迅猛，但仍面临诸多挑战：

| 挑战 | 影响 | 应对策略 |
|------|------|----------|
| 数据隐私 | 用户信任问题 | 加强法规建设 |
| 算力需求 | 成本高昂 | 优化算法效率 |
| 可解释性 | 安全隐患 | 发展可解释AI |

## 结语

人工智能的未来充满无限可能。我们期待在技术创新与伦理约束之间找到平衡，让AI真正造福人类。

---

希望这篇文章对您有帮助！如需修改或补充，请告诉我。`,

        translate: `好的，以下是翻译结果：

**原文（中文）：**
> 人工智能正在改变世界

**英文翻译：**
> Artificial Intelligence is changing the world.

---

如果您还有其他文本需要翻译，请随时发给我！我支持多种语言互译：

| 源语言 | 目标语言 |
|--------|----------|
| 中文 | English |
| English | 日本語 |
| 日本語 | 한국어 |
| 한국어 | 中文 |

请直接粘贴您需要翻译的文本即可。`,

        default: `这是一个很好的问题！让我来为您解答。

首先，我需要理解您的具体需求。您提到的问题涉及多个方面：

1. **理解需求**：明确目标是什么
2. **分析方案**：考虑可行的解决方案
3. **实施执行**：按照计划逐步实施

如果您能提供更多细节，我可以给出更有针对性的建议。请随时补充您的需求！😊`,
    };

    // ============================================
    // DOM 元素引用
    // ============================================
    const DOM = {};

    function cacheDOM() {
        DOM.sidebar = document.getElementById('sidebar');
        DOM.sidebarOverlay = document.getElementById('sidebar-overlay');
        DOM.sidebarClose = document.getElementById('sidebar-close');
        DOM.sidebarToggle = document.getElementById('sidebar-toggle');
        DOM.newChatBtn = document.getElementById('new-chat-btn');
        DOM.headerNewChat = document.getElementById('header-new-chat');
        DOM.searchInput = document.getElementById('search-input');
        DOM.chatList = document.getElementById('chat-list');
        DOM.emptyChatList = document.getElementById('empty-chat-list');
        DOM.sidebarTabs = document.querySelectorAll('.sidebar-tab');
        DOM.modelSelect = document.getElementById('model-select');
        DOM.messagesContainer = document.getElementById('messages-container');
        DOM.welcomePage = document.getElementById('welcome-page');
        DOM.messagesList = document.getElementById('messages-list');
        DOM.scrollBottomBtn = document.getElementById('scroll-bottom-btn');
        DOM.messageInput = document.getElementById('message-input');
        DOM.sendBtn = document.getElementById('send-btn');
        DOM.clearInputBtn = document.getElementById('clear-input-btn');
        DOM.uploadBtn = document.getElementById('upload-btn');
        DOM.fileInput = document.getElementById('file-input');
        DOM.filePreviewArea = document.getElementById('file-preview-area');
        DOM.dragOverlay = document.getElementById('drag-overlay');
        DOM.themeToggle = document.getElementById('theme-toggle');
        DOM.settingsBtn = document.getElementById('settings-btn');
        DOM.helpBtn = document.getElementById('help-btn');
        DOM.settingsModal = document.getElementById('settings-modal');
        DOM.helpModal = document.getElementById('help-modal');
        DOM.renameModal = document.getElementById('rename-modal');
        DOM.renameInput = document.getElementById('rename-input');
        DOM.renameConfirmBtn = document.getElementById('rename-confirm-btn');
        DOM.toastContainer = document.getElementById('toast-container');
        DOM.defaultModelSelect = document.getElementById('default-model-select');
        DOM.temperatureSlider = document.getElementById('temperature-slider');
        DOM.temperatureValue = document.getElementById('temperature-value');
        DOM.streamingToggle = document.getElementById('streaming-toggle');
        DOM.clearAllDataBtn = document.getElementById('clear-all-data-btn');
        DOM.welcomeCards = document.querySelectorAll('.welcome-card');
        DOM.modalCloseBtns = document.querySelectorAll('.modal-close-btn');
    }

    // ============================================
    // 工具函数
    // ============================================
    function generateId() {
        return 'chat_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }

    function formatTime(timestamp) {
        const date = new Date(timestamp);
        const now = new Date();
        const diff = now - date;
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));

        if (days === 0) {
            return '今天';
        } else if (days === 1) {
            return '昨天';
        } else if (days < 7) {
            return days + '天前';
        } else {
            return `${date.getMonth() + 1}月${date.getDate()}日`;
        }
    }

    function formatFileSize(bytes) {
        if (bytes < 1024) return bytes + ' B';
        if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
        return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
    }

    function showToast(message, type = 'info') {
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;

        const icons = {
            success: '✓',
            error: '✕',
            info: 'ℹ',
        };

        toast.innerHTML = `<span style="font-weight:600;">${icons[type] || ''}</span> <span>${message}</span>`;
        DOM.toastContainer.appendChild(toast);

        setTimeout(() => {
            toast.classList.add('removing');
            setTimeout(() => toast.remove(), 300);
        }, 2500);
    }

    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    // ============================================
    // 数据持久化
    // ============================================
    function saveData() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(AppState.chats));
        } catch (e) {
            console.error('保存数据失败:', e);
        }
    }

    function loadData() {
        try {
            const data = localStorage.getItem(STORAGE_KEY);
            if (data) {
                AppState.chats = JSON.parse(data);
            }
        } catch (e) {
            console.error('加载数据失败:', e);
            AppState.chats = [];
        }
    }

    function saveSettings() {
        try {
            localStorage.setItem(SETTINGS_KEY, JSON.stringify(AppState.settings));
        } catch (e) {
            console.error('保存设置失败:', e);
        }
    }

    function loadSettings() {
        try {
            const data = localStorage.getItem(SETTINGS_KEY);
            if (data) {
                AppState.settings = { ...AppState.settings, ...JSON.parse(data) };
            }
        } catch (e) {
            console.error('加载设置失败:', e);
        }
    }

    // ============================================
    // Markdown 渲染（含代码高亮、数学公式）
    // ============================================
    function configureMarked() {
        if (typeof marked === 'undefined') return;

        marked.setOptions({
            breaks: true,
            gfm: true,
        });
    }

    function renderMarkdown(text) {
        if (!text) return '';

        // 预处理数学公式：将 $...$ 和 $$...$$ 转为占位符，渲染后再替换
        const mathBlocks = [];
        let processedText = text;

        // 块级公式 $$...$$
        processedText = processedText.replace(/\$\$([\s\S]+?)\$\$/g, (match, formula) => {
            const placeholder = `MATHBLOCK_${mathBlocks.length}_MATHBLOCK`;
            mathBlocks.push({ type: 'block', formula: formula.trim(), placeholder });
            return placeholder;
        });

        // 行内公式 $...$
        processedText = processedText.replace(/\$([^\$\n]+?)\$/g, (match, formula) => {
            const placeholder = `MATHINLINE_${mathBlocks.length}_MATHINLINE`;
            mathBlocks.push({ type: 'inline', formula: formula.trim(), placeholder });
            return placeholder;
        });

        // 渲染 Markdown
        let html;
        if (typeof marked !== 'undefined') {
            try {
                html = marked.parse(processedText);
            } catch (e) {
                html = `<p>${escapeHtml(text)}</p>`;
            }
        } else {
            html = `<p>${escapeHtml(text)}</p>`;
        }

        // 后处理：代码块高亮、复制按钮、链接新窗口
        html = postProcessHTML(html);

        // 使用 DOMPurify 清理
        if (typeof DOMPurify !== 'undefined') {
            html = DOMPurify.sanitize(html, {
                ADD_ATTR: ['target', 'rel', 'onclick'],
                ADD_TAGS: ['span', 'button'],
            });
        }

        // 替换数学公式占位符
        mathBlocks.forEach(({ type, formula, placeholder }) => {
            try {
                if (typeof katex !== 'undefined') {
                    const rendered = katex.renderToString(formula, {
                        throwOnError: false,
                        displayMode: type === 'block',
                    });
                    html = html.split(placeholder).join(rendered);
                } else {
                    html = html.split(placeholder).join(escapeHtml(formula));
                }
            } catch (e) {
                html = html.split(placeholder).join(escapeHtml(formula));
            }
        });

        return html;
    }

    /**
     * 后处理 HTML：代码高亮、复制按钮、链接新窗口
     */
    function postProcessHTML(html) {
        // 创建临时 DOM 元素进行操作
        const temp = document.createElement('div');
        temp.innerHTML = html;

        // 处理代码块 <pre><code>
        const codeBlocks = temp.querySelectorAll('pre > code');
        codeBlocks.forEach(codeEl => {
            const pre = codeEl.parentElement;
            const wrapper = document.createElement('div');
            wrapper.className = 'code-block-wrapper';

            // 提取语言
            let lang = 'text';
            const classMatch = codeEl.className.match(/language-(\w+)/);
            if (classMatch) {
                lang = classMatch[1].toLowerCase();
            }

            // 代码高亮
            const codeText = codeEl.textContent;
            let highlighted = codeText;
            if (typeof hljs !== 'undefined') {
                try {
                    if (lang !== 'text' && hljs.getLanguage(lang)) {
                        highlighted = hljs.highlight(codeText, { language: lang }).value;
                    } else {
                        highlighted = hljs.highlightAuto(codeText).value;
                        // 尝试从自动检测中获取语言
                        const autoLang = hljs.highlightAuto(codeText).language;
                        if (autoLang) lang = autoLang;
                    }
                } catch (e) {
                    highlighted = escapeHtml(codeText);
                }
            } else {
                highlighted = escapeHtml(codeText);
            }

            // 构建代码块结构
            const header = document.createElement('div');
            header.className = 'code-block-header';
            header.innerHTML = `<span class="code-block-lang">${escapeHtml(lang)}</span>`;

            const copyBtn = document.createElement('button');
            copyBtn.className = 'code-copy-btn';
            copyBtn.setAttribute('onclick', 'window.__copyCode(this)');
            copyBtn.innerHTML = `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg> 复制代码`;
            header.appendChild(copyBtn);

            const newPre = document.createElement('pre');
            const newCode = document.createElement('code');
            newCode.className = `hljs language-${lang}`;
            newCode.innerHTML = highlighted;
            newPre.appendChild(newCode);

            wrapper.appendChild(header);
            wrapper.appendChild(newPre);

            // 替换原来的 pre 元素
            pre.parentElement.replaceChild(wrapper, pre);
        });

        // 处理链接 - 新窗口打开
        const links = temp.querySelectorAll('a');
        links.forEach(link => {
            link.setAttribute('target', '_blank');
            link.setAttribute('rel', 'noopener noreferrer');
        });

        return temp.innerHTML;
    }

    // 全局代码复制函数
    window.__copyCode = function (btn) {
        const codeBlock = btn.closest('.code-block-wrapper');
        const code = codeBlock.querySelector('code');
        if (code) {
            const text = code.textContent;
            copyToClipboard(text);
            const originalHTML = btn.innerHTML;
            btn.innerHTML = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg> 已复制';
            setTimeout(() => {
                btn.innerHTML = originalHTML;
            }, 2000);
        }
    };

    function copyToClipboard(text) {
        if (navigator.clipboard) {
            navigator.clipboard.writeText(text).then(() => {
                showToast('已复制到剪贴板', 'success');
            }).catch(() => {
                fallbackCopy(text);
            });
        } else {
            fallbackCopy(text);
        }
    }

    function fallbackCopy(text) {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        try {
            document.execCommand('copy');
            showToast('已复制到剪贴板', 'success');
        } catch (e) {
            showToast('复制失败', 'error');
        }
        document.body.removeChild(textarea);
    }

    // ============================================
    // 聊天管理
    // ============================================
    function createNewChat() {
        const chat = {
            id: generateId(),
            title: '新对话',
            messages: [],
            createdAt: Date.now(),
            updatedAt: Date.now(),
            favorite: false,
        };
        AppState.chats.unshift(chat);
        AppState.currentChatId = chat.id;
        saveData();
        renderChatList();
        renderMessages();
        closeSidebarMobile();
        DOM.messageInput.focus();
    }

    function deleteChat(chatId) {
        const chat = AppState.chats.find(c => c.id === chatId);
        if (!chat) return;

        AppState.chats = AppState.chats.filter(c => c.id !== chatId);

        if (AppState.currentChatId === chatId) {
            if (AppState.chats.length > 0) {
                AppState.currentChatId = AppState.chats[0].id;
            } else {
                AppState.currentChatId = null;
            }
        }

        saveData();
        renderChatList();
        renderMessages();
        showToast('对话已删除', 'success');
    }

    function renameChat(chatId, newTitle) {
        const chat = AppState.chats.find(c => c.id === chatId);
        if (!chat || !newTitle.trim()) return;

        chat.title = newTitle.trim();
        chat.updatedAt = Date.now();
        saveData();
        renderChatList();
        showToast('对话已重命名', 'success');
    }

    function toggleFavorite(chatId) {
        const chat = AppState.chats.find(c => c.id === chatId);
        if (!chat) return;

        chat.favorite = !chat.favorite;
        saveData();
        renderChatList();
        showToast(chat.favorite ? '已添加到收藏' : '已取消收藏', 'success');
    }

    function switchChat(chatId) {
        if (AppState.isStreaming) {
            showToast('请等待AI回复完成', 'info');
            return;
        }
        AppState.currentChatId = chatId;
        renderChatList();
        renderMessages();
        closeSidebarMobile();
    }

    function getCurrentChat() {
        return AppState.chats.find(c => c.id === AppState.currentChatId);
    }

    // ============================================
    // 渲染：侧边栏对话列表
    // ============================================
    function renderChatList() {
        const searchTerm = DOM.searchInput.value.trim().toLowerCase();
        let chats = AppState.chats;

        // 按标签过滤
        if (AppState.currentTab === 'favorites') {
            chats = chats.filter(c => c.favorite);
        }

        // 按搜索词过滤
        if (searchTerm) {
            chats = chats.filter(c =>
                c.title.toLowerCase().includes(searchTerm) ||
                c.messages.some(m => m.content.toLowerCase().includes(searchTerm))
            );
        }

        if (chats.length === 0) {
            DOM.chatList.innerHTML = '';
            DOM.emptyChatList.style.display = 'flex';
            DOM.emptyChatList.querySelector('p').textContent =
                AppState.currentTab === 'favorites' ? '暂无收藏对话' : '暂无对话记录';
            return;
        }

        DOM.emptyChatList.style.display = 'none';

        DOM.chatList.innerHTML = chats.map(chat => {
            const isActive = chat.id === AppState.currentChatId;
            return `
            <div class="chat-item ${isActive ? 'active' : ''}" data-chat-id="${chat.id}">
                <div class="chat-item-icon">
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                    </svg>
                </div>
                <span class="chat-item-title">${escapeHtml(chat.title)}</span>
                ${chat.favorite ? '<span class="chat-item-favorite"><svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg></span>' : ''}
                <div class="chat-item-actions">
                    <button class="chat-action-btn favorite-btn" data-action="favorite" data-chat-id="${chat.id}" title="${chat.favorite ? '取消收藏' : '收藏'}">
                        <svg viewBox="0 0 24 24" width="14" height="14" fill="${chat.favorite ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                        </svg>
                    </button>
                    <button class="chat-action-btn rename-btn" data-action="rename" data-chat-id="${chat.id}" title="重命名">
                        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M12 20h9"/>
                            <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
                        </svg>
                    </button>
                    <button class="chat-action-btn danger delete-btn" data-action="delete" data-chat-id="${chat.id}" title="删除">
                        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                        </svg>
                    </button>
                </div>
            </div>`;
        }).join('');

        // 绑定事件
        DOM.chatList.querySelectorAll('.chat-item').forEach(item => {
            const chatId = item.dataset.chatId;
            item.addEventListener('click', (e) => {
                const actionBtn = e.target.closest('[data-action]');
                if (actionBtn) {
                    e.stopPropagation();
                    const action = actionBtn.dataset.action;
                    handleChatAction(action, chatId);
                } else {
                    switchChat(chatId);
                }
            });

            // 双击重命名
            item.addEventListener('dblclick', (e) => {
                if (!e.target.closest('[data-action]')) {
                    handleChatAction('rename', chatId);
                }
            });
        });
    }

    function handleChatAction(action, chatId) {
        switch (action) {
            case 'delete':
                if (confirm('确定要删除这个对话吗？')) {
                    deleteChat(chatId);
                }
                break;
            case 'rename':
                openRenameModal(chatId);
                break;
            case 'favorite':
                toggleFavorite(chatId);
                break;
        }
    }

    // ============================================
    // 渲染：消息区域
    // ============================================
    function renderMessages() {
        const chat = getCurrentChat();

        if (!chat || chat.messages.length === 0) {
            DOM.welcomePage.style.display = 'flex';
            DOM.messagesList.style.display = 'none';
            DOM.scrollBottomBtn.style.display = 'none';
            return;
        }

        DOM.welcomePage.style.display = 'none';
        DOM.messagesList.style.display = 'flex';

        DOM.messagesList.innerHTML = chat.messages.map((msg, index) => {
            return renderMessageHTML(msg, index);
        }).join('');

        // 渲染数学公式
        renderMathInMessages();

        // 滚动到底部
        scrollToBottom();
    }

    function renderMessageHTML(msg, index) {
        const isUser = msg.role === 'user';

        if (isUser) {
            const contentHtml = msg.content
                ? renderMarkdown(msg.content)
                : '<p style="color:var(--text-tertiary);font-style:italic;">[图片/文件消息]</p>';

            // 文件附件
            let filesHtml = '';
            if (msg.files && msg.files.length > 0) {
                filesHtml = msg.files.map(f => {
                    if (f.type === 'image') {
                        return `<div style="margin-top:8px;"><img src="${f.dataUrl}" alt="${escapeHtml(f.name)}" style="max-width:240px;border-radius:8px;"></div>`;
                    } else {
                        return `<div style="display:flex;align-items:center;gap:6px;margin-top:6px;padding:6px 10px;background:rgba(255,255,255,0.15);border-radius:8px;font-size:12px;">
                            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
                            ${escapeHtml(f.name)}
                        </div>`;
                    }
                }).join('');
            }

            return `
            <div class="message user" data-msg-index="${index}">
                <div class="message-avatar">我</div>
                <div class="message-content">
                    <div class="message-bubble">${contentHtml}${filesHtml}</div>
                </div>
            </div>`;
        } else {
            const contentHtml = renderMarkdown(msg.content);
            return `
            <div class="message ai" data-msg-index="${index}">
                <div class="message-avatar">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <rect width="16" height="10" x="4" y="8" rx="2"/>
                        <path d="M2 14h2M20 14h2M15 13v2M9 13v2M12 8V4M8 4h8"/>
                    </svg>
                </div>
                <div class="message-content">
                    <div class="message-bubble">${contentHtml}</div>
                    <div class="message-actions">
                        <button class="msg-action-btn copy-btn" data-msg-index="${index}" title="复制">
                            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
                                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
                            </svg>
                            <span>复制</span>
                        </button>
                        <button class="msg-action-btn regenerate-btn" data-msg-index="${index}" title="重新生成">
                            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/>
                                <path d="M21 3v5h-5"/>
                                <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/>
                                <path d="M3 21v-5h5"/>
                            </svg>
                            <span>重新生成</span>
                        </button>
                        <button class="msg-action-btn like-btn" data-msg-index="${index}" title="点赞">
                            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M7 10v12"/>
                                <path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2h0a3.13 3.13 0 0 1 3 3.88Z"/>
                            </svg>
                        </button>
                        <button class="msg-action-btn dislike-btn" data-msg-index="${index}" title="点踩">
                            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M17 14V2"/>
                                <path d="M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22h0a3.13 3.13 0 0 1-3-3.88Z"/>
                            </svg>
                        </button>
                    </div>
                </div>
            </div>`;
        }
    }

    function renderMathInMessages() {
        if (typeof renderMathInElement === 'undefined') return;

        try {
            renderMathInElement(DOM.messagesList, {
                delimiters: [
                    { left: '$$', right: '$$', display: true },
                    { left: '$', right: '$', display: false },
                ],
                throwOnError: false,
            });
        } catch (e) {
            console.warn('数学公式渲染失败:', e);
        }
    }

    // ============================================
    // 消息发送和AI回复
    // ============================================
    function sendMessage() {
        const content = DOM.messageInput.value.trim();
        const files = [...AppState.uploadedFiles];

        if (!content && files.length === 0) return;
        if (AppState.isStreaming) return;

        // 如果没有当前对话，创建新对话
        if (!AppState.currentChatId) {
            createNewChat();
        }

        const chat = getCurrentChat();
        if (!chat) return;

        // 添加用户消息
        const userMessage = {
            role: 'user',
            content: content,
            files: files.map(f => ({
                name: f.name,
                type: f.type,
                dataUrl: f.dataUrl,
                size: f.size,
            })),
            timestamp: Date.now(),
        };
        chat.messages.push(userMessage);

        // 如果是第一条消息，用消息内容作为标题
        if (chat.messages.length === 1) {
            chat.title = content.substring(0, 30) || '新对话';
        }

        chat.updatedAt = Date.now();
        saveData();

        // 清空输入
        DOM.messageInput.value = '';
        autoResizeTextarea();
        clearUploadedFiles();
        toggleClearButton();

        // 渲染消息
        renderMessages();
        renderChatList();

        // 显示AI思考动画
        showThinkingIndicator();

        // 模拟AI回复
        simulateAIResponse(content);
    }

    function getAIResponse(userMessage) {
        const msg = userMessage.toLowerCase();

        if (msg.includes('你好') || msg.includes('您好') || msg.includes('hi') || msg.includes('hello')) {
            return AI_RESPONSES.greeting;
        }

        if (msg.includes('爬虫') || msg.includes('代码') || msg.includes('python') || msg.includes('编程') || msg.includes('写代码')) {
            return AI_RESPONSES.code;
        }

        if (msg.includes('文章') || msg.includes('写一篇') || msg.includes('写作') || msg.includes('作文')) {
            return AI_RESPONSES.article;
        }

        if (msg.includes('翻译') || msg.includes('translate') || msg.includes('英文')) {
            return AI_RESPONSES.translate;
        }

        return AI_RESPONSES.default;
    }

    function simulateAIResponse(userMessage) {
        const response = getAIResponse(userMessage);
        const useStreaming = AppState.settings.streaming;

        if (useStreaming) {
            streamResponse(response);
        } else {
            setTimeout(() => {
                hideThinkingIndicator();
                addAIMessage(response);
            }, 800 + Math.random() * 600);
        }
    }

    function streamResponse(fullText) {
        const chat = getCurrentChat();
        if (!chat) return;

        // 先添加空的AI消息
        const aiMessage = {
            role: 'ai',
            content: '',
            timestamp: Date.now(),
            liked: false,
            disliked: false,
        };
        chat.messages.push(aiMessage);

        // 移除思考动画，渲染AI消息（空内容）
        hideThinkingIndicator();
        renderMessages();

        // 获取最后一条AI消息元素
        const messages = DOM.messagesList.querySelectorAll('.message.ai');
        const lastAiMessage = messages[messages.length - 1];
        const bubble = lastAiMessage ? lastAiMessage.querySelector('.message-bubble') : null;

        if (!bubble) {
            // 如果找不到元素，直接添加完整消息
            aiMessage.content = fullText;
            saveData();
            renderMessages();
            return;
        }

        AppState.isStreaming = true;
        DOM.sendBtn.disabled = true;

        // 按字符流式输出
        let index = 0;
        const chunkSize = 2; // 每次输出的字符数
        const interval = 20; // 输出间隔（毫秒）

        const stream = () => {
            if (index >= fullText.length) {
                // 流式输出完成
                AppState.isStreaming = false;
                DOM.sendBtn.disabled = false;
                saveData();
                renderMessages(); // 最终渲染（激活操作按钮）
                return;
            }

            const chunk = fullText.substring(index, index + chunkSize);
            aiMessage.content += chunk;
            index += chunkSize;

            // 实时更新气泡内容
            bubble.innerHTML = renderMarkdown(aiMessage.content) + '<span class="streaming-cursor"></span>';

            // 自动滚动
            scrollToBottom();

            setTimeout(stream, interval);
        };

        setTimeout(stream, 300);
    }

    function addAIMessage(content) {
        const chat = getCurrentChat();
        if (!chat) return;

        const aiMessage = {
            role: 'ai',
            content: content,
            timestamp: Date.now(),
            liked: false,
            disliked: false,
        };
        chat.messages.push(aiMessage);
        chat.updatedAt = Date.now();
        saveData();
        renderMessages();
        renderChatList();
    }

    // ============================================
    // AI 思考动画
    // ============================================
    function showThinkingIndicator() {
        DOM.welcomePage.style.display = 'none';
        DOM.messagesList.style.display = 'flex';

        const thinkingHtml = `
        <div class="message ai thinking-message">
            <div class="message-avatar">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <rect width="16" height="10" x="4" y="8" rx="2"/>
                    <path d="M2 14h2M20 14h2M15 13v2M9 13v2M12 8V4M8 4h8"/>
                </svg>
            </div>
            <div class="message-content">
                <div class="message-bubble">
                    <div class="thinking-indicator">
                        <div class="thinking-dots">
                            <span class="thinking-dot"></span>
                            <span class="thinking-dot"></span>
                            <span class="thinking-dot"></span>
                        </div>
                        <span class="thinking-text">AI 正在思考...</span>
                    </div>
                </div>
            </div>
        </div>`;

        DOM.messagesList.insertAdjacentHTML('beforeend', thinkingHtml);
        scrollToBottom();
    }

    function hideThinkingIndicator() {
        const thinkingMsg = DOM.messagesList.querySelector('.thinking-message');
        if (thinkingMsg) {
            thinkingMsg.remove();
        }
    }

    // ============================================
    // 重新生成回复
    // ============================================
    function regenerateResponse(msgIndex) {
        if (AppState.isStreaming) {
            showToast('请等待当前回复完成', 'info');
            return;
        }

        const chat = getCurrentChat();
        if (!chat) return;

        // 找到对应的AI消息
        const aiMsg = chat.messages[msgIndex];
        if (!aiMsg || aiMsg.role !== 'ai') return;

        // 找到上一条用户消息
        let userMsg = null;
        for (let i = msgIndex - 1; i >= 0; i--) {
            if (chat.messages[i].role === 'user') {
                userMsg = chat.messages[i];
                break;
            }
        }

        if (!userMsg) {
            showToast('无法找到对应的用户消息', 'error');
            return;
        }

        // 删除当前AI消息
        chat.messages.splice(msgIndex, 1);
        saveData();
        renderMessages();

        // 重新生成
        showThinkingIndicator();
        simulateAIResponse(userMsg.content);
    }

    // ============================================
    // 消息操作按钮事件
    // ============================================
    function bindMessageActions() {
        DOM.messagesList.addEventListener('click', (e) => {
            // 代码复制按钮（事件委托，确保即使 onclick 被移除也能工作）
            const codeCopyBtn = e.target.closest('.code-copy-btn');
            if (codeCopyBtn) {
                window.__copyCode(codeCopyBtn);
                return;
            }

            const btn = e.target.closest('.msg-action-btn');
            if (!btn) return;

            const msgIndex = parseInt(btn.dataset.msgIndex);

            if (btn.classList.contains('copy-btn')) {
                const chat = getCurrentChat();
                if (chat && chat.messages[msgIndex]) {
                    copyToClipboard(chat.messages[msgIndex].content);
                }
            } else if (btn.classList.contains('regenerate-btn')) {
                regenerateResponse(msgIndex);
            } else if (btn.classList.contains('like-btn')) {
                handleLikeDislike(msgIndex, 'like', btn);
            } else if (btn.classList.contains('dislike-btn')) {
                handleLikeDislike(msgIndex, 'dislike', btn);
            }
        });
    }

    function handleLikeDislike(msgIndex, type, btn) {
        const chat = getCurrentChat();
        if (!chat || !chat.messages[msgIndex]) return;

        const msg = chat.messages[msgIndex];
        const likeBtn = btn.parentElement.querySelector('.like-btn');
        const dislikeBtn = btn.parentElement.querySelector('.dislike-btn');

        if (type === 'like') {
            msg.liked = !msg.liked;
            msg.disliked = false;
            likeBtn.classList.toggle('active', msg.liked);
            dislikeBtn.classList.remove('active');
            if (msg.liked) showToast('感谢您的反馈！', 'success');
        } else {
            msg.disliked = !msg.disliked;
            msg.liked = false;
            dislikeBtn.classList.toggle('active', msg.disliked);
            likeBtn.classList.remove('active');
            if (msg.disliked) showToast('感谢您的反馈，我们会努力改进', 'info');
        }

        saveData();
    }

    // ============================================
    // 输入框处理
    // ============================================
    function autoResizeTextarea() {
        const textarea = DOM.messageInput;
        textarea.style.height = 'auto';
        textarea.style.height = Math.min(textarea.scrollHeight, 200) + 'px';
    }

    function toggleClearButton() {
        DOM.clearInputBtn.style.display = DOM.messageInput.value.trim() ? 'flex' : 'none';
    }

    function clearInput() {
        DOM.messageInput.value = '';
        autoResizeTextarea();
        toggleClearButton();
        DOM.messageInput.focus();
    }

    // ============================================
    // 文件上传处理
    // ============================================
    function handleFileUpload(files) {
        const validFiles = [];
        const maxFileSize = 10 * 1024 * 1024; // 10MB

        for (const file of files) {
            if (file.size > maxFileSize) {
                showToast(`文件 "${file.name}" 超过10MB限制`, 'error');
                continue;
            }
            validFiles.push(file);
        }

        if (validFiles.length === 0) return;

        validFiles.forEach(file => {
            const reader = new FileReader();

            if (file.type.startsWith('image/')) {
                reader.onload = (e) => {
                    AppState.uploadedFiles.push({
                        name: file.name,
                        type: 'image',
                        dataUrl: e.target.result,
                        size: file.size,
                    });
                    renderFilePreviews();
                };
                reader.readAsDataURL(file);
            } else {
                // 非图片文件
                const fileType = file.type.includes('pdf') ? 'pdf' :
                    file.type.includes('text') || file.name.endsWith('.md') ? 'text' :
                        file.type.includes('word') || file.name.endsWith('.doc') || file.name.endsWith('.docx') ? 'doc' : 'file';

                reader.onload = (e) => {
                    AppState.uploadedFiles.push({
                        name: file.name,
                        type: fileType,
                        dataUrl: e.target.result,
                        size: file.size,
                    });
                    renderFilePreviews();
                };
                reader.readAsDataURL(file);
            }
        });

        showToast(`已添加 ${validFiles.length} 个文件`, 'success');
    }

    function renderFilePreviews() {
        if (AppState.uploadedFiles.length === 0) {
            DOM.filePreviewArea.style.display = 'none';
            DOM.filePreviewArea.innerHTML = '';
            return;
        }

        DOM.filePreviewArea.style.display = 'flex';
        DOM.filePreviewArea.innerHTML = AppState.uploadedFiles.map((file, index) => {
            const fileIcon = file.type === 'image'
                ? `<img src="${file.dataUrl}" alt="${escapeHtml(file.name)}">`
                : `<div class="file-preview-icon">
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                        <polyline points="14 2 14 8 20 8"/>
                    </svg>
                </div>`;

            return `
            <div class="file-preview-item">
                ${fileIcon}
                <div class="file-preview-info">
                    <div class="file-preview-name">${escapeHtml(file.name)}</div>
                    <div class="file-preview-size">${formatFileSize(file.size)}</div>
                </div>
                <button class="file-preview-remove" data-index="${index}" title="移除">
                    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M18 6 6 18M6 6l12 12"/>
                    </svg>
                </button>
            </div>`;
        }).join('');

        // 绑定移除事件
        DOM.filePreviewArea.querySelectorAll('.file-preview-remove').forEach(btn => {
            btn.addEventListener('click', () => {
                const index = parseInt(btn.dataset.index);
                AppState.uploadedFiles.splice(index, 1);
                renderFilePreviews();
            });
        });
    }

    function clearUploadedFiles() {
        AppState.uploadedFiles = [];
        renderFilePreviews();
    }

    // ============================================
    // 拖拽上传
    // ============================================
    function setupDragDrop() {
        const dropZone = DOM.messagesContainer;
        let dragCounter = 0;

        dropZone.addEventListener('dragenter', (e) => {
            e.preventDefault();
            dragCounter++;
            DOM.dragOverlay.style.display = 'flex';
        });

        dropZone.addEventListener('dragleave', (e) => {
            e.preventDefault();
            dragCounter--;
            if (dragCounter === 0) {
                DOM.dragOverlay.style.display = 'none';
            }
        });

        dropZone.addEventListener('dragover', (e) => {
            e.preventDefault();
        });

        dropZone.addEventListener('drop', (e) => {
            e.preventDefault();
            dragCounter = 0;
            DOM.dragOverlay.style.display = 'none';

            const files = e.dataTransfer.files;
            if (files.length > 0) {
                handleFileUpload(files);
            }
        });
    }

    // ============================================
    // 暗黑模式
    // ============================================
    function toggleTheme() {
        const isDark = document.body.classList.toggle('dark-mode');
        AppState.settings.theme = isDark ? 'dark' : 'light';
        saveSettings();

        // 切换代码高亮主题
        const hljsTheme = document.getElementById('hljs-theme');
        if (hljsTheme) {
            hljsTheme.href = isDark
                ? 'https://cdn.jsdelivr.net/npm/highlight.js@11.9.0/styles/github-dark.min.css'
                : 'https://cdn.jsdelivr.net/npm/highlight.js@11.9.0/styles/github.min.css';
        }

        // 更新设置弹窗中的主题选项
        document.querySelectorAll('.theme-option').forEach(opt => {
            opt.classList.toggle('active', opt.dataset.theme === AppState.settings.theme);
        });

        showToast(isDark ? '已切换到深色模式' : '已切换到浅色模式', 'info');
    }

    function applyTheme() {
        const isDark = AppState.settings.theme === 'dark';
        document.body.classList.toggle('dark-mode', isDark);

        const hljsTheme = document.getElementById('hljs-theme');
        if (hljsTheme) {
            hljsTheme.href = isDark
                ? 'https://cdn.jsdelivr.net/npm/highlight.js@11.9.0/styles/github-dark.min.css'
                : 'https://cdn.jsdelivr.net/npm/highlight.js@11.9.0/styles/github.min.css';
        }

        document.querySelectorAll('.theme-option').forEach(opt => {
            opt.classList.toggle('active', opt.dataset.theme === AppState.settings.theme);
        });
    }

    // ============================================
    // 侧边栏控制（移动端）
    // ============================================
    function openSidebar() {
        DOM.sidebar.classList.add('active');
        DOM.sidebarOverlay.classList.add('active');
    }

    function closeSidebarMobile() {
        if (window.innerWidth <= 768) {
            DOM.sidebar.classList.remove('active');
            DOM.sidebarOverlay.classList.remove('active');
        }
    }

    // ============================================
    // 滚动控制
    // ============================================
    function scrollToBottom() {
        requestAnimationFrame(() => {
            DOM.messagesContainer.scrollTop = DOM.messagesContainer.scrollHeight;
        });
    }

    function checkScrollPosition() {
        const container = DOM.messagesContainer;
        const isNearBottom = container.scrollHeight - container.scrollTop - container.clientHeight < 100;
        DOM.scrollBottomBtn.style.display = isNearBottom ? 'none' : 'flex';
    }

    // ============================================
    // 弹窗控制
    // ============================================
    function openModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.style.display = 'flex';
        }
    }

    function closeModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.style.display = 'none';
        }
    }

    function openRenameModal(chatId) {
        const chat = AppState.chats.find(c => c.id === chatId);
        if (!chat) return;

        AppState.renameChatId = chatId;
        DOM.renameInput.value = chat.title;
        openModal('rename-modal');
        setTimeout(() => {
            DOM.renameInput.focus();
            DOM.renameInput.select();
        }, 100);
    }

    function confirmRename() {
        const newTitle = DOM.renameInput.value.trim();
        if (!newTitle) {
            showToast('请输入对话名称', 'error');
            return;
        }
        if (AppState.renameChatId) {
            renameChat(AppState.renameChatId, newTitle);
        }
        closeModal('rename-modal');
        AppState.renameChatId = null;
    }

    // ============================================
    // 设置面板
    // ============================================
    function applySettingsToUI() {
        DOM.defaultModelSelect.value = AppState.settings.defaultModel;
        DOM.modelSelect.value = AppState.settings.defaultModel;
        DOM.temperatureSlider.value = AppState.settings.temperature;
        DOM.temperatureValue.textContent = AppState.settings.temperature;
        DOM.streamingToggle.checked = AppState.settings.streaming;
    }

    function setupSettingsListeners() {
        // 主题选项
        document.querySelectorAll('.theme-option').forEach(opt => {
            opt.addEventListener('click', () => {
                const theme = opt.dataset.theme;
                if (theme !== AppState.settings.theme) {
                    toggleTheme();
                }
            });
        });

        // 默认模型
        DOM.defaultModelSelect.addEventListener('change', (e) => {
            AppState.settings.defaultModel = e.target.value;
            DOM.modelSelect.value = e.target.value;
            saveSettings();
            showToast('默认模型已更新', 'success');
        });

        // 当前模型
        DOM.modelSelect.addEventListener('change', (e) => {
            showToast(`已切换到 ${e.target.value}`, 'info');
        });

        // 温度
        DOM.temperatureSlider.addEventListener('input', (e) => {
            DOM.temperatureValue.textContent = e.target.value;
            AppState.settings.temperature = parseFloat(e.target.value);
            saveSettings();
        });

        // 流式输出
        DOM.streamingToggle.addEventListener('change', (e) => {
            AppState.settings.streaming = e.target.checked;
            saveSettings();
            showToast(e.target.checked ? '已开启流式输出' : '已关闭流式输出', 'info');
        });

        // 清空所有数据
        DOM.clearAllDataBtn.addEventListener('click', () => {
            if (confirm('确定要清空所有对话数据吗？此操作不可恢复！')) {
                AppState.chats = [];
                AppState.currentChatId = null;
                saveData();
                renderChatList();
                renderMessages();
                closeModal('settings-modal');
                showToast('所有数据已清空', 'success');
            }
        });
    }

    // ============================================
    // 事件绑定
    // ============================================
    function bindEvents() {
        // 新建聊天
        DOM.newChatBtn.addEventListener('click', () => {
            if (AppState.isStreaming) {
                showToast('请等待AI回复完成', 'info');
                return;
            }
            createNewChat();
        });

        DOM.headerNewChat.addEventListener('click', () => {
            if (AppState.isStreaming) {
                showToast('请等待AI回复完成', 'info');
                return;
            }
            createNewChat();
        });

        // 侧边栏切换（移动端）
        DOM.sidebarToggle.addEventListener('click', openSidebar);
        DOM.sidebarClose.addEventListener('click', closeSidebarMobile);
        DOM.sidebarOverlay.addEventListener('click', closeSidebarMobile);

        // 搜索
        DOM.searchInput.addEventListener('input', renderChatList);

        // 侧边栏标签切换
        DOM.sidebarTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                DOM.sidebarTabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                AppState.currentTab = tab.dataset.tab;
                renderChatList();
            });
        });

        // 输入框
        DOM.messageInput.addEventListener('input', () => {
            autoResizeTextarea();
            toggleClearButton();
        });

        DOM.messageInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendMessage();
            }
        });

        // 发送按钮
        DOM.sendBtn.addEventListener('click', sendMessage);

        // 清空输入
        DOM.clearInputBtn.addEventListener('click', clearInput);

        // 文件上传
        DOM.uploadBtn.addEventListener('click', () => DOM.fileInput.click());
        DOM.fileInput.addEventListener('change', (e) => {
            handleFileUpload(e.target.files);
            e.target.value = '';
        });

        // 欢迎页快捷入口
        DOM.welcomeCards.forEach(card => {
            card.addEventListener('click', () => {
                const prompt = card.dataset.prompt;
                DOM.messageInput.value = prompt;
                autoResizeTextarea();
                toggleClearButton();
                sendMessage();
            });
        });

        // 主题切换
        DOM.themeToggle.addEventListener('click', toggleTheme);

        // 设置和帮助
        DOM.settingsBtn.addEventListener('click', () => openModal('settings-modal'));
        DOM.helpBtn.addEventListener('click', () => openModal('help-modal'));

        // 弹窗关闭（包括关闭按钮和取消按钮等所有带 data-modal 属性的元素）
        document.querySelectorAll('[data-modal]').forEach(btn => {
            btn.addEventListener('click', () => closeModal(btn.dataset.modal));
        });

        // 点击遮罩关闭弹窗
        document.querySelectorAll('.modal-overlay').forEach(overlay => {
            overlay.addEventListener('click', () => {
                const modal = overlay.closest('.modal');
                if (modal) modal.style.display = 'none';
            });
        });

        // 重命名确认
        DOM.renameConfirmBtn.addEventListener('click', confirmRename);
        DOM.renameInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') confirmRename();
        });

        // 滚动到底部按钮
        DOM.scrollBottomBtn.addEventListener('click', scrollToBottom);

        // 滚动检测
        DOM.messagesContainer.addEventListener('scroll', checkScrollPosition);

        // 快捷键
        document.addEventListener('keydown', (e) => {
            // Ctrl+N 新建聊天
            if ((e.ctrlKey || e.metaKey) && e.key === 'n') {
                e.preventDefault();
                if (!AppState.isStreaming) createNewChat();
            }
            // Esc 关闭弹窗
            if (e.key === 'Escape') {
                document.querySelectorAll('.modal').forEach(m => {
                    if (m.style.display === 'flex') m.style.display = 'none';
                });
            }
        });

        // 消息操作
        bindMessageActions();

        // 设置面板
        setupSettingsListeners();

        // 窗口大小变化
        window.addEventListener('resize', () => {
            if (window.innerWidth > 768) {
                closeSidebarMobile();
            }
        });
    }

    // ============================================
    // 初始化
    // ============================================
    function init() {
        cacheDOM();
        loadData();
        loadSettings();
        configureMarked();
        applyTheme();
        applySettingsToUI();
        renderChatList();

        // 如果有对话，选择第一个
        if (AppState.chats.length > 0) {
            AppState.currentChatId = AppState.chats[0].id;
            renderChatList();
            renderMessages();
        } else {
            renderMessages();
        }

        setupDragDrop();
        bindEvents();
        autoResizeTextarea();
        toggleClearButton();

        // 自动聚焦输入框
        DOM.messageInput.focus();

        console.log('%cAI 智能助手已启动 🤖', 'color: #4F8EF7; font-size: 14px; font-weight: bold;');
    }

    // DOM 加载完成后初始化
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
