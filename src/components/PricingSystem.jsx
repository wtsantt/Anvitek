import React from 'react';
import { motion } from 'framer-motion';
import { DollarSign, Scale, Percent, Truck, Warehouse, ChevronRight } from 'lucide-react';
import { pricingSystem, fbaDelivery } from '../data';

const PricingSystem = () => {
  return (
    <section id="pricing-system" className="section bg-white">
      <div className="container mx-auto px-4">
        {/* 标题部分 */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
            价格体系
          </div>
          <h2 className="heading">透明合理的定价</h2>
          <p className="text-lg text-neutral-dark max-w-3xl mx-auto">
            Anvitek采用透明的定价策略，提供合理的价格，帮助您控制物流成本，提高业务竞争力。
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* 定价基础 */}
          <motion.div 
            className="card border border-gray-100"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="p-4 bg-primary/10 rounded-xl w-fit mb-6 text-primary">
              <DollarSign className="h-8 w-8" />
            </div>
            <h3 className="text-xl font-bold mb-4">定价基础</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2"></div>
                <div>
                  <span className="font-medium">报价币种：</span>
                  <span className="text-neutral-dark">{pricingSystem.currency.quote}</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2"></div>
                <div>
                  <span className="font-medium">结算币种：</span>
                  <span className="text-neutral-dark">{pricingSystem.currency.settlement}</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2"></div>
                <div>
                  <span className="font-medium">体积重计算：</span>
                  <span className="text-neutral-dark">{pricingSystem.volumeWeight}</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2"></div>
                <div>
                  <span className="font-medium">折扣政策：</span>
                  <span className="text-neutral-dark">{pricingSystem.discount}</span>
                </div>
              </li>
            </ul>
          </motion.div>

          {/* 主要服务价格 */}
          <motion.div 
            className="card border border-gray-100"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="p-4 bg-primary/10 rounded-xl w-fit mb-6 text-primary">
              <Scale className="h-8 w-8" />
            </div>
            <h3 className="text-xl font-bold mb-4">主要服务价格</h3>
            <ul className="space-y-4">
              {pricingSystem.mainServices.map((service, index) => (
                <li key={index} className="pb-4 border-b border-gray-100 last:border-0 last:pb-0">
                  <div className="font-medium mb-1">{service.name}</div>
                  <div className="text-lg font-bold text-primary mb-2">{service.price}</div>
                  {service.note && (
                    <div className="text-sm text-neutral-dark">{service.note}</div>
                  )}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* FBA配送信息 */}
          <motion.div 
            className="card border border-gray-100"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <div className="p-4 bg-primary/10 rounded-xl w-fit mb-6 text-primary">
              <Truck className="h-8 w-8" />
            </div>
            <h3 className="text-xl font-bold mb-4">FBA配送信息</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2"></div>
                <div>
                  <span className="font-medium">托盘最大尺寸：</span>
                  <span className="text-neutral-dark">{fbaDelivery.maxPalletSize}</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2"></div>
                <div>
                  <span className="font-medium">最大重量：</span>
                  <span className="text-neutral-dark">{fbaDelivery.maxWeight}</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2"></div>
                <div>
                  <span className="font-medium">覆盖范围：</span>
                  <span className="text-neutral-dark">{fbaDelivery.note}</span>
                </div>
              </li>
            </ul>
            <div className="mt-6 pt-6 border-t border-gray-100">
              <a href="#" className="inline-flex items-center text-primary font-medium hover:text-secondary transition-colors">
                查看完整FBA配送价格 <ChevronRight className="ml-1 h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* 价格优势 */}
        <motion.div 
          className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
              <DollarSign className="h-6 w-6" />
            </div>
            <div>
              <h4 className="font-semibold mb-1">透明定价</h4>
              <p className="text-sm text-neutral-dark">价格明细清晰，无隐藏费用</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
              <Percent className="h-6 w-6" />
            </div>
            <div>
              <h4 className="font-semibold mb-1">批量折扣</h4>
              <p className="text-sm text-neutral-dark">大额订单享受专属折扣</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
              <Warehouse className="h-6 w-6" />
            </div>
            <div>
              <h4 className="font-semibold mb-1">成本优化</h4>
              <p className="text-sm text-neutral-dark">专业物流方案，降低整体成本</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PricingSystem;
