import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Truck, Warehouse, RefreshCw, TrendingUp } from 'lucide-react';

const Hero = () => {
  return (
    <section className="pt-32 pb-20 bg-gradient-to-br from-blue-50 to-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* 左侧文本 */}
          <motion.div 
            className="lg:w-1/2"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-6 inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium">
              专业跨境仓储解决方案
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              美国海外仓服务<br />
              <span className="text-primary">助力跨境电商增长</span>
            </h1>
            <p className="text-lg text-neutral-dark mb-8 max-w-lg">
              Anvitek在洛杉矶拥有自营仓库，提供退货换标、FBA转运、卡车运输等一站式跨境仓储服务，帮助您降低物流成本，提高运营效率。
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <motion.button 
                className="btn-primary flex items-center justify-center"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                立即咨询 <ArrowRight className="ml-2 h-4 w-4" />
              </motion.button>
              <motion.button 
                className="btn-outline flex items-center justify-center"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                查看服务详情
              </motion.button>
            </div>

            {/* 服务亮点 */}
            <div className="mt-12 grid grid-cols-2 gap-6">
              <motion.div 
                className="flex items-start gap-3"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <div className="p-2 bg-primary/10 rounded-lg text-primary">
                  <Warehouse className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">自营仓库</h3>
                  <p className="text-sm text-neutral-dark">洛杉矶双仓布局</p>
                </div>
              </motion.div>
              <motion.div 
                className="flex items-start gap-3"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <div className="p-2 bg-primary/10 rounded-lg text-primary">
                  <RefreshCw className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">退货换标</h3>
                  <p className="text-sm text-neutral-dark">专业高效处理</p>
                </div>
              </motion.div>
              <motion.div 
                className="flex items-start gap-3"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <div className="p-2 bg-primary/10 rounded-lg text-primary">
                  <Truck className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">FBA转运</h3>
                  <p className="text-sm text-neutral-dark">快速入库保障</p>
                </div>
              </motion.div>
              <motion.div 
                className="flex items-start gap-3"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
              >
                <div className="p-2 bg-primary/10 rounded-lg text-primary">
                  <TrendingUp className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">成本优化</h3>
                  <p className="text-sm text-neutral-dark">透明合理定价</p>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* 右侧图片 */}
          <motion.div 
            className="lg:w-1/2"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative">
              <div className="absolute -top-6 -left-6 w-24 h-24 bg-primary/10 rounded-full blur-xl"></div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/10 rounded-full blur-xl"></div>
              <img 
                src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20warehouse%20with%20logistics%20operations%2C%20clean%20design%2C%20blue%20color%20scheme%2C%20professional%20photography&image_size=landscape_16_9" 
                alt="Anvitek 跨境仓库" 
                className="w-full h-auto rounded-2xl shadow-xl relative z-10"
              />
              {/* 浮动数据卡片 */}
              <motion.div 
                className="absolute -bottom-8 -left-8 bg-white p-4 rounded-xl shadow-lg z-20"
                whileHover={{ y: -5 }}
              >
                <div className="text-2xl font-bold text-primary">2</div>
                <div className="text-sm text-neutral-dark">自营仓库</div>
              </motion.div>
              <motion.div 
                className="absolute -top-8 -right-8 bg-white p-4 rounded-xl shadow-lg z-20"
                whileHover={{ y: -5 }}
              >
                <div className="text-2xl font-bold text-primary">99.9%</div>
                <div className="text-sm text-neutral-dark">准时率</div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
