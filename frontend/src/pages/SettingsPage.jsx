import { motion } from 'framer-motion';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { useState } from 'react';
import { FiBell, FiDatabase, FiDollarSign, FiRefreshCw, FiX } from 'react-icons/fi';
import { useDashboard } from '../hooks/useDashboard';
import { updateRefreshInterval } from '../services/api';
import { formatDate } from '../utils/formatters';

const REFRESH_INTERVALS = [1, 2, 4, 6, 8, 12, 24];

const formatInterval = (hours) => `${hours}h`;

const SettingsPage = () => {
  const queryClient = useQueryClient();
  const { data } = useDashboard();
  const currentInterval = data?.refreshSettings?.refreshIntervalHours || 8;
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedInterval, setSelectedInterval] = useState(currentInterval);

  const mutation = useMutation({
    mutationFn: updateRefreshInterval,
    onSuccess: ({ data: response }) => {
      const settings = response.data;

      queryClient.setQueryData(['dashboard'], (oldData) => {
        if (!oldData) return oldData;

        const base = oldData.lastUpdated ? new Date(oldData.lastUpdated) : new Date();
        const nextUpdateTime = new Date(
          base.getTime() + settings.refreshIntervalHours * 60 * 60 * 1000
        ).toISOString();

        return {
          ...oldData,
          refreshSettings: settings,
          nextUpdateTime,
        };
      });

      toast.success('Refresh interval updated');
      setIsModalOpen(false);
    },
    onError: (error) => {
      toast.error(error.message || 'Unable to update refresh interval');
    },
  });

  const openModal = () => {
    setSelectedInterval(currentInterval);
    setIsModalOpen(true);
  };

  const handleSave = () => {
    mutation.mutate(selectedInterval);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Settings</h1>
        <p className="text-sm text-muted mt-1">
          Customize your dashboard experience
        </p>
      </div>

      <div className="bg-white rounded-[20px] border border-border divide-y divide-border shadow-[0_18px_45px_rgba(15,23,42,0.06)]">
        <div className="flex items-center justify-between p-5">
          <div className="flex items-center gap-3">
            <FiDollarSign className="text-accent" />
            <div>
              <p className="text-sm font-medium text-slate-900">Currency</p>
              <p className="text-xs text-muted">Indian Rupee pricing</p>
            </div>
          </div>
          <span className="text-xs font-medium text-accent bg-accent/10 px-2 py-1 rounded-[20px]">
            INR
          </span>
        </div>

        <div className="flex items-center justify-between p-5">
          <div className="flex items-center gap-3">
            <FiBell className="text-slate-400" />
            <div>
              <p className="text-sm font-medium text-slate-900">Notifications</p>
              <p className="text-xs text-muted">Price update alerts</p>
            </div>
          </div>
          <span className="text-xs text-muted bg-slate-100 px-2 py-1 rounded-[20px]">
            Coming soon
          </span>
        </div>

        <div className="flex items-center justify-between p-5">
          <div className="flex items-center gap-3">
            <FiDatabase className="text-slate-400" />
            <div>
              <p className="text-sm font-medium text-slate-900">Data Source</p>
              <p className="text-xs text-muted">Metals.dev API · Cached in MongoDB</p>
            </div>
          </div>
          <span className="text-xs font-medium text-accent bg-accent/10 px-2 py-1 rounded-[20px]">
            Every {formatInterval(currentInterval)}
          </span>
        </div>
      </div>

      <div className="bg-white rounded-[20px] border border-border p-5 shadow-[0_18px_45px_rgba(15,23,42,0.06)]">
        <div className="flex items-start justify-between gap-4 mb-5">
          <div className="flex items-center gap-3">
            <FiRefreshCw className="text-secondary" />
            <div>
              <h3 className="text-sm font-semibold text-slate-900">API Settings</h3>
              <p className="text-xs text-muted">Manage live price refresh cadence</p>
            </div>
          </div>
          <button
            type="button"
            onClick={openModal}
            className="px-4 py-2 text-xs font-medium text-white bg-accent hover:bg-orange-600 rounded-[20px] transition-colors"
          >
            Change Refresh Interval
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="rounded-[20px] border border-border bg-slate-50 p-4">
            <p className="text-xs text-muted mb-1">Current Refresh Interval</p>
            <p className="text-sm font-semibold text-slate-900">
              {formatInterval(currentInterval)}
            </p>
          </div>
          <div className="rounded-[20px] border border-border bg-slate-50 p-4">
            <p className="text-xs text-muted mb-1">Last Updated Time</p>
            <p className="text-sm font-semibold text-slate-900">
              {formatDate(data?.lastUpdated)}
            </p>
          </div>
          <div className="rounded-[20px] border border-border bg-slate-50 p-4">
            <p className="text-xs text-muted mb-1">Next Scheduled Update Time</p>
            <p className="text-sm font-semibold text-slate-900">
              {formatDate(data?.nextUpdateTime)}
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-[20px] border border-border p-5 shadow-[0_18px_45px_rgba(15,23,42,0.06)]">
        <h3 className="text-sm font-semibold text-slate-900 mb-3">About</h3>
        <p className="text-xs text-muted leading-relaxed">
          Metal Market Dashboard is a production-ready MERN stack application that displays
          real-time Gold and Silver prices in INR. Data is fetched from the Metals.dev API every 8 hours via
          a backend cron job and cached in MongoDB to minimize API usage.
        </p>
      </div>

{isModalOpen && (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 px-4 backdrop-blur-sm">

          <div className="w-full max-w-md bg-white rounded-[20px] border border-border shadow-[0_28px_80px_rgba(15,23,42,0.18)]">

            <div className="flex items-center justify-between border-b border-border p-5">

              <div>

                <h3 className="text-base font-semibold text-slate-900">

                  Change Refresh Interval

                </h3>

                <p className="text-xs text-muted mt-1">

                  Select how often the backend should sync metal prices.

                </p>

              </div>

              <button

                type="button"

                onClick={() => setIsModalOpen(false)}

                className="p-2 rounded-[20px] text-muted hover:bg-slate-100 hover:text-slate-900 transition-colors"

                aria-label="Close"

              >

                <FiX size={18} />

              </button>

            </div>



            <div className="p-5">

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">

                {REFRESH_INTERVALS.map((hours) => (

                  <button

                    key={hours}

                    type="button"

                    onClick={() => setSelectedInterval(hours)}

                    className={`px-4 py-3 rounded-[20px] border text-sm font-medium transition-all ${

                      selectedInterval === hours

                        ? 'border-accent bg-accent/10 text-accent shadow-[0_10px_25px_rgba(249,115,22,0.12)]'

                        : 'border-border text-slate-700 hover:border-accent/40 hover:bg-slate-50'

                    }`}

                  >

                    {formatInterval(hours)}

                  </button>

                ))}

              </div>

            </div>



            <div className="flex justify-end gap-3 border-t border-border p-5">

              <button

                type="button"

                onClick={() => setIsModalOpen(false)}

                className="px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-[20px] transition-colors"

              >

                Cancel

              </button>

              <button

                type="button"

                onClick={handleSave}

                disabled={mutation.isPending}

                className="px-4 py-2 text-sm font-medium text-white bg-accent hover:bg-orange-600 disabled:opacity-60 rounded-[20px] transition-colors"

              >

                {mutation.isPending ? 'Saving...' : 'Save'}

              </button>

            </div>

          </div>

        </div>

      )}
    </motion.div>
  );
};

export default SettingsPage;