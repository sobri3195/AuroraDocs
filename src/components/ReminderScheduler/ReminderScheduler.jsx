import { useState } from 'react';
import { DayPicker } from 'react-day-picker';
import 'react-day-picker/dist/style.css';
import { Modal, Button, Input } from '../common';
import { format } from 'date-fns';

export const ReminderScheduler = ({ isOpen, onClose, document, onSave }) => {
  const [reminderData, setReminderData] = useState({
    title: `Reminder for ${document?.title || 'Document'}`,
    date: new Date(),
    time: '09:00',
    frequency: 'once',
    notifyVia: ['email'],
    message: '',
  });

  const handleSave = () => {
    if (onSave) {
      onSave(reminderData);
    }
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Schedule Reminder" size="lg">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <Input
            label="Reminder Title"
            value={reminderData.title}
            onChange={(e) => setReminderData({ ...reminderData, title: e.target.value })}
          />

          <div>
            <label className="block text-sm font-medium mb-2">Select Date</label>
            <DayPicker
              mode="single"
              selected={reminderData.date}
              onSelect={(date) => setReminderData({ ...reminderData, date })}
              className="border border-gray-300 dark:border-gray-600 rounded-lg p-3"
            />
          </div>
        </div>

        <div className="space-y-4">
          <Input
            label="Time"
            type="time"
            value={reminderData.time}
            onChange={(e) => setReminderData({ ...reminderData, time: e.target.value })}
          />

          <div>
            <label className="block text-sm font-medium mb-2">Frequency</label>
            <select
              value={reminderData.frequency}
              onChange={(e) => setReminderData({ ...reminderData, frequency: e.target.value })}
              className="input-field"
            >
              <option value="once">Once</option>
              <option value="daily">Daily</option>
              <option value="weekly">Weekly</option>
              <option value="monthly">Monthly</option>
              <option value="yearly">Yearly</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Notify Via</label>
            <div className="space-y-2">
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={reminderData.notifyVia.includes('email')}
                  onChange={(e) => {
                    if (e.target.checked) {
                      setReminderData({
                        ...reminderData,
                        notifyVia: [...reminderData.notifyVia, 'email'],
                      });
                    } else {
                      setReminderData({
                        ...reminderData,
                        notifyVia: reminderData.notifyVia.filter((v) => v !== 'email'),
                      });
                    }
                  }}
                  className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                />
                <span className="text-sm">Email</span>
              </label>
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={reminderData.notifyVia.includes('inapp')}
                  onChange={(e) => {
                    if (e.target.checked) {
                      setReminderData({
                        ...reminderData,
                        notifyVia: [...reminderData.notifyVia, 'inapp'],
                      });
                    } else {
                      setReminderData({
                        ...reminderData,
                        notifyVia: reminderData.notifyVia.filter((v) => v !== 'inapp'),
                      });
                    }
                  }}
                  className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                />
                <span className="text-sm">In-App Notification</span>
              </label>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Message (optional)</label>
            <textarea
              value={reminderData.message}
              onChange={(e) => setReminderData({ ...reminderData, message: e.target.value })}
              className="input-field"
              rows="4"
              placeholder="Add a custom message..."
            />
          </div>

          <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg">
            <p className="text-sm font-medium mb-2">Summary</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Reminder will be sent on{' '}
              <span className="font-semibold">
                {format(reminderData.date, 'MMMM d, yyyy')} at {reminderData.time}
              </span>
              {reminderData.frequency !== 'once' && (
                <span> and repeat {reminderData.frequency}</span>
              )}
            </p>
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-3 mt-6">
        <Button onClick={onClose} variant="secondary">
          Cancel
        </Button>
        <Button onClick={handleSave}>
          Schedule Reminder
        </Button>
      </div>
    </Modal>
  );
};
