import React from 'react';
import { motion } from 'framer-motion';
import { Truck, Package, ChevronRight } from 'lucide-react';
import { logisticsPricing } from '../data';

const LogisticsPricing = () => {
  return (
    <section id="logistics-pricing" className="section bg-gray-50">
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
            物流分区价格
          </div>
          <h2 className="heading">按重量分区的配送价格</h2>
          <p className="text-lg text-neutral-dark max-w-3xl mx-auto">
            Anvitek提供按重量分区的物流配送价格，根据包裹重量和配送区域，为您提供最具性价比的配送方案。
          </p>
        </motion.div>

        {/* 价格表格 */}
        <motion.div 
          className="overflow-x-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="p-4 bg-primary/5 border-b border-gray-100">
              <div className="flex items-center gap-2 text-sm font-medium text-neutral-dark">
                <Truck className="h-4 w-4" />
                <span>配送价格表（USD）</span>
              </div>
            </div>
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-neutral-darker">开始重量</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-neutral-darker">结束重量</th>
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((zone) => (
                    <th key={zone} className="px-4 py-4 text-center text-sm font-semibold text-neutral-darker">
                      区域 {zone}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {logisticsPricing.map((item, index) => (
                  <motion.tr 
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="hover:bg-gray-50"
                  >
                    <td className="px-6 py-4 font-medium">{item.startWeight}</td>
                    <td className="px-6 py-4 text-neutral-dark">{item.endWeight}</td>
                    {item.zones.map((price, zoneIndex) => (
                      <td key={zoneIndex} className="px-4 py-4 text-center">
                        <span className="font-semibold">${price.toFixed(2)}</span>
                      </td>
                    ))}
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* 配送优势 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16">
          <motion.div 
            className="bg-white p-8 rounded-xl shadow-lg border border-gray-100"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="p-4 bg-primary/10 rounded-xl w-fit mb-6 text-primary">
              <Package className="h-8 w-8" />
            </div>
            <h3 className="text-xl font-bold mb-4">配送优势</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2"></div>
                <div>
                  <span className="font-medium">多种配送选项</span>
                  <p className="text-sm text-neutral-dark mt-1">根据您的需求选择不同的配送方式，平衡速度和成本</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2"></div>
                <div>
                  <span className="font-medium">实时跟踪</span>
                  <p className="text-sm text-neutral-dark mt-1">全程物流跟踪，随时了解包裹状态</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2"></div>
                <div>
                  <span className="font-medium">专业打包</span>
                  <p className="text-sm text-neutral-dark mt-1">专业打包服务，确保包裹安全送达</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2"></div>
                <div>
                  <span className="font-medium">准时送达</span>
                  <p className="text-sm text-neutral-dark mt-1">高准时率，确保您的包裹按时送达</p>
                </div>
              </li>
            </ul>
          </motion.div>

          <motion.div 
            className="bg-white p-8 rounded-xl shadow-lg border border-gray-100"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="p-4 bg-primary/10 rounded-xl w-fit mb-6 text-primary">
              <Truck className="h-8 w-8" />
            </div>
            <h3 className="text-xl font-bold mb-4">配送范围</h3>
            <p className="text-neutral-dark mb-6">
              Anvitek的配送网络覆盖美国主要地区，包括：
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <h4 className="font-semibold mb-2">西部地区</h4>
                <ul className="space-y-2 text-sm text-neutral-dark">
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                    <span>加利福尼亚州</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                    <span>内华达州</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                    <span>亚利桑那州</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                    <span>俄勒冈州</span>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-2">其他地区</h4>
                <ul className="space-y-2 text-sm text-neutral-dark">
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                    <span>德克萨斯州</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                    <span>佛罗里达州</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                    <span>纽约州</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                    <span>伊利诺伊州</span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="mt-6 pt-6 border-t border-gray-100">
              <a href="#" className="inline-flex items-center text-primary font-medium hover:text-secondary transition-colors">
                查看完整配送范围 <ChevronRight className="ml-1 h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default LogisticsPricing;
