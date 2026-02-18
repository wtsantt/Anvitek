import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Building, Shield, Clock, ChevronRight, Truck, Scale, Package, DollarSign, ThermometerSun, Database } from 'lucide-react';
import { warehouseInfo } from '../data';

const WarehouseInfo = () => {
  return (
    <section id="warehouse-info" className="section bg-white">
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
            仓库信息
          </div>
          <h2 className="heading">美国自营仓库</h2>
          <p className="text-lg text-neutral-dark max-w-3xl mx-auto">
            Anvitek在美国洛杉矶拥有两个自营仓库，地理位置优越，设施先进，为您的跨境电商业务提供可靠的仓储支持。
          </p>
        </motion.div>

        {/* 仓库位置 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {warehouseInfo.locations.map((location, index) => (
            <motion.div
              key={index}
              className="card border border-gray-100 overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <div className="h-48 bg-gray-100 relative">
                <img 
                  src={`https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20warehouse%20exterior%20in%20Los%20Angeles%2C%20${location.name === 'Chino分仓' ? 'Chino' : 'Ontario'}%2C%20clean%20design%2C%20professional%20photography&image_size=landscape_4_3`} 
                  alt={location.name} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium">
                  {location.name}
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 text-neutral-dark mb-4">
                  <MapPin className="h-5 w-5 text-primary" />
                  <span>{location.address}</span>
                </div>
                <h3 className="text-xl font-bold mb-4">仓库特点</h3>
                <ul className="space-y-3 mb-6">
                  {location.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                      <span className="text-neutral-dark">{feature}</span>
                    </li>
                  ))}
                </ul>
                <a href="#" className="inline-flex items-center text-primary font-medium hover:text-secondary transition-colors">
                  查看仓库详情 <ChevronRight className="ml-1 h-4 w-4" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* 仓库优势 */}
        <motion.div 
          className="mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h3 className="subheading text-center mb-12">仓库优势</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {warehouseInfo.advantages.map((advantage, index) => (
              <motion.div
                key={index}
                className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 flex items-start gap-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                <div className="p-3 bg-primary/10 rounded-lg text-primary flex-shrink-0">
                  {index === 0 && <Building className="h-6 w-6" />}
                  {index === 1 && <Truck className="h-6 w-6" />}
                  {index === 2 && <Scale className="h-6 w-6" />}
                  {index === 3 && <Package className="h-6 w-6" />}
                  {index === 4 && <DollarSign className="h-6 w-6" />}
                  {index === 5 && <Shield className="h-6 w-6" />}
                </div>
                <div>
                  <h4 className="font-semibold mb-2">{advantage}</h4>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* 仓库设施 */}
        <motion.div
          className="bg-primary/5 rounded-2xl p-8 md:p-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h3 className="subheading text-center mb-12">先进设施</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: <Shield className="h-6 w-6" />, title: "24小时监控", desc: "全方位安全监控系统" },
              { icon: <ThermometerSun className="h-6 w-6" />, title: "恒温恒湿", desc: "保持适宜的仓储环境" },
              { icon: <Database className="h-6 w-6" />, title: "智能库存", desc: "实时库存管理系统" },
              { icon: <Clock className="h-6 w-6" />, title: "快速响应", desc: "24小时内处理入库" }
            ].map((item, index) => (
              <motion.div
                key={index}
                className="bg-white p-6 rounded-xl shadow-md text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="p-3 bg-primary/10 rounded-full w-fit mx-auto mb-4 text-primary">
                  {item.icon}
                </div>
                <h4 className="font-semibold mb-2">{item.title}</h4>
                <p className="text-sm text-neutral-dark">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};



export default WarehouseInfo;
