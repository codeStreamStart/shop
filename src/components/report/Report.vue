<template>
  <div>
    <!-- 面包屑导航区域 -->
    <el-breadcrumb separator-class="el-icon-arrow-right">
      <el-breadcrumb-item :to="{ path: '/home' }">首页</el-breadcrumb-item>
      <el-breadcrumb-item>数据统计</el-breadcrumb-item>
      <el-breadcrumb-item>数据报表</el-breadcrumb-item>
    </el-breadcrumb>

    <!-- 卡片视图区域 -->
    <el-card>
      <div slot="header" class="card-header">
        <span class="card-title">
          <i class="el-icon-data-line"></i>
          数据可视化报表
        </span>
      </div>
      <!-- 2.为ECharts准备一个具备大小宽高的Dom -->
      <div class="chart-container">
        <div id="main" class="chart-main"></div>
      </div>
    </el-card>
  </div>
</template>

<script>
// 1.导入echarts
import * as echarts from "echarts";
import _ from 'lodash'
export default {
  name: "Report",
  data() {
    return {
      // ECharts实例
      myChart: null,
      // 需要合并的数据
      options: {
        title: {
          text: "用户来源",
          left: 'center',
          textStyle: {
            color: '#333'
          }
        },
        tooltip: {
          trigger: "axis",
          axisPointer: {
            type: "cross",
            label: {
              backgroundColor: "#E9EEF3",
            },
          },
        },
        legend: {
          top: '10%',
          // 不设置固定的data，让ECharts自动从 series 中提取
          // data: []
        },
        grid: {
          left: "3%",
          right: "4%",
          bottom: "3%",
          top: '20%',
          containLabel: true,
        },
        xAxis: [
          {
            type: 'category',
            boundaryGap: false,
            data: []
          },
        ],
        yAxis: [
          {
            type: "value",
          },
        ],
        series: [
          // 让后端数据完全控制 series 配置，避免名称不匹配
        ]
      },
    };
  },
  //   此时，页面上的元素已经完全被渲染成功
  async mounted() {
    // 3.基于准备好的dom，初始化echarts实例
    this.myChart = echarts.init(document.getElementById("main"));

    try {
      const { data: res } = await this.$http.get("reports/type/1");
      if (res.meta.status !== 200) {
        return this.$message.error("获取折线数据图失败！");
      }

      // 调试信息：查看原始数据结构
      console.log('原始数据:', res.data);

      // 4.准备配置项和数据
      const result = _.merge(res.data, this.options);
      
      // 确保数据结构正确
      if (result.series && result.series.length > 0) {
        // 清理可能存在的 normal 层级结构
        result.series.forEach(series => {
          // 移除可能存在的 normal 层级结构
          if (series.areaStyle && series.areaStyle.normal) {
            Object.assign(series.areaStyle, series.areaStyle.normal);
            delete series.areaStyle.normal;
          }
          if (series.lineStyle && series.lineStyle.normal) {
            Object.assign(series.lineStyle, series.lineStyle.normal);
            delete series.lineStyle.normal;
          }
          if (series.itemStyle && series.itemStyle.normal) {
            Object.assign(series.itemStyle, series.itemStyle.normal);
            delete series.itemStyle.normal;
          }
        });
        
        // 确保图例数据与系列名称一致
        if (result.legend) {
          const seriesNames = result.series.map(series => series.name).filter(Boolean);
          if (seriesNames.length > 0) {
            result.legend.data = seriesNames;
          } else {
            // 如果没有系列名称，则隐藏图例
            result.legend.show = false;
          }
        }
      } else {
        // 如果没有系列数据，隐藏图例
        if (result.legend) {
          result.legend.show = false;
        }
      }
      
      // 调试信息：查看最终配置
      console.log('最终配置:', result);
      console.log('系列数据:', result.series);
      console.log('图例数据:', result.legend);

      // 5.使用刚指定的配置项和数据显示图表。
      this.myChart.setOption(result);
      
      // 监听窗口大小变化，自动调整图表大小
      window.addEventListener('resize', this.handleResize);
      
    } catch (error) {
      console.error('获取报表数据失败:', error);
      this.$message.error('获取报表数据失败！');
    }
  },
  
  methods: {
    // 处理窗口大小变化
    handleResize() {
      if (this.myChart) {
        this.myChart.resize();
      }
    }
  },
  
  // 组件销毁时的清理工作
  beforeDestroy() {
    // 移除事件监听器
    window.removeEventListener('resize', this.handleResize);
    
    // 销毁ECharts实例
    if (this.myChart) {
      this.myChart.dispose();
      this.myChart = null;
    }
  },
};
</script>

<style lang="less" scoped>
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  
  .card-title {
    font-size: 16px;
    font-weight: 600;
    color: #303133;
    
    i {
      margin-right: 8px;
      color: #409eff;
    }
  }
}

.chart-container {
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px 0;
  
  .chart-main {
    width: 100%;
    max-width: 1000px;
    height: 450px;
    min-height: 400px;
  }
}

// 响应式设计
@media (max-width: 768px) {
  .chart-container {
    padding: 10px;
    
    .chart-main {
      height: 350px;
      min-height: 300px;
    }
  }
}

@media (max-width: 480px) {
  .chart-container {
    .chart-main {
      height: 280px;
      min-height: 250px;
    }
  }
  
  .card-title {
    font-size: 14px;
  }
}
</style>