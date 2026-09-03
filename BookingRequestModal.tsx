import { useState } from 'react';
import { api } from '../../services/api';
import { toast } from 'react-hot-toast';
import type { Forwarder, BookingRequest } from '../../types/forwarder';

interface BookingRequestModalProps {
  forwarder: Forwarder;
  origin: { lat: number; lng: number };
  destination: { lat: number; lng: number };
  isOpen: boolean;
  onClose: () => void;
}

export default function BookingRequestModal({
  forwarder,
  origin,
  destination,
  isOpen,
  onClose,
}: BookingRequestModalProps) {
  const [formData, setFormData] = useState({
    cargoWeight: '',
    serviceType: '',
    containerType: '',
    notes: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Get current user ID (for demo, using a placeholder)
      const shipperId = localStorage.getItem('userId') || 'demo-shipper-id';

      const bookingData: BookingRequest = {
        shipperId,
        forwarderId: forwarder.id,
        cargoWeight: parseFloat(formData.cargoWeight),
        serviceType: formData.serviceType,
        containerType: formData.containerType || undefined,
        notes: formData.notes || undefined,
        originLat: origin.lat,
        originLng: origin.lng,
        destLat: destination.lat,
        destLng: destination.lng,
      };

      await api.post('/bookings', bookingData);

      toast.success('Teklif talebi başarıyla gönderildi!');
      onClose();
      
      // Reset form
      setFormData({
        cargoWeight: '',
        serviceType: '',
        containerType: '',
        notes: '',
      });
    } catch (error: any) {
      toast.error(error.response?.data?.error || 'Bir hata oluştu');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-md w-full">
        {/* Header */}
        <div className="bg-gradient-to-r from-accent to-yellow-400 text-white p-6 rounded-t-lg">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold">Teklif Talebi</h2>
              <p className="text-sm opacity-90 mt-1">{forwarder.companyName}</p>
            </div>
            <button
              onClick={onClose}
              className="text-white hover:text-gray-200 text-2xl"
            >
              <i className="fas fa-times"></i>
            </button>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6">
          <div className="space-y-4">
            {/* Cargo Weight */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Yük Ağırlığı (Ton) *
              </label>
              <input
                type="number"
                step="0.01"
                required
                value={formData.cargoWeight}
                onChange={(e) => setFormData({ ...formData, cargoWeight: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="100"
              />
            </div>

            {/* Service Type */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Servis Tipi *
              </label>
              <select
                required
                value={formData.serviceType}
                onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary"
              >
                <option value="">Seçiniz</option>
                <option value="FCL">FCL</option>
                <option value="LCL">LCL</option>
                <option value="Reefer">Reefer</option>
                <option value="Air Cargo">Air Cargo</option>
                <option value="Trucking">Trucking</option>
                <option value="Customs">Customs</option>
              </select>
            </div>

            {/* Container Type */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Konteyner Tipi
              </label>
              <select
                value={formData.containerType}
                onChange={(e) => setFormData({ ...formData, containerType: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary"
              >
                <option value="">Opsiyonel</option>
                <option value="20ft">20ft</option>
                <option value="40ft">40ft</option>
                <option value="40ft HC">40ft HC</option>
                <option value="45ft">45ft</option>
              </select>
            </div>

            {/* Notes */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Notlar
              </label>
              <textarea
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="Ek bilgiler veya özel istekler..."
              />
            </div>

            {/* Origin & Destination Info */}
            <div className="bg-gray-50 p-4 rounded-lg text-sm">
              <div className="mb-2">
                <strong>Çıkış:</strong> {origin.lat.toFixed(4)}, {origin.lng.toFixed(4)}
              </div>
              <div>
                <strong>Varış:</strong> {destination.lat.toFixed(4)}, {destination.lng.toFixed(4)}
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-4 mt-6">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-100 transition font-medium"
              disabled={isSubmitting}
            >
              İptal
            </button>
            <button
              type="submit"
              className="flex-1 px-6 py-3 bg-primary text-white rounded-lg hover:bg-blue-700 transition font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <i className="fas fa-spinner fa-spin mr-2"></i>
                  Gönderiliyor...
                </>
              ) : (
                <>
                  <i className="fas fa-paper-plane mr-2"></i>
                  Gönder
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
