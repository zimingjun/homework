class QQSpace {
    constructor() {
        this.posts = [
            {
                id: 1,
                user: '屠子怡',
                avatar: 'assert/用户头像.png',
                content: '今天天气真好，适合出去走走！',
                images: ['assert/天气.jpg'],
                time: '2025-01-15 14:30',
                likes: 15,
                comments: 8,
                shares: 3,
                isLiked: false
            },
            {
                id: 2,
                user: '屠子怡',
                avatar: 'assert/用户头像.png',
                content: '分享一首好听的音乐给大家～',
                images: [
                    'assert/歌曲动态图片1.jpg',
                    'assert/歌曲动态图片2.png'
                ],
                time: '2025-01-14 09:15',
                likes: 28,
                comments: 12,
                shares: 5,
                isLiked: true
            },
            {
                id: 3,
                user: '屠子怡',
                avatar: 'assert/用户头像.png',
                content: '周末在家做了顿大餐，味道还不错！',
                images: [
                    'assert/美食1.jpg',
                    'assert/美食2.jpg',
                    'assert/美食3.png'
                ],
                time: '2025-01-13 18:45',
                likes: 42,
                comments: 20,
                shares: 7,
                isLiked: false
            }
        ];
        
        // 相册数据
        this.albums = [
            {
                id: 1,
                name: '生活点滴',
                cover: 'assert/天气.jpg',
                photoCount: 8,
                createTime: '2025-01-10',
                description: '记录生活中的美好瞬间'
            },
            {
                id: 2,
                name: '美食分享',
                cover: 'assert/美食1.jpg',
                photoCount: 12,
                createTime: '2025-01-08',
                description: '分享美食制作过程'
            },
            {
                id: 3,
                name: '旅行记忆',
                cover: 'assert/歌曲动态图片1.jpg',
                photoCount: 15,
                createTime: '2025-01-05',
                description: '旅行中的风景和故事'
            }
        ];
        
        // 留言板数据
        this.messages = [
            {
                id: 1,
                user: '小红',
                avatar: 'assert/小红.png',
                content: '好久不见，最近怎么样？',
                time: '2025-01-15 10:30',
                likes: 3,
                isLiked: false
            },
            {
                id: 2,
                user: '小王',
                avatar: 'assert/小王.png',
                content: '你的空间设计得真漂亮！',
                time: '2025-01-14 16:45',
                likes: 5,
                isLiked: true
            },
            {
                id: 3,
                user: '小李',
                avatar: 'assert/小李.png',
                content: '期待你的新作品！',
                time: '2025-01-13 09:20',
                likes: 2,
                isLiked: false
            }
        ];
        
        this.currentImages = [];
        this.init();
    }

    init() {
        this.bindEvents();
        this.renderPosts();
        this.renderAlbums();
        this.renderMessages();
        this.setupNavigation();
    }

    bindEvents() {
        // 发布动态按钮
        document.getElementById('publish-post').addEventListener('click', () => {
            this.publishPost();
        });

        // 添加图片按钮
        document.getElementById('add-image').addEventListener('click', () => {
            this.openImageModal();
        });

        // 模态框事件
        this.setupModalEvents();

        // 回车发布
        document.getElementById('post-content').addEventListener('keydown', (e) => {
            if (e.ctrlKey && e.key === 'Enter') {
                this.publishPost();
            }
        });

        // 相册模块事件
        document.getElementById('create-album').addEventListener('click', () => {
            this.createAlbum();
        });

        // 留言板模块事件
        document.getElementById('publish-message').addEventListener('click', () => {
            this.publishMessage();
        });

        // 留言内容回车发布
        document.getElementById('message-content-input').addEventListener('keydown', (e) => {
            if (e.ctrlKey && e.key === 'Enter') {
                this.publishMessage();
            }
        });
    }

    setupModalEvents() {
        const modal = document.getElementById('image-modal');
        const closeBtn = modal.querySelector('.close');
        const cancelBtn = modal.querySelector('.btn-cancel');
        const confirmBtn = modal.querySelector('.btn-confirm');
        const fileInput = document.getElementById('image-upload');

        // 打开模态框
        document.getElementById('add-image').addEventListener('click', () => {
            modal.style.display = 'block';
            fileInput.value = '';
            this.clearUploadPreview();
        });

        // 关闭模态框
        closeBtn.addEventListener('click', () => {
            modal.style.display = 'none';
        });

        cancelBtn.addEventListener('click', () => {
            modal.style.display = 'none';
        });

        // 确认选择图片
        confirmBtn.addEventListener('click', () => {
            this.confirmImageSelection();
            modal.style.display = 'none';
        });

        // 点击模态框外部关闭
        window.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });

        // 文件选择变化
        fileInput.addEventListener('change', (e) => {
            this.handleFileSelect(e.target.files);
        });
    }

    handleFileSelect(files) {
        const previewContainer = document.querySelector('.upload-preview');
        
        for (let file of files) {
            if (file.type.startsWith('image/')) {
                const reader = new FileReader();
                reader.onload = (e) => {
                    const previewItem = document.createElement('div');
                    previewItem.className = 'preview-image';
                    previewItem.innerHTML = `
                        <img src="${e.target.result}" alt="预览">
                        <button class="remove-image" onclick="this.parentElement.remove()">×</button>
                    `;
                    previewContainer.appendChild(previewItem);
                };
                reader.readAsDataURL(file);
            }
        }
    }

    clearUploadPreview() {
        document.querySelector('.upload-preview').innerHTML = '';
    }

    confirmImageSelection() {
        const previewImages = document.querySelectorAll('.upload-preview .preview-image img');
        const imagePreview = document.getElementById('image-preview');
        
        this.currentImages = [];
        imagePreview.innerHTML = '';
        
        previewImages.forEach(img => {
            this.currentImages.push(img.src);
            
            const previewItem = document.createElement('div');
            previewItem.className = 'preview-image';
            previewItem.innerHTML = `
                <img src="${img.src}" alt="预览">
                <button class="remove-image" onclick="this.parentElement.remove(); qqSpace.removeImage('${img.src}')">×</button>
            `;
            imagePreview.appendChild(previewItem);
        });
    }

    removeImage(src) {
        this.currentImages = this.currentImages.filter(img => img !== src);
    }

    publishPost() {
        const content = document.getElementById('post-content').value.trim();
        
        if (!content && this.currentImages.length === 0) {
            this.showMessage('请输入内容或添加图片', 'warning');
            return;
        }

        const newPost = {
            id: Date.now(),
            user: '屠子怡',
            avatar: 'assert/用户头像.png',
            content: content,
            images: [...this.currentImages],
            time: this.formatTime(new Date()),
            likes: 0,
            comments: 0,
            shares: 0,
            isLiked: false
        };

        this.posts.unshift(newPost);
        this.renderPosts();
        
        // 清空输入
        document.getElementById('post-content').value = '';
        this.currentImages = [];
        document.getElementById('image-preview').innerHTML = '';
        
        this.showMessage('动态发布成功！', 'success');
    }

    renderPosts() {
        const feedList = document.getElementById('feed-list');
        feedList.innerHTML = '';

        this.posts.forEach(post => {
            const postElement = this.createPostElement(post);
            feedList.appendChild(postElement);
        });
    }

    createPostElement(post) {
        const postDiv = document.createElement('div');
        postDiv.className = 'feed-item';
        postDiv.innerHTML = `
            <div class="feed-header-info">
                <img src="${post.avatar}" alt="用户头像" class="feed-avatar">
                <div class="feed-user-info">
                    <h4>${post.user}</h4>
                    <span class="feed-time">${post.time}</span>
                </div>
            </div>
            <div class="feed-content">${this.formatContent(post.content)}</div>
            ${post.images.length > 0 ? this.createImageGrid(post.images) : ''}
            <div class="feed-actions">
                <button class="action-btn ${post.isLiked ? 'liked' : ''}" onclick="qqSpace.toggleLike(${post.id})">
                    <i class="fas fa-heart"></i>
                    <span>${post.likes}</span>
                </button>
                <button class="action-btn" onclick="qqSpace.showComments(${post.id})">
                    <i class="fas fa-comment"></i>
                    <span>${post.comments}</span>
                </button>
                <button class="action-btn" onclick="qqSpace.sharePost(${post.id})">
                    <i class="fas fa-share"></i>
                    <span>${post.shares}</span>
                </button>
            </div>
        `;

        return postDiv;
    }

    createImageGrid(images) {
        return `
            <div class="feed-images">
                ${images.map(img => `<img src="${img}" alt="动态图片" class="feed-image" onclick="qqSpace.enlargeImage('${img}')">`).join('')}
            </div>
        `;
    }

    formatContent(content) {
        if (!content) return '';
        
        // 简单的链接和表情处理
        return content
            .replace(/\n/g, '<br>')
            .replace(/(https?:\/\/[^\s]+)/g, '<a href="$1" target="_blank">$1</a>')
            .replace(/:(\w+):/g, '<span class="emoji">:$1:</span>');
    }

    formatTime(date) {
        const now = new Date();
        const diff = now - date;
        
        if (diff < 60000) return '刚刚';
        if (diff < 3600000) return `${Math.floor(diff / 60000)}分钟前`;
        if (diff < 86400000) return `${Math.floor(diff / 3600000)}小时前`;
        
        return date.toLocaleString('zh-CN', {
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    }

    toggleLike(postId) {
        const post = this.posts.find(p => p.id === postId);
        if (post) {
            post.isLiked = !post.isLiked;
            post.likes += post.isLiked ? 1 : -1;
            this.renderPosts();
            
            this.showMessage(post.isLiked ? '点赞成功！' : '取消点赞', 'success');
        }
    }

    showComments(postId) {
        this.showMessage('评论功能开发中...', 'info');
    }

    sharePost(postId) {
        const post = this.posts.find(p => p.id === postId);
        if (post) {
            post.shares++;
            this.renderPosts();
            this.showMessage('分享成功！', 'success');
        }
    }

    enlargeImage(src) {
        const overlay = document.createElement('div');
        overlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.9);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 3000;
            cursor: pointer;
        `;
        
        const img = document.createElement('img');
        img.src = src;
        img.style.cssText = `
            max-width: 90%;
            max-height: 90%;
            border-radius: 8px;
            cursor: default;
        `;
        
        overlay.appendChild(img);
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                document.body.removeChild(overlay);
            }
        });
        
        document.body.appendChild(overlay);
    }

    showMessage(message, type = 'info') {
        const messageDiv = document.createElement('div');
        messageDiv.textContent = message;
        messageDiv.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 12px 20px;
            border-radius: 6px;
            color: white;
            z-index: 4000;
            font-weight: 500;
            animation: slideIn 0.3s ease;
            ${type === 'success' ? 'background: #4CAF50;' : ''}
            ${type === 'warning' ? 'background: #FF9800;' : ''}
            ${type === 'error' ? 'background: #F44336;' : ''}
            ${type === 'info' ? 'background: #2196F3;' : ''}
        `;
        
        document.body.appendChild(messageDiv);
        
        setTimeout(() => {
            messageDiv.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                if (messageDiv.parentNode) {
                    document.body.removeChild(messageDiv);
                }
            }, 300);
        }, 3000);
    }

    openImageModal() {
        document.getElementById('image-modal').style.display = 'block';
    }

    // 相册模块功能
    renderAlbums() {
        const albumList = document.getElementById('album-list');
        albumList.innerHTML = '';

        this.albums.forEach(album => {
            const albumElement = this.createAlbumElement(album);
            albumList.appendChild(albumElement);
        });
    }

    createAlbumElement(album) {
        const albumDiv = document.createElement('div');
        albumDiv.className = 'album-item';
        albumDiv.innerHTML = `
            <img src="${album.cover}" alt="${album.name}" class="album-cover">
            <div class="album-info">
                <div class="album-name">${album.name}</div>
                <div class="album-stats">
                    <span>${album.photoCount} 张照片</span>
                    <span>${album.createTime}</span>
                </div>
            </div>
        `;

        albumDiv.addEventListener('click', () => {
            this.showAlbumDetail(album);
        });

        return albumDiv;
    }

    showAlbumDetail(album) {
        this.showMessage(`查看相册：${album.name}，功能开发中...`, 'info');
    }

    createAlbum() {
        this.showMessage('创建相册功能开发中...', 'info');
    }

    // 留言板模块功能
    renderMessages() {
        const messageList = document.getElementById('message-list');
        const messageCount = document.getElementById('message-count');
        
        messageList.innerHTML = '';
        messageCount.textContent = this.messages.length;

        this.messages.forEach(message => {
            const messageElement = this.createMessageElement(message);
            messageList.appendChild(messageElement);
        });
    }

    createMessageElement(message) {
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message-item';
        messageDiv.innerHTML = `
            <div class="message-user">
                <img src="${message.avatar}" alt="${message.user}" class="message-avatar">
                <div class="message-user-info">
                    <h4>${message.user}</h4>
                    <span class="message-time">${message.time}</span>
                </div>
            </div>
            <div class="message-content">${this.formatContent(message.content)}</div>
            <div class="message-actions">
                <button class="message-action ${message.isLiked ? 'liked' : ''}" onclick="qqSpace.toggleMessageLike(${message.id})">
                    <i class="fas fa-heart"></i>
                    <span>${message.likes}</span>
                </button>
                <button class="message-action" onclick="qqSpace.replyMessage(${message.id})">
                    <i class="fas fa-reply"></i>
                    <span>回复</span>
                </button>
            </div>
        `;

        return messageDiv;
    }

    publishMessage() {
        const content = document.getElementById('message-content-input').value.trim();
        
        if (!content) {
            this.showMessage('请输入留言内容', 'warning');
            return;
        }

        const newMessage = {
            id: Date.now(),
            user: '访客',
            avatar: 'assert/小刚.png',
            content: content,
            time: this.formatTime(new Date()),
            likes: 0,
            isLiked: false
        };

        this.messages.unshift(newMessage);
        this.renderMessages();
        
        // 清空输入
        document.getElementById('message-content-input').value = '';
        
        this.showMessage('留言发布成功！', 'success');
    }

    toggleMessageLike(messageId) {
        const message = this.messages.find(m => m.id === messageId);
        if (message) {
            message.isLiked = !message.isLiked;
            message.likes += message.isLiked ? 1 : -1;
            this.renderMessages();
            
            this.showMessage(message.isLiked ? '点赞成功！' : '取消点赞', 'success');
        }
    }

    replyMessage(messageId) {
        this.showMessage('回复功能开发中...', 'info');
    }

    // 导航系统
    setupNavigation() {
        const navLinks = document.querySelectorAll('.main-nav a');
        const pageContents = document.querySelectorAll('.page-content');

        navLinks.forEach((link, index) => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                
                // 更新导航激活状态
                navLinks.forEach(l => l.classList.remove('active'));
                link.classList.add('active');
                
                // 显示对应页面内容
                pageContents.forEach(content => content.classList.remove('active'));
                
                switch(index) {
                    case 0: // 主页
                        document.getElementById('home-content').classList.add('active');
                        break;
                    case 1: // 个人中心
                        this.showMessage('个人中心功能开发中...', 'info');
                        break;
                    case 2: // 相册
                        document.getElementById('album-content').classList.add('active');
                        break;
                    case 3: // 留言板
                        document.getElementById('message-content').classList.add('active');
                        break;
                    case 4: // 说说
                        this.showMessage('说说功能开发中...', 'info');
                        break;
                }
            });
        });
    }
}

// 添加CSS动画
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .emoji {
        display: inline-block;
        background: #ffeb3b;
        border-radius: 4px;
        padding: 2px 4px;
        margin: 0 2px;
        font-size: 0.9em;
    }
    
    /* 导航激活状态样式 */
    .main-nav a.active {
        background: linear-gradient(135deg, #2196F3, #1976D2);
        color: white;
        box-shadow: 0 2px 8px rgba(33, 150, 243, 0.3);
    }
`;
document.head.appendChild(style);

// 初始化应用
const qqSpace = new QQSpace();

// 添加一些示例交互效果
document.addEventListener('DOMContentLoaded', function() {
    // 导航栏滚动效果
    const header = document.querySelector('.header');
    let lastScrollY = window.scrollY;
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > lastScrollY && window.scrollY > 100) {
            header.style.transform = 'translateY(-100%)';
        } else {
            header.style.transform = 'translateY(0)';
        }
        lastScrollY = window.scrollY;
    });

    // 好友列表悬停效果
    const friendItems = document.querySelectorAll('.friend-item');
    friendItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            item.style.transform = 'translateX(5px)';
        });
        item.addEventListener('mouseleave', () => {
            item.style.transform = 'translateX(0)';
        });
    });

    // 推荐内容点击效果
    const recommendItems = document.querySelectorAll('.recommend-item');
    recommendItems.forEach(item => {
        item.addEventListener('click', () => {
            qqSpace.showMessage('推荐内容点击功能开发中...', 'info');
        });
    });
});