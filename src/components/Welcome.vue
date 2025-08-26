<template>
  <div class="welcome-container">
    <!-- 顶部欢迎区域 -->
    <div class="welcome-header">
      <div class="header-content">
        <div class="welcome-text">
          <h1 class="title">
            <i class="el-icon-s-home"></i>
            欢迎使用电商后台管理系统
          </h1>
          <p class="subtitle">高效管理您的电商业务，助力企业数字化转型</p>
        </div>
        <div class="welcome-avatar">
          <div class="avatar">
            <i class="el-icon-user-solid"></i>
          </div>
          <p class="user-name">管理员，您好！</p>
        </div>
      </div>
    </div>

    <!-- 统计卡片区域 -->
    <div class="stats-section">
      <h2 class="section-title">
        <i class="el-icon-data-line"></i>
        数据概览
      </h2>
      <el-row :gutter="20" class="stats-cards">
        <el-col :span="6">
          <div class="stat-card">
            <div class="stat-icon users">
              <i class="el-icon-user"></i>
            </div>
            <div class="stat-content">
              <h3>用户总数</h3>
              <p class="stat-number">1,234</p>
              <span class="stat-trend positive">+12%</span>
            </div>
          </div>
        </el-col>
        <el-col :span="6">
          <div class="stat-card">
            <div class="stat-icon products">
              <i class="el-icon-goods"></i>
            </div>
            <div class="stat-content">
              <h3>商品总数</h3>
              <p class="stat-number">5,678</p>
              <span class="stat-trend positive">+8%</span>
            </div>
          </div>
        </el-col>
        <el-col :span="6">
          <div class="stat-card">
            <div class="stat-icon orders">
              <i class="el-icon-document"></i>
            </div>
            <div class="stat-content">
              <h3>今日订单</h3>
              <p class="stat-number">342</p>
              <span class="stat-trend positive">+15%</span>
            </div>
          </div>
        </el-col>
        <el-col :span="6">
          <div class="stat-card">
            <div class="stat-icon revenue">
              <i class="el-icon-money"></i>
            </div>
            <div class="stat-content">
              <h3>今日营收</h3>
              <p class="stat-number">¥23,456</p>
              <span class="stat-trend positive">+22%</span>
            </div>
          </div>
        </el-col>
      </el-row>
    </div>

    <!-- 快捷操作区域 -->
    <div class="quick-actions-section">
      <h2 class="section-title">
        <i class="el-icon-lightning"></i>
        快捷操作
      </h2>
      <el-row :gutter="20" class="action-cards">
        <el-col :span="8">
          <div class="action-card" @click="navigateTo('/goods/add')">
            <div class="action-icon">
              <i class="el-icon-plus"></i>
            </div>
            <h3>添加商品</h3>
            <p>快速添加新的商品信息</p>
          </div>
        </el-col>
        <el-col :span="8">
          <div class="action-card" @click="navigateTo('/orders')">
            <div class="action-icon">
              <i class="el-icon-s-order"></i>
            </div>
            <h3>订单管理</h3>
            <p>查看和处理订单信息</p>
          </div>
        </el-col>
        <el-col :span="8">
          <div class="action-card" @click="navigateTo('/users')">
            <div class="action-icon">
              <i class="el-icon-s-custom"></i>
            </div>
            <h3>用户管理</h3>
            <p>管理系统用户和权限</p>
          </div>
        </el-col>
      </el-row>
    </div>

    <!-- 系统信息区域 -->
    <div class="system-info-section">
      <el-row :gutter="20">
        <el-col :span="12">
          <div class="info-card">
            <h3>
              <i class="el-icon-info"></i>
              系统信息
            </h3>
            <ul class="info-list">
              <li><span>系统版本：</span>v1.0.0</li>
              <li><span>运行时间：</span>{{ uptime }}</li>
              <li><span>最后更新：</span>2024-08-26</li>
              <li><span>当前用户：</span>超级管理员</li>
            </ul>
          </div>
        </el-col>
        <el-col :span="12">
          <div class="info-card">
            <h3>
              <i class="el-icon-bell"></i>
              通知公告
            </h3>
            <ul class="notice-list">
              <li>
                <span class="notice-dot"></span>
                <span>系统将于今晚24:00进行例行维护</span>
              </li>
              <li>
                <span class="notice-dot"></span>
                <span>新增商品批量导入功能</span>
              </li>
              <li>
                <span class="notice-dot"></span>
                <span>订单数据报表功能已上线</span>
              </li>
            </ul>
          </div>
        </el-col>
      </el-row>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Welcome',
  data() {
    return {
      uptime: '7天12小时30分钟'
    }
  },
  methods: {
    navigateTo(path) {
      this.$router.push(path)
    }
  },
  mounted() {
    // 计算系统运行时间
    this.calculateUptime()
  },
  methods: {
    navigateTo(path) {
      this.$router.push(path)
    },
    calculateUptime() {
      // 模拟计算系统运行时间
      const startTime = new Date('2024-08-19')
      const now = new Date()
      const diff = now - startTime
      const days = Math.floor(diff / (1000 * 60 * 60 * 24))
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
      this.uptime = `${days}天${hours}小时${minutes}分钟`
    }
  }
}
</script>

<style lang="less" scoped>
.welcome-container {
  padding: 20px;
  background: #f5f7fa;
  min-height: calc(100vh - 60px);

  // 顶部欢迎区域样式
  .welcome-header {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    border-radius: 12px;
    padding: 40px;
    margin-bottom: 30px;
    color: white;
    position: relative;
    overflow: hidden;

    &::before {
      content: '';
      position: absolute;
      top: -50%;
      right: -50%;
      width: 200%;
      height: 200%;
      background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="2" fill="rgba(255,255,255,0.1)"/></svg>') repeat;
      animation: float 20s linear infinite;
    }

    .header-content {
      display: flex;
      justify-content: space-between;
      align-items: center;
      position: relative;
      z-index: 1;

      .welcome-text {
        .title {
          font-size: 28px;
          margin: 0 0 10px 0;
          font-weight: 600;

          i {
            margin-right: 10px;
            color: #ffd700;
          }
        }

        .subtitle {
          font-size: 16px;
          margin: 0;
          opacity: 0.9;
        }
      }

      .welcome-avatar {
        text-align: center;

        .avatar {
          margin-bottom: 10px;
          border: 3px solid rgba(255, 255, 255, 0.3);
        }

        .user-name {
          margin: 0;
          font-size: 14px;
          opacity: 0.9;
        }
      }
    }
  }

  // 区域标题样式
  .section-title {
    font-size: 20px;
    color: #303133;
    margin-bottom: 20px;
    padding-left: 10px;
    border-left: 4px solid #409eff;

    i {
      margin-right: 8px;
      color: #409eff;
    }
  }

  // 统计卡片样式
  .stats-section {
    margin-bottom: 30px;

    .stats-cards {
      .stat-card {
        background: white;
        border-radius: 12px;
        padding: 25px 20px;
        box-shadow: 0 2px 12px rgba(0, 0, 0, 0.05);
        transition: all 0.3s ease;
        display: flex;
        align-items: center;

        &:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
        }

        .stat-icon {
          width: 60px;
          height: 60px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-right: 20px;

          i {
            font-size: 24px;
            color: white;
          }

          &.users {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          }

          &.products {
            background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
          }

          &.orders {
            background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
          }

          &.revenue {
            background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);
          }
        }

        .stat-content {
          h3 {
            margin: 0 0 8px 0;
            font-size: 14px;
            color: #909399;
            font-weight: 500;
          }

          .stat-number {
            margin: 0 0 5px 0;
            font-size: 24px;
            font-weight: 600;
            color: #303133;
          }

          .stat-trend {
            font-size: 12px;
            padding: 2px 6px;
            border-radius: 4px;

            &.positive {
              background: #f0f9ff;
              color: #67c23a;
            }
          }
        }
      }
    }
  }

  // 快捷操作样式
  .quick-actions-section {
    margin-bottom: 30px;

    .action-cards {
      .action-card {
        background: white;
        border-radius: 12px;
        padding: 30px 20px;
        text-align: center;
        box-shadow: 0 2px 12px rgba(0, 0, 0, 0.05);
        transition: all 0.3s ease;
        cursor: pointer;

        &:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);

          .action-icon {
            transform: scale(1.1);
          }
        }

        .action-icon {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          margin: 0 auto 15px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: transform 0.3s ease;

          i {
            font-size: 24px;
            color: white;
          }
        }

        h3 {
          margin: 0 0 8px 0;
          font-size: 16px;
          color: #303133;
        }

        p {
          margin: 0;
          font-size: 14px;
          color: #909399;
        }
      }
    }
  }

  // 系统信息样式
  .system-info-section {
    .info-card {
      background: white;
      border-radius: 12px;
      padding: 25px;
      box-shadow: 0 2px 12px rgba(0, 0, 0, 0.05);

      h3 {
        margin: 0 0 20px 0;
        font-size: 16px;
        color: #303133;
        padding-bottom: 15px;
        border-bottom: 1px solid #ebeef5;

        i {
          margin-right: 8px;
          color: #409eff;
        }
      }

      .info-list {
        list-style: none;
        padding: 0;
        margin: 0;

        li {
          padding: 8px 0;
          font-size: 14px;
          color: #606266;
          display: flex;
          justify-content: space-between;

          span:first-child {
            color: #909399;
          }
        }
      }

      .notice-list {
        list-style: none;
        padding: 0;
        margin: 0;

        li {
          padding: 10px 0;
          font-size: 14px;
          color: #606266;
          display: flex;
          align-items: center;
          border-bottom: 1px solid #f5f7fa;

          &:last-child {
            border-bottom: none;
          }

          .notice-dot {
            width: 6px;
            height: 6px;
            background: #409eff;
            border-radius: 50%;
            margin-right: 10px;
          }
        }
      }
    }
  }
}

// 动画效果
@keyframes float {
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(0);
  }
}

// 响应式设计
@media (max-width: 768px) {
  .welcome-container {
    padding: 15px;

    .welcome-header {
      padding: 25px 20px;

      .header-content {
        flex-direction: column;
        text-align: center;

        .welcome-text {
          margin-bottom: 20px;

          .title {
            font-size: 24px;
          }
        }
      }
    }

    .stats-cards,
    .action-cards {
      .el-col {
        margin-bottom: 15px;
      }
    }
  }
}
</style>