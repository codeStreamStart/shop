# 电商后台管理系统

## 📖 项目概述

这是一个基于Vue.js生态系统的现代化电商后台管理系统，采用前后端分离架构，为电商平台管理员和运营人员提供完整的商品管理、订单处理、权限控制、数据报表等后台管理功能。

### 🎯 项目特色

- 🏗️ **模块化架构**：采用MVVM模式和Vuex集中式状态管理
- 🎨 **现代化UI**：基于Element UI的企业级界面设计
- 🔐 **权限控制**：完整的RBAC权限管理体系
- 📊 **数据可视化**：集成ECharts图表展示
- 📝 **富文本编辑**：支持商品详情的富文本编辑
- 🚀 **性能优化**：代码分割、懒加载、CDN加速

## 🛠️ 技术栈

### 前端技术栈

| 技术 | 版本 | 用途 |
|------|------|------|
| Vue.js | 2.6.14 | 核心框架 |
| Vue Router | 3.5.1 | 路由管理 |
| Vuex | 3.6.2 | 状态管理 |
| Element UI | 2.4.5 | UI组件库 |
| Axios | 1.11.0 | HTTP客户端 |
| ECharts | 6.0.0 | 数据可视化 |
| Vue Quill Editor | 3.0.6 | 富文本编辑器 |
| NProgress | 0.2.0 | 进度条 |
| Lodash | 4.17.21 | 工具库 |

### 后端技术栈

- **Node.js** + **Express.js**：服务端框架
- **JWT**：身份认证
- **MySQL**：数据库
- **Sequelize**：ORM框架
- **Multer**：文件上传处理

### 开发工具

- **Vue CLI 5.0.0**：项目构建工具
- **Babel**：JavaScript编译器
- **ESLint**：代码规范检查
- **Less**：CSS预处理器

## 🚀 快速开始

### 环境要求

- Node.js >= 14.0.0
- npm >= 6.0.0

### 安装依赖

```bash
# 克隆项目
git clone <repository-url>
cd shop_back_manage_system

# 安装依赖
npm install
```

### 开发环境启动

```bash
# 启动开发服务器
npm run serve

# 项目将运行在 http://localhost:8080
```

### 生产环境构建

```bash
# 构建生产版本
npm run build

# 构建文件将输出到 dist/ 目录
```

## 📁 项目结构

```
shop_back_manage_system/
├── public/                    # 静态资源
│   └── index.html            # HTML模板
├── src/                      # 源代码
│   ├── assets/              # 静态资源
│   │   ├── css/            # 样式文件
│   │   └── fonts/          # 字体文件
│   ├── components/          # Vue组件
│   │   ├── goods/          # 商品管理组件
│   │   ├── order/          # 订单管理组件
│   │   ├── power/          # 权限管理组件
│   │   ├── report/         # 报表组件
│   │   ├── user/           # 用户管理组件
│   │   ├── Home.vue        # 主页组件
│   │   ├── Login.vue       # 登录组件
│   │   └── Welcome.vue     # 欢迎页组件
│   ├── plugins/            # 插件配置
│   ├── router/             # 路由配置
│   ├── store/              # Vuex状态管理
│   │   └── modules/        # 模块化store
│   ├── App.vue             # 根组件
│   ├── main-dev.js         # 开发环境入口
│   └── main-prod.js        # 生产环境入口
├── vue.config.js           # Vue CLI配置
├── babel.config.js         # Babel配置
├── package.json            # 项目配置
└── README.md              # 项目说明
```

## 🌟 核心功能

### 1. 用户管理
- 👥 用户列表展示与搜索
- ➕ 添加新用户
- ✏️ 编辑用户信息
- 🔄 用户状态管理
- 👤 用户角色分配

### 2. 权限管理
- 🔑 权限列表管理
- 👨‍💼 角色管理
- 🏗️ 角色权限分配
- 🌲 权限树形结构展示

### 3. 商品管理
- 📦 商品列表管理
- 🏷️ 商品分类管理
- ⚙️ 商品参数管理
- ➕ 添加商品
- ✏️ 编辑商品
- 🖼️ 商品图片上传

### 4. 订单管理
- 📋 订单列表查看
- 🔍 订单搜索与筛选
- ✏️ 订单信息编辑
- 🚚 物流信息查询

### 5. 数据报表
- 📊 数据可视化图表
- 📈 销售趋势分析
- 💰 收入统计

## 🔐 权限系统

系统采用基于角色的访问控制（RBAC）模型：

```mermaid
graph TD
    A[用户] --> B[角色]
    B --> C[权限]
    C --> D[功能模块]
    
    E[管理员] --> F[所有权限]
    G[运营] --> H[商品管理权限]
    I[客服] --> J[订单管理权限]
```

## 🌐 API接口

### 接口基础信息

- **基础URL**: `http://127.0.0.1:8888/api/private/v1/`
- **认证方式**: JWT Token
- **数据格式**: JSON

### 主要接口模块

#### 认证接口
- `POST /login` - 用户登录

#### 用户管理
- `GET /users` - 获取用户列表
- `POST /users` - 添加用户
- `PUT /users/:id` - 更新用户
- `DELETE /users/:id` - 删除用户

#### 商品管理
- `GET /goods` - 获取商品列表
- `POST /goods` - 添加商品
- `PUT /goods/:id` - 更新商品
- `DELETE /goods/:id` - 删除商品

#### 订单管理
- `GET /orders` - 获取订单列表
- `PUT /orders/:id` - 更新订单

更多API详情请参考：[API接口文档](./电商管理后台%20API%20接口文档.md)

## 🔧 开发配置

### 环境变量

项目支持开发环境和生产环境的不同配置：

- **开发环境**: 使用 `main-dev.js` 入口文件
- **生产环境**: 使用 `main-prod.js` 入口文件，启用CDN优化

### 代码规范

项目使用ESLint进行代码规范检查：

```bash
# 运行代码检查
npm run lint
```

### 性能优化

- 🚀 **路由懒加载**: 组件按需加载
- 📦 **代码分割**: Webpack chunk分割
- 🌐 **CDN加速**: 生产环境使用CDN资源
- 📊 **进度条**: NProgress显示加载进度

## 🧪 测试

```bash
# 运行测试
npm run test
```

## 📦 部署

### 前端部署

1. 构建生产版本：
```bash
npm run build
```

2. 将 `dist/` 目录部署到Web服务器（如Nginx）

### 后端部署

1. 配置Node.js运行环境
2. 安装后端依赖
3. 配置数据库连接
4. 启动后端服务

## 🤝 贡献指南

1. Fork项目
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启Pull Request

## 📝 更新日志

### v0.1.0
- ✨ 初始版本发布
- 🎉 完成基础功能模块
- 🔐 实现权限管理系统
- 📊 集成数据报表功能

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情

## 📞 联系方式

- 📧 邮箱：your-email@example.com
- 🐛 问题反馈：[GitHub Issues](https://github.com/your-repo/issues)

## ⭐ 致谢

感谢以下开源项目：

- [Vue.js](https://vuejs.org/)
- [Element UI](https://element.eleme.io/)
- [ECharts](https://echarts.apache.org/)
- [Vue Quill Editor](https://github.com/surmon-china/vue-quill-editor)

---

如果这个项目对你有帮助，请给一个⭐️支持！