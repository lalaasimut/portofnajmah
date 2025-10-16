'use client';

import { useState, useEffect } from 'react';
import { Contact } from '@/types';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Trash2, Mail } from 'lucide-react';
import { motion } from 'framer-motion';

export function ContactsManager() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    try {
      const response = await fetch('/api/contacts');
      const data = await response.json();
      if (data.data) {
        setContacts(data.data);
      }
    } catch (error) {
      console.error('Failed to fetch contacts:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this message?')) return;

    try {
      const response = await fetch(`/api/contacts?id=${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        await fetchContacts();
      }
    } catch (error) {
      console.error('Failed to delete contact:', error);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-800">Contact Messages</h2>
        <div className="text-sm text-gray-600">
          {contacts.length} {contacts.length === 1 ? 'message' : 'messages'}
        </div>
      </div>

      <div className="space-y-4">
        {contacts.map((contact) => (
          <motion.div
            key={contact.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            layout
          >
            <Card>
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Mail className="text-sky-500" size={18} />
                      <h3 className="font-semibold text-lg">{contact.name}</h3>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{contact.email}</p>
                    <p className="text-gray-700 mb-3">{contact.message}</p>
                    <p className="text-xs text-gray-500">
                      Received: {formatDate(contact.created_at)}
                    </p>
                  </div>
                  <Button
                    size="icon"
                    variant="destructive"
                    onClick={() => handleDelete(contact.id)}
                    className="ml-4"
                  >
                    <Trash2 size={16} />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {contacts.length === 0 && (
        <Card>
          <CardContent className="p-8 text-center text-gray-500">
            No messages yet.
          </CardContent>
        </Card>
      )}
    </div>
  );
}