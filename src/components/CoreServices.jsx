import React from 'react';
import { motion } from 'framer-motion';
import { Warehouse, RefreshCw, Truck, Truck as TruckLoaded, ChevronRight } from 'lucide-react';
import { coreServices } from '../data';

const CoreServices = () => {
  // 服务图标映射
  const serviceIcons = {
    warehouse: <Warehouse className="h-8 w-8" />,
    'refresh-cw': <RefreshCw className="h-8 w-8" />,
    truck: <Truck className="h-8 w-8" />,
    'truck-loaded': <TruckLoaded className="h-8 w-8" />
  };

  return (
    <section id="core-services" className="section bg-white">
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
            我们的核心服务
          </div>
          <h2 className="heading">专业跨境仓储解决方案</h2>
          <p className="text-lg text-neutral-dark max-w-3xl mx-auto">
            Anvitek提供全方位的跨境仓储服务，从海外仓储到退货处理，从FBA转运到卡车运输，为您的跨境电商业务保驾护航。
          </p>
        </motion.div>

        {/* 服务卡片 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {coreServices.map((service, index) => (
            <motion.div
              key={service.id}
              className="card border border-gray-100 hover:border-primary/30"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
            >
              <div className="p-4 bg-primary/10 rounded-xl w-fit mb-6 text-primary">
                {serviceIcons[service.icon]}
              </div>
              <h3 className="text-xl font-bold mb-3">{service.title}</h3>
              <p className="text-neutral-dark mb-6">{service.description}</p>
              <ul className="space-y-2 mb-8">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                    <span className="text-sm text-neutral-dark">{feature}</span>
                  </li>
                ))}
              </ul>
              <a href="#" className="inline-flex items-center text-primary font-medium hover:text-secondary transition-colors">
                了解更多 <ChevronRight className="ml-1 h-4 w-4" />
              </a>
            </motion.div>
          ))}
        </div>

        {/* 服务流程 */}
        <motion.div 
          className="mt-24"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h3 className="subheading text-center mb-12">服务流程</h3>
          <div className="relative">
            {/* 流程线 */}
            <div className="hidden md:block absolute top-1/2 left-0 right-0 h-1 bg-gray-200 -translate-y-1/2 z-0"></div>
            
            {/* 流程步骤 */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
              {[
                { title: "入库管理", desc: "货物接收、清点、上架" },
                { title: "仓储管理", desc: "智能库存管理、实时监控" },
                { title: "订单处理", desc: "拣货、打包、发货" },
                { title: "退货服务", desc: "退货处理、换标、重新上架" }
              ].map((step, index) => (
                <motion.div
                  key={index}
                  className="text-center"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold text-xl mx-auto mb-4">
                    {index + 1}
                  </div>
                  <h4 className="font-semibold mb-2">{step.title}</h4>
                  <p className="text-sm text-neutral-dark">{step.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CoreServices;
