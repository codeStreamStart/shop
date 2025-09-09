<template>
  <div class="login_container">
    <div class="login_box">
      <!-- 头像部分 -->
      <div class="avatar_box">
        <img src="../assets/logo.png" alt />
      </div>
      <div>
        <!-- 登录表单区域 -->
        <el-form 
        class="login_form" 
        ref="loginFormRef"
        :model="loginForm" 
        :rules="loginFormRules">
          <!-- 用户名 -->
          <el-form-item prop="username">
            <el-input
              v-model="loginForm.username"
              prefix-icon="iconfont icon-user"
            ></el-input>
          </el-form-item>
          <!-- 密码 -->
          <el-form-item prop="password">
            <el-input
              type="password"
              v-model="loginForm.password"
              prefix-icon="iconfont icon-3702mima"
            ></el-input>
          </el-form-item>
          <!-- 登录注册按钮 -->
          <el-form-item class="btns">
            <el-button type="primary" @click="login">登录</el-button>
            <el-button type="info" @click="resetLoginForm">重置</el-button>
          </el-form-item>
        </el-form>
      </div>
    </div>
    
    <!-- 页脚区域 -->
    <footer class="login-footer">
      <p>© 电商后台管理系统 | 图标来源：
        <a href="https://www.flaticon.com/free-icons/coffee-shop" title="coffee shop icons" target="_blank">Coffee shop icons</a>
        &amp;
        <a href="https://www.flaticon.com/free-icons/bag" title="bag icons" target="_blank">Bag icons</a>
        by Freepik - Flaticon
      </p>
    </footer>
  </div>
</template>

<script>
export default {
  name: "Login",
  data() {
    return {
      loginForm: {
        username: "admin",
        password: "123456",
      },
      loginFormRules: {
        // 验证用户名是否合法
        username: [
          { required: true, message: "请输入用户名", trigger: "blur" },
          { min: 3, max: 10, message: "长度在 3 到 10 个字符", trigger: "blur" },
        ],
        // 验证密码是否合法
        password: [
          { required: true, message: "请输入密码", trigger: "blur" },
          { min: 6, max: 15, message: "长度在 6 到 15 个字符", trigger: "blur" },
        ],
      },
    };
  },
  methods:{
    // 点击重置按钮，重置登录表单
    resetLoginForm(){
        this.loginForm.username = ''
        this.loginForm.password = ''
        this.$refs.loginFormRef.clearValidate()
    },
    login(){
        this.$refs.loginFormRef.validate(async(valid) => {
            if(!valid) return;
            const {data:res} = await this.$http.post('login',this.loginForm)
            if(res.meta.status !== 200) return this.$message.error('登录失败!')
            this.$message.success('登录成功')
            // console.log(res);
            // 登录成功后需要将服务器端传过来的token保存到sessionStorage中
            window.sessionStorage.setItem('token',res.data.token)
            // 通过编程式导航跳转到后台主页，路由地址为/home
            this.$router.push('/home')
        })
    }
  }
};
</script>

<style lang="less" scoped>
.login_container {
  background-color: #2b4b6b;
  height: 100vh;
  position: relative;
  display: flex;
  flex-direction: column;
}

.login_box {
  width: 450px;
  height: 300px;
  background-color: #fff;
  border-radius: 3px;
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  .avatar_box {
    height: 130px;
    width: 130px;
    border: 1px solid #eee;
    border-radius: 50%;
    padding: 10px;
    box-shadow: 0 0 10px #ddd;
    position: absolute;
    left: 50%;
    transform: translate(-50%, -50%);
    background-color: #fff;
    img {
      width: 100%;
      height: 100%;
      border-radius: 50%;
      background-color: #eee;
    }
  }
}

.login_form {
  position: absolute;
  bottom: 0;
  width: 100%;
  padding: 5px 20px;
  box-sizing: border-box;
}

.btns {
  display: flex;
  justify-content: flex-end;
}

// 登录页面footer样式
.login-footer {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 15px;
  text-align: center;
  font-size: 12px;
  color: rgba(255, 255, 255, 0.7);
  background: rgba(0, 0, 0, 0.2);
  backdrop-filter: blur(5px);
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  
  p {
    margin: 0;
    line-height: 1.4;
  }
  
  a {
    color: rgba(255, 255, 255, 0.8);
    text-decoration: none;
    margin: 0 3px;
    transition: all 0.3s ease;
    
    &:hover {
      color: #fff;
      text-decoration: underline;
    }
  }
}

// 响应式设计
@media (max-width: 768px) {
  .login_box {
    width: 90%;
    max-width: 400px;
  }
  
  .login-footer {
    font-size: 11px;
    padding: 10px;
    
    p {
      line-height: 1.3;
    }
  }
}
</style>