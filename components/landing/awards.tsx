'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Award as AwardType } from '@/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Trophy } from 'lucide-react';

export function Awards() {
  const [awards, setAwards] = useState<AwardType[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/awards')
      .then((res) => res.json())
      .then((data) => {
        if (data.data) {
          setAwards(data.data);
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <section id="awards" className="min-h-screen flex items-center justify-center py-20">
        <div className="text-sky-500">Loading...</div>
      </section>
    );
  }

  return (
    <section id="awards" className="min-h-screen flex items-center justify-center py-20">
      <div className="container mx-auto px-4 z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 bg-gradient-to-r from-sky-400 to-blue-600 bg-clip-text text-transparent">
            Awards & Recognition
          </h2>

          {awards.length === 0 ? (
            <p className="text-center text-gray-600">No awards yet. Check back soon!</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {awards.map((award, index) => (
                <motion.div
                  key={award.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05 }}
                >
                  <Card className="h-full hover:shadow-xl transition-shadow duration-300">
                    <CardHeader>
                      <div className="flex items-start gap-4">
                        <div className="p-3 bg-gradient-to-br from-sky-100 to-blue-100 rounded-full">
                          <Trophy className="text-sky-600" size={24} />
                        </div>
                        <div className="flex-1">
                          <CardTitle className="mb-2">{award.title}</CardTitle>
                          <CardDescription className="text-sky-600 font-semibold">
                            {award.year}
                          </CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    {award.description && (
                      <CardContent>
                        <p className="text-gray-700">{award.description}</p>
                      </CardContent>
                    )}
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}