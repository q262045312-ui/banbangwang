// 示例任务数据
const sampleTasks = [
    {
        id: 1,
        type: 'furniture',
        typeLabel: '🛋️ 家具',
        urgent: true,
        price: 80,
        from: {
            address: '朝阳区三里屯SOHO',
            detail: 'A座1205室'
        },
        to: {
            address: '朝阳区望京SOHO',
            detail: 'T3-1808室'
        },
        distance: '5.2km',
        time: '今天 14:00',
        weight: '约80kg',
        poster: {
            name: '张先生',
            avatar: '张',
            rating: 4.9
        }
    },
    {
        id: 2,
        type: 'appliance',
        typeLabel: '📺 家电',
        urgent: false,
        price: 120,
        from: {
            address: '海淀区中关村大街',
            detail: '科贸电子城'
        },
        to: {
            address: '海淀区五道口',
            detail: '华清嘉园3号楼'
        },
        distance: '3.8km',
        time: '明天 10:00',
        weight: '约60kg',
        poster: {
            name: '李女士',
            avatar: '李',
            rating: 4.8
        }
    },
    {
        id: 3,
        type: 'boxes',
        typeLabel: '📦 箱装物品',
        urgent: false,
        price: 50,
        from: {
            address: '丰台区方庄',
            detail: '芳城园一区'
        },
        to: {
            address: '丰台区刘家窑',
            detail: '宋家庄家园'
        },
        distance: '2.1km',
        time: '今天 18:00',
        weight: '约40kg',
        poster: {
            name: '王先生',
            avatar: '王',
            rating: 5.0
        }
    },
    {
        id: 4,
        type: 'furniture',
        typeLabel: '🛋️ 家具',
        urgent: true,
        price: 150,
        from: {
            address: '西城区金融街',
            detail: '金宸国际公寓'
        },
        to: {
            address: '东城区王府井',
            detail: '东方广场'
        },
        distance: '6.5km',
        time: '今天 16:00',
        weight: '约120kg',
        poster: {
            name: '陈女士',
            avatar: '陈',
            rating: 4.7
        }
    },
    {
        id: 5,
        type: 'other',
        typeLabel: '📌 其他',
        urgent: false,
        price: 60,
        from: {
            address: '通州区梨园',
            detail: '新城阳光小区'
        },
        to: {
            address: '通州区九棵树',
            detail: '瑞都国际'
        },
        distance: '1.8km',
        time: '明天 09:00',
        weight: '约30kg',
        poster: {
            name: '刘先生',
            avatar: '刘',
            rating: 4.9
        }
    },
    {
        id: 6,
        type: 'appliance',
        typeLabel: '📺 家电',
        urgent: false,
        price: 100,
        from: {
            address: '昌平区回龙观',
            detail: '龙跃苑三区'
        },
        to: {
            address: '昌平区天通苑',
            detail: '天通苑北一区'
        },
        distance: '4.2km',
        time: '后天 14:00',
        weight: '约70kg',
        poster: {
            name: '赵女士',
            avatar: '赵',
            rating: 4.8
        }
    }
];

// 渲染任务卡片
function renderTasks(tasks) {
    const grid = document.getElementById('tasksGrid');
    grid.innerHTML = tasks.map(task => `
        <div class="task-card">
            <div class="task-header">
                <span class="task-type ${task.urgent ? 'task-urgent' : ''}">
                    ${task.typeLabel} ${task.urgent ? '• 紧急' : ''}
                </span>
                <span class="task-price">¥${task.price}</span>
            </div>
            
            <div class="task-route">
                <div class="route-point">
                    <div class="route-point-label">取货</div>
                    <div class="route-point-address">${task.from.address}</div>
                </div>
                <span class="route-arrow">→</span>
                <div class="route-point">
                    <div class="route-point-label">送货</div>
                    <div class="route-point-address">${task.to.address}</div>
                </div>
            </div>
            
            <div class="task-info">
                <span>📍 ${task.distance}</span>
                <span>⏰ ${task.time}</span>
                <span>⚖️ ${task.weight}</span>
            </div>
            
            <div class="task-footer">
                <div class="task-poster">
                    <div class="poster-avatar">${task.poster.avatar}</div>
                    <div class="poster-info">
                        <div class="poster-name">${task.poster.name}</div>
                        <div class="poster-rating">★ ${task.poster.rating}</div>
                    </div>
                </div>
                <button class="btn btn-primary" onclick="acceptTask(${task.id})">接单</button>
            </div>
        </div>
    `).join('');
}

// 筛选标签切换
document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', function() {
        document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
        this.classList.add('active');
        
        const filter = this.dataset.filter;
        let filteredTasks = sampleTasks;
        
        switch(filter) {
            case 'urgent':
                filteredTasks = sampleTasks.filter(t => t.urgent);
                break;
            case 'nearby':
                filteredTasks = sampleTasks.filter(t => parseFloat(t.distance) < 4);
                break;
            case 'high-pay':
                filteredTasks = sampleTasks.filter(t => t.price >= 100);
                break;
        }
        
        renderTasks(filteredTasks);
    });
});

// 接单功能
function acceptTask(taskId) {
    const task = sampleTasks.find(t => t.id === taskId);
    alert(`您已接单：${task.from.address} → ${task.to.address}\n悬赏金额：¥${task.price}\n\n请联系发布者确认详情！`);
}

// 显示发布任务弹窗
function showPostModal() {
    document.getElementById('post').scrollIntoView({ behavior: 'smooth' });
}

// 滚动到任务大厅
function scrollToTasks() {
    document.getElementById('tasks').scrollIntoView({ behavior: 'smooth' });
}

// 表单提交
document.getElementById('postForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('任务发布成功！\n\n您的搬运任务已发布到任务大厅，附近的帮手会看到并接单。');
    this.reset();
});

// 平滑滚动导航
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// 导航栏滚动效果
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
    } else {
        navbar.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
    }
});

// 初始化
renderTasks(sampleTasks);

// 上传区域点击效果
document.querySelector('.upload-area')?.addEventListener('click', function() {
    alert('图片上传功能演示 - 实际使用时会打开文件选择器');
});
