'use client';

import { useState } from 'react';
import { AdminNavbar } from '@/components/admin/navbar';
import { ProjectsManager } from '@/components/admin/projects-manager';
import { AwardsManager } from '@/components/admin/awards-manager';
import { AboutManager } from '@/components/admin/about-manager';
import { ContactsManager } from '@/components/admin/contacts-manager';
import { motion } from 'framer-motion';

type Tab = 'projects' | 'awards' | 'about' | 'contacts';

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<Tab>('projects');

  const tabs = [
    { id: 'projects' as Tab, label: 'Projects' },
    { id: 'awards' as Tab, label: 'Awards' },
    { id: 'about' as Tab, label: 'About' },
    { id: 'contacts' as Tab, label: 'Messages' },
  ];

  return (
    <div className="min-h-screen">
      <AdminNavbar />
      
      <div className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Tabs */}
          <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-3 rounded-lg font-medium transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-lg'
                    : 'bg-white/80 text-gray-700 hover:bg-white hover:shadow-md'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Content */}
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
          >
            {activeTab === 'projects' && <ProjectsManager />}
            {activeTab === 'awards' && <AwardsManager />}
            {activeTab === 'about' && <AboutManager />}
            {activeTab === 'contacts' && <ContactsManager />}
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}