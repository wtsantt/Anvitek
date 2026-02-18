import React from 'react';
import { motion } from 'framer-motion';
import { Package, Tag, Camera, Shield, ChevronRight } from 'lucide-react';
import { valueAddedServices } from '../data';

const ValueAddedServices = () => {
  return (
    <section id="value-added-services" className="section bg-gray-50">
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
            增值服务
          </div>
          <h2 className="heading">全方位的附加服务</h2>
          <p className="text-lg text-neutral-dark max-w-3xl mx-auto">
            Anvitek提供多种增值服务，满足您的个性化需求，帮助您优化物流流程，提升客户体验。
          </p>
        </motion.div>

        {/* 服务表格 */}
        <motion.div 
          className="overflow-x-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <table className="w-full bg-white rounded-xl shadow-lg overflow-hidden">
            <thead className="bg-primary/5">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-neutral-darker">服务项目</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-neutral-darker">服务类型</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-neutral-darker">计算单位</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-neutral-darker">标准价 (USD)</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-neutral-darker">说明</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {valueAddedServices.map((service, index) => (
                <motion.tr 
                  key={service.id}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="hover:bg-gray-50"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-primary/10 rounded-lg text-primary">
                        {index === 0 && <Package className="h-4 w-4" />}
                        {index === 1 && <Package className="h-4 w-4" />}
                        {index === 2 && <Tag className="h-4 w-4" />}
                        {index === 3 && <Shield className="h-4 w-4" />}
                        {index === 4 && <Camera className="h-4 w-4" />}
                      </div>
                      <span className="font-medium">{service.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-neutral-dark">{service.type}</td>
                  <td className="px-6 py-4 text-neutral-dark">{service.unit}</td>
                  <td className="px-6 py-4 font-semibold">${service.price}</td>
                  <td className="px-6 py-4 text-sm text-neutral-dark">{service.description}</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </motion.div>

        {/* 服务优势 */}
        <motion.div 
          className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
            <div className="text-3xl font-bold text-primary mb-4">专业</div>
            <h3 className="text-xl font-semibold mb-3">专业团队</h3>
            <p className="text-neutral-dark">
              我们拥有经验丰富的物流专家团队，熟悉跨境电商物流流程，为您提供专业的服务。
            </p>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
            <div className="text-3xl font-bold text-primary mb-4">高效</div>
            <h3 className="text-xl font-semibold mb-3">高效处理</h3>
            <p className="text-neutral-dark">
              标准化的操作流程，先进的仓储管理系统，确保您的订单快速准确处理。
            </p>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
            <div className="text-3xl font-bold text-primary mb-4">灵活</div>
            <h3 className="text-xl font-semibold mb-3">灵活定制</h3>
            <p className="text-neutral-dark">
              根据您的业务需求，提供个性化的服务方案，满足您的特殊要求。
            </p>
          </div>
        </motion.div>

        {/* 咨询按钮 */}
        <motion.div 
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <button className="btn-primary inline-flex items-center">
            咨询增值服务详情 <ChevronRight className="ml-2 h-4 w-4" />
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default ValueAddedServices;
