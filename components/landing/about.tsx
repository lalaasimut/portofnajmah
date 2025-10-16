'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { About as AboutType } from '@/types';
import { Card, CardContent } from '@/components/ui/card';

export function About() {
  const [about, setAbout] = useState<AboutType | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/about')
      .then((res) => res.json())
      .then((data) => {
        if (data.data) {
          setAbout(data.data);
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <section id="about" className="min-h-screen flex items-center justify-center py-20">
        <div className="text-sky-500">Loading...</div>
      </section>
    );
  }

  return (
    <section id="about" className="min-h-screen flex items-center justify-center py-20">
      <div className="container mx-auto px-4 z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 bg-gradient-to-r from-sky-400 to-blue-600 bg-clip-text text-transparent">
            About Me
          </h2>

          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <Card className="mb-8">
                <CardContent className="p-8">
                  <p className="text-lg text-gray-700 leading-relaxed">
                    {about?.bio_text || 'Welcome to my portfolio! I am a passionate developer.'}
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-semibold mb-6 text-center text-gray-800">
                Skills & Technologies
              </h3>
              <div className="flex flex-wrap gap-3 justify-center">
                {about?.skills?.map((skill, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.1 }}
                    className="px-6 py-3 bg-gradient-to-r from-sky-100 to-blue-100 rounded-full text-sky-700 font-medium shadow-sm hover:shadow-md transition-shadow"
                  >
                    {skill}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}