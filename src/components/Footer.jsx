import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, Facebook, Twitter, Instagram, Linkedin, ChevronRight } from 'lucide-react';
import { contactInfo } from '../data';

const Footer = () => {
  const quickLinks = [
    { name: '首页', href: '#' },
    { name: '核心服务', href: '#core-services' },
    { name: '增值服务', href: '#value-added-services' },
    { name: '价格体系', href: '#pricing-system' },
    { name: '物流分区', href: '#logistics-pricing' },
    { name: '仓库信息', href: '#warehouse-info' },
    { name: '联系我们', href: '#contact' },
    { name: '关于我们', href: '#' }
  ];

  const services = [
    { name: '海外仓储服务', href: '#' },
    { name: '退货换标服务', href: '#' },
    { name: 'FBA转运服务', href: '#' },
    { name: '卡车运输服务', href: '#' },
    { name: '一件代发服务', href: '#' },
    { name: '增值服务', href: '#' },
    { name: '清提拆全包服务', href: '#' },
    { name: '码头拖柜服务', href: '#' }
  ];

  return (
    <footer className="bg-neutral-darker text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* 公司信息 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="text-2xl font-bold text-white mb-6">Anvitek</div>
            <p className="text-gray-400 mb-8">
              Anvitek是一家专业的跨境仓储服务提供商，在美国洛杉矶拥有自营仓库，为跨境电商卖家提供全方位的仓储物流解决方案。
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary" />
                <span className="text-gray-400">{contactInfo.email}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary" />
                <span className="text-gray-400">{contactInfo.phone}</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="h-5 w-5 text-primary" />
                <span className="text-gray-400">{contactInfo.address}</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-primary" />
                <span className="text-gray-400">{contactInfo.workingHours}</span>
              </div>
            </div>
          </motion.div>

          {/* 快速链接 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-semibold mb-6">快速链接</h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href} 
                    className="text-gray-400 hover:text-primary transition-colors flex items-center gap-2"
                  >
                    <ChevronRight className="h-4 w-4" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* 服务 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-semibold mb-6">我们的服务</h3>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <a 
                    href={service.href} 
                    className="text-gray-400 hover:text-primary transition-colors flex items-center gap-2"
                  >
                    <ChevronRight className="h-4 w-4" />
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* 社交媒体 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-semibold mb-6">关注我们</h3>
            <p className="text-gray-400 mb-6">
              关注Anvitek的社交媒体，了解最新的行业动态和公司资讯。
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* 版权信息 */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-gray-400 text-sm">
              © 2026 Anvitek. 保留所有权利。
            </div>
            <div className="flex gap-6">
              <a href="#" className="text-gray-400 hover:text-primary transition-colors text-sm">
                隐私政策
              </a>
              <a href="#" className="text-gray-400 hover:text-primary transition-colors text-sm">
                服务条款
              </a>
              <a href="#" className="text-gray-400 hover:text-primary transition-colors text-sm">
                网站地图
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
